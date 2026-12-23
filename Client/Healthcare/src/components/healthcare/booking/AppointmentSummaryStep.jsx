import { ArrowLeft, CheckCircle2, CreditCard, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import {
  BOOKING_CATEGORY_LABELS,
  calculateFeeBreakdown,
  DEMO_GST_PERCENT,
} from '../../../utils/appointmentBookingHelpers';

/**
 * Step 3: Appointment Confirmation & Fee Summary with configurable Demo GST.
 */
export default function AppointmentSummaryStep({
  draft,
  appointmentId,
  gstEnabled,
  onToggleGst,
  onBack,
  onProceedToPayment,
}) {
  const { doctor, facility, category } = draft;
  const feeBreakdown = calculateFeeBreakdown(doctor.consultationFee, gstEnabled, DEMO_GST_PERCENT);

  const formattedDate = new Date(`${draft.appointmentDate}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Edit Appointment Details</span>
      </button>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="bg-[#DC2626] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">
              {BOOKING_CATEGORY_LABELS[category]} • Confirmation
            </p>
            <h1 className="text-xl font-extrabold mt-0.5">
              Appointment Confirmation & Fee Summary
            </h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-white text-[#DC2626] font-mono text-xs font-extrabold">
            {appointmentId}
          </span>
        </div>

        <div className="p-6 space-y-6">
          {/* Summary Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                Patient & Visit
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Patient Name:</span>{' '}
                <strong>{draft.patientName}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Appointment ID:</span>{' '}
                <strong className="font-mono">{appointmentId}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Appointment Date:</span>{' '}
                <strong>{formattedDate}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Appointment Time:</span>{' '}
                <strong className="text-[#DC2626]">{draft.appointmentTime}</strong>
              </p>
            </div>

            <div className="rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                Doctor & Hospital
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Doctor Name:</span>{' '}
                <strong>{doctor.name}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Specialization:</span>{' '}
                <strong>{doctor.specialization}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Hospital/Clinic:</span>{' '}
                <strong>{facility.name}</strong>
              </p>
            </div>
          </div>

          {/* Configurable Admin Demo GST Setting */}
          <div className="rounded-xl border border-[#E5E7EB] bg-gray-50 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#1F2937]">
              <SlidersHorizontal className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
              <span>
                <strong>Admin Config (DEMO ONLY):</strong> Apply illustrative {DEMO_GST_PERCENT}% Demo GST
              </span>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#1F2937]">
              <input
                type="checkbox"
                checked={gstEnabled}
                onChange={(e) => onToggleGst(e.target.checked)}
                className="w-4 h-4 accent-[#DC2626] rounded"
              />
              <span>{gstEnabled ? 'Demo GST Enabled' : 'Disabled (Default)'}</span>
            </label>
          </div>

          {/* Fee Breakdown Table */}
          <div className="rounded-xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#FEF2F2] border-b border-[#E5E7EB] text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              Consultation Fee Breakdown
            </div>
            <div className="p-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-[#1F2937]">
                <span>Consultation Fee ({doctor.name})</span>
                <span className="font-semibold">₹{feeBreakdown.consultationFee}</span>
              </div>

              {feeBreakdown.gstEnabled && (
                <div className="flex justify-between text-[#6B7280]">
                  <span>
                    Demo GST ({feeBreakdown.gstPercent}%) —{' '}
                    <span className="text-[#DC2626] font-semibold">DEMO ONLY</span>
                  </span>
                  <span className="font-semibold">₹{feeBreakdown.gstAmount}</span>
                </div>
              )}

              <div className="pt-2.5 border-t border-[#E5E7EB] flex justify-between items-center text-base font-extrabold text-[#1F2937]">
                <span>Total Payable Amount</span>
                <span className="text-xl text-[#DC2626]">₹{feeBreakdown.totalPayable}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <ShieldCheck className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
            <span>
              Simulated college-project checkout. No real bank or payment gateway is connected.
            </span>
          </div>

          <button
            type="button"
            onClick={() => onProceedToPayment(feeBreakdown)}
            className="w-full py-3.5 px-6 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors shadow-sm inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
          >
            <CreditCard className="w-4 h-4" aria-hidden="true" />
            <span>Pay Consultation Fee (₹{feeBreakdown.totalPayable})</span>
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
