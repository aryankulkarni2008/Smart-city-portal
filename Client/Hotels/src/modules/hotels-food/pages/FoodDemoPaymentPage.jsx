import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  KeyRound,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { findOrderingHotel } from '../data/orderingHotels';
import {
  FOOD_ORDER_CONFIG,
  formatCountdownMMSS,
  formatInr,
} from '../data/foodOrderConfig';
import { useFoodOrder } from '../context/useFoodOrder';
import { generateFoodBillPdf } from '../utils/foodBillPdfGenerator';
import CrimsonTransactionModal from '../components/CrimsonTransactionModal';

export default function FoodDemoPaymentPage() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const {
    getPaymentSession,
    expirePaymentSession,
    retryPaymentSession,
    completePaymentSession,
  } = useFoodOrder();

  const hotel = useMemo(() => findOrderingHotel(hotelId), [hotelId]);
  const session = getPaymentSession(hotel?.id);

  const [demoPin, setDemoPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [txModal, setTxModal] = useState({
    open: false,
    phase: 'processing', // 'processing' | 'checkmark' | 'ticket' | 'error'
    order: null,
    errorMessage: '',
  });
  const [downloadingBill, setDownloadingBill] = useState(false);
  const [billMessage, setBillMessage] = useState('');
  const [billError, setBillError] = useState('');

  const submittedPinRef = useRef('');
  const committedOrderRef = useRef(false);

  const [remainingSeconds, setRemainingSeconds] = useState(() => {
    if (!session?.expiresAt) return FOOD_ORDER_CONFIG.paymentSessionSeconds;
    return Math.max(0, Math.ceil((session.expiresAt - Date.now()) / 1000));
  });

  useEffect(() => {
    if (!hotel?.id || !session || session.status !== 'pending' || txModal.open) {
      return undefined;
    }

    const syncTimer = () => {
      const next = Math.max(0, Math.ceil((session.expiresAt - Date.now()) / 1000));
      setRemainingSeconds(next);
      if (next <= 0) {
        expirePaymentSession(hotel.id);
      }
    };

    syncTimer();
    const intervalId = window.setInterval(syncTimer, 500);
    return () => window.clearInterval(intervalId);
  }, [hotel?.id, session, expirePaymentSession, txModal.open]);

  // Execute transaction verification ONLY after Cloche processing finishes
  useEffect(() => {
    if (!txModal.open || txModal.phase !== 'processing' || !hotel?.id) return undefined;

    const processingTimer = window.setTimeout(() => {
      if (committedOrderRef.current) return;
      const result = completePaymentSession(hotel.id, submittedPinRef.current);

      if (!result.ok) {
        let msg = 'Unable to verify payment confirmation. Please retry.';
        if (result.reason === 'expired') {
          msg = 'Payment session expired. Please click Retry Payment to start a new session.';
        } else if (result.reason === 'invalid_pin') {
          msg = `Incorrect confirmation PIN. Please enter ${FOOD_ORDER_CONFIG.demoPin} while time remains.`;
        }
        setPinError(msg);
        setTxModal({
          open: true,
          phase: 'error',
          order: null,
          errorMessage: msg,
        });
        return;
      }

      committedOrderRef.current = true;
      setPinError('');
      setTxModal({
        open: true,
        phase: 'checkmark',
        order: result.order,
        errorMessage: '',
      });
    }, 2650);

    return () => window.clearTimeout(processingTimer);
  }, [txModal.open, txModal.phase, hotel?.id, completePaymentSession]);

  // Transition from Checkmark Morph -> Digital Food Order Confirmation Ticket
  useEffect(() => {
    if (!txModal.open || txModal.phase !== 'checkmark') return undefined;

    const revealTimer = window.setTimeout(() => {
      setTxModal((prev) =>
        prev.phase === 'checkmark' ? { ...prev, phase: 'ticket' } : prev
      );
    }, 900);

    return () => window.clearTimeout(revealTimer);
  }, [txModal.open, txModal.phase]);

  const handleDownloadBill = async () => {
    if (!txModal.order) return;
    setDownloadingBill(true);
    setBillMessage('');
    setBillError('');
    try {
      const fileName = await generateFoodBillPdf(txModal.order);
      setBillMessage(`Your PDF food bill has been downloaded as ${fileName}`);
    } catch (err) {
      setBillError(err?.message || 'Unable to generate PDF bill. Please try again.');
    } finally {
      setDownloadingBill(false);
    }
  };

  const handleCancelTransaction = () => {
    committedOrderRef.current = false;
    setTxModal({
      open: false,
      phase: 'processing',
      order: null,
      errorMessage: '',
    });
  };

  const handleDoneTicket = () => {
    setTxModal({
      open: false,
      phase: 'processing',
      order: null,
      errorMessage: '',
    });
    navigate('/hotels-food', { replace: true });
  };

  if (!hotel) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-line bg-surface-white p-8 shadow-sm space-y-4">
          <h1 className="text-2xl font-extrabold text-text-heading">Hotel Not Found</h1>
          <Link
            to="/hotels-food/hotels"
            className="hf-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            Browse Participating Hotels
          </Link>
        </div>
      </div>
    );
  }

  // Keep modal mounted when transaction succeeded (since completePaymentSession clears pending session)
  if (!session && !txModal.open) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-line bg-surface-white p-8 shadow-sm space-y-4">
          <AlertCircle className="mx-auto h-10 w-10 text-brand-primary" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold text-text-heading">
            No Active Payment Session
          </h1>
          <p className="text-sm text-text-muted">
            Please select your food items and enter delivery details on the checkout page before opening payment.
          </p>
          <Link
            to={`/hotels-food/order/${hotel.id}/checkout`}
            className="hf-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Go to Checkout
          </Link>
        </div>
      </div>
    );
  }

  const isExpired = session ? session.status === 'expired' || remainingSeconds <= 0 : false;
  const progressPct = Math.max(
    0,
    Math.min(
      100,
      Math.round((remainingSeconds / FOOD_ORDER_CONFIG.paymentSessionSeconds) * 100)
    )
  );
  const isUrgent = remainingSeconds <= 30;

  const handleRetry = () => {
    setPinError('');
    setDemoPin('');
    retryPaymentSession(hotel.id);
    setRemainingSeconds(FOOD_ORDER_CONFIG.paymentSessionSeconds);
  };

  const handleSubmitPay = (e) => {
    e.preventDefault();
    if (isExpired) {
      expirePaymentSession(hotel.id);
      return;
    }

    const trimmed = demoPin.trim();
    if (!trimmed) {
      setPinError(
        `Please enter the confirmation PIN (${FOOD_ORDER_CONFIG.demoPin}) to continue.`
      );
      return;
    }

    setPinError('');
    submittedPinRef.current = trimmed;
    committedOrderRef.current = false;
    setBillMessage('');
    setBillError('');
    setTxModal({
      open: true,
      phase: 'processing',
      order: null,
      errorMessage: '',
    });
  };

  return (
    <div className="min-h-screen bg-surface-veryLight px-4 py-8 sm:px-6 lg:px-8">
      <div
        className={`mx-auto max-w-4xl space-y-6 transition-all duration-300 ${
          txModal.open ? 'opacity-25 scale-[0.99] pointer-events-none select-none' : 'opacity-100'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/hotels-food/order/${hotel.id}/checkout`}
            className="hf-btn-text inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Order Summary
          </Link>

          <span className="rounded-full bg-surface-pale px-3 py-1 text-xs font-bold text-brand-dark">
            Step 3 of 3 · Order Payment Confirmation
          </span>
        </div>

        {/* Prominent 2-Minute Countdown Timer Card */}
        {session && (
          <div
            className={`rounded-2xl border p-4 shadow-xs sm:p-5 space-y-3 ${
              isExpired || isUrgent
                ? 'border-brand-primary bg-surface-soft'
                : 'border-line bg-surface-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Clock
                  className={`h-5 w-5 ${
                    isUrgent && !isExpired ? 'text-brand-primary animate-pulse' : 'text-brand-primary'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                    Payment Session Countdown
                  </p>
                  <p className="text-xs text-text-heading">
                    {isExpired
                      ? 'Session timer expired — retry to restart 02:00 window'
                      : 'Complete order confirmation before the 2-minute session expires'}
                  </p>
                </div>
              </div>

              <div
                data-testid="payment-countdown-timer"
                aria-live="polite"
                className={`rounded-xl px-4 py-2 font-mono text-xl font-extrabold tabular-nums ${
                  isExpired || isUrgent
                    ? 'bg-brand-primary text-surface-white'
                    : 'border border-line bg-surface-veryLight text-text-heading'
                }`}
              >
                {isExpired ? '00:00' : formatCountdownMMSS(remainingSeconds)}
              </div>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-line">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isExpired || isUrgent ? 'bg-brand-primary' : 'bg-brand-dark'
                }`}
                style={{ width: `${isExpired ? 0 : progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Expired State vs Active Payment Form */}
        {session && isExpired ? (
          <div
            role="alert"
            className="rounded-2xl border-2 border-brand-primary bg-surface-white p-8 text-center shadow-md space-y-5"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-pale text-brand-primary">
              <AlertTriangle className="h-8 w-8" aria-hidden="true" />
            </div>

            <div className="mx-auto max-w-md space-y-2">
              <h1 className="text-2xl font-extrabold text-text-heading">
                Payment Session Expired
              </h1>
              <p className="text-sm leading-relaxed text-text-muted">
                The 2-minute countdown reached 00:00. Payment confirmation has been stopped, and your order for{' '}
                <strong className="text-text-heading">{session.hotel.name}</strong> and customer information have been preserved.
              </p>
            </div>

            <div className="mx-auto max-w-md rounded-xl border border-line bg-surface-veryLight p-4 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-text-muted">Order ID</span>
                <span className="font-mono font-bold text-text-heading">{session.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Customer</span>
                <span className="font-semibold text-text-heading">{session.customer.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Total Bill Amount</span>
                <span className="font-extrabold text-brand-primary">
                  {formatInr(session.totals.grandTotal)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                className="hf-btn-primary ct-shimmer-btn inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-7 py-2.5 text-sm font-extrabold shadow-md"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retry Payment</span>
              </button>
              <Link
                to={`/hotels-food/order/${hotel.id}/checkout`}
                className="hf-btn-secondary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Edit Order / Details</span>
              </Link>
            </div>
          </div>
        ) : (
          session && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {/* Left: Bill & Status Details */}
              <section className="rounded-2xl border border-line bg-surface-white p-6 shadow-sm md:col-span-5 space-y-4 h-fit">
                <div className="border-b border-line pb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                    Order Payment Details
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-text-heading">
                    {session.hotel.name}
                  </h2>
                </div>

                <dl className="space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between border-b border-line pb-2.5">
                    <dt className="text-text-muted">Order ID</dt>
                    <dd className="font-mono font-bold text-text-heading">{session.orderId}</dd>
                  </div>

                  <div className="flex items-center justify-between border-b border-line pb-2.5">
                    <dt className="text-text-muted">Payment Status</dt>
                    <dd>
                      <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-0.5 text-xs font-extrabold text-amber-800">
                        Pending
                      </span>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between border-b border-line pb-2.5">
                    <dt className="text-text-muted">Customer</dt>
                    <dd className="font-semibold text-text-heading text-right">
                      {session.customer.fullName}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between border-b border-line pb-2.5">
                    <dt className="text-text-muted">Items</dt>
                    <dd className="font-semibold text-text-heading">
                      {session.totals.itemCount} items ({session.totals.totalQuantity} qty)
                    </dd>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <dt className="font-bold text-text-heading">Total Bill Amount</dt>
                    <dd className="text-xl font-extrabold text-brand-primary tabular-nums">
                      {formatInr(session.totals.grandTotal)}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Right: Confirmation PIN Entry Form */}
              <form
                onSubmit={handleSubmitPay}
                noValidate
                className="rounded-2xl border border-line bg-surface-white p-6 shadow-sm sm:p-7 md:col-span-7 space-y-5"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-pale px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-dark">
                    <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                    Simulated Payment Confirmation
                  </span>
                  <h1 className="mt-2.5 text-2xl font-extrabold text-text-heading">
                    Complete Order Payment
                  </h1>
                </div>

                {/* Honest Security Notice without redundant Demo clutter */}
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 space-y-1.5">
                  <div className="flex items-center gap-2 font-extrabold text-amber-900">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>Simulated Payment — Security Notice</span>
                  </div>
                  <p>
                    Enter the simulated confirmation PIN (<code className="rounded bg-white px-1.5 py-0.5 font-mono font-extrabold text-brand-primary border border-amber-300">{FOOD_ORDER_CONFIG.demoPin}</code>) below.
                  </p>
                  <p>
                    <strong>Never enter</strong> a real ATM PIN, UPI PIN, bank password, card CVV, or OTP. No real payment gateway is connected and no real money is transferred.
                  </p>
                </div>

                {/* Confirmation PIN Input */}
                <div>
                  <label
                    htmlFor="demo-payment-pin"
                    className="block text-xs font-bold text-text-heading sm:text-sm"
                  >
                    Confirmation PIN (Simulated PIN – Use {FOOD_ORDER_CONFIG.demoPin}){' '}
                    <span className="text-brand-primary">*</span>
                  </label>

                  <div className="relative mt-2">
                    <KeyRound
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="demo-payment-pin"
                      type={showPin ? 'text' : 'password'}
                      inputMode="numeric"
                      maxLength={6}
                      autoComplete="off"
                      value={demoPin}
                      onChange={(e) => {
                        setDemoPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                        if (pinError) setPinError('');
                      }}
                      placeholder="Enter confirmation PIN (1234)"
                      aria-invalid={Boolean(pinError)}
                      aria-describedby={pinError ? 'demo-pin-error' : undefined}
                      className={`w-full rounded-xl border py-3 pl-10 pr-12 font-mono text-lg font-extrabold tracking-[0.3em] text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 ${
                        pinError ? 'border-brand-primary bg-surface-soft' : 'border-line bg-surface-veryLight'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPin((prev) => !prev)}
                      aria-label={showPin ? 'Hide confirmation PIN' : 'Show confirmation PIN'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-text-muted hover:bg-surface-pale hover:text-brand-primary"
                    >
                      {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {pinError && (
                    <div
                      id="demo-pin-error"
                      role="alert"
                      className="mt-2.5 flex items-start gap-2 rounded-xl border border-brand-light/40 bg-surface-pale px-3.5 py-2.5 text-xs font-bold text-brand-dark"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                      <span>{pinError}</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="hf-btn-primary ct-shimmer-btn ct-tactile-item flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold shadow-md sm:text-base"
                >
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>Pay · {formatInr(session.totals.grandTotal)}</span>
                </button>
              </form>
            </div>
          )
        )}
      </div>

      {/* Unified Cloche Transaction Animation & Food Order Confirmation Ticket Modal */}
      <CrimsonTransactionModal
        isOpen={txModal.open}
        type="food"
        phase={txModal.phase}
        pendingSession={session}
        order={txModal.order}
        errorMessage={txModal.errorMessage}
        onCancel={handleCancelTransaction}
        onDownloadBill={handleDownloadBill}
        downloadingBill={downloadingBill}
        billMessage={billMessage}
        billError={billError}
        onDone={handleDoneTicket}
      />
    </div>
  );
}
