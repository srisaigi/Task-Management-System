import { body, validationResult } from 'express-validator';

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const validateLogin = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  validateRequest,
];

export const validateRegister = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('firstName').trim().notEmpty(),
  body('lastName').trim().notEmpty(),
  validateRequest,
];

export const validateCreateTask = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('projectId').isMongoId().withMessage('Invalid project ID'),
  body('type').isIn(['bug', 'feature', 'improvement', 'task', 'documentation']),
  body('priority').isIn(['lowest', 'low', 'medium', 'high', 'highest']),
  validateRequest,
];

export const validateCreateProject = [
  body('name').trim().notEmpty().withMessage('Project name is required'),
  body('key').trim().toUpperCase(),
  body('teamId').isMongoId().withMessage('Invalid team ID'),
  validateRequest,
];

export const validateCreateSprint = [
  body('name').trim().notEmpty().withMessage('Sprint name is required'),
  body('projectId').isMongoId().withMessage('Invalid project ID'),
  body('startDate').isISO8601().toDate(),
  body('endDate').isISO8601().toDate(),
  validateRequest,
];
