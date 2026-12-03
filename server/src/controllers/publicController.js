import Announcement from '../models/Announcement.js';
import ContactMessage from '../models/ContactMessage.js';
import Event from '../models/Event.js';
import Examination from '../models/Examination.js';
import Teacher from '../models/Teacher.js';
import Timetable from '../models/Timetable.js';

export async function getHomeData(_req, res, next) {
  try {
    const [announcements, events, teachers] = await Promise.all([
      Announcement.find({ status: 'Published' }).sort({ publishDate: -1 }).limit(5).lean(),
      Event.find({ status: 'Published' }).sort({ eventDate: -1 }).limit(3).lean(),
      Teacher.find({ isVisible: true }).limit(6).lean(),
    ]);
    res.json({ announcements, events, teachers });
  } catch (err) {
    next(err);
  }
}

export async function getTimetables(req, res, next) {
  try {
    const filter = {};
    if (req.query.standard) filter.standard = Number(req.query.standard);
    if (req.query.division) filter.division = req.query.division;
    const timetables = await Timetable.find(filter).sort({ standard: 1, division: 1 }).lean();
    res.json({ timetables });
  } catch (err) {
    next(err);
  }
}

export async function getExaminations(req, res, next) {
  try {
    const filter = {};
    if (req.query.standard) filter.standard = req.query.standard;
    const examinations = await Examination.find(filter).sort({ date: 1 }).lean();
    res.json(examinations);
  } catch (err) {
    next(err);
  }
}

export async function getEvents(req, res, next) {
  try {
    const filter = { status: 'Published' };
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    const events = await Event.find(filter).sort({ eventDate: -1 }).lean();
    res.json(events);
  } catch (err) {
    next(err);
  }
}

export async function getAnnouncements(_req, res, next) {
  try {
    const announcements = await Announcement.find({ status: 'Published' })
      .sort({ publishDate: -1 })
      .lean();
    res.json(announcements);
  } catch (err) {
    next(err);
  }
}

export async function createContactMessage(req, res, next) {
  try {
    const created = await ContactMessage.create(req.validatedBody);
    res.status(201).json({
      success: true,
      id: created._id,
      message: 'Your enquiry has been received by the school office.',
    });
  } catch (err) {
    next(err);
  }
}
