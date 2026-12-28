import { Router } from 'express';
import { body } from 'express-validator';
import { login, logout, me, register } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const emailRule = () =>
  body('email').isString().bail().trim().toLowerCase().isEmail().withMessage('כתובת האימייל אינה תקינה');

const registerRules = [
  body('name', 'השם צריך להכיל 2 עד 50 תווים').isString().bail().trim().isLength({ min: 2, max: 50 }),
  emailRule(),
  body('password').isString().bail()
    .isLength({ min: 8 }).withMessage('הסיסמה צריכה להכיל לפחות 8 תווים')
    // bcrypt ignores everything after 72 bytes.
    .custom((value) => Buffer.byteLength(value) <= 72).withMessage('הסיסמה ארוכה מדי'),
];

const loginRules = [
  emailRule(),
  body('password', 'צריך להזין סיסמה').isString().bail().notEmpty(),
];

export const authRoutes = Router();

authRoutes.post('/register', validate(registerRules), register);
authRoutes.post('/login', validate(loginRules), login);
authRoutes.post('/logout', logout);
authRoutes.get('/me', requireAuth, me);
