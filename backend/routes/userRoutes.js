import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { getMe, updateMe } from '../controllers/userController.js';

const router = express.Router();

const validateUpdate = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
];

router.get('/me', protect, getMe);
router.put('/me', protect, validateUpdate, updateMe);

export default router;

