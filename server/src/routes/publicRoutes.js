import { Router } from 'express';
import {
  createContactMessage,
  getAnnouncements,
  getEvents,
  getExaminations,
  getHomeData,
  getTimetables,
} from '../controllers/publicController.js';
import { submissionLimiter } from '../middleware/rateLimiter.js';
import { contactSchema, validateBody } from '../middleware/validate.js';

const router = Router();

router.get('/public/home', getHomeData);
router.get('/timetables', getTimetables);
router.get('/examinations', getExaminations);
router.get('/events', getEvents);
router.get('/announcements', getAnnouncements);
router.post('/contact', submissionLimiter, validateBody(contactSchema), createContactMessage);

export default router;
