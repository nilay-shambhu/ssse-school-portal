import { Router } from 'express';
import {
  createAdmission,
  createStudentRequest,
  trackAdmission,
  trackStudentRequest,
} from '../controllers/submissionController.js';
import { submissionLimiter } from '../middleware/rateLimiter.js';
import { uploadDocuments } from '../middleware/upload.js';

const router = Router();

router.post('/admissions', submissionLimiter, uploadDocuments, createAdmission);
router.get('/admissions/track/:applicationId', trackAdmission);

router.post('/student-requests', submissionLimiter, uploadDocuments, createStudentRequest);
router.get('/student-requests/track/:requestId', trackStudentRequest);

export default router;
