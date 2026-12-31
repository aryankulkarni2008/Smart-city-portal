import { Calendar, Clock, Download, Home, ShieldCheck, Stethoscope } from 'lucide-react';
import { useRef, useState } from 'react';

const RADIAL_TICK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Stages 4 & 5: Transaction Success Confirmation Morph + Staggered Appointment Token Card Reveal.
 * Used universally for ALL doctors (Dr. Ananya Kulkarni & every doctor across all categories).
 */
export default function AppointmentConfirmationAnimation({
  patientName,
  doctorName,
  doctorMeta,
  hospitalName,
  appointmentDate,
  appointmentTime,
  consultationFee,
  gstEnabled = false,
  gstPercent = 0,
  gstAmount = 0,
  amountPaid,
  appointmentId,
  transactionRef,
  paymentStatus = 'CONFIRMED',
  onDownloadReceipt,
  onDone,
  doneLabel = 'Done / Close',
  compact = false,
}) {
  const btnRef = useRef(null);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });

  const handleMagneticMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setMagneticOffset({
      x: Math.max(-6, Math.min(6, relX)),
      y: Math.max(-4, Math.min(4, relY)),
    });
  };

  const handleMagneticLeave = () => {
    setMagneticOffset({ x: 0, y: 0 });
  };

  return (
    <div className="animate-appt-card-enter bg-white rounded-2xl border border-[#FEE2E2] shadow-xl overflow-hidden">
      {/* Top Crimson Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#B91C1C]" />

      <div className={compact ? 'p-4 sm:p-5 space-y-4' : 'p-6 sm:p-8 space-y-5'}>
        {/* Stage 4: Confirmation Morph (#DC2626 verified badge + white SVG checkmark + 8 radial tick-lines) */}
        <div className="text-center">
          <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
            {/* 8 Thin Radial Tick-Lines fading out within 0.6s */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full animate-radial-ticks pointer-events-none"
              aria-hidden="true"
            >
              {RADIAL_TICK_ANGLES.map((deg) => (
                <line
                  key={deg}
                  x1="50"
                  y1="6"
                  x2="50"
                  y2="14"
                  stroke="#DC2626"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  transform={`rotate(${deg} 50 50)`}
                />
              ))}
            </svg>

            {/* Solid #DC2626 Verified Badge with spring overshoot morph */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#DC2626] border-4 border-[#FEE2E2] flex items-center justify-center animate-morph-overshoot shadow-lg shadow-[#DC2626]/25">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-9 h-9 sm:w-10 sm:h-10 text-white"
                aria-hidden="true"
              >
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-white-check"
                />
              </svg>
            </div>
          </div>

          <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1F2937]">
            Appointment Confirmed
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
            Paid To <strong className="text-[#DC2626]">{hospitalName}</strong> •{' '}
            <strong className="text-[#1F2937]">₹{amountPaid}</strong>
          </p>
        </div>

        {/* Stage 5a (100ms): Booking ID Token Header */}
        <div className="animate-token-100 rounded-xl bg-[#FEF2F2] border border-[#FEE2E2] px-4 py-2.5 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280] block">
              Appointment Token ID
            </span>
            <span className="font-mono text-sm sm:text-base font-extrabold text-[#DC2626]">
              {appointmentId}
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-50 text-[#16A34A] border border-green-200">
            {paymentStatus}
          </span>
        </div>

        {/* Stage 5b (200ms): Doctor, Hospital/Clinic, Date & Time with Dual-Ring Heartbeat */}
        <div className="animate-token-200 rounded-2xl p-1 bg-[#FEE2E2] border border-[#DC2626]/40 animate-heartbeat-pill">
          <div className="rounded-xl bg-[#FEF2F2] border border-[#FEE2E2] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Stethoscope className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#1F2937]">{doctorName}</p>
                {doctorMeta && <p className="text-xs text-[#6B7280]">{doctorMeta}</p>}
                <p className="text-xs font-semibold text-[#DC2626] mt-0.5">{hospitalName}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#1F2937] border border-[#FEE2E2]">
                <Calendar className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                {appointmentDate}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DC2626] text-white shadow-xs">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {appointmentTime}
              </span>
            </div>
          </div>
        </div>

        {/* Stage 5c (300ms): Perforated Ticket-Edge Divider + Receipt Ticket + Crimson Shimmer + Actions */}
        <div className="animate-token-300 space-y-4">
          {/* Perforated Ticket-Edge Divider */}
          <div className="relative flex items-center" aria-hidden="true">
            <div className="w-4 h-4 -ml-6 sm:-ml-8 rounded-full bg-gray-50 border border-[#FEE2E2] shrink-0" />
            <div className="flex-1 border-t-2 border-dashed border-[#FECACA] mx-1" />
            <div className="w-4 h-4 -mr-6 sm:-mr-8 rounded-full bg-gray-50 border border-[#FEE2E2] shrink-0" />
          </div>

          {/* Receipt Details with Crimson Shimmer */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FEF2F2]/45 p-4 text-xs space-y-2">
            <div
              aria-hidden="true"
              className="animate-crimson-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#DC2626]/12 to-transparent"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              <div>
                <span className="text-[#6B7280] block">Patient Name</span>
                <span className="font-bold text-[#1F2937]">{patientName}</span>
              </div>
              <div>
                <span className="text-[#6B7280] block">Transaction Reference</span>
                <span className="font-mono font-semibold text-[#1F2937]">{transactionRef}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E5E7EB] space-y-1">
              <div className="flex justify-between text-[#6B7280]">
                <span>Consultation Fee</span>
                <span className="font-semibold text-[#1F2937]">₹{consultationFee}</span>
              </div>
              {gstEnabled && gstAmount > 0 && (
                <div className="flex justify-between text-[#6B7280]">
                  <span>GST ({gstPercent}%)</span>
                  <span className="font-semibold text-[#1F2937]">₹{gstAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-[#1F2937] pt-1">
                <span>Amount Paid</span>
                <span className="text-[#DC2626]">₹{amountPaid}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons with Magnetic Press Effect */}
          <div className="flex flex-col sm:flex-row gap-3">
            {onDownloadReceipt ? (
              <button
                ref={btnRef}
                type="button"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                onClick={onDownloadReceipt}
                style={{
                  transform: `translate3d(${magneticOffset.x}px, ${magneticOffset.y}px, 0)`,
                }}
                className="btn-vertical-shimmer flex-1 py-3.5 px-5 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] active:scale-95 transition-all duration-150 shadow-md hover:shadow-lg hover:shadow-[#DC2626]/25 inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Your Appointment Receipt</span>
              </button>
            ) : null}

            <button
              ref={!onDownloadReceipt ? btnRef : undefined}
              type="button"
              onMouseMove={!onDownloadReceipt ? handleMagneticMove : undefined}
              onMouseLeave={!onDownloadReceipt ? handleMagneticLeave : undefined}
              onClick={onDone}
              style={
                !onDownloadReceipt
                  ? { transform: `translate3d(${magneticOffset.x}px, ${magneticOffset.y}px, 0)` }
                  : undefined
              }
              className={
                onDownloadReceipt
                  ? 'py-3.5 px-5 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] active:scale-95 transition-all inline-flex items-center justify-center gap-2'
                  : 'btn-vertical-shimmer w-full py-3 px-5 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] active:scale-95 transition-all duration-150 shadow-md hover:shadow-lg hover:shadow-[#DC2626]/25 focus:outline-none focus:ring-2 focus:ring-[#DC2626]'
              }
            >
              {onDownloadReceipt && <Home className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />}
              <span>{doneLabel}</span>
            </button>
          </div>

          <p className="text-[11px] text-center text-[#6B7280] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
            <span>Computer-generated appointment token. No real funds were debited.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
