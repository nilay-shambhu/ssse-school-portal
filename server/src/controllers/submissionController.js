import crypto from 'crypto';
import Admission from '../models/Admission.js';
import StudentRequest from '../models/StudentRequest.js';
import { uploadBuffersToCloudinary } from '../middleware/upload.js';

function generateRef(prefix) {
  const year = new Date().getFullYear();
  const suffix = crypto.randomInt(1000, 9999);
  return `${prefix}-${year}-${suffix}`;
}

export async function createAdmission(req, res, next) {
  try {
    const {
      firstName,
      lastName,
      dob,
      gender,
      fatherName,
      motherName,
      guardianPhone,
      guardianEmail,
      address,
      applyingStandard,
      stream,
      previousSchool,
      session,
    } = req.body;

    if (!firstName || !lastName || !dob || !fatherName || !motherName || !guardianPhone || !guardianEmail || !address || !applyingStandard) {
      return res.status(400).json({ message: 'Please complete all required admission fields.' });
    }

    const documents = req.files?.length
      ? await uploadBuffersToCloudinary(req.files, 'ssse/admissions')
      : [];

    const applicationId = generateRef('ADM');
    const admission = await Admission.create({
      applicationId,
      session: session || '2025–26',
      applyingStandard,
      stream: stream || 'General',
      studentDetails: { firstName, lastName, dob, gender },
      parentDetails: { fatherName, motherName, guardianPhone, guardianEmail, address },
      previousSchool,
      documents,
    });

    res.status(201).json({
      success: true,
      applicationId: admission.applicationId,
      status: admission.status,
    });
  } catch (err) {
    next(err);
  }
}

export async function trackAdmission(req, res, next) {
  try {
    const admission = await Admission.findOne({ applicationId: req.params.applicationId })
      .select('applicationId applyingStandard stream status updatedAt -_id')
      .lean();

    if (!admission) {
      return res.status(404).json({ message: 'Application reference ID not found.' });
    }

    res.json(admission);
  } catch (err) {
    next(err);
  }
}

export async function createStudentRequest(req, res, next) {
  try {
    const {
      requestType,
      studentName,
      grOrMarksheetNo,
      standard,
      academicYear,
      guardianContact,
      email,
      reason,
    } = req.body;

    if (!requestType || !studentName || !grOrMarksheetNo || !standard || !academicYear || !guardianContact || !email || !reason) {
      return res.status(400).json({ message: 'Please complete all required request fields.' });
    }

    const documents = req.files?.length
      ? await uploadBuffersToCloudinary(req.files, 'ssse/student-requests')
      : [];

    const requestId = generateRef('REQ');
    const record = await StudentRequest.create({
      requestId,
      requestType,
      studentName,
      grOrMarksheetNo,
      standard,
      academicYear,
      guardianContact,
      email,
      reason,
      documents,
    });

    res.status(201).json({
      success: true,
      requestId: record.requestId,
      status: record.status,
      message: 'Request logged for office review. This tracking ID does not issue an official certificate.',
    });
  } catch (err) {
    next(err);
  }
}

export async function trackStudentRequest(req, res, next) {
  try {
    const record = await StudentRequest.findOne({ requestId: req.params.requestId })
      .select('requestId requestType standard status updatedAt -_id')
      .lean();

    if (!record) {
      return res.status(404).json({ message: 'Request tracking ID not found.' });
    }

    res.json(record);
  } catch (err) {
    next(err);
  }
}
