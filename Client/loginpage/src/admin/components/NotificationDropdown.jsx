import { CheckCheck, Check, ArrowRight, BellOff } from 'lucide-react';
import RegistrationStatusBadge from './RegistrationStatusBadge.jsx';
import { formatAdminDateTime } from '../utils/adminValidators.js';

export default function NotificationDropdown({
  notifications,
  unreadCount,
  loading,
  onMarkRead,
  onMarkAllRead,
  onSelectNotification,
  onViewAll,
}) {
  return (
    <div
      role="region"
      aria-label="Registration notifications"
      className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-[#E5E7EB] bg-white shadow-xl z-50 overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#FEF2F2]/60 px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-[#1F2937]">Registration Notifications</h3>
          <p className="text-xs text-[#6B7280]">
            {unreadCount > 0 ? `${unreadCount} unread request${unreadCount === 1 ? '' : 's'}` : 'All caught up'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/40"
          >
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Mark all read
          </button>
        )}
      </div>

      <div className="max-h-80 overflow-y-auto divide-y divide-[#E5E7EB]">
        {loading && notifications.length === 0 ? (
          <div className="px-4 py-8 text-center text-xs text-[#6B7280]">
            Loading notifications…
          </div>
        ) : notifications.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
              <BellOff className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-[#1F2937]">No registration requests yet</p>
            <p className="mt-1 text-xs text-[#6B7280]">
              New submissions from linked services will appear here.
            </p>
          </div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.requestId}
              className={`px-4 py-3 transition-colors ${
                item.isNotificationRead ? 'bg-white hover:bg-[#FEF2F2]/40' : 'bg-[#FEF2F2]/70 hover:bg-[#FEF2F2]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectNotification(item)}
                  className="min-w-0 flex-1 text-left focus:outline-none"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#DC2626]">
                      {item.category}
                      {item.subCategory ? ` · ${item.subCategory}` : ''}
                    </span>
                    {!item.isNotificationRead && (
                      <span className="h-2 w-2 rounded-full bg-[#DC2626]" aria-label="Unread" />
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-sm font-semibold text-[#1F2937]">
                    {item.organizationName}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-[#6B7280]">
                      {formatAdminDateTime(item.submittedAt)}
                    </span>
                    <RegistrationStatusBadge status={item.status} />
                  </div>
                </button>

                {!item.isNotificationRead && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(item.requestId)}
                    title="Mark as read"
                    aria-label={`Mark ${item.organizationName} as read`}
                    className="mt-0.5 shrink-0 rounded-lg border border-[#E5E7EB] bg-white p-1.5 text-[#6B7280] hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/30"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-[#E5E7EB] bg-white p-3">
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
        >
          <span>View All Requests</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
