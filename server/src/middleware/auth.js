import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import Student from '../models/Student.js';

function extractToken(req) {
  if (req.cookies?.ssse_token) return req.cookies.ssse_token;
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) return auth.slice(7);
  return null;
}

export async function requireAuth(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.type !== 'admin') {
      return res.status(403).json({ message: 'Staff authentication required.' });
    }

    const admin = await Admin.findById(decoded.id).lean();
    if (!admin || !admin.isActive) {
      return res.status(401).json({ message: 'Account is inactive or not found.' });
    }

    req.user = {
      id: admin._id.toString(),
      type: 'admin',
      role: admin.role,
      fullName: admin.fullName,
      email: admin.email,
      academicWing: admin.academicWing,
    };
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired authentication token.' });
  }
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || req.user.type !== 'admin') {
      return res.status(403).json({ message: 'Access denied.' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Insufficient role permissions for this action.' });
    }
    next();
  };
}

export async function requireStudentAuth(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ message: 'Student authentication required.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.type !== 'student') {
      return res.status(403).json({ message: 'Student credentials required.' });
    }

    const student = await Student.findById(decoded.id).lean();
    if (!student || !student.isActive) {
      return res.status(401).json({ message: 'Student account is inactive or not found.' });
    }

    req.user = {
      id: student._id.toString(),
      type: 'student',
      studentId: student.studentId,
      fullName: student.fullName,
      standard: student.standard,
      division: student.division,
    };
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired student session.' });
  }
}
