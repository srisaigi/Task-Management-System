import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  validateCreateSprint,
  validateRequest,
} from '../middleware/validation.js';
import { apiLimiter, createLimiter } from '../middleware/rateLimiter.js';
import {
  createSprint,
  getSprints,
  getSprintById,
  updateSprint,
  startSprint,
  completeSprint,
  getSprintBurndown,
} from '../controllers/sprintController.js';

const router = express.Router();

router.use(authenticate);
router.use(apiLimiter);

// Sprint routes
router.post('/', createLimiter, validateCreateSprint, createSprint);
router.get('/', getSprints);
router.get('/:sprintId', getSprintById);
router.put('/:sprintId', updateSprint);
router.post('/:sprintId/start', startSprint);
router.post('/:sprintId/complete', completeSprint);
router.get('/:sprintId/burndown', getSprintBurndown);

export default router;
