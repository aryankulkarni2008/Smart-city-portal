import { ArrowLeft, CreditCard, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import {
  calculateDiagnosticBill,
  DIAG_DEMO_GST_PERCENT,
} from '../../../utils/diagnosticBookingHelpers';

/**
 * Step 3: Diagnostic Booking Confirmation & Bill Summary.
 */
export default function DiagnosticBookingSummary({
  draft,
  bookingId,
  gstEnabled,
  onToggleGst,
  onBack,
  onProceedToPayment,
}) {
  const { center, selectedServices } = draft;
  const bill = calculateDiagnosticBill(selectedServices, gstEnabled, DIAG_DEMO_GST_PERCENT);

  const formattedDate = new Date(`${draft.appointmentDate}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Edit Diagnostic Booking</span>
      </button>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="bg-[#DC2626] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">
              Diagnostic Booking Confirmation
            </p>
            <h1 className="text-xl font-extrabold mt-0.5">
              Diagnostic Booking & Bill Summary
            </h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-white text-[#DC2626] font-mono text-xs font-extrabold">
            {bookingId}
          </span>
        </div>

        <div className="p-6 space-y-6">
          {/* Patient & Center Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] p-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                Patient Information
              </p>
              <p><strong>Name:</strong> {draft.patientName}</p>
              <p><strong>Age / Gender:</strong> {draft.patientAge} Years / {draft.patientGender}</p>
              <p><strong>Mobile:</strong> {draft.patientMobile}</p>
              <p><strong>Email:</strong> {draft.patientEmail}</p>
              <p><strong>Address:</strong> {draft.patientAddress}, {draft.patientCity} - {draft.patientPincode}</p>
            </div>

            <div className="rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] p-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                Diagnostic Center & Schedule
              </p>
              <p><strong>Center:</strong> {center.name}</p>
              <p><strong>Address:</strong> {center.address}</p>
              <p><strong>Contact:</strong> {center.contact} | {center.email}</p>
              <p><strong>Appointment Date:</strong> {formattedDate}</p>
              <p>
                <strong>Appointment Time:</strong>{' '}
                <span className="font-bold text-[#DC2626]">{draft.appointmentTime}</span>
              </p>
              <p>
                <strong>Referring Doctor:</strong>{' '}
                {draft.referringDoctorName ? draft.referringDoctorName : 'Not Provided'}
              </p>
            </div>
          </div>

          {/* Selected Tests Table */}
          <div className="rounded-xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#FEF2F2] border-b border-[#E5E7EB] text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              Selected Diagnostic Tests ({selectedServices.length})
            </div>
            <div className="divide-y divide-[#E5E7EB] text-sm">
              {selectedServices.map((srv, idx) => (
                <div key={srv.id} className="px-4 py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-[#1F2937]">
                      {idx + 1}. {srv.name}
                    </p>
                    <p className="text-xs text-[#6B7280]">{srv.categoryLabel}</p>
                  </div>
                  <span className="font-bold text-[#1F2937] shrink-0">
                    ₹{srv.price.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Configurable Demo GST */}
          <div className="rounded-xl border border-[#E5E7EB] bg-gray-50 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#1F2937]">
              <SlidersHorizontal className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
              <span>
                <strong>Demo Tax Config (DEMO ONLY):</strong> Enable illustrative {DIAG_DEMO_GST_PERCENT}% Demo GST
              </span>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#1F2937]">
              <input
                type="checkbox"
                checked={gstEnabled}
                onChange={(e) => onToggleGst(e.target.checked)}
                className="w-4 h-4 accent-[#DC2626] rounded"
              />
              <span>{gstEnabled ? 'Demo GST Enabled' : '0% Default'}</span>
            </label>
          </div>

          {/* Bill Summary */}
          <div className="rounded-xl border border-[#E5E7EB] p-4 space-y-2 text-sm">
            <div className="flex justify-between text-[#1F2937]">
              <span>Subtotal</span>
              <span className="font-semibold">₹{bill.subtotal.toLocaleString('en-IN')}</span>
            </div>
            {bill.gstEnabled && (
              <div className="flex justify-between text-[#6B7280]">
                <span>
                  Demo GST ({bill.gstPercent}%) —{' '}
                  <span className="text-[#DC2626] font-semibold">DEMO ONLY</span>
                </span>
                <span className="font-semibold">₹{bill.gstAmount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="pt-2 border-t border-[#E5E7EB] flex justify-between items-center text-base font-extrabold text-[#1F2937]">
              <span>Grand Total</span>
              <span className="text-xl text-[#DC2626]">₹{bill.grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <ShieldCheck className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
            <span>
              Simulated college-project demo checkout. No real payment gateway is connected.
            </span>
          </div>

          <button
            type="button"
            onClick={onProceedToPayment}
            className="w-full py-3.5 px-6 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors shadow-sm inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
          >
            <CreditCard className="w-4 h-4" aria-hidden="true" />
            <span>Pay Diagnostic Fee (₹{bill.grandTotal.toLocaleString('en-IN')})</span>
          </button>
        </div>
      </div>
    </section>
  );
}
