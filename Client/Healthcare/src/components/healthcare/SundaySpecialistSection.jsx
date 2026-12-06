import {
  Activity,
  Award,
  Brain,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  HeartPulse,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { playConfirmationChime } from '../../utils/chime';
import {
  buildSundaySlots,
  CONSULTATION_FEE,
  generateDemoReceiptId,
  getNextSunday,
  isValidIfsc,
  isValidIndianMobile,
  MAX_SLOTS_PER_SUNDAY,
} from '../../utils/healthcareHelpers';
import { openRazorpay } from './RazorpayCheckout';

const CONDITIONS_TREATED = [
  { label: 'Chronic Migraine & Severe Headaches', icon: Zap },
  { label: 'Brain Stroke & Paralysis Recovery', icon: HeartPulse },
  { label: 'Epilepsy, Seizures & Blackouts', icon: Activity },
  { label: "Parkinson's Disease & Tremors", icon: Brain },
  { label: "Memory Loss, Dementia & Alzheimer's Care", icon: Sparkles },
  { label: 'Vertigo, Balance Disorders & Nerve Pain (Neuropathy)', icon: Stethoscope },
];

const ONSITE_FACILITIES = [
  'Digital Video EEG & Nerve Conduction Study (NCV / EMG)',
  'Acute Stroke Rehabilitation & Neuro-Physiotherapy Guidance',
  'Second-Opinion Consultation for Brain MRI & CT Reports',
];

/**
 * Sunday Visiting Specialist poster + appointment booking + Razorpay/Demo checkout.
 */
export default function SundaySpecialistSection({
  bookedCount,
  onBookingConfirmed,
  onShowToast,
}) {
  const nextSunday = useMemo(() => getNextSunday(new Date()), []);
  const slots = useMemo(() => buildSundaySlots(), []);
  const slotsLeft = Math.max(0, MAX_SLOTS_PER_SUNDAY - bookedCount);
  const isFullyBooked = slotsLeft <= 0;
  const assignedSlot = !isFullyBooked ? slots[bookedCount] : null;

  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [formErrors, setFormErrors] = useState({});

  // Payment & Confirmation Modal state
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentStep, setPaymentStep] = useState('checkout'); // 'checkout' | 'processing' | 'confirmed'
  const [useDemoMode, setUseDemoMode] = useState(
    !import.meta.env.VITE_RAZORPAY_KEY_ID
  );
  const [razorpayError, setRazorpayError] = useState('');

  // Demo checkout fields
  const [accountHolder, setAccountHolder] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [demoErrors, setDemoErrors] = useState({});

  // Confirmed receipt state
  const [confirmedReceipt, setConfirmedReceipt] = useState(null);

  useEffect(() => {
    if (!paymentModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && paymentStep !== 'processing') {
        setPaymentModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paymentModalOpen, paymentStep]);

  const validateAppointmentForm = () => {
    const errs = {};
    if (!patientName.trim() || patientName.trim().length < 3) {
      errs.patientName = 'Patient name is required (minimum 3 characters).';
    }
    if (!isValidIndianMobile(mobile)) {
      errs.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6-9.';
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleProceedToPay = (e) => {
    e.preventDefault();
    if (isFullyBooked) return;
    if (!validateAppointmentForm()) return;

    setRazorpayError('');
    setDemoErrors({});
    setUseDemoMode(!import.meta.env.VITE_RAZORPAY_KEY_ID);
    setPaymentStep('checkout');
    setPaymentModalOpen(true);
  };

  const finalizeSuccess = (receiptId, modeLabel) => {
    const appointment = {
      id: `appt-${Date.now()}`,
      patientName: patientName.trim(),
      mobile: mobile.trim(),
      doctor: 'Dr. Ananya Kulkarni, Neurology',
      sundayDate: nextSunday.displayLabel,
      sundayKey: nextSunday.isoKey,
      slotLabel: assignedSlot?.label || '10:00 AM',
      receiptId,
      amount: CONSULTATION_FEE,
      modeLabel,
      createdAt: new Date().toISOString(),
    };

    setConfirmedReceipt(appointment);
    setPaymentStep('confirmed');
    playConfirmationChime();
    onBookingConfirmed(appointment);

    // Reset form fields
    setPatientName('');
    setMobile('');
    setFormErrors({});
    setAccountHolder('');
    setAccountNumber('');
    setIfsc('');
  };

  const handleRazorpayPay = () => {
    setRazorpayError('');
    openRazorpay({
      patientName: patientName.trim(),
      mobile: mobile.trim(),
      sundayDateLabel: nextSunday.displayLabel,
      slotLabel: assignedSlot?.label || '10:00 AM',
      onSuccess: (paymentId) => {
        finalizeSuccess(paymentId, 'Razorpay Test');
      },
      onFailure: (message) => {
        setRazorpayError(message);
        onShowToast(message, 'error');
      },
      onDismiss: () => {
        onShowToast('Payment cancelled. You can try again or use demo checkout.', 'error');
      },
    });
  };

  const handleDemoPay = (e) => {
    e.preventDefault();
    const errs = {};
    if (!accountHolder.trim()) {
      errs.accountHolder = 'Account holder name is required.';
    }
    if (!/^\d{12}$/.test(accountNumber.trim())) {
      errs.accountNumber = 'Must be exactly 12 digits.';
    }
    if (!isValidIfsc(ifsc)) {
      errs.ifsc = 'Enter a valid IFSC code (e.g., SBIN0001234).';
    }
    setDemoErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setPaymentStep('processing');
    setTimeout(() => {
      finalizeSuccess(generateDemoReceiptId(), 'Demo');
    }, 1800);
  };

  const progressPercent = Math.round((bookedCount / MAX_SLOTS_PER_SUNDAY) * 100);

  return (
    <section
      id="sunday-specialist"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT: SUNDAY SPECIALIST POSTER */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden flex flex-col">
          {/* Red Header Band */}
          <div className="bg-[#DC2626] px-5 py-3 text-white flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold tracking-wider uppercase">
              VISITING SUPERSPECIALIST • EVERY SUNDAY IN AHILYANAGAR
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[#DC2626] text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Verified
            </span>
          </div>

          <div className="p-5 sm:p-6 space-y-5 flex-1">
            {/* Doctor Identity */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
                  Dr. Ananya Kulkarni
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#DC2626] mt-1 flex items-center gap-1.5">
                  <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>MBBS, MD (General Medicine), DM (Neurology), Gold Medalist</span>
                </p>
                <p className="text-sm font-medium text-[#1F2937] mt-1.5">
                  Senior Consultant Neurologist & Brain Specialist (Visiting Consultant, Pune)
                </p>
                <p className="text-xs text-[#6B7280] mt-1">
                  Specialty: Brain, Stroke, Epilepsy, Migraine & Nerve Disorders
                </p>
              </div>
            </div>

            {/* OPD Details Box */}
            <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 p-4 space-y-2 text-xs sm:text-sm text-[#1F2937]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Visiting Day:</strong> Every Sunday Only
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span>
                  <strong>OPD Timings:</strong> 10:00 AM – 4:00 PM (Prior Appointment Mandatory)
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Consulting Center:</strong> Ahilyanagar Neuro & Spine Institute, Pipeline Road, Near Bhistabag Chowk, Savedi, Ahilyanagar - 414003
                </span>
              </div>
            </div>

            {/* Key Conditions Treated */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2.5">
                Key Brain & Neurological Conditions Treated
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONDITIONS_TREATED.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] text-xs font-semibold text-[#1F2937]"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#DC2626] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Diagnostic & Support Facilities On-Site */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                Diagnostic & Support Facilities On-Site
              </h3>
              <ul className="space-y-1.5 text-xs text-[#1F2937]">
                {ONSITE_FACILITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT: APPOINTMENT FORM CARD */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
              <h3 className="text-lg font-extrabold text-[#1F2937] leading-snug">
                Request Doctor Appointment: Dr. Ananya Kulkarni (Neurology)
              </h3>
            </div>

            {/* Fee & Live Slots Counter */}
            <div className="mt-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#1F2937]">
                <span>Consultation Fee: ₹{CONSULTATION_FEE}</span>
                <span className="text-[#DC2626] inline-flex items-center gap-1">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  Slots left: {slotsLeft} / {MAX_SLOTS_PER_SUNDAY}
                </span>
              </div>
              <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-[#E5E7EB]">
                <div
                  className="h-full bg-[#DC2626] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              {assignedSlot && (
                <p className="text-xs text-[#1F2937]">
                  Next available slot:{' '}
                  <strong className="text-[#DC2626]">{assignedSlot.label}</strong>
                </p>
              )}
            </div>

            {/* Form */}
            <form onSubmit={handleProceedToPay} className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="sunday-patient-name"
                  className="block text-xs font-semibold text-[#1F2937] mb-1"
                >
                  Patient Name *
                </label>
                <input
                  id="sunday-patient-name"
                  type="text"
                  placeholder="Enter patient full name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  disabled={isFullyBooked}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] disabled:bg-gray-50"
                />
                {formErrors.patientName && (
                  <p className="text-xs text-[#DC2626] mt-1">{formErrors.patientName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="sunday-mobile"
                  className="block text-xs font-semibold text-[#1F2937] mb-1"
                >
                  Mobile Number *
                </label>
                <input
                  id="sunday-mobile"
                  type="tel"
                  maxLength={10}
                  placeholder="10-digit Indian mobile (e.g., 9822012345)"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  disabled={isFullyBooked}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] disabled:bg-gray-50"
                />
                {formErrors.mobile && (
                  <p className="text-xs text-[#DC2626] mt-1">{formErrors.mobile}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="sunday-date"
                  className="block text-xs font-semibold text-[#1F2937] mb-1"
                >
                  Appointment Date (Upcoming Sunday)
                </label>
                <input
                  id="sunday-date"
                  type="text"
                  readOnly
                  value={nextSunday.displayLabel}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FEF2F2]/60 text-[#1F2937] font-medium border border-[#E5E7EB] rounded-xl cursor-not-allowed"
                />
              </div>

              {/* Consultation Fee Summary */}
              <div className="rounded-xl border border-[#E5E7EB] p-3.5 bg-white space-y-1.5 text-xs">
                <p className="font-bold text-[#1F2937] uppercase tracking-wider text-[11px]">
                  Consultation Fee Summary
                </p>
                <div className="flex justify-between text-[#6B7280]">
                  <span>Specialist OPD Consultation</span>
                  <span>₹{CONSULTATION_FEE}</span>
                </div>
                <div className="flex justify-between text-[#6B7280]">
                  <span>Civic Portal Booking Fee</span>
                  <span>₹0 (Waived)</span>
                </div>
                <div className="pt-1.5 border-t border-[#E5E7EB] flex justify-between text-sm font-extrabold text-[#1F2937]">
                  <span>Total Payable</span>
                  <span className="text-[#DC2626]">₹{CONSULTATION_FEE}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isFullyBooked}
                className="w-full py-3 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] disabled:bg-[#6B7280] disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
              >
                {isFullyBooked ? 'Fully Booked for this Sunday' : 'Proceed to Pay'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* PAYMENT & CONFIRMATION MODAL */}
      {paymentModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => {
            if (paymentStep !== 'processing') setPaymentModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-hidden animate-modal-in"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#DC2626] text-white flex items-center justify-between">
              <h3 id="payment-modal-title" className="text-base font-bold flex items-center gap-2">
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>
                  {paymentStep === 'confirmed'
                    ? 'Appointment & Fee Confirmed'
                    : 'Complete Consultation Payment'}
                </span>
              </h3>
              {paymentStep !== 'processing' && (
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  aria-label="Close payment modal"
                  className="p-1 rounded-lg hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-white"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Body */}
            <div className="p-5">
              {paymentStep === 'checkout' && !useDemoMode && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 p-3.5 text-xs space-y-1">
                    <p className="font-bold text-[#1F2937]">
                      Dr. Ananya Kulkarni (Neurology) – Sunday OPD
                    </p>
                    <p className="text-[#6B7280]">
                      Patient: <strong className="text-[#1F2937]">{patientName}</strong> ({mobile})
                    </p>
                    <p className="text-[#6B7280]">
                      Slot: <strong className="text-[#1F2937]">{nextSunday.displayLabel}</strong> at{' '}
                      <strong className="text-[#DC2626]">{assignedSlot?.label}</strong>
                    </p>
                  </div>

                  {razorpayError && (
                    <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626] p-3 text-xs text-[#DC2626] font-medium">
                      {razorpayError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleRazorpayPay}
                    className="w-full py-3 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  >
                    {razorpayError
                      ? `Try Again — Pay ₹${CONSULTATION_FEE} with Razorpay`
                      : `Pay ₹${CONSULTATION_FEE} with Razorpay`}
                  </button>

                  <div className="flex items-center justify-between text-xs text-[#6B7280] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                      Secured by Razorpay (Test Mode)
                    </span>
                    <button
                      type="button"
                      onClick={() => setUseDemoMode(true)}
                      className="font-semibold text-[#DC2626] hover:underline"
                    >
                      Use demo checkout
                    </button>
                  </div>
                </div>
              )}

              {paymentStep === 'checkout' && useDemoMode && (
                <form onSubmit={handleDemoPay} className="space-y-3.5">
                  <div className="px-3 py-2 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 text-xs font-semibold text-[#DC2626] text-center">
                    UI Prototype / Demo Checkout: no real funds are debited
                  </div>

                  <div>
                    <label htmlFor="demo-holder" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Account Holder Name *
                    </label>
                    <input
                      id="demo-holder"
                      type="text"
                      placeholder="e.g., Rahul Sharma"
                      value={accountHolder}
                      onChange={(e) => setAccountHolder(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                    />
                    {demoErrors.accountHolder && (
                      <p className="text-xs text-[#DC2626] mt-1">{demoErrors.accountHolder}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="demo-account" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Account Number / Reference ID *
                    </label>
                    <input
                      id="demo-account"
                      type="text"
                      maxLength={12}
                      placeholder="Enter 12-digit reference or account number"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                    />
                    {demoErrors.accountNumber && (
                      <p className="text-xs text-[#DC2626] mt-1">{demoErrors.accountNumber}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="demo-ifsc" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      IFSC / Bank Branch Code *
                    </label>
                    <input
                      id="demo-ifsc"
                      type="text"
                      maxLength={11}
                      placeholder="e.g., SBIN0001234"
                      value={ifsc}
                      onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                    />
                    {demoErrors.ifsc && (
                      <p className="text-xs text-[#DC2626] mt-1">{demoErrors.ifsc}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="demo-remarks" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Remarks / Patient Name
                    </label>
                    <input
                      id="demo-remarks"
                      type="text"
                      readOnly
                      value={patientName}
                      className="w-full px-3 py-2 text-sm bg-[#FEF2F2]/60 border border-[#E5E7EB] rounded-xl text-[#1F2937] cursor-not-allowed"
                    />
                  </div>

                  <div className="pt-2 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentModalOpen(false)}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#1F2937] border border-[#E5E7EB] hover:bg-[#FEF2F2]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                    >
                      Send Money (₹{CONSULTATION_FEE})
                    </button>
                  </div>
                </form>
              )}

              {paymentStep === 'processing' && (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full border-4 border-[#FEF2F2] border-t-[#DC2626] animate-spin mx-auto" />
                  <p className="text-sm font-bold text-[#1F2937]">Processing Payment...</p>
                  <div className="w-full h-2 rounded-full bg-[#FEF2F2] overflow-hidden">
                    <div className="h-full w-2/3 bg-[#DC2626] rounded-full animate-pulse" />
                  </div>
                </div>
              )}

              {paymentStep === 'confirmed' && confirmedReceipt && (
                <div className="text-center space-y-4 py-2">
                  {/* Animated SVG Checkmark */}
                  <div className="w-16 h-16 mx-auto rounded-full bg-green-50 border-2 border-green-600 flex items-center justify-center animate-checkmark-pop">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-9 h-9 text-green-600"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-checkmark-draw"
                      />
                    </svg>
                  </div>

                  <div>
                    <h4 className="text-lg font-extrabold text-[#1F2937]">
                      Appointment & Fee Confirmed
                    </h4>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Mode: <strong className="text-[#1F2937]">{confirmedReceipt.modeLabel}</strong>
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FEF2F2] border border-[#E5E7EB] p-3.5 text-left text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Receipt / Payment ID</span>
                      <span className="font-mono font-bold text-[#DC2626]">
                        {confirmedReceipt.receiptId}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Patient</span>
                      <span className="font-semibold text-[#1F2937]">
                        {confirmedReceipt.patientName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Sunday Date</span>
                      <span className="font-semibold text-[#1F2937]">
                        {confirmedReceipt.sundayDate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Time Slot</span>
                      <span className="font-semibold text-[#DC2626]">
                        {confirmedReceipt.slotLabel}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#E5E7EB] pt-1.5">
                      <span className="text-[#6B7280]">Amount Paid</span>
                      <span className="font-extrabold text-[#1F2937]">
                        ₹{confirmedReceipt.amount}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPaymentModalOpen(false)}
                    className="w-full py-2.5 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                  >
                    Done / Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
