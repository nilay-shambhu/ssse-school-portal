import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import SchoolLogo from './SchoolLogo';
import { SCHOOL_CONFIG } from '../data/schoolConfig';

const NAV_DROPDOWNS = [
  {
    label: 'Students',
    items: [
      { label: 'Student Services & Records', to: '/student-services' },
      { label: 'Duplicate Marksheet / LC Request', to: '/student-services?tab=requisition' },
      { label: 'Leave & Downloadable Forms', to: '/student-services?tab=forms' },
    ],
  },
  {
    label: 'Timetable',
    items: [
      { label: 'Class Timetable (Std 1–12)', to: '/timetable?tab=class' },
      { label: 'Examination Timetable', to: '/timetable?tab=exams' },
      { label: 'Weekly Practice Tests', to: '/timetable?tab=tests' },
      { label: 'Parents Meetings (PTM)', to: '/timetable?tab=ptm' },
    ],
  },
  {
    label: 'Results',
    items: [
      { label: 'Student Results Portal', to: '/results' },
      { label: 'Examination Guidelines', to: '/results#guidelines' },
    ],
  },
  {
    label: 'Admission',
    items: [
      { label: 'Online Admission Form', to: '/admissions/apply' },
      { label: 'Requirements & Guidelines', to: '/admissions/guidelines' },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-primary-green/15 shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-surface-container-high px-4 py-1.5 text-xs text-on-surface-variant lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-primary-green" />
            <span className="font-medium">
              Admissions Open {SCHOOL_CONFIG.academicSession.value} | {SCHOOL_CONFIG.affiliation.label}
            </span>
          </div>
          <span className="font-semibold text-secondary">
            Campus Helpline: {SCHOOL_CONFIG.contact.phone}
          </span>
        </div>
      </div>

      {/* Main Glassmorphic Navigation */}
      <div
        className="px-4 lg:px-12"
        style={{
          background: 'rgba(248, 248, 242, 0.85)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4">
          <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
            <SchoolLogo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive ? 'text-primary' : 'text-charcoal/80 hover:text-primary'
                }`
              }
            >
              Home
            </NavLink>

            {NAV_DROPDOWNS.map((group) => (
              <div key={group.label} className="group relative py-2">
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm font-semibold text-charcoal/80 transition-colors group-hover:text-primary"
                >
                  <span>{group.label}</span>
                  <span className="material-symbols-outlined text-[16px]">expand_more</span>
                </button>
                <div className="invisible absolute left-0 top-full z-50 w-64 rounded-xl border border-primary-green/15 bg-white py-2 opacity-0 shadow-level-2 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  {group.items.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2.5 text-xs font-medium text-charcoal/85 transition-colors hover:bg-light-green hover:text-dark-green"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive ? 'text-primary' : 'text-charcoal/80 hover:text-primary'
                }`
              }
            >
              About Us
            </NavLink>

            <NavLink
              to="/events"
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive ? 'text-primary' : 'text-charcoal/80 hover:text-primary'
                }`
              }
            >
              Events
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive ? 'text-primary' : 'text-charcoal/80 hover:text-primary'
                }`
              }
            >
              Contact Us
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/admissions/apply" className="btn-primary hidden sm:inline-flex">
              Apply for Admission
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="rounded-lg border border-primary-green/20 bg-white p-2 text-dark-green lg:hidden"
            >
              <span className="material-symbols-outlined">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-primary-green/15 bg-cream px-5 py-5 lg:hidden">
          <div className="space-y-4">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-semibold text-charcoal"
            >
              Home
            </Link>
            {NAV_DROPDOWNS.map((group) => (
              <div key={group.label} className="space-y-1.5 border-t border-outline-variant/40 pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-tree-brown">
                  {group.label}
                </p>
                {group.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 pl-2 text-sm text-charcoal/85 hover:text-dark-green"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="space-y-2 border-t border-outline-variant/40 pt-3">
              <Link to="/about" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold">
                About Us
              </Link>
              <Link to="/events" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold">
                Events &amp; Campus Gallery
              </Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold">
                Contact Us
              </Link>
            </div>
            <Link
              to="/admissions/apply"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full"
            >
              Apply for Admission
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
