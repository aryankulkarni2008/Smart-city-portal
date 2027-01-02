import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ClipboardList, LogOut, Menu, ShieldCheck, UserCircle, X } from 'lucide-react';
import DomeLogo from '../../components/DomeLogo.jsx';
import { useAdmin } from '../context/useAdmin.js';
import NotificationBell from './NotificationBell.jsx';

export default function AdminNavbar({ sidebarOpen, onToggleSidebar }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const { auth, signOut } = useAdmin();

  useEffect(() => {
    const handleOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSignOut = async () => {
    setProfileOpen(false);
    await signOut();
    navigate('/admin-login', { replace: true });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-[#E5E7EB] bg-white shadow-xs">
      <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Mobile Sidebar Toggle + Portal Logo & Title */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
            aria-expanded={sidebarOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#1F2937] transition-colors hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626] lg:hidden"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            to="/admin"
            className="flex min-w-0 items-center gap-2.5 text-[#1F2937] hover:text-[#1F2937]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 text-[#DC2626]">
              <DomeLogo className="h-7 w-7" />
            </span>
            <span className="truncate text-sm font-bold tracking-tight text-[#1F2937] sm:text-base">
              Ahilyanagar Smart City Portal
            </span>
          </Link>
        </div>

        {/* Center: Prominent ADMIN MODULE heading */}
        <div className="hidden md:flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FEF2F2] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#DC2626] uppercase lg:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            ADMIN MODULE
          </span>
        </div>

        {/* Right: Notification Bell + Admin Profile */}
        <div className="flex shrink-0 items-center gap-2.5">
          <NotificationBell />

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-label="Administrator profile"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 text-[#1F2937] transition-colors hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
            >
              <UserCircle className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
              <span className="hidden max-w-28 truncate text-xs font-semibold sm:inline">
                {auth.admin?.fullName || 'Administrator'}
              </span>
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-xl z-50"
              >
                <div className="border-b border-[#E5E7EB] px-3 py-2.5">
                  <p className="truncate text-sm font-bold text-[#1F2937]">
                    {auth.admin?.fullName || 'Administrator'}
                  </p>
                  <p className="truncate text-xs text-[#6B7280]">{auth.admin?.email}</p>
                  <span className="mt-1.5 inline-flex items-center rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
                    Authorized Administrator
                  </span>
                </div>

                <div className="mt-1 space-y-1">
                  <Link
                    to="/admin/requests"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                  >
                    <ClipboardList className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                    Registration Requests
                  </Link>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2]"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
