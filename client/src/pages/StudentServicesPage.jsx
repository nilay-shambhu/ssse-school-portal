import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FileDropzone from '../components/FileDropzone';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import { MOCK_DOWNLOAD_FORMS } from '../data/mockData';
import { submitStudentRequest } from '../services/api';

const REQUEST_TYPES = [
  'Duplicate SSC Marksheet Request',
  'Duplicate HSC Marksheet Request',
  'Duplicate Leaving Certificate Request',
  'SSC/HSC School Leave Form',
  'General Leave Request',
];

export default function StudentServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'requisition';

  const [form, setForm] = useState({
    requestType: REQUEST_TYPES[0],
    studentName: '',
    grOrMarksheetNo: '',
    standard: 'Std. 10',
    academicYear: '2025–26',
    guardianContact: '',
    email: '',
    reason: '',
  });
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [toast, setToast] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([k, v]) => payload.append(k, v));
      files.forEach((file) => payload.append('documents', file));

      const res = await submitStudentRequest(payload);
      setConfirmation(res);
      setForm({
        requestType: REQUEST_TYPES[0],
        studentName: '',
        grOrMarksheetNo: '',
        standard: 'Std. 10',
        academicYear: '2025–26',
        guardianContact: '',
        email: '',
        reason: '',
      });
      setFiles([]);
    } catch {
      setToast('Unable to submit request right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-12">
      <div className="mb-8 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
          Student Portal
        </span>
        <h1 className="font-display text-3xl font-semibold text-dark-green sm:text-4xl">
          Student Services &amp; Records
        </h1>
        <p className="max-w-3xl text-sm text-on-surface-variant">
          Submit online requisitions for duplicate academic records, school leave requests, or
          download official administrative forms. Note: Submitting an online request logs a
          tracking ID for office review and does not itself constitute issuance of an official certificate.
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex flex-wrap gap-2 border-b border-outline-variant/40 pb-3">
        <button
          type="button"
          onClick={() => setSearchParams({ tab: 'requisition' })}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'requisition'
              ? 'bg-dark-green text-white'
              : 'bg-white text-charcoal hover:bg-light-green'
          }`}
        >
          Online Requisition &amp; Leave Form
        </button>
        <button
          type="button"
          onClick={() => setSearchParams({ tab: 'forms' })}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'forms'
              ? 'bg-dark-green text-white'
              : 'bg-white text-charcoal hover:bg-light-green'
          }`}
        >
          Downloadable Forms Repository
        </button>
      </div>

      {activeTab === 'requisition' ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6 sm:p-8 lg:col-span-8">
            <h2 className="font-display text-2xl font-semibold text-dark-green">
              Official Document &amp; Leave Requisition
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  Service / Request Type
                </label>
                <select
                  className="input-field"
                  value={form.requestType}
                  onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                >
                  {REQUEST_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  Student Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Sandeep Mehta"
                  className="input-field"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  G.R. / Seat / Marksheet No.
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GR-5524"
                  className="input-field"
                  value={form.grOrMarksheetNo}
                  onChange={(e) => setForm({ ...form, grOrMarksheetNo: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  Standard / Wing
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={form.standard}
                  onChange={(e) => setForm({ ...form, standard: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  Academic Year
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={form.academicYear}
                  onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  Parent / Guardian Mobile
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  className="input-field"
                  value={form.guardianContact}
                  onChange={(e) => setForm({ ...form, guardianContact: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="parent@example.com"
                  className="input-field"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                  Reason &amp; Supporting Details
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Briefly state the purpose of this request..."
                  className="input-field"
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <FileDropzone
                  label="Supporting Document (Optional — ID Proof / Medical Note)"
                  files={files}
                  onChange={setFiles}
                />
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? 'Submitting...' : 'Submit Requisition Request'}
            </button>
          </form>

          <aside className="space-y-4 lg:col-span-4">
            <div className="card-surface p-6">
              <h3 className="font-display text-xl font-semibold text-dark-green">
                Processing Guidelines
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-on-surface-variant">
                <li>• Duplicate certificate requests require verification against original school registers.</li>
                <li>• You will receive a unique tracking ID upon submission.</li>
                <li>• Original identity verification may be required at the school counter upon approval.</li>
              </ul>
            </div>
          </aside>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {MOCK_DOWNLOAD_FORMS.map((doc) => (
            <div key={doc.id} className="card-surface flex items-center justify-between gap-4 p-5">
              <div>
                <span className="rounded-full bg-light-green px-2.5 py-0.5 text-[11px] font-semibold text-dark-green">
                  {doc.category}
                </span>
                <h3 className="mt-2 font-body text-base font-bold text-charcoal">{doc.title}</h3>
                <p className="text-xs text-on-surface-variant">Format: {doc.format} (Placeholder)</p>
              </div>
              <button
                type="button"
                onClick={() => setToast(`"${doc.title}" PDF template will be linked from school office.`)}
                className="btn-secondary shrink-0 px-4 py-2 text-xs"
              >
                <span className="material-symbols-outlined text-base">download</span>
                Download
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={Boolean(confirmation)}
        onClose={() => setConfirmation(null)}
        title="Request Logged Successfully"
      >
        {confirmation && (
          <div className="space-y-4 text-sm text-on-surface-variant">
            <div className="rounded-xl bg-light-green p-4 text-center">
              <p className="text-xs font-semibold uppercase text-dark-green">Tracking Reference ID</p>
              <p className="mt-1 font-display text-2xl font-bold text-dark-green">
                {confirmation.requestId}
              </p>
            </div>
            <p>
              Your request has been logged for review by the school secretariat. Please retain your
              tracking ID for counter follow-up. Submitting this form does not itself issue an
              official certificate.
            </p>
            <button type="button" onClick={() => setConfirmation(null)} className="btn-primary w-full">
              Done
            </button>
          </div>
        )}
      </Modal>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}
