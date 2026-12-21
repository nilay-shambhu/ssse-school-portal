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
import { v2 as cloudinary } from 'cloudinary';
import Admission from '../models/Admission.js';
import StudentRequest from '../models/StudentRequest.js';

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

router.get(
  '/submissions/:type/:id/documents/:docIndex/download',
  requireRole(...OPERATIONS_ROLES),
  async (req, res) => {
    try {
      const { type, id, docIndex } = req.params;
      const idx = Number(docIndex);

      const Model = type === 'request' ? StudentRequest : Admission;
      const record = await Model.findById(id).lean();
      if (!record) {
        return res.status(404).json({ success: false, message: 'Submission not found.' });
      }

      const doc = record.documents?.[idx];
      if (!doc || (!doc.publicId && !doc.url)) {
        return res.status(404).json({ success: false, message: 'Document not found.' });
      }

      const mimeType = doc.mimeType || 'application/pdf';
      const rawName = doc.originalName || `document_${idx + 1}`;
      const safeName =
        mimeType === 'application/pdf' && !rawName.toLowerCase().endsWith('.pdf')
          ? `${rawName}.pdf`
          : rawName.replace(/["\r\n]/g, '_');

      const resourceType = mimeType === 'application/pdf' ? 'raw' : 'image';

      let downloadUrl = doc.url;
      if (doc.publicId) {
        const expiresAt = Math.floor(Date.now() / 1000) + 120;
        downloadUrl = cloudinary.utils.private_download_url(
          doc.publicId,
          resourceType === 'raw' ? '' : undefined,
          {
            resource_type: resourceType,
            type: 'upload',
            expires_at: expiresAt,
            attachment: true,
          }
        );
      }

      const upstream = await fetch(downloadUrl);
      if (!upstream.ok) {
        return res.status(upstream.status).json({
          success: false,
          message: `Upstream storage returned ${upstream.status}.`,
        });
      }

      const buffer = Buffer.from(await upstream.arrayBuffer());
      res.setHeader('Content-Type', mimeType);
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
      res.setHeader('Content-Length', buffer.length);
      return res.send(buffer);
    } catch (err) {
      console.error('Document download error:', err);
      return res.status(500).json({ success: false, message: 'Failed to download document.' });
    }
  }
);

export default router;
