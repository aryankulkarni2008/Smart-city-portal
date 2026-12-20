import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ShieldCheck,
  AlertCircle,
  ArrowLeft,
  XCircle,
  CheckCircle2,
  RotateCcw,
  KeyRound,
} from "lucide-react";
import {
  DEMO_CONFIRMATION_CODE,
  getTempleWithDonationMeta,
  isTempleDonationEligible,
} from "../data/templeDonationData";
import { useDonation } from "../context/useDonation";
import { formatInrAmount } from "../utils/donationUtils";
import DonationFlowShell from "../components/DonationFlowShell";
import PaymentSessionTimer, { SessionExpiredCard } from "../components/PaymentSessionTimer";
import DemoPaymentAnimation from "../components/DemoPaymentAnimation";

export default function DemoConfirmationPage({ destinations }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    activeSession,
    backToPaymentMethods,
    markSessionExpired,
    retryPaymentSession,
    cancelActivePayment,
    completeDemoPayment,
  } = useDonation();

  const [confirmationCode, setConfirmationCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [animatingTransaction, setAnimatingTransaction] = useState(null);

  const rawDestination = useMemo(
    () => destinations.find((d) => d.slug === slug),
    [destinations, slug]
  );
  const temple = useMemo(
    () => (isTempleDonationEligible(rawDestination) ? getTempleWithDonationMeta(rawDestination) : null),
    [rawDestination]
  );

  // Render full-screen green animation immediately after successful confirmation
  // (checked before activeSession guards because completeDemoPayment clears activeSession)
  if (animatingTransaction && temple) {
    return (
      <DemoPaymentAnimation
        templeName={temple.name}
        amountText={formatInrAmount(animatingTransaction.amount)}
        onComplete={() => {
          navigate(
            `/tourism/donate/${temple.slug}/success?tx=${encodeURIComponent(
              animatingTransaction.transactionId
            )}`,
            { replace: true }
          );
        }}
      />
    );
  }

  if (!temple) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1F2937]">Temple Not Found</h1>
        <Link
          to="/tourism/category/famous-temples"
          className="tourism-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
        >
          <span>Back to Famous Temples</span>
        </Link>
      </div>
    );
  }

  const hasValidSessionForTemple = activeSession && activeSession.templeSlug === temple.slug;

  if (!hasValidSessionForTemple) {
    return (
      <DonationFlowShell
        temple={temple}
        currentStep="confirm"
        backTo={`/tourism/donate/${temple.slug}`}
        backLabel="Start Donation"
      >
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#1F2937]">No Active Demo Payment Session</h2>
          <p className="text-sm text-[#6B7280] max-w-md mx-auto">
            Please submit your donor details and choose a demo payment method before confirming.
          </p>
          <Link
            to={`/tourism/donate/${temple.slug}`}
            className="tourism-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <span>Open Temple Donation Form</span>
          </Link>
        </div>
      </DonationFlowShell>
    );
  }

  if (activeSession.status === "expired") {
    return (
      <DonationFlowShell
        temple={temple}
        currentStep="confirm"
        amount={activeSession.donor.amount}
        backTo={`/tourism/donate/${temple.slug}`}
        backLabel="Edit Donor Details"
      >
        <SessionExpiredCard
          templeSlug={temple.slug}
          onRetry={() => {
            setCodeError("");
            setConfirmationCode("");
            retryPaymentSession();
            navigate(`/tourism/donate/${temple.slug}/payment`);
          }}
        />
      </DonationFlowShell>
    );
  }

  if (activeSession.status === "cancelled") {
    return (
      <DonationFlowShell
        temple={temple}
        currentStep="confirm"
        amount={activeSession.donor.amount}
        backTo={`/tourism/destinations/${temple.slug}`}
        backLabel={`Back to ${temple.name}`}
      >
        <div className="rounded-2xl border border-[#FCA5A5] bg-white p-6 sm:p-8 text-center space-y-5 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
            <XCircle className="h-7 w-7" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-xl font-extrabold text-[#1F2937]">Demo Payment Cancelled</h2>
            <p className="text-sm text-[#6B7280]">
              This demo transaction was cancelled. No payment was recorded and no receipt was
              generated.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCodeError("");
                setConfirmationCode("");
                retryPaymentSession();
                navigate(`/tourism/donate/${temple.slug}/payment`);
              }}
              className="tourism-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retry Demo Payment</span>
            </button>
            <Link
              to={`/tourism/destinations/${temple.slug}`}
              className="tourism-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Temple Details</span>
            </Link>
          </div>
        </div>
      </DonationFlowShell>
    );
  }

  if (!activeSession.paymentMethodId) {
    return (
      <DonationFlowShell
        temple={temple}
        currentStep="confirm"
        amount={activeSession.donor.amount}
        backTo={`/tourism/donate/${temple.slug}/payment`}
        backLabel="Select Payment Method"
      >
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#1F2937]">Payment Method Not Selected</h2>
          <p className="text-sm text-[#6B7280]">
            Please select a demo payment method before proceeding to confirmation.
          </p>
          <Link
            to={`/tourism/donate/${temple.slug}/payment`}
            className="tourism-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <span>Choose Demo Payment Method</span>
          </Link>
        </div>
      </DonationFlowShell>
    );
  }

  function handleBackToMethods() {
    backToPaymentMethods();
    navigate(`/tourism/donate/${temple.slug}/payment`);
  }

  function handleConfirmSubmit(e) {
    e.preventDefault();
    const trimmed = confirmationCode.trim();
    if (!trimmed) {
      setCodeError("Please enter the demo confirmation code (1234) to proceed.");
      return;
    }

    const result = completeDemoPayment(trimmed);
    if (!result.ok) {
      if (result.reason === "expired") {
        setCodeError("Demo payment session expired. Please try again.");
      } else if (result.reason === "invalid_code") {
        setCodeError(
          `Incorrect demo confirmation code. Enter ${DEMO_CONFIRMATION_CODE} for this simulated demo.`
        );
      } else {
        setCodeError("Unable to validate this demo payment session. Please retry.");
      }
      return;
    }

    setCodeError("");
    setAnimatingTransaction(result.transaction);
  }

  return (
    <DonationFlowShell
      temple={temple}
      currentStep="confirm"
      amount={activeSession.donor.amount}
      backTo={`/tourism/donate/${temple.slug}/payment`}
      backLabel="Back to Payment Methods"
    >
      <PaymentSessionTimer
        sessionExpiresAt={activeSession.sessionExpiresAt}
        onExpire={markSessionExpired}
      />

      <div className="tourism-two-col-lg">
        <form
          onSubmit={handleConfirmSubmit}
          noValidate
          className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-7 shadow-sm space-y-5"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#B91C1C]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#DC2626]" />
              <span>Simulated Confirmation Step</span>
            </span>
            <h1 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#1F2937]">
              Confirm Simulated Demo Payment
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#6B7280]">
              This is a simulated confirmation code solely for capstone project demonstration. It is{" "}
              <strong className="text-[#1F2937]">not</strong> a real banking PIN, UPI PIN, card PIN,
              or OTP.
            </p>
          </div>

          <div className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] p-4 space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C]">
              Presentation Demo Code
            </p>
            <p className="text-xs sm:text-sm text-[#1F2937]">
              Use the simulated confirmation code{" "}
              <code className="rounded-md bg-white border border-[#FCA5A5] px-2 py-0.5 font-mono font-extrabold text-[#DC2626]">
                {DEMO_CONFIRMATION_CODE}
              </code>{" "}
              to complete this demo transaction. Entering any other code will reject the attempt.
            </p>
          </div>

          <div>
            <label
              htmlFor="demo-confirmation-code"
              className="block text-xs sm:text-sm font-bold text-[#1F2937] mb-1.5"
            >
              Demo Confirmation Code <span className="text-[#DC2626]">*</span>
            </label>
            <div className="relative">
              <KeyRound className="h-4 w-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="demo-confirmation-code"
                type="text"
                inputMode="numeric"
                maxLength={8}
                autoComplete="off"
                value={confirmationCode}
                onChange={(e) => {
                  setConfirmationCode(e.target.value);
                  if (codeError) setCodeError("");
                }}
                placeholder="Enter demo confirmation code"
                aria-invalid={Boolean(codeError)}
                aria-describedby={codeError ? "err-demo-code" : undefined}
                className={`w-full rounded-lg border pl-10 pr-4 py-3 text-base font-mono font-bold tracking-widest text-[#1F2937] focus:border-[#DC2626] focus:outline-none ${
                  codeError ? "tourism-input-error border-[#DC2626]" : "border-[#E5E7EB]"
                }`}
              />
            </div>

            {codeError && (
              <div
                id="err-demo-code"
                role="alert"
                className="mt-2 rounded-lg bg-[#FEE2E2] px-3 py-2 flex items-start gap-2 text-xs font-semibold text-[#B91C1C]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{codeError}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E7EB]">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleBackToMethods}
                className="tourism-btn-secondary inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={cancelActivePayment}
                className="tourism-btn-text inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold"
              >
                <XCircle className="h-4 w-4" />
                <span>Cancel Payment</span>
              </button>
            </div>

            <button
              type="submit"
              className="tourism-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold shadow-sm"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Confirm Demo Payment</span>
            </button>
          </div>
        </form>

        <aside className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-sm space-y-4 h-fit">
          <h2 className="text-lg font-extrabold text-[#1F2937] border-b border-[#E5E7EB] pb-3">
            Transaction Verification Summary
          </h2>

          <dl className="space-y-3 text-sm">
            <div className="flex flex-col gap-0.5 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Paid To</dt>
              <dd className="font-bold text-[#1F2937]">{activeSession.templeName}</dd>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Donor Name</dt>
              <dd className="font-semibold text-[#1F2937]">{activeSession.donor.fullName}</dd>
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Amount</dt>
              <dd className="text-lg font-extrabold text-[#DC2626] tabular-nums">
                {formatInrAmount(activeSession.donor.amount)}
              </dd>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Selected Method</dt>
              <dd className="font-semibold text-[#B91C1C]">{activeSession.paymentMethodLabel}</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">
                Demo Transaction Reference
              </dt>
              <dd className="font-mono text-xs sm:text-sm font-bold text-[#1F2937]">
                {activeSession.demoRef}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </DonationFlowShell>
  );
}
