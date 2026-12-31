import { HeartPulse, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';

/**
 * Stage 3: Crimson-and-white Doctor Transaction Processing Animation.
 * Used across ALL doctor appointment booking flows (Dr. Ananya Kulkarni & every directory doctor).
 */
export default function DoctorTransactionProcessing({
  doctorName,
  hospitalName,
  amount,
  durationMs,
  onComplete,
  compact = false,
}) {
  useEffect(() => {
    if (!onComplete || !durationMs) return undefined;
    const timer = setTimeout(() => {
      onComplete();
    }, durationMs);
    return () => clearTimeout(timer);
  }, [durationMs, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Processing appointment transaction"
      className={`animate-cross-fade bg-white rounded-2xl border border-[#FEE2E2] shadow-lg overflow-hidden ${
        compact ? '' : 'max-w-lg mx-auto my-8'
      }`}
    >
      {/* Header with indeterminate shimmer progress bar along bottom edge */}
      <div className="relative bg-[#DC2626] px-5 py-3.5 text-white overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider">
            Verifying & Confirming Appointment
          </span>
          <span className="text-xs font-bold bg-white/15 px-2.5 py-0.5 rounded-full">
            ₹{amount}
          </span>
        </div>
        {/* Indeterminate shimmer bar along bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#991B1B]/50 overflow-hidden">
          <div className="h-full w-2/5 bg-gradient-to-r from-transparent via-white to-transparent animate-header-shimmer-bar" />
        </div>
      </div>

      {/* Body: Concentric Breathing Ripples + #DC2626 Core Badge + Crimson ECG Waveform */}
      <div className={compact ? 'px-5 py-8 text-center' : 'px-6 py-12 text-center'}>
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
          {/* Outer concentric ripple ring (#FEE2E2) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#FEE2E2] animate-ripple-outer"
          />
          {/* Inner concentric ripple ring (#FECACA) */}
          <div
            aria-hidden="true"
            className="absolute inset-3 rounded-full bg-[#FECACA] animate-ripple-inner"
          />
          {/* Core #DC2626 badge */}
          <div className="relative z-10 w-20 h-20 rounded-full bg-[#DC2626] text-white flex items-center justify-center shadow-lg shadow-[#DC2626]/30">
            <HeartPulse className="w-9 h-9" aria-hidden="true" />
          </div>
        </div>

        {/* Crisp Crimson ECG Heartbeat Waveform */}
        <div className="mt-5 flex justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 180 42"
            className="w-44 h-10"
            style={{ filter: 'drop-shadow(0 2px 6px rgba(220, 38, 38, 0.35))' }}
          >
            <path
              d="M 4 22 L 42 22 L 50 14 L 58 28 L 66 6 L 76 36 L 86 18 L 94 22 L 176 22"
              fill="none"
              stroke="#DC2626"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-ecg-wave"
            />
          </svg>
        </div>

        <h3 className="mt-3 text-base sm:text-lg font-extrabold text-[#1F2937]">
          Processing Appointment Payment...
        </h3>
        {doctorName && (
          <p className="mt-1 text-xs sm:text-sm text-[#6B7280]">
            Confirming slot with <strong className="text-[#1F2937]">{doctorName}</strong>
            {hospitalName ? ` at ${hospitalName}` : ''}
          </p>
        )}

        <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
          <span>Please wait while we finalize your appointment token</span>
        </p>
      </div>
    </div>
  );
}
