import { Router } from 'express';
import { adminLogin, getMe, logout, studentLogin } from '../controllers/authController.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { adminLoginSchema, studentLoginSchema, validateBody } from '../middleware/validate.js';

const router = Router();

router.post('/admin/login', authLimiter, validateBody(adminLoginSchema), adminLogin);
router.post('/student/login', authLimiter, validateBody(studentLoginSchema), studentLogin);
router.post('/logout', logout);
router.get('/me', getMe);

export default router;
