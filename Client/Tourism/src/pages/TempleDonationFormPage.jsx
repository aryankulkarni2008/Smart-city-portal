import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, IndianRupee, AlertCircle, XCircle } from "lucide-react";
import {
  getTempleWithDonationMeta,
  isTempleDonationEligible,
} from "../data/templeDonationData";
import { useDonation } from "../context/useDonation";
import { formatInrAmount, validateDonorForm } from "../utils/donationUtils";
import DonationFlowShell from "../components/DonationFlowShell";

const QUICK_AMOUNTS = [101, 251, 501, 1001, 2501];

export default function TempleDonationFormPage({ destinations }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getDraftForTemple, updateDraftForTemple, startPaymentSession } = useDonation();

  const rawDestination = useMemo(
    () => destinations.find((d) => d.slug === slug),
    [destinations, slug]
  );
  const temple = useMemo(
    () => (isTempleDonationEligible(rawDestination) ? getTempleWithDonationMeta(rawDestination) : null),
    [rawDestination]
  );

  const [formValues, setFormValues] = useState(() => getDraftForTemple(slug));
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  if (!temple) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1F2937]">Temple Not Found</h1>
        <p className="text-sm text-[#6B7280]">
          Please choose one of the ten listed temples from Famous Temples to start a demo donation.
        </p>
        <Link
          to="/tourism/category/famous-temples"
          className="tourism-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
        >
          <span>View Famous Temples</span>
        </Link>
      </div>
    );
  }

  const allErrors = validateDonorForm(formValues);
  const hasErrors = Object.keys(allErrors).length > 0;

  function handleFieldChange(field, value) {
    const next = { ...formValues, [field]: value };
    setFormValues(next);
    updateDraftForTemple(temple.slug, next);
  }

  function handleFieldBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function getFieldError(field) {
    if (!submitAttempted && !touched[field]) return "";
    return allErrors[field] || "";
  }

  function handleCancel() {
    navigate(`/tourism/destinations/${temple.slug}`);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitAttempted(true);

    if (hasErrors) {
      const firstInvalidField = ["fullName", "age", "address", "amount", "email", "phone"].find(
        (key) => allErrors[key]
      );
      if (firstInvalidField) {
        const el = document.getElementById(`donor-${firstInvalidField}`);
        el?.focus();
      }
      return;
    }

    startPaymentSession(temple, formValues);
    navigate(`/tourism/donate/${temple.slug}/payment`);
  }

  const enteredAmount = Number(formValues.amount);
  const showAmountSummary = Number.isFinite(enteredAmount) && enteredAmount > 0;

  return (
    <DonationFlowShell
      temple={temple}
      currentStep="form"
      amount={showAmountSummary ? enteredAmount : 0}
      backTo={`/tourism/destinations/${temple.slug}`}
      backLabel={`Back to ${temple.name}`}
    >
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-8 shadow-sm space-y-6">
        <div className="border-b border-[#E5E7EB] pb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
              Temple Donation
            </h1>
            <p className="mt-1 text-sm text-[#6B7280]">
              Support the temple and contribute towards its religious, cultural and community
              activities.
            </p>
          </div>

          {showAmountSummary && (
            <div className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] px-3.5 py-2 text-right">
              <p className="text-[11px] font-bold uppercase text-[#6B7280]">Entered Amount</p>
              <p className="text-base font-extrabold text-[#B91C1C] tabular-nums">
                {formatInrAmount(enteredAmount)}
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {submitAttempted && hasErrors && (
            <div
              role="alert"
              className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#DC2626]" />
              <span>
                Please fix the highlighted fields below before continuing to the demo payment
                screen.
              </span>
            </div>
          )}

          <div className="tourism-two-col-sm">
            <div>
              <label
                htmlFor="donor-fullName"
                className="block text-xs sm:text-sm font-bold text-[#1F2937] mb-1.5"
              >
                Donor Full Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="donor-fullName"
                type="text"
                value={formValues.fullName}
                onChange={(e) => handleFieldChange("fullName", e.target.value)}
                onBlur={() => handleFieldBlur("fullName")}
                placeholder="Enter your full name"
                aria-invalid={Boolean(getFieldError("fullName"))}
                aria-describedby={getFieldError("fullName") ? "err-fullName" : undefined}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none ${
                  getFieldError("fullName") ? "tourism-input-error border-[#DC2626]" : "border-[#E5E7EB]"
                }`}
              />
              {getFieldError("fullName") && (
                <p id="err-fullName" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                  {getFieldError("fullName")}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="donor-age"
                className="block text-xs sm:text-sm font-bold text-[#1F2937] mb-1.5"
              >
                Age <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="donor-age"
                type="number"
                inputMode="numeric"
                min="1"
                max="120"
                step="1"
                value={formValues.age}
                onChange={(e) => handleFieldChange("age", e.target.value)}
                onBlur={() => handleFieldBlur("age")}
                placeholder="Enter your age"
                aria-invalid={Boolean(getFieldError("age"))}
                aria-describedby={getFieldError("age") ? "err-age" : undefined}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none ${
                  getFieldError("age") ? "tourism-input-error border-[#DC2626]" : "border-[#E5E7EB]"
                }`}
              />
              {getFieldError("age") && (
                <p id="err-age" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                  {getFieldError("age")}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="donor-address"
              className="block text-xs sm:text-sm font-bold text-[#1F2937] mb-1.5"
            >
              Residential Address <span className="text-[#DC2626]">*</span>
            </label>
            <textarea
              id="donor-address"
              rows={3}
              value={formValues.address}
              onChange={(e) => handleFieldChange("address", e.target.value)}
              onBlur={() => handleFieldBlur("address")}
              placeholder="Enter your complete residential address"
              aria-invalid={Boolean(getFieldError("address"))}
              aria-describedby={getFieldError("address") ? "err-address" : undefined}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none ${
                getFieldError("address") ? "tourism-input-error border-[#DC2626]" : "border-[#E5E7EB]"
              }`}
            />
            {getFieldError("address") && (
              <p id="err-address" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                {getFieldError("address")}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="donor-amount"
              className="block text-xs sm:text-sm font-bold text-[#1F2937]"
            >
              Donation Amount (₹) <span className="text-[#DC2626]">*</span>
            </label>

            <div className="flex flex-wrap gap-2">
              {QUICK_AMOUNTS.map((preset) => {
                const isSelected = Number(formValues.amount) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      handleFieldChange("amount", String(preset));
                      handleFieldBlur("amount");
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      isSelected ? "tourism-btn-primary" : "tourism-pill-secondary"
                    }`}
                  >
                    ₹{preset.toLocaleString("en-IN")}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <IndianRupee className="h-4 w-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="donor-amount"
                type="number"
                inputMode="decimal"
                min="1"
                step="any"
                value={formValues.amount}
                onChange={(e) => handleFieldChange("amount", e.target.value)}
                onBlur={() => handleFieldBlur("amount")}
                placeholder="Enter donation amount in ₹"
                aria-invalid={Boolean(getFieldError("amount"))}
                aria-describedby={getFieldError("amount") ? "err-amount" : undefined}
                className={`w-full rounded-lg border pl-9 pr-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#DC2626] focus:outline-none ${
                  getFieldError("amount") ? "tourism-input-error border-[#DC2626]" : "border-[#E5E7EB]"
                }`}
              />
            </div>
            {getFieldError("amount") && (
              <p id="err-amount" className="text-xs font-semibold text-[#B91C1C]">
                {getFieldError("amount")}
              </p>
            )}
          </div>

          <div className="tourism-two-col-sm">
            <div>
              <label
                htmlFor="donor-email"
                className="block text-xs sm:text-sm font-bold text-[#1F2937] mb-1.5"
              >
                Email Address <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="donor-email"
                type="email"
                value={formValues.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                onBlur={() => handleFieldBlur("email")}
                placeholder="Enter your email address"
                aria-invalid={Boolean(getFieldError("email"))}
                aria-describedby={getFieldError("email") ? "err-email" : undefined}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none ${
                  getFieldError("email") ? "tourism-input-error border-[#DC2626]" : "border-[#E5E7EB]"
                }`}
              />
              {getFieldError("email") && (
                <p id="err-email" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                  {getFieldError("email")}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="donor-phone"
                className="block text-xs sm:text-sm font-bold text-[#1F2937] mb-1.5"
              >
                Phone Number <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="donor-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={formValues.phone}
                onChange={(e) =>
                  handleFieldChange("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                onBlur={() => handleFieldBlur("phone")}
                placeholder="Enter your 10-digit mobile number"
                aria-invalid={Boolean(getFieldError("phone"))}
                aria-describedby={getFieldError("phone") ? "err-phone" : undefined}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none ${
                  getFieldError("phone") ? "tourism-input-error border-[#DC2626]" : "border-[#E5E7EB]"
                }`}
              />
              {getFieldError("phone") && (
                <p id="err-phone" className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                  {getFieldError("phone")}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] px-4 py-3 text-xs text-[#6B7280]">
            <strong className="text-[#1F2937]">Demo Notice:</strong> All details entered here are
            used solely to demonstrate temple donation flow and generate your sample PDF e-receipt.
            No real payment or live banking transaction takes place.
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={handleCancel}
              className="tourism-btn-secondary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <XCircle className="h-4 w-4" />
              <span>Cancel</span>
            </button>

            <button
              type="submit"
              className="tourism-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold shadow-sm"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </DonationFlowShell>
  );
}
