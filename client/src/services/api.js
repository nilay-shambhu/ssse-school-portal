import axios from 'axios';
import {
  MOCK_ADMIN_APPLICATIONS,
  MOCK_ADMIN_REQUESTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_EVENTS,
  MOCK_EXAMINATIONS,
  MOCK_PTM_SCHEDULE,
  MOCK_TIMETABLES,
  MOCK_WEEKLY_TESTS,
} from '../data/mockData';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
  timeout: 10000,
});

function formatDate(val) {
  if (!val) return '';
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? String(val) : d.toLocaleDateString('en-IN');
}

function normalizeAdmission(app) {
  if (!app.studentDetails) return app;
  return {
    id: app.applicationId || app._id,
    _id: app._id,
    studentName: `${app.studentDetails.firstName} ${app.studentDetails.lastName}`.trim(),
    applyingStandard: app.applyingStandard,
    stream: app.stream || 'General',
    guardianName: app.parentDetails?.fatherName || app.parentDetails?.motherName || '',
    guardianPhone: app.parentDetails?.guardianPhone || '',
    previousSchool: app.previousSchool || '',
    submittedAt: formatDate(app.createdAt),
    status: app.status,
    documents: (app.documents || []).map((d) => ({
      name: d.originalName || d.name,
      url: d.url,
      verified: true,
    })),
    remarks: app.adminRemarks ?? app.remarks ?? '',
  };
}

function normalizeRequest(req) {
  return {
    id: req.requestId || req._id,
    _id: req._id,
    requestType: req.requestType,
    studentName: req.studentName,
    grNumber: req.grOrMarksheetNo || req.grNumber,
    standard: req.standard,
    academicYear: req.academicYear,
    status: req.status,
    reason: req.reason,
    documents: (req.documents || []).map((d) => ({
      name: d.originalName || d.name,
      url: d.url,
      verified: true,
    })),
    remarks: req.adminRemarks ?? req.remarks ?? '',
  };
}

// Public Data Fetchers (fallback to preview mock data until backend is populated)
export async function fetchHomeData() {
  try {
    const { data } = await api.get('/public/home');
    return {
      announcements: (data.announcements?.length ? data.announcements : MOCK_ANNOUNCEMENTS).map(
        (a) => ({
          ...a,
          id: a.id || a._id,
          date: a.date || formatDate(a.publishDate),
        })
      ),
      events: (data.events?.length ? data.events : MOCK_EVENTS.slice(0, 3)).map((e) => ({
        ...e,
        id: e.id || e._id,
        date: e.date || formatDate(e.eventDate),
      })),
    };
  } catch {
    return {
      announcements: MOCK_ANNOUNCEMENTS,
      events: MOCK_EVENTS.slice(0, 3),
    };
  }
}

export async function fetchTimetableData() {
  try {
    const [ttRes, exRes] = await Promise.all([api.get('/timetables'), api.get('/examinations')]);
    const rawTimetables = ttRes.data?.timetables || [];
    let classTimetables = MOCK_TIMETABLES;

    if (rawTimetables.length > 0) {
      classTimetables = {};
      for (const tt of rawTimetables) {
        const key = `${tt.wing} (Std ${tt.standard}-${tt.division})`;
        classTimetables[key] = (tt.scheduleMatrix || []).map((row) => ({
          day: row.day,
          periods: (row.periods || []).map((p) => p.subject),
        }));
      }
    }

    const rawExams = Array.isArray(exRes.data) && exRes.data.length > 0 ? exRes.data : MOCK_EXAMINATIONS;
    const examinations = rawExams.map((ex) => ({
      ...ex,
      id: ex.id || ex._id,
      subject: ex.subject || (ex.subjectCode ? `${ex.subjectName} (${ex.subjectCode})` : ex.subjectName),
      date: ex.date && !String(ex.date).includes('Placeholder') ? formatDate(ex.date) : ex.date,
    }));

    return {
      classTimetables,
      examinations,
      weeklyTests: MOCK_WEEKLY_TESTS,
      ptmSchedule: MOCK_PTM_SCHEDULE,
    };
  } catch {
    return {
      classTimetables: MOCK_TIMETABLES,
      examinations: MOCK_EXAMINATIONS,
      weeklyTests: MOCK_WEEKLY_TESTS,
      ptmSchedule: MOCK_PTM_SCHEDULE,
    };
  }
}

export async function fetchEventsData() {
  try {
    const { data } = await api.get('/events');
    if (!Array.isArray(data) || data.length === 0) return MOCK_EVENTS;
    return data.map((e) => ({
      ...e,
      id: e.id || e._id,
      date: e.date || formatDate(e.eventDate),
    }));
  } catch {
    return MOCK_EVENTS;
  }
}

// Public Form Submissions
export async function submitStudentRequest(formData) {
  try {
    const { data } = await api.post('/student-requests', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  } catch (err) {
    if (err.response) {
      throw new Error(err.response.data?.message || 'Unable to submit request.');
    }
    const trackingId = `REQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      success: true,
      previewMode: true,
      requestId: trackingId,
      message: 'Preview mode: Request logged locally. Connect backend for persistence.',
    };
  }
}

export async function submitAdmissionApplication(formData) {
  try {
    const { data } = await api.post('/admissions', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  } catch (err) {
    if (err.response) {
      throw new Error(err.response.data?.message || 'Unable to submit application.');
    }
    const applicationId = `ADM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      success: true,
      previewMode: true,
      applicationId,
      message: 'Preview mode: Application recorded locally. Connect backend for persistence.',
    };
  }
}

export async function submitContactEnquiry(payload) {
  try {
    const { data } = await api.post('/contact', payload);
    return data;
  } catch (err) {
    if (err.response) {
      throw new Error(err.response.data?.message || 'Unable to send enquiry.');
    }
    return {
      success: true,
      previewMode: true,
      message: 'Preview mode: Enquiry recorded locally. Connect backend for persistence.',
    };
  }
}

// Private Student Results Portal
export async function loginStudent({ studentId, password }) {
  try {
    const { data } = await api.post('/auth/student/login', { studentId, password });
    return data;
  } catch (err) {
    if (err.response?.status === 401) {
      throw new Error(err.response.data?.message || 'Invalid student credentials.');
    }
    throw new Error('Student authentication requires the backend server.');
  }
}

export async function fetchMyResults() {
  const { data } = await api.get('/results/my');
  return data;
}

export async function logoutUser() {
  try {
    await api.post('/auth/logout');
  } catch {
    // Clear client session state even if offline
  }
  sessionStorage.removeItem('ssse_admin_session');
  sessionStorage.removeItem('ssse_student_session');
}

// Admin Portal Endpoints
export async function loginAdmin({ identifier, password, academicWing }) {
  try {
    const { data } = await api.post('/auth/admin/login', {
      identifier,
      password,
      academicWing,
    });
    const normalizedAdmin = {
      ...data.admin,
      name: data.admin.fullName || data.admin.name,
    };
    sessionStorage.setItem('ssse_admin_session', JSON.stringify(normalizedAdmin));
    return { admin: normalizedAdmin };
  } catch (err) {
    if (err.response?.status === 401 || err.response?.status === 403) {
      throw new Error(err.response.data?.message || 'Invalid staff credentials.');
    }
    if (!identifier?.trim() || !password?.trim()) {
      throw new Error('Please enter both your staff ID/email and password.');
    }
    const previewAdmin = {
      name: 'Academic Administrator (Preview)',
      identifier: identifier.trim(),
      role: 'School Administrator',
      academicWing: academicWing || 'All Wings',
      previewMode: true,
    };
    sessionStorage.setItem('ssse_admin_session', JSON.stringify(previewAdmin));
    return { admin: previewAdmin };
  }
}

export async function fetchAdminDashboard() {
  try {
    const { data } = await api.get('/admin/dashboard');
    return {
      kpis: data.kpis,
      recentApplications: (data.recentApplications || []).map(normalizeAdmission),
      pendingRequests: (data.pendingRequests || []).map(normalizeRequest),
    };
  } catch {
    return {
      kpis: {
        totalStudents: '1,240 (Placeholder)',
        intakeDemand: 348,
        pendingReview: MOCK_ADMIN_APPLICATIONS.filter((a) => a.status !== 'Approved').length,
        studentServices: MOCK_ADMIN_REQUESTS.filter((r) => r.status !== 'Approved').length,
        approvedSeats: 268,
        facultyCount: '65 (Placeholder)',
      },
      recentApplications: MOCK_ADMIN_APPLICATIONS,
      pendingRequests: MOCK_ADMIN_REQUESTS,
    };
  }
}

export async function fetchAdminDeskData() {
  try {
    const [appsRes, reqsRes] = await Promise.all([
      api.get('/admin/admissions'),
      api.get('/admin/student-requests'),
    ]);
    return {
      applications: (appsRes.data || []).map(normalizeAdmission),
      requests: (reqsRes.data || []).map(normalizeRequest),
    };
  } catch {
    return {
      applications: MOCK_ADMIN_APPLICATIONS,
      requests: MOCK_ADMIN_REQUESTS,
    };
  }
}

export async function updateAdminItemStatus(type, id, payload) {
  try {
    const endpoint =
      type === 'application' ? `/admin/admissions/${id}` : `/admin/student-requests/${id}`;
    const { data } = await api.patch(endpoint, payload);
    return data;
  } catch {
    return { success: true, previewMode: true, id, ...payload };
  }
}

export default api;
