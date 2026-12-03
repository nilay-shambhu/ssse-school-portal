import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import Student from '../models/Student.js';

function issueAuthCookie(res, payload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  res.cookie('ssse_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return token;
}

export async function adminLogin(req, res, next) {
  try {
    const { identifier, password, academicWing } = req.validatedBody;
    const normalized = identifier.toLowerCase();

    const admin = await Admin.findOne({
      $or: [{ email: normalized }, { staffId: identifier }],
    }).select('+passwordHash');

    if (!admin || !admin.isActive) {
      return res.status(401).json({ message: 'Invalid staff credentials.' });
    }

    const match = await bcrypt.compare(password, admin.passwordHash);
    if (!match) {
      return res.status(401).json({ message: 'Invalid staff credentials.' });
    }

    issueAuthCookie(res, {
      id: admin._id.toString(),
      type: 'admin',
      role: admin.role,
    });

    res.json({
      admin: {
        id: admin._id,
        staffId: admin.staffId,
        email: admin.email,
        fullName: admin.fullName,
        role: admin.role,
        academicWing: academicWing || admin.academicWing,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function studentLogin(req, res, next) {
  try {
    const { studentId, password } = req.validatedBody;

    const student = await Student.findOne({
      $or: [{ studentId }, { grNumber: studentId }],
    }).select('+passwordHash');

    if (!student || !student.isActive) {
      return res.status(401).json({ message: 'Invalid student credentials.' });
    }

    const match = await bcrypt.compare(password, student.passwordHash);
    if (!match) {
      return res.status(401).json({ message: 'Invalid student credentials.' });
    }

    issueAuthCookie(res, {
      id: student._id.toString(),
      type: 'student',
    });

    res.json({
      student: {
        id: student._id,
        studentId: student.studentId,
        fullName: student.fullName,
        standard: student.standard,
        division: student.division,
      },
    });
  } catch (err) {
    next(err);
  }
}

export function logout(_req, res) {
  res.clearCookie('ssse_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });
  res.json({ message: 'Signed out successfully.' });
}

export async function getMe(req, res) {
  const token =
    req.cookies?.ssse_token ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.slice(7)
      : null);

  if (!token) {
    return res.status(401).json({ message: 'Not authenticated.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.type === 'admin') {
      const admin = await Admin.findById(decoded.id).lean();
      if (!admin || !admin.isActive) return res.status(401).json({ message: 'Session invalid.' });
      return res.json({ type: 'admin', user: admin });
    }
    if (decoded.type === 'student') {
      const student = await Student.findById(decoded.id).lean();
      if (!student || !student.isActive) return res.status(401).json({ message: 'Session invalid.' });
      return res.json({ type: 'student', user: student });
    }
    return res.status(401).json({ message: 'Invalid session.' });
  } catch {
    return res.status(401).json({ message: 'Invalid or expired session.' });
  }
}
