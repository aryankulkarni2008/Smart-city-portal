import { downloadAppointmentReceiptPdf } from '../../../utils/pdfReceiptGenerator';
import AppointmentConfirmationAnimation from './AppointmentConfirmationAnimation';

/**
 * Step 6: Universal Premium Crimson-and-White Payment Success & Confirmation Screen.
 */
export default function PaymentSuccessScreen({ appointment, onDone }) {
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <AppointmentConfirmationAnimation
        patientName={appointment.patientName}
        doctorName={appointment.doctorName}
        doctorMeta={`${appointment.doctorSpecialization}${appointment.doctorQualification ? ` • ${appointment.doctorQualification}` : ''}`}
        hospitalName={appointment.hospitalName}
        appointmentDate={appointment.appointmentDateLabel}
        appointmentTime={appointment.appointmentTime}
        consultationFee={appointment.consultationFee}
        gstEnabled={appointment.gstEnabled}
        gstPercent={appointment.gstPercent}
        gstAmount={appointment.gstAmount}
        amountPaid={appointment.totalPayable}
        appointmentId={appointment.appointmentId}
        transactionRef={appointment.transactionId}
        paymentStatus={appointment.paymentStatus}
        onDownloadReceipt={() => downloadAppointmentReceiptPdf(appointment)}
        onDone={onDone}
        doneLabel="Back to Portal"
      />
    </section>
  );
}
