import { useState } from 'react';
import FileDropzone from '../components/FileDropzone';
import Modal from '../components/Modal';
import { submitAdmissionApplication } from '../services/api';

const STEPS = [
  'Student Identification',
  'Parent / Guardian Particulars',
  'Program & Academic History',
  'Verification Documents',
  'Declaration & Submit',
];

export default function OnlineAdmissionPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: 'Prefer not to specify',
    fatherName: '',
    motherName: '',
    guardianPhone: '',
    guardianEmail: '',
    address: '',
    applyingStandard: 'Std. 1',
    stream: 'General',
    previousSchool: '',
    consent: false,
  });
  const [documents, setDocuments] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [error, setError] = useState('');

  const validateStep = (currentStep) => {
    if (currentStep === 0) {
      if (!form.firstName.trim()) return 'Student First Name is required.';
      if (!form.lastName.trim()) return 'Student Last Name is required.';
      if (!form.dob) return 'Date of Birth is required.';
    }
    if (currentStep === 1) {
      if (!form.fatherName.trim()) return "Father's Full Name is required.";
      if (!form.motherName.trim()) return "Mother's Full Name is required.";
      if (!form.guardianPhone.trim()) return 'Primary Contact Mobile is required.';
      if (!form.guardianEmail.trim()) return 'Parent Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.guardianEmail.trim())) {
        return 'Please enter a valid Parent Email address.';
      }
      if (!form.address.trim()) return 'Residential Address is required.';
    }
    if (currentStep === 2) {
      if (!form.applyingStandard) return 'Applying Standard is required.';
    }
    return '';
  };

  const handleContinue = () => {
    const validationError = validateStep(step);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setStep((s) => s + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    for (let i = 0; i <= 2; i += 1) {
      const validationError = validateStep(i);
      if (validationError) {
        setStep(i);
        setError(validationError);
        return;
      }
    }
    if (!form.consent) {
      setError('Please confirm the declaration checkbox before submitting.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([k, v]) => payload.append(k, v));
      documents.forEach((d) => payload.append('documents', d));
      const res = await submitAdmissionApplication(payload);
      setSubmitted(true);
      setSubmittedRef(res);
    } catch (err) {
      setError(err.message || 'Unable to submit admission application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 lg:px-12">
      <div className="mb-8 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
          Admissions
        </span>
        <h1 className="font-display text-3xl font-semibold text-dark-green sm:text-4xl">
          Online Admission Application
        </h1>
        <p className="text-sm text-on-surface-variant">
          Complete all 5 steps below. Fields marked with <span className="text-red-600">*</span> are
          compulsory. In line with identity data minimization, full Aadhaar numbers are not required online.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {STEPS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              if (idx <= step) {
                setError('');
                setStep(idx);
              }
            }}
            className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
              idx === step
                ? 'border-dark-green bg-dark-green text-white'
                : idx < step
                ? 'border-primary-green/30 bg-light-green text-dark-green'
                : 'border-outline-variant/40 bg-white text-outline'
            }`}
          >
            <span className="block text-[10px] opacity-80">Step {idx + 1}</span>
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="card-surface space-y-6 p-6 sm:p-8">
        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {error}
          </div>
        )}

        {step === 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Student First Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                className="input-field"
                value={form.firstName}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, firstName: e.target.value });
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Student Last Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                className="input-field"
                value={form.lastName}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, lastName: e.target.value });
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Date of Birth <span className="text-red-600">*</span>
              </label>
              <input
                type="date"
                required
                className="input-field"
                value={form.dob}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, dob: e.target.value });
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">Gender</label>
              <select
                className="input-field"
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option>Female</option>
                <option>Male</option>
                <option>Prefer not to specify</option>
              </select>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Father&apos;s Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                className="input-field"
                value={form.fatherName}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, fatherName: e.target.value });
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Mother&apos;s Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                className="input-field"
                value={form.motherName}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, motherName: e.target.value });
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Primary Contact Mobile <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                required
                className="input-field"
                value={form.guardianPhone}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, guardianPhone: e.target.value });
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Parent Email <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                required
                className="input-field"
                value={form.guardianEmail}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, guardianEmail: e.target.value });
                }}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Residential Address <span className="text-red-600">*</span>
              </label>
              <textarea
                rows={2}
                required
                className="input-field"
                value={form.address}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, address: e.target.value });
                }}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Applying Standard <span className="text-red-600">*</span>
              </label>
              <select
                className="input-field"
                value={form.applyingStandard}
                onChange={(e) => setForm({ ...form, applyingStandard: e.target.value })}
              >
                {Array.from({ length: 12 }, (_, i) => `Std. ${i + 1}`).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Stream (Std 11â€“12)
              </label>
              <select
                className="input-field"
                value={form.stream}
                onChange={(e) => setForm({ ...form, stream: e.target.value })}
              >
                <option>General</option>
                <option>Science</option>
                <option>Commerce</option>
                <option>Humanities</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase">
                Previous School Attended (if applicable)
              </label>
              <input
                type="text"
                className="input-field"
                value={form.previousSchool}
                onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <FileDropzone
              label="Upload Birth Certificate, Previous Report Card & Address Proof"
              multiple
              files={documents}
              onChange={setDocuments}
              helperText="PDF, JPG, JPEG, or PNG â€” Max 5 MB per file. Do not upload unmasked Aadhaar."
            />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="rounded-xl bg-light-green p-4 text-sm text-charcoal">
              <p className="font-semibold text-dark-green">Application Summary</p>
              <p className="mt-1">
                Applicant: {form.firstName} {form.lastName} â€¢ Applying for {form.applyingStandard} ({form.stream})
              </p>
              <p className="mt-1 text-xs text-on-surface-variant">
                Documents attached: {documents.length} file(s)
              </p>
            </div>
            <label className="flex items-start gap-2.5 text-sm text-on-surface-variant">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, consent: e.target.checked });
                }}
                className="mt-1 h-4 w-4 rounded border-dark-green text-primary-green"
              />
              <span>
                I confirm that the particulars provided are accurate and understand that admission
                is subject to document verification and seat availability.
              </span>
            </label>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-outline-variant/40 pt-4">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => {
              setError('');
              setStep((s) => s - 1);
            }}
            className="btn-secondary"
          >
            Previous
          </button>
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={handleContinue} className="btn-primary">
              Continue
            </button>
          ) : (
            {submitted ? (
              <div className="flex items-center gap-3">
                <button type="button" disabled className="btn-primary opacity-75">
                  Application Submitted
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmittedRef(null);
                    setError('');
                    setForm({
                      firstName: '',
                      lastName: '',
                      dob: '',
                      gender: 'Prefer not to specify',
                      fatherName: '',
                      motherName: '',
                      guardianPhone: '',
                      guardianEmail: '',
                      address: '',
                      applyingStandard: 'Std. 1',
                      stream: 'General',
                      previousSchool: '',
                      consent: false,
                    });
                    setDocuments([]);
                    setStep(0);
                  }}
                  className="btn-secondary"
                >
                  New Application
                </button>
              </div>
            ) : (
              <button type="submit" disabled={!form.consent || submitting} className="btn-primary">
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          )}
        </div>
      </form>

      <Modal
        isOpen={Boolean(submittedRef)}
        onClose={() => setSubmittedRef(null)}
        title="Admission Application Received"
      >
        {submittedRef && (
          <div className="space-y-4 text-sm text-on-surface-variant">
            <div className="rounded-xl bg-light-green p-4 text-center">
              <p className="text-xs font-semibold uppercase text-dark-green">Application Reference ID</p>
              <p className="mt-1 font-display text-2xl font-bold text-dark-green">
                {submittedRef.applicationId}
              </p>
            </div>
            <p>
              Thank you for applying to Sanskar Samruddhi School of Excellence. Our admissions desk
              will review your application and contact you with next steps.
            </p>
            <button type="button" onClick={() => setSubmittedRef(null)} className="btn-primary w-full">
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}