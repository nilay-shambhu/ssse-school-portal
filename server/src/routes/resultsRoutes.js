import { Router } from 'express';
import { getMyResults } from '../controllers/resultsController.js';
import { requireStudentAuth } from '../middleware/auth.js';

const router = Router();

// Strictly private authenticated student results endpoint
router.get('/my', requireStudentAuth, getMyResults);

export default router;
