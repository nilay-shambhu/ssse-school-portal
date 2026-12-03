import { useEffect, useState } from 'react';
import { fetchMyResults, loginStudent, logoutUser } from '../services/api';

export default function ResultsPortalPage() {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState(null);

  // Ensure search engines do not index private student result views
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginStudent({ studentId: studentId.trim(), password });
      const results = await fetchMyResults();
      setResultData(results);
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setResultData(null);
    setPassword('');
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-12">
      <div className="mb-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-light-green px-3 py-1 text-xs font-semibold text-dark-green">
          <span className="material-symbols-outlined text-sm">lock</span>
          Private &amp; Authenticated Portal
        </span>
        <h1 className="font-display text-3xl font-semibold text-dark-green sm:text-4xl">
          Student Results Portal
        </h1>
        <p className="max-w-2xl text-sm text-on-surface-variant">
          Student examination records are strictly private. Sign in with your individual student
          credentials to view only your own published marksheet.
        </p>
      </div>

      {!resultData ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleLogin} className="card-surface space-y-5 p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-dark-green">
              Access Your Academic Results
            </h2>

            {error && (
              <div className="rounded-xl border border-error/30 bg-error-container p-3 text-xs font-medium text-on-error-container">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                Student ID / G.R. Number
              </label>
              <input
                type="text"
                required
                placeholder="e.g. SSSE/2025/1042"
                className="input-field"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase text-charcoal">
                Confidential Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your confidential password"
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

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Verifying...' : 'Sign In to View Results'}
            </button>
          </form>

          <div id="guidelines" className="space-y-4 lg:col-span-6">
            <div className="card-surface p-6">
              <h3 className="font-display text-xl font-semibold text-dark-green">
                Privacy &amp; Examination Protocols
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-on-surface-variant">
                <li>• Public lists of student marksheets are never displayed on this portal.</li>
                <li>• Only published examination results for the authenticated student are returned.</li>
                <li>• For password issuance or account assistance, please contact the school examination office directly.</li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card-surface flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-dark-green">
                {resultData.studentName}
              </h2>
              <p className="text-sm text-on-surface-variant">
                Student ID: {resultData.studentId} • Standard: {resultData.standard} ({resultData.division})
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => window.print()} className="btn-secondary py-2 text-xs">
                Print Marksheet
              </button>
              <button type="button" onClick={handleLogout} className="btn-tertiary text-xs">
                Sign Out
              </button>
            </div>
          </div>

          {(resultData.results || []).length === 0 ? (
            <div className="card-surface p-6 text-sm text-on-surface-variant">
              No published examination results are currently available for your account.
            </div>
          ) : (
            resultData.results.map((exam) => (
              <div key={exam._id} className="card-surface space-y-4 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/40 pb-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-dark-green">
                      {exam.examName}
                    </h3>
                    <p className="text-xs text-tree-brown">Academic Year: {exam.academicYear}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <span className="rounded-full bg-light-green px-3 py-1 text-dark-green">
                      {exam.percentage}% • Grade {exam.overallGrade}
                    </span>
                    <span className="rounded-full bg-surface-container-high px-3 py-1 text-charcoal">
                      {exam.status}
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-light-green text-xs font-bold uppercase text-dark-green">
                      <tr>
                        <th className="px-4 py-2.5">Subject</th>
                        <th className="px-4 py-2.5">Theory</th>
                        <th className="px-4 py-2.5">Internal</th>
                        <th className="px-4 py-2.5">Max Marks</th>
                        <th className="px-4 py-2.5">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/30">
                      {(exam.subjects || []).map((subj, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-medium">{subj.name}</td>
                          <td className="px-4 py-2.5">{subj.theoryMarks}</td>
                          <td className="px-4 py-2.5">{subj.internalMarks}</td>
                          <td className="px-4 py-2.5">{subj.maxMarks}</td>
                          <td className="px-4 py-2.5 font-semibold text-dark-green">{subj.grade || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
