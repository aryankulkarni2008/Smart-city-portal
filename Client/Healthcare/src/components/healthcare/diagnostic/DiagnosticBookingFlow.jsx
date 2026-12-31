import { useCallback, useEffect, useRef, useState } from 'react';
import { playConfirmationChime } from '../../../utils/chime';
import {
  calculateDiagnosticBill,
  DIAG_DEMO_GST_PERCENT,
  generateDiagnosticBookingIds,
} from '../../../utils/diagnosticBookingHelpers';
import DiagnosticBlueAnimation from './DiagnosticBlueAnimation';
import DiagnosticBookingForm from './DiagnosticBookingForm';
import DiagnosticBookingSummary from './DiagnosticBookingSummary';
import DiagnosticCenterListing from './DiagnosticCenterListing';
import DiagnosticDemoPayment from './DiagnosticDemoPayment';
import DiagnosticPaymentSuccess from './DiagnosticPaymentSuccess';

/**
 * Orchestrates the 6-step Online Diagnostic Service Booking & Demo Payment flow
 * exclusively for the Diagnostic Center poster.
 */
export default function DiagnosticBookingFlow({
  initialSearch = '',
  initialArea = 'all',
  bookedSlots,
  onCloseToMain,
  onBookingCompleted,
}) {
  // 'listing' | 'form' | 'summary' | 'payment' | 'animating' | 'success'
  const [step, setStep] = useState('listing');
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [draft, setDraft] = useState(null);
  const [pendingIds, setPendingIds] = useState(null);
  const [gstEnabled, setGstEnabled] = useState(false);
  const [completedBooking, setCompletedBooking] = useState(null);

  const committedRef = useRef(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const handleBookCenter = (center) => {
    setSelectedCenter(center);
    setDraft(null);
    setPendingIds(null);
    committedRef.current = false;
    setStep('form');
  };

  const handleSubmitToSummary = (formDraft) => {
    setDraft(formDraft);
    setPendingIds((prev) => prev || generateDiagnosticBookingIds());
    committedRef.current = false;
    setStep('summary');
  };

  const handleAnimationComplete = useCallback(() => {
    if (committedRef.current || !draft || !pendingIds) return;
    committedRef.current = true;

    const { center, selectedServices } = draft;
    const bill = calculateDiagnosticBill(selectedServices, gstEnabled, DIAG_DEMO_GST_PERCENT);
    const now = new Date();

    const appointmentDateLabel = new Date(`${draft.appointmentDate}T00:00:00`).toLocaleDateString(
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
      id: pendingIds.bookingId,
      isDiagnosticBooking: true,
      bookingId: pendingIds.bookingId,
      transactionId: pendingIds.transactionId,
      receiptId: pendingIds.receiptId,
      centerId: center.id,
      centerName: center.name,
      centerAddress: center.address,
      centerContact: center.contact,
      centerEmail: center.email,
      selectedServices,
      patientName: draft.patientName.trim(),
      patientAge: draft.patientAge,
      patientGender: draft.patientGender,
      patientMobile: draft.patientMobile,
      patientEmail: draft.patientEmail.trim(),
      patientAddress: draft.patientAddress.trim(),
      patientCity: draft.patientCity.trim(),
      patientPincode: draft.patientPincode,
      referringDoctorName: draft.referringDoctorName.trim(),
      referringDoctorContact: draft.referringDoctorContact.trim(),
      referringHospital: draft.referringHospital.trim(),
      appointmentDate: draft.appointmentDate,
      appointmentDateLabel,
      appointmentTime: draft.appointmentTime,
      bookingDateLabel,
      paymentDateTimeLabel,
      subtotal: bill.subtotal,
      gstEnabled: bill.gstEnabled,
      gstPercent: bill.gstPercent,
      gstAmount: bill.gstAmount,
      grandTotal: bill.grandTotal,
      paymentMethod: 'Online Portal Payment',
      paymentStatus: 'CONFIRMED',
      createdAt: now.toISOString(),
    };

    playConfirmationChime();
    setCompletedBooking(finalized);
    onBookingCompleted(finalized);
    setStep('success');
  }, [draft, gstEnabled, onBookingCompleted, pendingIds]);

  const activeBill = draft
    ? calculateDiagnosticBill(draft.selectedServices, gstEnabled, DIAG_DEMO_GST_PERCENT)
    : null;

  return (
    <div className="min-h-[70vh] bg-gray-50/40 pb-12">
      {step === 'listing' && (
        <DiagnosticCenterListing
          initialSearch={initialSearch}
          initialArea={initialArea}
          onBack={onCloseToMain}
          onBookCenter={handleBookCenter}
        />
      )}

      {step === 'form' && selectedCenter && (
        <DiagnosticBookingForm
          center={selectedCenter}
          initialDraft={draft}
          bookedSlots={bookedSlots}
          onBack={() => setStep('listing')}
          onSubmitToSummary={handleSubmitToSummary}
        />
      )}

      {step === 'summary' && draft && pendingIds && (
        <DiagnosticBookingSummary
          draft={draft}
          bookingId={pendingIds.bookingId}
          gstEnabled={gstEnabled}
          onToggleGst={setGstEnabled}
          onBack={() => setStep('form')}
          onProceedToPayment={() => {
            committedRef.current = false;
            setStep('payment');
          }}
        />
      )}

      {step === 'payment' && draft && pendingIds && activeBill && (
        <DiagnosticDemoPayment
          draft={draft}
          bookingId={pendingIds.bookingId}
          bill={activeBill}
          onBack={() => setStep('summary')}
          onPinVerified={() => {
            committedRef.current = false;
            setStep('animating');
          }}
        />
      )}

      {step === 'animating' && activeBill && (
        <DiagnosticBlueAnimation
          amount={activeBill.grandTotal}
          onComplete={handleAnimationComplete}
        />
      )}

      {step === 'success' && completedBooking && (
        <DiagnosticPaymentSuccess
          booking={completedBooking}
          onDone={onCloseToMain}
        />
      )}
    </div>
  );
}
