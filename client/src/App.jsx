import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import StudentServicesPage from './pages/StudentServicesPage';
import TimetablePage from './pages/TimetablePage';
import ResultsPortalPage from './pages/ResultsPortalPage';
import OnlineAdmissionPage from './pages/OnlineAdmissionPage';
import AdmissionGuidelinesPage from './pages/AdmissionGuidelinesPage';
import AboutPage from './pages/AboutPage';
import EventsGalleryPage from './pages/EventsGalleryPage';
import ContactPage from './pages/ContactPage';

import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminDeskPage from './pages/AdminDeskPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website (9 Approved Designs) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/student-services" element={<StudentServicesPage />} />
          <Route path="/timetable" element={<TimetablePage />} />
          <Route path="/results" element={<ResultsPortalPage />} />
          <Route path="/admissions/apply" element={<OnlineAdmissionPage />} />
          <Route path="/admissions/guidelines" element={<AdmissionGuidelinesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events" element={<EventsGalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Admin Portal (3 Approved Designs) */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="desk" element={<AdminDeskPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
