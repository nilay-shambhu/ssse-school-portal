import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import SchoolLogo from '../components/SchoolLogo';
import { loginAdmin } from '../services/api';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [academicWing, setAcademicWing] = useState('All Wings');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoverySent, setRecoverySent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginAdmin({ identifier, password, academicWing });
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-cream lg:grid-cols-12">
      {/* Left Brand Panel */}
      <div className="flex flex-col justify-between bg-dark-green p-8 text-white lg:col-span-5 lg:p-12">
        <div className="space-y-6">
          <SchoolLogo size="md" dark />
          <div className="space-y-3 pt-6">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Authorised Staff Access
            </span>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">
              Institutional Administrative Console
            </h1>
            <p className="text-sm leading-relaxed text-white/85">
              Access admissions dossiers, student service requisitions, and academic operations
              according to your assigned institutional role.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-white/20 bg-white/10 p-4 text-xs text-white/90">
          <p className="font-semibold">Role-Based Access Notice</p>
          <p className="mt-1">
            Permissions are enforced server-side across Super Administrator, School Administrator,
            Admission Staff, and Teacher roles (exact role matrix confirmed with the school).
          </p>
          <Link to="/" className="mt-3 inline-flex items-center gap-1 font-semibold underline">
            ← Return to Public Website
          </Link>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="flex items-center justify-center p-6 lg:col-span-7 lg:p-12">
        <form onSubmit={handleSubmit} className="card-surface w-full max-w-md space-y-5 p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-dark-green">
              Administrator Sign In
            </h2>
            <p className="mt-1 text-xs text-on-surface-variant">
              Enter your assigned staff credentials to continue.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-error/30 bg-error-container p-3 text-xs font-medium text-on-error-container">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
              Academic Wing
            </label>
            <select
              className="input-field"
              value={academicWing}
              onChange={(e) => setAcademicWing(e.target.value)}
            >
              <option>All Wings</option>
              <option>Primary Wing (Std 1–5)</option>
              <option>Secondary Wing (Std 6–10)</option>
              <option>Higher Secondary Wing (Std 11–12)</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
              Staff Email or ID
            </label>
            <input
              type="text"
              required
              autoComplete="username"
              placeholder="Enter staff email or ID"
              className="input-field"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Enter administrative password"
                className="input-field pr-11"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
                aria-label="Toggle password visibility"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => {
                setRecoverySent(false);
                setRecoveryOpen(true);
              }}
              className="text-xs font-semibold text-tree-brown hover:underline"
            >
              Forgot Password / Credential Recovery?
            </button>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Signing In...' : 'Sign In to Console'}
          </button>
        </form>
      </div>

      <Modal
        isOpen={recoveryOpen}
        onClose={() => setRecoveryOpen(false)}
        title="Staff Credential Recovery"
      >
        {!recoverySent ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRecoverySent(true);
            }}
            className="space-y-4 text-sm"
          >
            <p className="text-on-surface-variant">
              Enter your registered institutional email to log a password reset request with the
              Super Administrator.
            </p>
            <input
              type="email"
              required
              placeholder="staff@school.edu.in"
              className="input-field"
              value={recoveryEmail}
              onChange={(e) => setRecoveryEmail(e.target.value)}
            />
            <button type="submit" className="btn-primary w-full">
              Request Credential Reset
            </button>
          </form>
        ) : (
          <div className="space-y-4 text-sm text-on-surface-variant">
            <p>
              Recovery request noted for <strong>{recoveryEmail}</strong>. Please coordinate with
              the school Super Administrator to complete verification.
            </p>
            <button type="button" onClick={() => setRecoveryOpen(false)} className="btn-primary w-full">
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
