import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, ShieldCheck, Check } from "lucide-react";
import { getFallbackForCategory } from "../data/tourismData";
import { formatInrAmount } from "../utils/donationUtils";

const STEPS = [
  { key: "form", label: "Donor Info" },
  { key: "payment", label: "Demo Payment" },
  { key: "confirm", label: "Confirmation" },
  { key: "receipt", label: "Success & Receipt" },
];

export default function DonationFlowShell({
  temple,
  currentStep,
  amount,
  backTo,
  backLabel,
  children,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const fallbackImg = getFallbackForCategory("Famous Temples");
  const thumbSrc = imgFailed ? fallbackImg : temple?.image || fallbackImg;
  const activeStepIndex = STEPS.findIndex((s) => s.key === currentStep);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {backTo ? (
          <Link
            to={backTo}
            className="tourism-btn-text inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel || "Back"}</span>
          </Link>
        ) : (
          <span />
        )}

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1 text-xs font-bold text-[#B91C1C]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#DC2626]" />
          <span>DEMO VERSION ONLY • NO REAL PAYMENT GATEWAY</span>
        </span>
      </div>

      {/* Stepper */}
      <nav aria-label="Donation progress" className="rounded-xl border border-[#E5E7EB] bg-white p-3 sm:p-4">
        <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {STEPS.map((step, idx) => {
            const isDone = activeStepIndex > idx;
            const isCurrent = activeStepIndex === idx;
            return (
              <li
                key={step.key}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold border ${
                  isCurrent
                    ? "border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]"
                    : isDone
                    ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
                    : "border-[#E5E7EB] bg-[#FFF7F7] text-[#6B7280]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    isCurrent
                      ? "bg-[#DC2626] text-white"
                      : isDone
                      ? "bg-[#16A34A] text-white"
                      : "bg-white border border-[#E5E7EB] text-[#6B7280]"
                  }`}
                >
                  {isDone ? <Check className="h-3 w-3" /> : idx + 1}
                </span>
                <span className="truncate">{step.label}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Selected Temple Context Banner */}
      {temple && (
        <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFF7F7] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={thumbSrc}
              alt={temple.name}
              onError={() => setImgFailed(true)}
              className="h-16 w-20 sm:h-18 sm:w-24 shrink-0 rounded-xl object-cover border border-[#E5E7EB]"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                Selected Temple
              </p>
              <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937] break-words">
                {temple.name}
              </h2>
              <p className="mt-0.5 flex items-start gap-1 text-xs text-[#6B7280]">
                <MapPin className="h-3.5 w-3.5 text-[#DC2626] shrink-0 mt-0.5" />
                <span className="break-words">{temple.templeAddress || temple.location}</span>
              </p>
            </div>
          </div>

          {Number(amount) > 0 && (
            <div className="shrink-0 rounded-xl border border-[#FCA5A5] bg-white px-4 py-2.5 text-left sm:text-right">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                Donation Amount (Demo)
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-[#DC2626] tabular-nums">
                {formatInrAmount(amount)}
              </p>
            </div>
          )}
        </div>
      )}

      {children}
    </div>
  );
}
