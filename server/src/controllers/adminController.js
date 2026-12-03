import Admission from '../models/Admission.js';
import Announcement from '../models/Announcement.js';
import Event from '../models/Event.js';
import Examination from '../models/Examination.js';
import Result from '../models/Result.js';
import Student from '../models/Student.js';
import StudentRequest from '../models/StudentRequest.js';
import Teacher from '../models/Teacher.js';
import Timetable from '../models/Timetable.js';

export async function getDashboard(_req, res, next) {
  try {
    const [
      totalStudents,
      intakeDemand,
      pendingReview,
      studentServices,
      approvedSeats,
      facultyCount,
      recentApplications,
      pendingRequests,
    ] = await Promise.all([
      Student.countDocuments({ isActive: true }),
      Admission.countDocuments(),
      Admission.countDocuments({ status: { $in: ['Submitted', 'Under Review'] } }),
      StudentRequest.countDocuments({ status: { $in: ['Submitted', 'Under Review'] } }),
      Admission.countDocuments({ status: 'Approved' }),
      Teacher.countDocuments({ isVisible: true }),
      Admission.find().sort({ createdAt: -1 }).limit(5).lean(),
      StudentRequest.find({ status: { $in: ['Submitted', 'Under Review'] } })
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    res.json({
      kpis: {
        totalStudents,
        intakeDemand,
        pendingReview,
        studentServices,
        approvedSeats,
        facultyCount,
      },
      recentApplications,
      pendingRequests,
    });
  } catch (err) {
    next(err);
  }
}

export async function listAdmissions(req, res, next) {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const items = await Admission.find(filter).sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function updateAdmissionStatus(req, res, next) {
  try {
    const { status, adminRemarks } = req.validatedBody;
    const updated = await Admission.findOneAndUpdate(
      { $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { applicationId: req.params.id }] },
      { status, adminRemarks: adminRemarks ?? '', reviewedBy: req.user.id },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: 'Admission application not found.' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function listStudentRequests(req, res, next) {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const items = await StudentRequest.find(filter).sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function updateStudentRequestStatus(req, res, next) {
  try {
    const { status, adminRemarks } = req.validatedBody;
    const updated = await StudentRequest.findOneAndUpdate(
      { $or: [{ _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }, { requestId: req.params.id }] },
      { status, adminRemarks: adminRemarks ?? '', reviewedBy: req.user.id },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: 'Student request not found.' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export function createCrudHandlers(Model) {
  return {
    create: async (req, res, next) => {
      try {
        const doc = await Model.create(req.body);
        res.status(201).json(doc);
      } catch (err) {
        next(err);
      }
    },
    update: async (req, res, next) => {
      try {
        const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!doc) return res.status(404).json({ message: 'Record not found.' });
        res.json(doc);
      } catch (err) {
        next(err);
      }
    },
    remove: async (req, res, next) => {
      try {
        const doc = await Model.findByIdAndDelete(req.params.id);
        if (!doc) return res.status(404).json({ message: 'Record not found.' });
        res.json({ success: true });
      } catch (err) {
        next(err);
      }
    },
  };
}

export const announcementCrud = createCrudHandlers(Announcement);
export const eventCrud = createCrudHandlers(Event);
export const timetableCrud = createCrudHandlers(Timetable);
export const examinationCrud = createCrudHandlers(Examination);
export const resultCrud = createCrudHandlers(Result);
