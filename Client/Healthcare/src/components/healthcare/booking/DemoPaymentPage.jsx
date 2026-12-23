import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  Lock,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DEMO_PAYMENT_PIN,
  formatCountdownMMSS,
  PAYMENT_TIMEOUT_SECONDS,
} from '../../../utils/appointmentBookingHelpers';

/**
 * Step 4: Simulated Demo Payment Page with 2-minute countdown and Demo PIN (1234).
 */
export default function DemoPaymentPage({
  draft,
  appointmentId,
  feeBreakdown,
  onBack,
  onPinVerified,
}) {
  const [secondsLeft, setSecondsLeft] = useState(PAYMENT_TIMEOUT_SECONDS);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');

  const isExpired = secondsLeft <= 0;

  useEffect(() => {
    if (isExpired) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isExpired]);

  const handleRetryPayment = () => {
    setSecondsLeft(PAYMENT_TIMEOUT_SECONDS);
    setPin('');
    setPinError('');
  };

  const handlePinChange = (raw) => {
    const cleaned = raw.replace(/\D/g, '').slice(0, 4);
    setPin(cleaned);
    if (pinError) setPinError('');

    if (cleaned.length === 4 && !isExpired) {
      if (cleaned === DEMO_PAYMENT_PIN) {
        onPinVerified();
      } else {
        setPinError('Incorrect Demo Payment PIN. Please enter 1234 to continue.');
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isExpired) return;
    if (pin.trim() === DEMO_PAYMENT_PIN) {
      onPinVerified();
    } else {
      setPinError('Incorrect Demo Payment PIN. Use fixed demo PIN: 1234.');
    }
  };

  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Back to Fee Summary</span>
      </button>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-md overflow-hidden">
        {/* Top Banner */}
        <div className="bg-[#DC2626] px-6 py-4 text-white flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/90">
              Simulated Demo Payment • College Project Only
            </p>
            <h1 className="text-lg sm:text-xl font-extrabold mt-0.5">
              Demo Consultation Fee Payment
            </h1>
          </div>
          <div
            className={`px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold flex items-center gap-1.5 ${
              secondsLeft <= 30
                ? 'bg-white text-[#DC2626]'
                : 'bg-white/15 text-white'
            }`}
            aria-live="polite"
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{formatCountdownMMSS(secondsLeft)}</span>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Security Notice */}
          <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 p-3.5 flex items-start gap-2.5 text-xs text-[#1F2937]">
            <ShieldAlert className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#DC2626]">Simulated Demo Payment Notice</p>
              <p className="mt-0.5 text-[#6B7280]">
                No real payment is processed. Never enter any real UPI PIN, ATM PIN, OTP, or bank credentials. Use fixed demonstration PIN: <strong className="text-[#1F2937]">1234</strong>.
              </p>
            </div>
          </div>

          {/* Appointment & Payment Summary */}
          <div className="rounded-xl border border-[#E5E7EB] p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Hospital/Clinic Name</span>
              <span className="font-bold text-[#1F2937] text-right">{draft.facility.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Doctor Name</span>
              <span className="font-semibold text-[#1F2937] text-right">{draft.doctor.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Patient Name</span>
              <span className="font-semibold text-[#1F2937] text-right">{draft.patientName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Appointment ID</span>
              <span className="font-mono font-bold text-[#1F2937]">{appointmentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Consultation Fee</span>
              <span className="font-semibold text-[#1F2937]">₹{feeBreakdown.consultationFee}</span>
            </div>
            {feeBreakdown.gstEnabled && (
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Demo GST ({feeBreakdown.gstPercent}%)</span>
                <span className="font-semibold text-[#1F2937]">₹{feeBreakdown.gstAmount}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-[#E5E7EB]">
              <span className="font-bold text-[#1F2937]">Total Payable Amount</span>
              <span className="text-lg font-extrabold text-[#DC2626]">
                ₹{feeBreakdown.totalPayable}
              </span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-[#6B7280]">Payment Status</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30">
                {isExpired ? 'Expired' : 'Pending'}
              </span>
            </div>
          </div>

          {/* Expired State vs Active PIN Entry */}
          {isExpired ? (
            <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626] p-5 text-center space-y-3">
              <AlertTriangle className="w-10 h-10 text-[#DC2626] mx-auto" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#DC2626]">
                Payment Session Expired
              </h2>
              <p className="text-xs text-[#6B7280]">
                The 2-minute demo payment window ended. Your appointment details, doctor, and consultation fee are preserved.
              </p>
              <button
                type="button"
                onClick={handleRetryPayment}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Retry Payment</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="demo-payment-pin"
                  className="block text-xs font-bold text-[#1F2937] mb-1.5 flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                  <span>Demo Payment PIN (Fixed Demo PIN: 1234)</span>
                </label>
                <input
                  id="demo-payment-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  autoFocus
                  placeholder="Enter Demo Payment PIN"
                  value={pin}
                  onChange={(e) => handlePinChange(e.target.value)}
                  className="w-full px-4 py-3 text-center text-lg font-mono tracking-[0.5em] border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {pinError && (
                  <p className="text-xs text-[#DC2626] font-semibold mt-1.5">{pinError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
              >
                Verify PIN & Process Demo Payment
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
