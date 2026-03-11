import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  validateCreateTask,
  validateRequest,
} from '../middleware/validation.js';
import { apiLimiter, createLimiter } from '../middleware/rateLimiter.js';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus,
  reorderTasks,
  addComment,
  addWatcher,
} from '../controllers/taskController.js';

const router = express.Router();

router.use(authenticate);
router.use(apiLimiter);

// Task routes
router.post('/', createLimiter, validateCreateTask, createTask);
router.get('/', getTasks);
router.get('/:taskId', getTaskById);
router.put('/:taskId', updateTask);
router.delete('/:taskId', deleteTask);
router.patch('/:taskId/status', updateTaskStatus);
router.post('/reorder', reorderTasks);

// Task interactions
router.post('/:taskId/comments', addComment);
router.post('/:taskId/watchers', addWatcher);

export default router;
