import { Router } from 'express';
import {
  announcementCrud,
  eventCrud,
  examinationCrud,
  getDashboard,
  listAdmissions,
  listStudentRequests,
  resultCrud,
  timetableCrud,
  updateAdmissionStatus,
  updateStudentRequestStatus,
} from '../controllers/adminController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { statusUpdateSchema, validateBody } from '../middleware/validate.js';

const router = Router();

const ALL_ADMIN_ROLES = [
  'Super Administrator',
  'School Administrator',
  'Admission Staff',
  'Teacher',
];
const OPERATIONS_ROLES = ['Super Administrator', 'School Administrator', 'Admission Staff'];
const ACADEMIC_ROLES = ['Super Administrator', 'School Administrator', 'Teacher'];

router.use(requireAuth);

router.get('/dashboard', requireRole(...ALL_ADMIN_ROLES), getDashboard);

router.get('/admissions', requireRole(...OPERATIONS_ROLES), listAdmissions);
router.patch(
  '/admissions/:id',
  requireRole(...OPERATIONS_ROLES),
  validateBody(statusUpdateSchema),
  updateAdmissionStatus
);

router.get('/student-requests', requireRole(...OPERATIONS_ROLES), listStudentRequests);
router.patch(
  '/student-requests/:id',
  requireRole(...OPERATIONS_ROLES),
  validateBody(statusUpdateSchema),
  updateStudentRequestStatus
);

function mountCrud(path, crud, roles) {
  router.post(path, requireRole(...roles), crud.create);
  router.patch(`${path}/:id`, requireRole(...roles), crud.update);
  router.delete(`${path}/:id`, requireRole(...roles), crud.remove);
}

mountCrud('/announcements', announcementCrud, ['Super Administrator', 'School Administrator']);
mountCrud('/events', eventCrud, ['Super Administrator', 'School Administrator']);
mountCrud('/timetables', timetableCrud, ACADEMIC_ROLES);
mountCrud('/examinations', examinationCrud, ACADEMIC_ROLES);
mountCrud('/results', resultCrud, ['Super Administrator', 'School Administrator']);

export default router;
