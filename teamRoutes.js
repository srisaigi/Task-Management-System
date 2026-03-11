import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { apiLimiter, createLimiter } from '../middleware/rateLimiter.js';
import {
  createTeam,
  getTeams,
  getTeamById,
  updateTeam,
  addTeamMember,
  removeTeamMember,
  updateMemberRole,
} from '../controllers/teamController.js';

const router = express.Router();

router.use(authenticate);
router.use(apiLimiter);

// Team routes
router.post('/', createLimiter, createTeam);
router.get('/', getTeams);
router.get('/:teamId', getTeamById);
router.put('/:teamId', updateTeam);

// Team members
router.post('/:teamId/members', addTeamMember);
router.delete('/:teamId/members/:userId', removeTeamMember);
router.put('/:teamId/members/:userId/role', updateMemberRole);

export default router;
