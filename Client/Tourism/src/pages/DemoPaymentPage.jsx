import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Smartphone,
  CreditCard,
  Landmark,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  XCircle,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import {
  DEMO_PAYMENT_METHODS,
  getTempleWithDonationMeta,
  isTempleDonationEligible,
} from "../data/templeDonationData";
import { useDonation } from "../context/useDonation";
import { formatInrAmount } from "../utils/donationUtils";
import DonationFlowShell from "../components/DonationFlowShell";
import PaymentSessionTimer, { SessionExpiredCard } from "../components/PaymentSessionTimer";

function getMethodIcon(methodId) {
  if (methodId === "upi-demo") return Smartphone;
  if (methodId === "net-banking-demo") return Landmark;
  return CreditCard;
}

export default function DemoPaymentPage({ destinations }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    activeSession,
    selectPaymentMethod,
    proceedToConfirmation,
    markSessionExpired,
    retryPaymentSession,
    cancelActivePayment,
  } = useDonation();

  const [methodError, setMethodError] = useState("");

  const rawDestination = useMemo(
    () => destinations.find((d) => d.slug === slug),
    [destinations, slug]
  );
  const temple = useMemo(
    () => (isTempleDonationEligible(rawDestination) ? getTempleWithDonationMeta(rawDestination) : null),
    [rawDestination]
  );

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
        currentStep="payment"
        backTo={`/tourism/donate/${temple.slug}`}
        backLabel="Go to Donation Form"
      >
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#1F2937]">Donor Information Required</h2>
          <p className="text-sm text-[#6B7280] max-w-md mx-auto">
            Please enter your donor details on the Temple Donation form before starting the demo
            payment session.
          </p>
          <Link
            to={`/tourism/donate/${temple.slug}`}
            className="tourism-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <span>Open Temple Donation Form</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </DonationFlowShell>
    );
  }

  if (activeSession.status === "expired") {
    return (
      <DonationFlowShell
        temple={temple}
        currentStep="payment"
        amount={activeSession.donor.amount}
        backTo={`/tourism/donate/${temple.slug}`}
        backLabel="Edit Donor Details"
      >
        <SessionExpiredCard
          templeSlug={temple.slug}
          onRetry={() => {
            setMethodError("");
            retryPaymentSession();
          }}
        />
      </DonationFlowShell>
    );
  }

  if (activeSession.status === "cancelled") {
    return (
      <DonationFlowShell
        temple={temple}
        currentStep="payment"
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
              You cancelled the simulated payment for {temple.name}. No transaction was processed and
              no receipt was generated. Your donor information has been kept if you wish to retry.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMethodError("");
                retryPaymentSession();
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

  const selectedMethod = DEMO_PAYMENT_METHODS.find(
    (m) => m.id === activeSession.paymentMethodId
  );

  function handleContinue() {
    if (!activeSession.paymentMethodId) {
      setMethodError("Please select a demo payment method before continuing.");
      return;
    }
    setMethodError("");
    proceedToConfirmation();
    navigate(`/tourism/donate/${temple.slug}/confirm`);
  }

  return (
    <DonationFlowShell
      temple={temple}
      currentStep="payment"
      amount={activeSession.donor.amount}
      backTo={`/tourism/donate/${temple.slug}`}
      backLabel="Back to Donor Form"
    >
      <PaymentSessionTimer
        sessionExpiresAt={activeSession.sessionExpiresAt}
        onExpire={markSessionExpired}
      />

      <div className="tourism-two-col-lg">
        {/* Left: Payment Method Selection + Simulated Bank Preview */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <span className="inline-block rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#B91C1C]">
              Simulated Payment Gateway
            </span>
            <h1 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1F2937]">
              Select Demo Payment Method
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#6B7280]">
              Choose any simulated payment option below. This is a college demo only—no real bank
              or Razorpay Live account is connected.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DEMO_PAYMENT_METHODS.map((method) => {
              const Icon = getMethodIcon(method.id);
              const isSelected = activeSession.paymentMethodId === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => {
                    setMethodError("");
                    selectPaymentMethod(method.id, method.title);
                  }}
                  aria-pressed={isSelected}
                  className={`relative flex flex-col items-start justify-between rounded-xl border-2 p-4 text-left transition ${
                    isSelected
                      ? "border-[#DC2626] bg-[#FEF2F2] shadow-sm"
                      : "border-[#E5E7EB] bg-white hover:border-[#FCA5A5] hover:bg-[#FFF7F7]"
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-[#DC2626] text-white"
                          : "bg-[#FEF2F2] text-[#DC2626]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    {isSelected ? (
                      <CheckCircle2 className="h-5 w-5 text-[#DC2626] shrink-0" />
                    ) : (
                      <span className="rounded-full bg-[#FFF7F7] border border-[#E5E7EB] px-2 py-0.5 text-[10px] font-bold text-[#6B7280]">
                        {method.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-3">
                    <p className="text-sm font-bold text-[#1F2937]">{method.title}</p>
                    <p className="mt-0.5 text-xs text-[#6B7280]">{method.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {methodError && (
            <div
              role="alert"
              className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B91C1C]"
            >
              <AlertTriangle className="h-4 w-4 text-[#DC2626] shrink-0" />
              <span>{methodError}</span>
            </div>
          )}

          {/* Simulated Bank / Payment Info Preview (Strictly Demo Dummy Data) */}
          {selectedMethod && (
            <div className="rounded-xl border border-[#FCA5A5] bg-[#FFF7F7] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#1F2937]">
                  {selectedMethod.demoBankPreview.heading}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#FEE2E2] px-2 py-0.5 text-[11px] font-bold text-[#B91C1C]">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>DEMO ONLY – Do not enter real bank details.</span>
                </span>
              </div>

              <div className="tourism-two-col-sm">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1">
                    {selectedMethod.demoBankPreview.accountLabel}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={selectedMethod.demoBankPreview.accountValue}
                    aria-label={selectedMethod.demoBankPreview.accountLabel}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:text-sm font-mono font-semibold text-[#1F2937]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1">
                    {selectedMethod.demoBankPreview.secondaryLabel}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={selectedMethod.demoBankPreview.secondaryValue}
                    aria-label={selectedMethod.demoBankPreview.secondaryLabel}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:text-sm font-mono font-semibold text-[#1F2937]"
                  />
                </div>
              </div>

              <p className="text-xs text-[#6B7280]">{selectedMethod.demoBankPreview.note}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E7EB]">
            <div className="flex flex-wrap gap-2">
              <Link
                to={`/tourism/donate/${temple.slug}`}
                className="tourism-btn-secondary inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Link>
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
              type="button"
              onClick={handleContinue}
              className="tourism-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm"
            >
              <span>Proceed to Confirmation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right: Payment Summary Card */}
        <aside className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-sm space-y-4 h-fit">
          <h2 className="text-lg font-extrabold text-[#1F2937] border-b border-[#E5E7EB] pb-3">
            Demo Payment Summary
          </h2>

          <dl className="space-y-3 text-sm">
            <div className="flex flex-col gap-0.5 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Temple Name</dt>
              <dd className="font-bold text-[#1F2937]">{activeSession.templeName}</dd>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Donor Name</dt>
              <dd className="font-semibold text-[#1F2937]">{activeSession.donor.fullName}</dd>
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Donation Amount</dt>
              <dd className="text-lg font-extrabold text-[#DC2626] tabular-nums">
                {formatInrAmount(activeSession.donor.amount)}
              </dd>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Email Address</dt>
              <dd className="font-medium text-[#1F2937] break-all">{activeSession.donor.email}</dd>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-[#E5E7EB] pb-2.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">Phone Number</dt>
              <dd className="font-medium text-[#1F2937]">+91 {activeSession.donor.phone}</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs font-semibold uppercase text-[#6B7280]">
                Demo Transaction Reference
              </dt>
              <dd className="font-mono text-xs sm:text-sm font-bold text-[#B91C1C]">
                {activeSession.demoRef}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] p-3 text-xs text-[#6B7280]">
            No real UPI PIN, card PIN, CVV, OTP, or bank password will be asked on the next screen.
          </div>
        </aside>
      </div>
    </DonationFlowShell>
  );
}
