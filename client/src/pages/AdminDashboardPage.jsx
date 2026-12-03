import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PlaceholderNotice from '../components/PlaceholderNotice';
import { fetchAdminDashboard } from '../services/api';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchAdminDashboard().then(setData);
  }, []);

  if (!data) {
    return <p className="text-sm text-on-surface-variant">Loading dashboard...</p>;
  }

  const kpiCards = [
    { label: 'Total Students', value: data.kpis.totalStudents, icon: 'groups' },
    { label: 'Intake Demand', value: data.kpis.intakeDemand, icon: 'trending_up' },
    { label: 'Pending Review', value: data.kpis.pendingReview, icon: 'pending_actions' },
    { label: 'Student Services', value: data.kpis.studentServices, icon: 'assignment' },
    { label: 'Approved Seats', value: data.kpis.approvedSeats, icon: 'verified' },
    { label: 'Faculty & Staff', value: data.kpis.facultyCount, icon: 'badge' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-dark-green p-6 text-white sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">
            Welcome, Academic Administrator
          </h1>
          <p className="mt-1 text-sm text-white/85">
            Executive operations overview for admissions intake and student service requisitions.
          </p>
        </div>
        <Link to="/admin/desk" className="btn-primary shrink-0 bg-primary-green hover:bg-leaf-green hover:text-charcoal">
          Open Admissions &amp; Requests Desk
        </Link>
      </div>

      {/* KPI Strip */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-dark-green">Key Metrics</h2>
          <PlaceholderNotice text="Includes Sample Preview Counts" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {kpiCards.map((k) => (
            <div key={k.label} className="card-surface p-4">
              <span className="material-symbols-outlined text-primary">{k.icon}</span>
              <p className="mt-2 font-display text-2xl font-semibold text-dark-green">{k.value}</p>
              <p className="text-xs font-medium text-on-surface-variant">{k.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Funnel & Queues */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface space-y-4 p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-dark-green">
              Recent Admission Applications
            </h2>
            <Link to="/admin/desk" className="text-xs font-semibold text-primary hover:underline">
              Review All
            </Link>
          </div>
          <div className="divide-y divide-outline-variant/30">
            {data.recentApplications.map((app) => (
              <div key={app.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-semibold text-charcoal">{app.studentName}</p>
                  <p className="text-xs text-on-surface-variant">
                    {app.id} • {app.applyingStandard} ({app.stream})
                  </p>
                </div>
                <span className="rounded-full bg-light-green px-3 py-1 text-xs font-semibold text-dark-green">
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface space-y-4 p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-dark-green">
              Pending Student Services &amp; Requisitions
            </h2>
            <Link to="/admin/desk?tab=requests" className="text-xs font-semibold text-primary hover:underline">
              Open Queue
            </Link>
          </div>
          <div className="divide-y divide-outline-variant/30">
            {data.pendingRequests.map((req) => (
              <div key={req.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-semibold text-charcoal">{req.requestType}</p>
                  <p className="text-xs text-on-surface-variant">
                    {req.id} • {req.studentName} ({req.standard})
                  </p>
                </div>
                <span className="rounded-full bg-surface-container-high px-3 py-1 text-xs font-semibold text-tree-brown">
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
