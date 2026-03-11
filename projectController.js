import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { getCache, setCache, deleteCache, clearCachePattern } from '../config/redis.js';

export const createProject = async (req, res) => {
  try {
    const { name, description, key, teamId } = req.body;

    const existingProject = await Project.findOne({ key });
    if (existingProject) {
      return res.status(400).json({ message: 'Project key already exists' });
    }

    const project = new Project({
      name,
      description,
      key: key.toUpperCase(),
      ownerId: req.userId,
      teamId,
      members: [{ userId: req.userId, role: 'admin' }],
      issueTypes: [
        { name: 'Bug', icon: '🐛', description: 'A bug in the product' },
        { name: 'Feature', icon: '✨', description: 'A new feature' },
        { name: 'Task', icon: '📝', description: 'A task to be completed' },
        { name: 'Improvement', icon: '⚡', description: 'An improvement' },
      ],
    });

    await project.save();
    await deleteCache(`projects:${teamId}`);

    res.status(201).json({ message: 'Project created successfully', data: project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create project', error: error.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const { teamId, status } = req.query;
    const cacheKey = `projects:${teamId}:${status || 'all'}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const query = { teamId };
    if (status) query.status = status;

    const projects = await Project.find(query)
      .populate('ownerId', 'firstName lastName email')
      .populate('members.userId', 'firstName lastName email avatar')
      .sort({ createdAt: -1 });

    await setCache(cacheKey, projects, 3600);
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { projectId } = req.params;
    const cacheKey = `project:${projectId}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const project = await Project.findById(projectId)
      .populate('ownerId', 'firstName lastName email')
      .populate('members.userId', 'firstName lastName email avatar')
      .populate('settings.defaultAssignee', 'firstName lastName email');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await setCache(cacheKey, project, 1800);
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch project', error: error.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findByIdAndUpdate(projectId, req.body, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await deleteCache(`project:${projectId}`);
    await deleteCache(`projects:${project.teamId}:*`);

    res.json({ message: 'Project updated successfully', data: project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update project', error: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findByIdAndDelete(projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Delete all tasks in the project
    await Task.deleteMany({ projectId });

    await deleteCache(`project:${projectId}`);
    await clearCachePattern(`projects:${project.teamId}:*`);

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete project', error: error.message });
  }
};

export const addProjectMember = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { userId, role } = req.body;

    const project = await Project.findByIdAndUpdate(
      projectId,
      { $push: { members: { userId, role: role || 'developer' } } },
      { new: true }
    ).populate('members.userId', 'firstName lastName email');

    await deleteCache(`project:${projectId}`);

    res.json({ message: 'Member added successfully', data: project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add member', error: error.message });
  }
};

export const removeProjectMember = async (req, res) => {
  try {
    const { projectId, userId } = req.params;

    const project = await Project.findByIdAndUpdate(
      projectId,
      { $pull: { members: { userId } } },
      { new: true }
    ).populate('members.userId', 'firstName lastName email');

    await deleteCache(`project:${projectId}`);

    res.json({ message: 'Member removed successfully', data: project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove member', error: error.message });
  }
};
