import { Router } from 'express';
import { body } from 'express-validator';
import { signup, login } from '../controllers/auth.controller.js';

const router = Router();

// Validation rules for login
const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .toLowerCase(),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
];

// Validation rules for signup
const signupValidation = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 2 })
    .withMessage('First name must be at least 2 characters')
    .matches(/^[A-Za-z\s'-]+$/)
    .withMessage('First name cannot contain numbers or special symbols'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 2 })
    .withMessage('Last name must be at least 2 characters')
    .matches(/^[A-Za-z\s'-]+$/)
    .withMessage('Last name cannot contain numbers or special symbols'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .toLowerCase(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/[a-z]/)
    .withMessage('Password must contain at least one lowercase letter')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter')
    .matches(/\d/)
    .withMessage('Password must contain at least one number'),
  body('phone1')
    .optional({ checkFalsy: true })
    .custom((val) => {
      if (val && !/^\+?[\d\s-]{7,15}$/.test(val)) {
        throw new Error('Phone number 1 must be numeric');
      }
      return true;
    }),
  body('phone2')
    .optional({ checkFalsy: true })
    .custom((val) => {
      if (val && !/^\+?[\d\s-]{7,15}$/.test(val)) {
        throw new Error('Phone number 2 must be numeric');
      }
      return true;
    }),
  body('dob')
    .optional({ checkFalsy: true })
    .trim(),
];

// POST /api/auth/signup
router.post('/signup', signupValidation, signup);

// POST /api/auth/login
router.post('/login', loginValidation, login);

export default router;
