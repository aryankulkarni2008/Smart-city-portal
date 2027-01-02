import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Ambulance,
  Building2,
  CalendarDays,
  GraduationCap,
  HeartPulse,
  Hotel,
  Home,
  LogOut,
  Menu,
  MapPinned,
  ShieldCheck,
  UserCircle,
  Wrench,
  X,
} from 'lucide-react';
import { AUTH_SESSION_KEY } from '../services/authService.js';

const NAV_ITEMS = [
  { label: 'Emergency', to: '/emergency', icon: Ambulance },
  { label: 'Find Your Home', to: '/properties', icon: Building2 },
  { label: 'Home Services', to: '/home-services', icon: Wrench },
  { label: 'Healthcare', to: '/healthcare', icon: HeartPulse },
  { label: 'Events', to: '/events', icon: CalendarDays },
  { label: 'Education', to: '/education', icon: GraduationCap },
  { label: 'Hotels and Food', to: '/hotels-food', icon: Hotel },
  { label: 'Tourism', to: '/tourism', icon: MapPinned },
];

export default function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    setDrawerOpen(false);
    navigate('/login', { replace: true });
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className="app-shell">
      <button
        type="button"
        className="mobile-menu-button"
        aria-label="Open navigation"
        onClick={() => setDrawerOpen(true)}
      >
        <Menu />
      </button>

      {drawerOpen && <button className="drawer-backdrop" aria-label="Close navigation" onClick={closeDrawer} />}

      <aside className={`common-sidebar ${drawerOpen ? 'drawer-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon"><Home /></div>
          <div>
            <strong>Ahilyanagar</strong>
            <span>Smart City Portal</span>
          </div>
          <button type="button" className="drawer-close" aria-label="Close navigation" onClick={closeDrawer}>
            <X />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Smart City modules">
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeDrawer}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}

          <NavLink
            to="/admin-login"
            onClick={closeDrawer}
            className="mt-3 flex min-h-[46px] w-full items-center gap-3 rounded-[10px] border border-[#E5E7EB] bg-transparent px-3 py-2.5 text-[14px] font-semibold text-[#DC2626] transition-colors hover:border-[#DC2626]/30 hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
          >
            <ShieldCheck className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
            <span>Admin</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="sidebar-action logout-action" onClick={logout}>
            <LogOut aria-hidden="true" />
            <span>Logout</span>
          </button>
          <NavLink to="/account" onClick={closeDrawer} className="sidebar-action">
            <UserCircle aria-hidden="true" />
            <span>Account</span>
          </NavLink>
        </div>
      </aside>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
