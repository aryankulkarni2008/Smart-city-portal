import { CalendarCheck2, Clock, Download, Receipt, Stethoscope } from 'lucide-react';
import { downloadDiagnosticReceiptPdf } from '../../utils/diagnosticPdfReceipt';
import { downloadAppointmentReceiptPdf } from '../../utils/pdfReceiptGenerator';

/**
 * Displays confirmed appointments (both Sunday Specialist and first-4-category bookings).
 */
export default function MyAppointments({ appointments }) {
  return (
    <section
      id="my-appointments"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center">
              <CalendarCheck2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1F2937]">
                Your Appointments
              </h2>
              <p className="text-xs text-[#6B7280]">
                Confirmed consultations & demo receipts stored locally in this browser
              </p>
            </div>
          </div>
          {appointments.length > 0 && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FEF2F2] text-[#DC2626]">
              {appointments.length} Confirmed
            </span>
          )}
        </div>

        {appointments.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#6B7280]">
            No appointments yet. Book a consultation from the first 4 services or Sunday specialist above.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {appointments.map((appt) => {
              const isDiagnostic = Boolean(appt.isDiagnosticBooking);
              const isCategoryBooking = Boolean(appt.appointmentId) || isDiagnostic;
              const doctorLabel = isDiagnostic
                ? (appt.selectedServices || []).map((s) => s.name).join(', ')
                : appt.doctorName
                  ? `${appt.doctorName} (${appt.doctorSpecialization})`
                  : appt.doctor;
              const orgLabel = appt.centerName || appt.hospitalName;
              const dateLabel = appt.appointmentDateLabel || appt.sundayDate;
              const timeLabel = appt.appointmentTime || appt.slotLabel;
              const amountLabel = appt.grandTotal ?? appt.totalPayable ?? appt.amount;
              const idLabel = appt.bookingId || appt.appointmentId || appt.receiptId;

              return (
                <div
                  key={appt.id}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/40 p-4 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#1F2937]">{appt.patientName}</p>
                        <p className="text-xs text-[#6B7280] flex items-center gap-1 mt-0.5">
                          <Stethoscope className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
                          <span>{doctorLabel}</span>
                        </p>
                        {orgLabel && (
                          <p className="text-[11px] text-[#6B7280] mt-0.5 font-medium">
                            {orgLabel}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-50 text-green-700 border border-green-200">
                        {appt.paymentStatus || 'Confirmed'}
                      </span>
                    </div>

                    <div className="text-xs text-[#1F2937] space-y-1 pt-1 border-t border-[#E5E7EB]">
                      <p className="flex items-center gap-1.5">
                        <CalendarCheck2 className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                        <span>{dateLabel}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                        <span className="font-semibold text-[#DC2626]">{timeLabel}</span>
                      </p>
                      <p className="flex items-center justify-between pt-1">
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6B7280]">
                          <Receipt className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                          {idLabel}
                        </span>
                        <span className="font-extrabold text-[#1F2937]">₹{amountLabel}</span>
                      </p>
                    </div>
                  </div>

                  {isCategoryBooking && (
                    <button
                      type="button"
                      onClick={() =>
                        isDiagnostic
                          ? downloadDiagnosticReceiptPdf(appt)
                          : downloadAppointmentReceiptPdf(appt)
                      }
                      className="w-full mt-2 py-2 px-3 rounded-lg text-xs font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download PDF Receipt</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
