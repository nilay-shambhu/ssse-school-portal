import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import SchoolLogo from '../components/SchoolLogo';
import { logoutUser } from '../services/api';

export default function AdminLayout() {
  const navigate = useNavigate();
  const rawSession = sessionStorage.getItem('ssse_admin_session');
  const admin = rawSession ? JSON.parse(rawSession) : { name: 'Administrator', role: 'Staff' };

  const handleLogout = async () => {
    await logoutUser();
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-cream text-charcoal">
      {/* Sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col justify-between border-r border-primary-green/15 bg-white p-6 lg:flex">
        <div className="space-y-8">
          <SchoolLogo size="sm" />

          <nav className="space-y-2">
            <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-outline">
              Active Modules
            </p>
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-light-green text-dark-green'
                    : 'text-charcoal/80 hover:bg-surface-container-low'
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">dashboard</span>
              Dashboard
            </NavLink>
            <NavLink
              to="/admin/desk"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-light-green text-dark-green'
                    : 'text-charcoal/80 hover:bg-surface-container-low'
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">assignment_ind</span>
              Admissions &amp; Requests
            </NavLink>

            <div className="pt-5">
              <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-outline">
                Planned Modules
              </p>
              <button
                type="button"
                disabled
                title="Future Phase deployment"
                className="flex w-full cursor-not-allowed items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-outline opacity-75"
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[20px]">folder_shared</span>
                  Student Records
                </span>
                <span className="rounded-full bg-surface-container-high px-2 py-0.5 text-[10px] font-bold uppercase text-tree-brown">
                  Future Phase
                </span>
              </button>
              <button
                type="button"
                disabled
                title="Future Phase deployment"
                className="mt-1 flex w-full cursor-not-allowed items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-outline opacity-75"
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[20px]">settings</span>
                  Settings
                </span>
                <span className="rounded-full bg-surface-container-high px-2 py-0.5 text-[10px] font-bold uppercase text-tree-brown">
                  Future Phase
                </span>
              </button>
            </div>
          </nav>
        </div>

        <div className="rounded-xl border border-primary-green/15 bg-light-green/60 p-4 text-xs">
          <p className="font-semibold text-dark-green">{admin.name}</p>
          <p className="mt-0.5 text-on-surface-variant">{admin.role}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 inline-flex items-center gap-1.5 font-semibold text-error hover:underline"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-primary-green/15 bg-white px-5 py-3.5 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-light-green px-3 py-1 text-xs font-semibold text-dark-green">
              Admin Console
            </span>
            <span className="hidden text-xs text-on-surface-variant sm:inline">
              {admin.academicWing || 'All Academic Wings'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <NavLink to="/admin/dashboard" className="text-xs font-semibold text-dark-green lg:hidden">
              Dashboard
            </NavLink>
            <NavLink to="/admin/desk" className="text-xs font-semibold text-dark-green lg:hidden">
              Desk
            </NavLink>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-outline-variant px-3 py-1.5 text-xs font-semibold text-charcoal hover:bg-surface-container-low lg:hidden"
            >
              Sign Out
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
