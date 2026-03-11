import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  validateCreateProject,
  validateCreateTask,
  validateRequest,
} from '../middleware/validation.js';
import { apiLimiter, createLimiter } from '../middleware/rateLimiter.js';
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  addProjectMember,
  removeProjectMember,
} from '../controllers/projectController.js';

const router = express.Router();

router.use(authenticate);
router.use(apiLimiter);

// Project routes
router.post('/', createLimiter, validateCreateProject, createProject);
router.get('/', getProjects);
router.get('/:projectId', getProjectById);
router.put('/:projectId', updateProject);
router.delete('/:projectId', deleteProject);

// Project members
router.post('/:projectId/members', addProjectMember);
router.delete('/:projectId/members/:userId', removeProjectMember);

export default router;
