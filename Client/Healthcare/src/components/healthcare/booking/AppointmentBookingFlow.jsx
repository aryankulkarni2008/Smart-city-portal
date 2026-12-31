import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BOOKING_CATEGORY_LABELS,
  calculateFeeBreakdown,
  DEMO_GST_PERCENT,
  generateUniqueBookingIds,
} from '../../../utils/appointmentBookingHelpers';
import { playConfirmationChime } from '../../../utils/chime';
import AppointmentRegistrationForm from './AppointmentRegistrationForm';
import AppointmentSummaryStep from './AppointmentSummaryStep';
import CategoryListingView from './CategoryListingView';
import DemoPaymentPage from './DemoPaymentPage';
import DoctorTransactionProcessing from './DoctorTransactionProcessing';
import PaymentSuccessScreen from './PaymentSuccessScreen';

/**
 * Orchestrates the 6-step Online Doctor Appointment Booking & Demo Payment workflow
 * exclusively for the first four Healthcare categories:
 * 1. Doctor Directory (hospitals)
 * 2. Clinics & Dispensaries (clinics)
 * 3. Dental Clinics (dental)
 * 4. Eye Hospital (eye)
 */
export default function AppointmentBookingFlow({
  category,
  initialSearch = '',
  initialArea = 'all',
  bookedSlots,
  onCloseToMain,
  onAppointmentCompleted,
}) {
  // 'listing' | 'register' | 'summary' | 'payment' | 'animating' | 'success'
  const [step, setStep] = useState('listing');
  const [selectedContext, setSelectedContext] = useState({
    category,
    facility: null,
    doctor: null,
  });
  const [bookingDraft, setBookingDraft] = useState(null);
  const [pendingIds, setPendingIds] = useState(null);
  const [gstEnabled, setGstEnabled] = useState(false);
  const [completedAppointment, setCompletedAppointment] = useState(null);

  // Idempotency guard so animation completion cannot commit duplicate appointments
  const committedRef = useRef(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const handleTakeAppointment = ({ category: cat, facility, doctor }) => {
    setSelectedContext({ category: cat, facility, doctor });
    setBookingDraft(null);
    setPendingIds(null);
    committedRef.current = false;
    setStep('register');
  };

  const handleSubmitToSummary = (draft) => {
    setBookingDraft(draft);
    // Generate unique IDs once per draft if not already generated
    setPendingIds((prev) => prev || generateUniqueBookingIds());
    committedRef.current = false;
    setStep('summary');
  };

  const handleProceedToPayment = () => {
    committedRef.current = false;
    setStep('payment');
  };

  const handlePinVerified = () => {
    committedRef.current = false;
    setStep('animating');
  };

  const handleAnimationComplete = useCallback(() => {
    if (committedRef.current || !bookingDraft || !pendingIds) return;
    committedRef.current = true;

    const { doctor, facility, category: cat } = bookingDraft;
    const fee = calculateFeeBreakdown(doctor.consultationFee, gstEnabled, DEMO_GST_PERCENT);
    const now = new Date();

    const appointmentDateLabel = new Date(`${bookingDraft.appointmentDate}T00:00:00`).toLocaleDateString(
      'en-IN',
      { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }
    );

    const bookingDateLabel = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const paymentDateTimeLabel = now.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const finalized = {
      id: pendingIds.appointmentId,
      appointmentId: pendingIds.appointmentId,
      transactionId: pendingIds.transactionId,
      receiptId: pendingIds.receiptId,
      category: cat,
      categoryLabel: BOOKING_CATEGORY_LABELS[cat],
      hospitalId: facility.id,
      hospitalName: facility.name,
      hospitalAddress: facility.address,
      hospitalContact: facility.contact,
      hospitalEmail: facility.email,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization,
      doctorQualification: doctor.qualification,
      doctorPhone: doctor.phone,
      doctorEmail: doctor.email,
      patientName: bookingDraft.patientName.trim(),
      patientAge: bookingDraft.patientAge,
      patientGender: bookingDraft.patientGender,
      patientMobile: bookingDraft.patientMobile,
      patientEmail: bookingDraft.patientEmail.trim(),
      patientAddress: bookingDraft.patientAddress.trim(),
      patientCity: bookingDraft.patientCity.trim(),
      patientPincode: bookingDraft.patientPincode,
      appointmentDate: bookingDraft.appointmentDate,
      appointmentDateLabel,
      appointmentTime: bookingDraft.appointmentTime,
      reason: bookingDraft.reason.trim(),
      additionalInfo: bookingDraft.additionalInfo.trim(),
      bookingDateLabel,
      paymentDateTimeLabel,
      consultationFee: fee.consultationFee,
      gstEnabled: fee.gstEnabled,
      gstPercent: fee.gstPercent,
      gstAmount: fee.gstAmount,
      totalPayable: fee.totalPayable,
      paymentMethod: 'Online Portal Payment',
      paymentStatus: 'CONFIRMED',
      createdAt: now.toISOString(),
    };

    playConfirmationChime();
    setCompletedAppointment(finalized);
    onAppointmentCompleted(finalized);
    setStep('success');
  }, [bookingDraft, gstEnabled, onAppointmentCompleted, pendingIds]);

  const activeFeeBreakdown = bookingDraft
    ? calculateFeeBreakdown(bookingDraft.doctor.consultationFee, gstEnabled, DEMO_GST_PERCENT)
    : null;

  return (
    <div className="min-h-[70vh] bg-gray-50/40 pb-12">
      {step === 'listing' && (
        <CategoryListingView
          category={category}
          initialSearch={initialSearch}
          initialArea={initialArea}
          onBack={onCloseToMain}
          onTakeAppointment={handleTakeAppointment}
        />
      )}

      {step === 'register' && (
        <AppointmentRegistrationForm
          category={selectedContext.category}
          facility={selectedContext.facility}
          initialDoctor={selectedContext.doctor}
          initialFormState={bookingDraft}
          bookedSlots={bookedSlots}
          onBack={() => setStep('listing')}
          onSubmitToSummary={handleSubmitToSummary}
        />
      )}

      {step === 'summary' && bookingDraft && pendingIds && (
        <AppointmentSummaryStep
          draft={bookingDraft}
          appointmentId={pendingIds.appointmentId}
          gstEnabled={gstEnabled}
          onToggleGst={setGstEnabled}
          onBack={() => setStep('register')}
          onProceedToPayment={handleProceedToPayment}
        />
      )}

      {step === 'payment' && bookingDraft && pendingIds && activeFeeBreakdown && (
        <DemoPaymentPage
          draft={bookingDraft}
          appointmentId={pendingIds.appointmentId}
          feeBreakdown={activeFeeBreakdown}
          onBack={() => setStep('summary')}
          onPinVerified={handlePinVerified}
        />
      )}

      {step === 'animating' && activeFeeBreakdown && bookingDraft && (
        <div
          className="min-h-[65vh] flex items-center justify-center px-4 py-8 animate-backdrop-fade"
          style={{
            background:
              'radial-gradient(circle at center, rgba(254, 242, 242, 0.75) 0%, rgba(17, 24, 39, 0.06) 100%)',
          }}
        >
          <div className="w-full max-w-lg">
            <DoctorTransactionProcessing
              doctorName={bookingDraft.doctor?.name}
              hospitalName={bookingDraft.facility?.name}
              amount={activeFeeBreakdown.totalPayable}
              durationMs={2600}
              onComplete={handleAnimationComplete}
            />
          </div>
        </div>
      )}

      {step === 'success' && completedAppointment && (
        <PaymentSuccessScreen
          appointment={completedAppointment}
          onDone={onCloseToMain}
        />
      )}
    </div>
  );
}
