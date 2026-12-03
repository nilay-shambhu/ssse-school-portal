import { useState } from 'react';
import PlaceholderNotice from '../components/PlaceholderNotice';
import Toast from '../components/Toast';
import { SCHOOL_CONFIG } from '../data/schoolConfig';
import { submitContactEnquiry } from '../services/api';

export default function ContactPage() {
  const [form, setForm] = useState({
    senderName: '',
    email: '',
    phone: '',
    inquiryType: 'Admissions Enquiry',
    standardOfInterest: 'Std. 1',
    preferredResponseMode: 'Email',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await submitContactEnquiry(form);
      setToast(res.message || 'Thank you! Your enquiry has been submitted.');
      setForm({
        senderName: '',
        email: '',
        phone: '',
        inquiryType: 'Admissions Enquiry',
        standardOfInterest: 'Std. 1',
        preferredResponseMode: 'Email',
        subject: '',
        message: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-12 lg:px-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
            Reach Out
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-dark-green sm:text-4xl">
            Connect With Our Campus
          </h1>
        </div>
        <PlaceholderNotice text="Contact & Address Placeholders — Confirm Before Launch" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Directory Cards */}
        <div className="space-y-4 lg:col-span-5">
          <div className="card-surface space-y-3 p-6">
            <h2 className="font-display text-xl font-semibold text-dark-green">
              Campus Directory &amp; Timings
            </h2>
            <p className="text-sm text-on-surface-variant">
              <strong>Address:</strong> {SCHOOL_CONFIG.contact.address}
            </p>
            <p className="text-sm text-on-surface-variant">
              <strong>Helpline:</strong> {SCHOOL_CONFIG.contact.phone}
            </p>
            <p className="text-sm text-on-surface-variant">
              <strong>Admissions Email:</strong> {SCHOOL_CONFIG.contact.admissionsEmail}
            </p>
            <p className="text-sm text-on-surface-variant">
              <strong>Office Hours:</strong> {SCHOOL_CONFIG.contact.officeHours}
            </p>
          </div>

          <div className="card-surface space-y-2 bg-light-green/60 p-6 text-sm text-on-surface-variant">
            <h3 className="font-display text-lg font-semibold text-dark-green">
              Campus Location &amp; Commuting
            </h3>
            <p>
              Verified campus map coordinates and school bus route stops will be embedded once
              confirmed with the school transport office.
            </p>
          </div>
        </div>

        {/* Enquiry Form */}
        <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-dark-green">
            Submit an Institutional Enquiry
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">Your Name</label>
              <input
                type="text"
                required
                className="input-field"
                value={form.senderName}
                onChange={(e) => setForm({ ...form, senderName: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">Email</label>
              <input
                type="email"
                required
                className="input-field"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">Phone</label>
              <input
                type="tel"
                required
                className="input-field"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">Enquiry Type</label>
              <select
                className="input-field"
                value={form.inquiryType}
                onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
              >
                <option>Admissions Enquiry</option>
                <option>Student Services</option>
                <option>Academic / Timetable</option>
                <option>General Feedback</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase">Subject</label>
              <input
                type="text"
                required
                className="input-field"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase">Message</label>
              <textarea
                rows={4}
                required
                className="input-field"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? 'Sending...' : 'Send Enquiry'}
          </button>
        </form>
      </div>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}
