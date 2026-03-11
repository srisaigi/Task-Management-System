import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  validateLogin,
  validateRegister,
  validateRequest,
} from '../middleware/validation.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import passport from 'passport';
import {
  register,
  login,
  refreshToken,
  logout,
  googleCallback,
  getCurrentUser,
  updateProfile,
} from '../controllers/authController.js';

const router = express.Router();

// Public routes
router.post('/register', authLimiter, validateRegister, register);
router.post('/login', authLimiter, validateLogin, login);
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/login' }), googleCallback);

// Protected routes
router.get('/me', authenticate, getCurrentUser);
router.put('/profile', authenticate, updateProfile);

export default router;
