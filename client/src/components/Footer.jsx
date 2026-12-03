import { Link } from 'react-router-dom';
import SchoolLogo from './SchoolLogo';
import { SCHOOL_CONFIG } from '../data/schoolConfig';

export default function Footer() {
  return (
    <footer className="border-t border-primary-green/15 bg-surface-container-low text-charcoal">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Motto */}
          <div className="space-y-4">
            <SchoolLogo size="md" />
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Fostering academic distinction, character cultivation, and joyful curiosity grounded in
              enduring Indian ethos and contemporary inquiry.
            </p>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-tree-brown hover:text-dark-green"
            >
              <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
              Staff &amp; Admin Portal
            </Link>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display text-lg font-semibold text-dark-green">Quick Links</h4>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li><Link to="/about" className="hover:text-primary">About Us &amp; Leadership</Link></li>
              <li><Link to="/admissions/guidelines" className="hover:text-primary">Admission Guidelines</Link></li>
              <li><Link to="/admissions/apply" className="hover:text-primary">Online Admission Form</Link></li>
              <li><Link to="/events" className="hover:text-primary">Events &amp; Campus Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact &amp; Directions</Link></li>
            </ul>
          </div>

          {/* Column 3: Student Services */}
          <div className="space-y-3">
            <h4 className="font-display text-lg font-semibold text-dark-green">Student Services</h4>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li><Link to="/student-services" className="hover:text-primary">Duplicate Marksheet / LC</Link></li>
              <li><Link to="/student-services?tab=forms" className="hover:text-primary">Downloadable Forms</Link></li>
              <li><Link to="/timetable?tab=class" className="hover:text-primary">Class Timetables</Link></li>
              <li><Link to="/timetable?tab=exams" className="hover:text-primary">Examination Schedule</Link></li>
              <li><Link to="/results" className="hover:text-primary">Student Results Portal</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Campus */}
          <div className="space-y-3">
            <h4 className="font-display text-lg font-semibold text-dark-green">
              Contact &amp; Campus
            </h4>
            <div className="space-y-2.5 text-sm text-on-surface-variant">
              <p className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[18px] text-primary">location_on</span>
                <span>{SCHOOL_CONFIG.contact.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">call</span>
                <span>{SCHOOL_CONFIG.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">mail</span>
                <span>{SCHOOL_CONFIG.contact.admissionsEmail}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">schedule</span>
                <span>{SCHOOL_CONFIG.contact.officeHours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-outline-variant/50 pt-6 text-xs text-on-surface-variant md:flex-row">
          <p>© {new Date().getFullYear()} {SCHOOL_CONFIG.name}. All Rights Reserved.</p>
          <p className="text-tree-brown">
            Note: Prototype contact, affiliation, and metric placeholders await school verification.
          </p>
        </div>
      </div>
    </footer>
  );
}
