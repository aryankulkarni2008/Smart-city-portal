import {
  CheckCircle2,
  Download,
  Home,
  ShieldCheck,
} from 'lucide-react';
import { downloadAppointmentReceiptPdf } from '../../../utils/pdfReceiptGenerator';

/**
 * Step 6: Payment Success Screen with prominent ₹, Paid To hospital, and PDF receipt download.
 */
export default function PaymentSuccessScreen({
  appointment,
  onDone,
}) {
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-lg overflow-hidden">
        <div className="p-6 sm:p-8 text-center border-b border-[#E5E7EB] bg-gradient-to-b from-green-50/60 to-white">
          <div className="w-20 h-20 rounded-full bg-green-100 border-2 border-green-600 flex items-center justify-center mx-auto animate-checkmark-pop">
            <CheckCircle2 className="w-11 h-11 text-green-600" aria-hidden="true" />
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
            Payment Successful
          </h1>

          <div className="mt-4 inline-flex items-baseline justify-center gap-1 text-4xl sm:text-5xl font-black text-[#1F2937]">
            <span className="text-[#DC2626]">₹</span>
            <span>{appointment.totalPayable}</span>
          </div>

          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#6B7280]">
            Paid To
          </p>
          <p className="mt-1 text-base sm:text-lg font-extrabold text-[#DC2626]">
            {appointment.hospitalName}
          </p>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Total Amount Paid: <strong className="text-[#1F2937]">₹{appointment.totalPayable}</strong>
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {/* Full Payment & Appointment Details */}
          <div className="rounded-xl bg-[#FEF2F2]/50 border border-[#E5E7EB] p-4 sm:p-5 text-xs sm:text-sm space-y-2.5">
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Patient Name</span>
              <span className="font-bold text-[#1F2937] text-right">{appointment.patientName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Doctor Name</span>
              <span className="font-bold text-[#1F2937] text-right">
                {appointment.doctorName} ({appointment.doctorSpecialization})
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Hospital/Clinic Name</span>
              <span className="font-semibold text-[#1F2937] text-right">{appointment.hospitalName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Appointment ID</span>
              <span className="font-mono font-bold text-[#DC2626]">{appointment.appointmentId}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Unique Transaction ID</span>
              <span className="font-mono font-bold text-[#1F2937]">{appointment.transactionId}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Receipt ID</span>
              <span className="font-mono font-semibold text-[#1F2937]">{appointment.receiptId}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Appointment Date</span>
              <span className="font-semibold text-[#1F2937]">{appointment.appointmentDateLabel}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Appointment Time</span>
              <span className="font-bold text-[#DC2626]">{appointment.appointmentTime}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Payment Date & Time</span>
              <span className="font-semibold text-[#1F2937]">{appointment.paymentDateTimeLabel}</span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-[#E5E7EB]">
              <span className="text-[#6B7280]">Consultation Fee</span>
              <span className="font-semibold text-[#1F2937]">₹{appointment.consultationFee}</span>
            </div>
            {appointment.gstEnabled && (
              <div className="flex justify-between gap-4">
                <span className="text-[#6B7280]">Demo GST ({appointment.gstPercent}%)</span>
                <span className="font-semibold text-[#1F2937]">₹{appointment.gstAmount}</span>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <span className="font-bold text-[#1F2937]">Total Amount Paid</span>
              <span className="font-extrabold text-[#DC2626]">₹{appointment.totalPayable}</span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-[#E5E7EB]">
              <span className="text-[#6B7280]">Payment Method</span>
              <span className="font-semibold text-[#1F2937]">Demo Payment</span>
            </div>
            <div className="flex justify-between gap-4 items-center">
              <span className="text-[#6B7280]">Payment Status</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
                DEMO SUCCESSFUL
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => downloadAppointmentReceiptPdf(appointment)}
              className="flex-1 py-3.5 px-5 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors shadow-sm inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Your Appointment Receipt</span>
            </button>

            <button
              type="button"
              onClick={onDone}
              className="py-3.5 px-5 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
              <span>Back to Portal</span>
            </button>
          </div>

          <p className="text-[11px] text-center text-[#6B7280] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
            <span>
              Simulated college-project DEMO receipt. No real money has been debited.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
