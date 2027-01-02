import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import RegistrationStatusBadge from './RegistrationStatusBadge.jsx';
import { formatAdminDateTime } from '../utils/adminValidators.js';

export default function AdminRequestDetails({
  isOpen,
  loading,
  data,
  error,
  onClose,
  onRevealBank,
  onUpdateStatus,
}) {
  const request = data?.request || null;
  const details = data?.details || null;

  const [remark, setRemark] = useState(request?.administrativeRemark || '');
  const [actionError, setActionError] = useState('');
  const [submittingAction, setSubmittingAction] = useState('');
  const [revealedBank, setRevealedBank] = useState(null);
  const [revealingBank, setRevealingBank] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleRevealToggle = async () => {
    if (!request) return;
    if (revealedBank) {
      setRevealedBank(null);
      return;
    }
    setRevealingBank(true);
    setActionError('');
    try {
      const bank = await onRevealBank(request.requestId);
      setRevealedBank(bank);
    } catch (err) {
      setActionError(err.message || 'Unable to retrieve bank account details.');
    } finally {
      setRevealingBank(false);
    }
  };

  const handleAction = async (nextStatus) => {
    if (!request) return;
    if (nextStatus === 'Rejected' && !remark.trim()) {
      setActionError('Please enter an administrative remark before rejecting this request.');
      return;
    }
    setSubmittingAction(nextStatus);
    setActionError('');
    try {
      await onUpdateStatus(request.requestId, {
        status: nextStatus,
        administrativeRemark: remark.trim(),
      });
    } catch (err) {
      setActionError(err.message || 'Failed to update registration status.');
    } finally {
      setSubmittingAction('');
    }
  };

  const detailFields = [];
  if (request && details) {
    if (details.bloodBankName) detailFields.push(['Blood Bank Name', details.bloodBankName]);
    if (details.policeStationName) detailFields.push(['Police Station Name', details.policeStationName]);
    if (details.serviceCategory) detailFields.push(['Service Category', details.serviceCategory]);
    if (details.serviceName) detailFields.push(['Service Name', details.serviceName]);
    if (details.doctorName) detailFields.push(['Doctor Name', details.doctorName]);
    if (details.hospitalClinicName) detailFields.push(['Hospital / Clinic Name', details.hospitalClinicName]);
    if (details.consultationFee !== undefined) {
      detailFields.push(['Consultation Fee', `₹${details.consultationFee}`]);
    }
    if (details.businessName) detailFields.push(['Hotel / Business Name', details.businessName]);
    if (details.templeName) detailFields.push(['Temple Name', details.templeName]);
    if (details.areaLocation) detailFields.push(['Area / Location', details.areaLocation]);
    if (details.contactNumber) detailFields.push(['Contact Number', details.contactNumber]);
    if (details.email) detailFields.push(['Official Email ID', details.email]);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-details-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1F2937]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="my-8 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] bg-[#FEF2F2]/70 px-6 py-4">
          <div>
            <p className="font-mono text-xs font-bold text-[#DC2626]">
              {request?.requestId || 'Registration Details'}
            </p>
            <h2 id="request-details-title" className="mt-0.5 text-lg font-bold text-[#1F2937]">
              {request?.organizationName || 'Loading request…'}
            </h2>
            {request && (
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#6B7280]">
                  {request.category}
                  {request.subCategory ? ` · ${request.subCategory}` : ''}
                </span>
                <RegistrationStatusBadge status={request.status} />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details modal"
            className="rounded-xl p-1.5 text-[#6B7280] hover:bg-white hover:text-[#DC2626]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-[#6B7280]">
              <Loader2 className="h-5 w-5 animate-spin text-[#DC2626]" />
              Loading registration details…
            </div>
          ) : error ? (
            <div role="alert" className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-4 text-sm text-[#B91C1C]">
              {error}
            </div>
          ) : request ? (
            <>
              {actionError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3.5 text-sm font-medium text-[#B91C1C]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{actionError}</span>
                </div>
              )}

              {/* Submitted Information */}
              <section>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  Submitted Information
                </h3>
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {detailFields.map(([label, val]) => (
                    <div key={label} className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
                      <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                        {label}
                      </dt>
                      <dd className="mt-1 break-words text-sm font-semibold text-[#1F2937]">
                        {val}
                      </dd>
                    </div>
                  ))}
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                      Submitted On
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1F2937]">
                      {formatAdminDateTime(request.submittedAt)}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                      Last Updated
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1F2937]">
                      {formatAdminDateTime(request.updatedAt)}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Protected Bank Account Details */}
              {request.hasBankDetails && (
                <section className="rounded-2xl border border-[#E5E7EB] bg-[#FEF2F2]/50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                      <h3 className="text-sm font-bold text-[#1F2937]">
                        Confidential Banking Information
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={handleRevealToggle}
                      disabled={revealingBank}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DC2626] bg-white px-3 py-1.5 text-xs font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
                    >
                      {revealingBank ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : revealedBank ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                      <span>{revealedBank ? 'Hide Account Number' : 'Reveal Bank Account'}</span>
                    </button>
                  </div>

                  <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
                      <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                        Bank Account Number
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-bold text-[#1F2937]">
                        {revealedBank ? revealedBank.accountNumber : request.bankAccountMasked || '••••••••'}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
                      <dt className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                        IFSC Code
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-bold text-[#1F2937]">
                        {revealedBank ? revealedBank.ifscCode : request.ifscCode}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-2 text-[11px] text-[#6B7280]">
                    Encrypted at rest. Visible only to authorized portal administrators.
                  </p>
                </section>
              )}

              {/* Previous Review Audit */}
              {request.reviewedAt && (
                <section className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#6B7280]">
                    <ShieldCheck className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                    Latest Review Record
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    <p className="text-[#6B7280]">
                      Reviewed By: <strong className="text-[#1F2937]">{request.reviewedBy}</strong>
                    </p>
                    <p className="text-[#6B7280]">
                      Reviewed At: <strong className="text-[#1F2937]">{formatAdminDateTime(request.reviewedAt)}</strong>
                    </p>
                  </div>
                  {request.administrativeRemark && (
                    <p className="mt-2 rounded-xl bg-[#FEF2F2]/60 p-3 text-xs text-[#1F2937]">
                      <strong>Remark:</strong> {request.administrativeRemark}
                    </p>
                  )}
                </section>
              )}

              {/* Administrative Action Controls */}
              <section className="border-t border-[#E5E7EB] pt-5">
                <label
                  htmlFor="admin-remark-input"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1F2937]"
                >
                  Administrative Remark
                </label>
                <textarea
                  id="admin-remark-input"
                  rows={3}
                  maxLength={1000}
                  value={remark}
                  onChange={(event) => {
                    setRemark(event.target.value);
                    if (actionError) setActionError('');
                  }}
                  placeholder="Enter verification notes or rejection reason (required when rejecting)..."
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white p-3 text-sm text-[#1F2937] placeholder:text-[#6B7280]/70 focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                />

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
                  <button
                    type="button"
                    disabled={Boolean(submittingAction)}
                    onClick={() => handleAction('Under Review')}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-4 text-xs font-semibold text-[#1F2937] transition-colors hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#B91C1C] disabled:opacity-50"
                  >
                    {submittingAction === 'Under Review' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Clock className="h-3.5 w-3.5 text-sky-600" />
                    )}
                    Mark Under Review
                  </button>

                  <button
                    type="button"
                    disabled={Boolean(submittingAction)}
                    onClick={() => handleAction('Rejected')}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#DC2626] bg-white px-4 text-xs font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2] disabled:opacity-50"
                  >
                    {submittingAction === 'Rejected' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    Reject
                  </button>

                  <button
                    type="button"
                    disabled={Boolean(submittingAction)}
                    onClick={() => handleAction('Approved')}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#DC2626] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C] disabled:opacity-50"
                  >
                    {submittingAction === 'Approved' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    Approve
                  </button>
                </div>
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
