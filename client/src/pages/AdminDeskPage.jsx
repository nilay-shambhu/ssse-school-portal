import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Toast from '../components/Toast';
import { fetchAdminDeskData, updateAdminItemStatus } from '../services/api';

const STATUS_OPTIONS = ['Submitted', 'Under Review', 'Approved', 'Rejected', 'Completed'];

export default function AdminDeskPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'admissions';

  const [applications, setApplications] = useState([]);
  const [requests, setRequests] = useState([]);
  const [viewMode, setViewMode] = useState('split'); // 'split' | 'table'
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(null);
  const [remarksInput, setRemarksInput] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetchAdminDeskData().then((res) => {
      setApplications(res.applications || []);
      setRequests(res.requests || []);
      if (res.applications?.length) setSelectedId(res.applications[0].id);
    });
  }, []);

  const currentList = activeTab === 'admissions' ? applications : requests;
  const filteredList = currentList.filter((item) => {
    const matchesSearch =
      item.studentName.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selectedItem =
    filteredList.find((i) => i.id === selectedId) || filteredList[0] || null;

  const handleStatusUpdate = async (newStatus) => {
    if (!selectedItem) return;
    const itemType = activeTab === 'admissions' ? 'application' : 'request';
    await updateAdminItemStatus(itemType, selectedItem.id, {
      status: newStatus,
      adminRemarks: remarksInput || selectedItem.remarks,
    });

    if (activeTab === 'admissions') {
      setApplications((prev) =>
        prev.map((a) =>
          a.id === selectedItem.id
            ? { ...a, status: newStatus, remarks: remarksInput || a.remarks }
            : a
        )
      );
    } else {
      setRequests((prev) =>
        prev.map((r) =>
          r.id === selectedItem.id
            ? { ...r, status: newStatus, remarks: remarksInput || r.remarks }
            : r
        )
      );
    }
    setToast(`${selectedItem.id} updated to "${newStatus}".`);
  };

  const handleDownloadDocument = async (item, docIndex, doc) => {
    const token =
      localStorage.getItem('token') ||
      localStorage.getItem('adminToken') ||
      localStorage.getItem('ssse_admin_token') ||
      '';
    const type = activeTab === 'requests' || item.requestId ? 'request' : 'admission';
    const id = item._id || item.id;
    const apiBase = (import.meta.env.VITE_API_URL || 'https://ssse-server.onrender.com').replace(/\/$/, '');

    const res = await fetch(
      `${apiBase}/api/admin/submissions/${type}/${id}/documents/${docIndex}/download`,
      {
	credentials: 'include',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setToast(err.message || `Download failed (${res.status})`);
      return;
    }

    const blob = await res.blob();
    const contentType = res.headers.get('content-type') || blob.type || '';
    if (contentType.includes('text/html')) {
      setToast('Download returned HTML instead of a PDF. Check VITE_API_URL and backend route mounting.');
      return;
    }
    const fallbackName = doc.originalName || doc.name || `document_${docIndex + 1}`;
    const fileName =
      doc.mimeType === 'application/pdf' && !fallbackName.toLowerCase().endsWith('.pdf')
        ? `${fallbackName}.pdf`
        : fallbackName;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-dark-green sm:text-3xl">
            Admissions &amp; Student Requests Desk
          </h1>
          <p className="text-xs text-on-surface-variant">
            Review dossiers, verify documents, record committee notes, and update statuses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === 'split' ? 'bg-dark-green text-white' : 'bg-white text-charcoal'
            }`}
          >
            Split Detail View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === 'table' ? 'bg-dark-green text-white' : 'bg-white text-charcoal'
            }`}
          >
            Full Table View
          </button>
        </div>
      </div>

      {/* Tabs & Filters */}
      <div className="flex flex-col justify-between gap-4 border-b border-outline-variant/40 pb-4 md:flex-row md:items-center">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'admissions' })}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              activeTab === 'admissions' ? 'bg-dark-green text-white' : 'bg-white text-charcoal'
            }`}
          >
            Admission Applications ({applications.length})
          </button>
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'requests' })}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              activeTab === 'requests' ? 'bg-dark-green text-white' : 'bg-white text-charcoal'
            }`}
          >
            Student Services &amp; Requests ({requests.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search by ID or student name..."
            className="input-field w-56 py-2 text-xs"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="input-field w-40 py-2 text-xs"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {viewMode === 'table' ? (
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-light-green text-xs font-bold uppercase text-dark-green">
              <tr>
                <th className="px-4 py-3">Reference ID</th>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">Category / Standard</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {filteredList.map((item) => (
                <tr key={item.id} className="hover:bg-surface-container-low">
                  <td className="px-4 py-3 font-semibold text-tree-brown">{item.id}</td>
                  <td className="px-4 py-3 font-medium">{item.studentName}</td>
                  <td className="px-4 py-3 text-xs text-on-surface-variant">
                    {activeTab === 'admissions'
                      ? `${item.applyingStandard} (${item.stream})`
                      : item.requestType}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-light-green px-3 py-0.5 text-xs font-semibold text-dark-green">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setViewMode('split');
                      }}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Inspect Dossier
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Queue */}
          <div className="space-y-2.5 lg:col-span-5">
            {filteredList.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setRemarksInput(item.remarks || '');
                }}
                className={`card-surface w-full p-4 text-left transition-all ${
                  selectedItem?.id === item.id
                    ? 'border-2 border-primary-green bg-light-green/40'
                    : 'hover:bg-surface-container-low'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-tree-brown">{item.id}</span>
                  <span className="rounded-full bg-light-green px-2.5 py-0.5 font-semibold text-dark-green">
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-charcoal">{item.studentName}</p>
                <p className="text-xs text-on-surface-variant">
                  {activeTab === 'admissions'
                    ? `${item.applyingStandard} · ${item.stream}`
                    : item.requestType}
                </p>
              </button>
            ))}
          </div>

          {/* Right Dossier Inspector */}
          <div className="card-surface p-6 lg:col-span-7">
            {selectedItem ? (
              <div className="space-y-5">
                <div className="flex items-start justify-between border-b border-outline-variant/40 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase text-tree-brown">
                      Dossier {selectedItem.id}
                    </span>
                    <h2 className="font-display text-2xl font-semibold text-dark-green">
                      {selectedItem.studentName}
                    </h2>
                  </div>
                  <span className="rounded-full bg-light-green px-3 py-1 text-xs font-bold text-dark-green">
                    {selectedItem.status}
                  </span>
                </div>

                {activeTab === 'admissions' ? (
                  <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                    <p><strong>Standard:</strong> {selectedItem.applyingStandard}</p>
                    <p><strong>Stream:</strong> {selectedItem.stream}</p>
                    <p><strong>Guardian:</strong> {selectedItem.guardianName}</p>
                    <p><strong>Contact:</strong> {selectedItem.guardianPhone}</p>
                    <p className="sm:col-span-2"><strong>Previous School:</strong> {selectedItem.previousSchool}</p>
                  </div>
                ) : (
                  <div className="space-y-2 text-sm">
                    <p><strong>Request Type:</strong> {selectedItem.requestType}</p>
                    <p><strong>G.R. No.:</strong> {selectedItem.grNumber}</p>
                    <p><strong>Standard / Year:</strong> {selectedItem.standard} ({selectedItem.academicYear})</p>
                    <p><strong>Reason:</strong> {selectedItem.reason}</p>
                  </div>
                )}

                {selectedItem.documents && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase text-charcoal">
                      Document Audit Checklist
                    </h3>
                    <div className="space-y-1.5">
                      {selectedItem.documents.map((doc, docIndex) => (
                        <div
                          key={doc.publicId || doc.url || doc.name || docIndex}
                          className="flex items-center justify-between rounded-lg bg-surface-container-low px-3 py-2 text-xs"
                        >
                          <span>{doc.originalName || doc.name || `Document ${docIndex + 1}`}</span>
                          <div className="flex items-center gap-3">
                            {doc.url || doc.publicId ? (
                              <button
                                type="button"
                                onClick={() => handleDownloadDocument(selectedItem, docIndex, doc)}
                                className="font-semibold text-primary-green underline hover:text-dark-green"
                              >
                                Download
                              </button>
                            ) : (
                              <span className="text-[11px] text-outline">No file URL</span>
                            )}
                            <span className={doc.verified ? 'font-semibold text-dark-green' : 'text-tree-brown'}>
                              {doc.verified ? 'Verified' : 'Pending Check'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase text-charcoal">
                    Committee / Secretariat Remarks
                  </label>
                  <textarea
                    rows={2}
                    className="input-field"
                    placeholder="Record verification remarks..."
                    value={remarksInput}
                    onChange={(e) => setRemarksInput(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate('Under Review')}
                    className="btn-secondary py-2 text-xs"
                  >
                    Mark Under Review
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate('Approved')}
                    className="btn-primary py-2 text-xs"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate('Rejected')}
                    className="rounded-xl border border-error/40 px-4 py-2 text-xs font-semibold text-error hover:bg-error-container"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">Select an item to inspect its dossier.</p>
            )}
          </div>
        </div>
      )}

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}