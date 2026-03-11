import Sprint from '../models/Sprint.js';
import Task from '../models/Task.js';
import Project from '../models/Project.js';
import { getCache, setCache, deleteCache, clearCachePattern } from '../config/redis.js';

export const createSprint = async (req, res) => {
  try {
    const { name, description, projectId, startDate, endDate, goal } = req.body;

    const sprint = new Sprint({
      name,
      description,
      projectId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      goal,
      status: 'planning',
    });

    await sprint.save();

    const project = await Project.findById(projectId);
    if (project) {
      project.metadata.activeSprints += 1;
      await project.save();
    }

    await deleteCache(`sprints:${projectId}`);

    res.status(201).json({ message: 'Sprint created successfully', data: sprint });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create sprint', error: error.message });
  }
};

export const getSprints = async (req, res) => {
  try {
    const { projectId, status } = req.query;
    const cacheKey = `sprints:${projectId}:${status || 'all'}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const query = { projectId };
    if (status) query.status = status;

    const sprints = await Sprint.find(query).sort({ createdAt: -1 });

    await setCache(cacheKey, sprints, 1800);
    res.json(sprints);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch sprints', error: error.message });
  }
};

export const getSprintById = async (req, res) => {
  try {
    const { sprintId } = req.params;
    const cacheKey = `sprint:${sprintId}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const sprint = await Sprint.findById(sprintId).populate('tasks');

    if (!sprint) {
      return res.status(404).json({ message: 'Sprint not found' });
    }

    await setCache(cacheKey, sprint, 1800);
    res.json(sprint);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch sprint', error: error.message });
  }
};

export const updateSprint = async (req, res) => {
  try {
    const { sprintId } = req.params;
    const sprint = await Sprint.findByIdAndUpdate(sprintId, req.body, {
      new: true,
      runValidators: true,
    });

    if (!sprint) {
      return res.status(404).json({ message: 'Sprint not found' });
    }

    await deleteCache(`sprint:${sprintId}`);
    await clearCachePattern(`sprints:${sprint.projectId}:*`);

    res.json({ message: 'Sprint updated successfully', data: sprint });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update sprint', error: error.message });
  }
};

export const startSprint = async (req, res) => {
  try {
    const { sprintId } = req.params;

    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      return res.status(404).json({ message: 'Sprint not found' });
    }

    sprint.status = 'active';
    sprint.startDate = new Date();
    await sprint.save();

    // Reset burndown data
    sprint.metadata.burndownData = [];

    await deleteCache(`sprint:${sprintId}`);

    res.json({ message: 'Sprint started successfully', data: sprint });
  } catch (error) {
    res.status(500).json({ message: 'Failed to start sprint', error: error.message });
  }
};

export const completeSprint = async (req, res) => {
  try {
    const { sprintId } = req.params;
    const { retrospectiveNotes } = req.body;

    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      return res.status(404).json({ message: 'Sprint not found' });
    }

    // Move incomplete tasks to backlog
    const incompleteTasks = await Task.find({
      sprintId,
      status: { $ne: 'done' },
    });

    if (incompleteTasks.length > 0) {
      await Task.updateMany({ sprintId, status: { $ne: 'done' } }, { $set: { sprintId: null } });
    }

    // Calculate velocity
    const completedTasks = await Task.find({
      sprintId,
      status: 'done',
    });

    sprint.status = 'completed';
    sprint.metadata.completedTasks = completedTasks.length;
    sprint.metadata.actualVelocity = completedTasks.reduce((sum, task) => sum + (task.storyPoints || 0), 0);
    sprint.retrospective = {
      notes: retrospectiveNotes,
      completedAt: new Date(),
    };

    await sprint.save();

    const project = await Project.findById(sprint.projectId);
    if (project) {
      project.metadata.activeSprints = Math.max(0, project.metadata.activeSprints - 1);
      await project.save();
    }

    await deleteCache(`sprint:${sprintId}`);
    await clearCachePattern(`sprints:${sprint.projectId}:*`);

    res.json({ message: 'Sprint completed successfully', data: sprint });
  } catch (error) {
    res.status(500).json({ message: 'Failed to complete sprint', error: error.message });
  }
};

export const getSprintBurndown = async (req, res) => {
  try {
    const { sprintId } = req.params;
    const cacheKey = `burndown:${sprintId}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const sprint = await Sprint.findById(sprintId);
    if (!sprint) {
      return res.status(404).json({ message: 'Sprint not found' });
    }

    // Calculate remaining story points
    const tasks = await Task.find({
      sprintId,
      status: { $ne: 'done' },
    });

    const remainingPoints = tasks.reduce((sum, task) => sum + (task.storyPoints || 0), 0);

    const burndownData = {
      sprintId,
      remainingPoints,
      totalPoints: sprint.velocity.target,
      tasks: tasks.length,
      completedTasks: sprint.metadata.completedTasks,
    };

    await setCache(cacheKey, burndownData, 600);
    res.json(burndownData);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch burndown data', error: error.message });
  }
};
