import Task from '../models/Task.js';
import Project from '../models/Project.js';
import { getCache, setCache, deleteCache, clearCachePattern } from '../config/redis.js';
import { v4 as uuidv4 } from 'uuid';

export const createTask = async (req, res) => {
  try {
    const { title, description, projectId, sprintId, type, priority, assignedTo, storyPoints, dueDate } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const taskCount = await Task.countDocuments({ projectId });
    const taskKey = `${project.key}-${taskCount + 1}`;

    const task = new Task({
      title,
      description,
      projectId,
      sprintId,
      key: taskKey,
      type,
      priority,
      assignedTo,
      createdBy: req.userId,
      storyPoints,
      dueDate,
      order: taskCount,
    });

    await task.save();
    await task.populate('assignedTo', 'firstName lastName email avatar');
    await task.populate('createdBy', 'firstName lastName email');

    // Update project metadata
    project.metadata.totalTasks += 1;
    await project.save();

    await deleteCache(`project:${projectId}`);
    await clearCachePattern(`tasks:${projectId}:*`);

    res.status(201).json({ message: 'Task created successfully', data: task });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task', error: error.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const { projectId, sprintId, status, assignedTo, priority } = req.query;
    const cacheKey = `tasks:${projectId}:${sprintId || 'all'}:${status || 'all'}:${assignedTo || 'all'}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const query = { projectId };
    if (sprintId) query.sprintId = sprintId;
    if (status) query.status = status;
    if (assignedTo) query.assignedTo = assignedTo;
    if (priority) query.priority = priority;

    const tasks = await Task.find(query)
      .populate('assignedTo', 'firstName lastName email avatar')
      .populate('createdBy', 'firstName lastName email')
      .sort({ order: 1, priority: -1 });

    await setCache(cacheKey, tasks, 600);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: error.message });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const { taskId } = req.params;
    const cacheKey = `task:${taskId}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const task = await Task.findById(taskId)
      .populate('assignedTo', 'firstName lastName email avatar')
      .populate('createdBy', 'firstName lastName email')
      .populate('comments.userId', 'firstName lastName email avatar')
      .populate('watchers', 'firstName lastName email')
      .populate('linkedTasks.taskId');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await setCache(cacheKey, task, 600);
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch task', error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const updateData = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Log activity
    if (updateData.status && updateData.status !== task.status) {
      task.activityLog.push({
        action: 'status_changed',
        field: 'status',
        oldValue: task.status,
        newValue: updateData.status,
        userId: req.userId,
      });

      if (updateData.status === 'done' && !task.completedAt) {
        task.completedAt = new Date();
      }
    }

    Object.assign(task, updateData);
    await task.save();
    await task.populate('assignedTo', 'firstName lastName email avatar');
    await task.populate('createdBy', 'firstName lastName email');

    await deleteCache(`task:${taskId}`);
    await clearCachePattern(`tasks:${task.projectId}:*`);

    res.json({ message: 'Task updated successfully', data: task });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task', error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.findByIdAndDelete(taskId);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const project = await Project.findById(task.projectId);
    if (project) {
      project.metadata.totalTasks = Math.max(0, project.metadata.totalTasks - 1);
      if (task.status === 'done') {
        project.metadata.completedTasks = Math.max(0, project.metadata.completedTasks - 1);
      }
      await project.save();
    }

    await deleteCache(`task:${taskId}`);
    await clearCachePattern(`tasks:${task.projectId}:*`);

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete task', error: error.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.activityLog.push({
      action: 'status_changed',
      field: 'status',
      oldValue: task.status,
      newValue: status,
      userId: req.userId,
    });

    task.status = status;

    if (status === 'done' && !task.completedAt) {
      task.completedAt = new Date();

      const project = await Project.findById(task.projectId);
      if (project) {
        project.metadata.completedTasks += 1;
        await project.save();
      }
    }

    await task.save();
    await task.populate('assignedTo', 'firstName lastName email avatar');

    await deleteCache(`task:${taskId}`);
    await clearCachePattern(`tasks:${task.projectId}:*`);

    res.json({ message: 'Task status updated', data: task });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task status', error: error.message });
  }
};

export const reorderTasks = async (req, res) => {
  try {
    const { tasks } = req.body;

    const bulkOps = tasks.map((t, index) => ({
      updateOne: {
        filter: { _id: t._id },
        update: { $set: { order: index } },
      },
    }));

    await Task.bulkWrite(bulkOps);

    await clearCachePattern(`tasks:*`);

    res.json({ message: 'Tasks reordered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to reorder tasks', error: error.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { text } = req.body;

    const task = await Task.findByIdAndUpdate(
      taskId,
      {
        $push: {
          comments: { userId: req.userId, text },
          activityLog: {
            action: 'comment_added',
            userId: req.userId,
            timestamp: new Date(),
          },
        },
      },
      { new: true }
    ).populate('comments.userId', 'firstName lastName email avatar');

    await deleteCache(`task:${taskId}`);

    res.json({ message: 'Comment added successfully', data: task });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add comment', error: error.message });
  }
};

export const addWatcher = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findByIdAndUpdate(
      taskId,
      { $addToSet: { watchers: req.userId } },
      { new: true }
    ).populate('watchers', 'firstName lastName email');

    await deleteCache(`task:${taskId}`);

    res.json({ message: 'Watcher added successfully', data: task });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add watcher', error: error.message });
  }
};
