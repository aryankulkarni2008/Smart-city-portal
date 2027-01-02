import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ClipboardList, X } from 'lucide-react';
import AdminIcon from './AdminIcon.jsx';
import RegistrationStatusBadge from './RegistrationStatusBadge.jsx';
import { formatAdminDateTime } from '../utils/adminValidators.js';

export default function AdminRegistrationModal({
  isOpen,
  onClose,
  title,
  subtitle,
  selectedCategory,
  iconKey = 'emergency',
  submitError,
  submittedRequest,
  children,
}) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-reg-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1F2937]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="my-8 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] bg-[#FEF2F2]/70 px-6 py-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] text-white shadow-xs">
              <AdminIcon iconKey={iconKey} className="h-5 w-5" />
            </span>
            <div>
              <h2 id="admin-reg-modal-title" className="text-lg font-bold text-[#1F2937]">
                {title}
              </h2>
              {subtitle && <p className="mt-0.5 text-xs text-[#6B7280]">{subtitle}</p>}
              {selectedCategory && (
                <span className="mt-2 inline-flex items-center rounded-full border border-[#DC2626]/25 bg-white px-2.5 py-0.5 text-xs font-semibold text-[#B91C1C]">
                  Selected Category: {selectedCategory}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration form"
            className="rounded-xl p-1.5 text-[#6B7280] transition-colors hover:bg-white hover:text-[#DC2626]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {submittedRequest ? (
            <div className="space-y-6 py-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-emerald-600 shadow-xs">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#1F2937]">
                  Registration Submitted Successfully
                </h3>
                <p className="mt-1 text-sm text-[#6B7280]">
                  The registration details have been stored in MongoDB and sent to the Admin notification queue.
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E5E7EB] bg-[#FEF2F2]/40 p-4 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                    Unique Request ID
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[#B91C1C]">
                    {submittedRequest.requestId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                    Request Status
                  </dt>
                  <dd className="mt-1">
                    <RegistrationStatusBadge status={submittedRequest.status} />
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                    Category
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1F2937]">
                    {submittedRequest.category}
                    {submittedRequest.subCategory ? ` · ${submittedRequest.subCategory}` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                    Organization / Name
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#1F2937]">
                    {submittedRequest.organizationName}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                    Submission Date &amp; Time
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#1F2937]">
                    {formatAdminDateTime(submittedRequest.submittedAt)}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-[#DC2626] bg-white px-5 text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(`/admin/requests?requestId=${encodeURIComponent(submittedRequest.requestId)}`);
                  }}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
                >
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                  View in Requests
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3.5 text-sm font-medium text-[#B91C1C]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
