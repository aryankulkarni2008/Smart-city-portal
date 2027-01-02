import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useAdmin } from '../context/useAdmin.js';
import NotificationDropdown from './NotificationDropdown.jsx';

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const {
    notifications,
    unreadCount,
    notificationsLoading,
    refreshNotifications,
    markRead,
    markAllRead,
  } = useAdmin();

  useEffect(() => {
    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      refreshNotifications();
    }
  };

  const handleSelectNotification = async (item) => {
    if (!item.isNotificationRead) {
      try {
        await markRead(item.requestId);
      } catch {
        // Proceed to requests page even if mark-read fails transiently.
      }
    }
    setOpen(false);
    navigate(`/admin/requests?requestId=${encodeURIComponent(item.requestId)}`);
  };

  const handleViewAll = () => {
    setOpen(false);
    navigate('/admin/requests');
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#1F2937] transition-colors hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
      >
        <Bell className="h-5 w-5" aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex min-w-5 h-5 items-center justify-center rounded-full bg-[#DC2626] px-1 text-[10px] font-bold text-white shadow-xs">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <NotificationDropdown
          notifications={notifications}
          unreadCount={unreadCount}
          loading={notificationsLoading}
          onMarkRead={(id) => markRead(id).catch(() => {})}
          onMarkAllRead={() => markAllRead().catch(() => {})}
          onSelectNotification={handleSelectNotification}
          onViewAll={handleViewAll}
        />
      )}
    </div>
  );
}
