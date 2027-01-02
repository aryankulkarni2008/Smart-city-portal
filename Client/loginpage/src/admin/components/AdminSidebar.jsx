import { NavLink } from 'react-router-dom';
import { ClipboardList, LayoutDashboard, X } from 'lucide-react';
import { ADMIN_MODULES } from '../data/adminCatalog.js';
import { useAdmin } from '../context/useAdmin.js';
import AdminIcon from './AdminIcon.jsx';

export default function AdminSidebar({ open, onClose }) {
  const { unreadCount } = useAdmin();

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 top-16 z-30 bg-[#1F2937]/40 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        aria-label="Admin Sidebar"
        className={`fixed bottom-0 left-0 top-16 z-30 flex w-64 flex-col border-r border-[#E5E7EB] bg-white transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0 shadow-xl' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-4 py-3 lg:hidden">
          <span className="text-xs font-extrabold tracking-widest text-[#DC2626] uppercase">
            ADMIN MODULE
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav
          aria-label="Admin Module Categories"
          className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
        >
          {ADMIN_MODULES.map((item) => (
            <NavLink
              key={item.id}
              to={item.route}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#DC2626] text-white shadow-sm'
                    : 'text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#B91C1C]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <AdminIcon
                    iconKey={item.iconKey}
                    className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#DC2626]'}`}
                  />
                  <span className="truncate">{item.title}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#E5E7EB] p-3 space-y-1">
          <NavLink
            to="/admin"
            end
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/25'
                  : 'text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#B91C1C]'
              }`
            }
          >
            <LayoutDashboard className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <span>Admin Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/requests"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-[#DC2626] text-white shadow-sm'
                  : 'text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#B91C1C]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3 min-w-0">
                  <ClipboardList
                    className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#DC2626]'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">Requests</span>
                </span>
                {unreadCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? 'bg-white text-[#DC2626]' : 'bg-[#DC2626] text-white'
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        </div>
      </aside>
    </>
  );
}
