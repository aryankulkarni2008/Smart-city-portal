import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, AlertTriangle, RotateCcw, ArrowLeft } from "lucide-react";
import { PAYMENT_SESSION_SECONDS } from "../data/templeDonationData";
import { formatCountdownMMSS } from "../utils/donationUtils";

export default function PaymentSessionTimer({ sessionExpiresAt, onExpire }) {
  const [remainingSeconds, setRemainingSeconds] = useState(() => {
    if (!sessionExpiresAt) return PAYMENT_SESSION_SECONDS;
    return Math.max(0, Math.ceil((sessionExpiresAt - Date.now()) / 1000));
  });

  useEffect(() => {
    if (!sessionExpiresAt) return undefined;

    function updateTimer() {
      const next = Math.max(0, Math.ceil((sessionExpiresAt - Date.now()) / 1000));
      setRemainingSeconds(next);
      if (next <= 0 && onExpire) {
        onExpire();
      }
    }

    updateTimer();
    const intervalId = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(intervalId);
  }, [sessionExpiresAt, onExpire]);

  const progressPct = Math.max(
    0,
    Math.min(100, Math.round((remainingSeconds / PAYMENT_SESSION_SECONDS) * 100))
  );
  const isUrgent = remainingSeconds <= 30;

  return (
    <div
      className={`rounded-xl border p-4 space-y-2.5 ${
        isUrgent
          ? "border-[#FCA5A5] bg-[#FEF2F2]"
          : "border-[#E5E7EB] bg-[#FFF7F7]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock
            className={`h-4 w-4 ${isUrgent ? "text-[#DC2626] animate-pulse" : "text-[#DC2626]"}`}
          />
          <span className="text-xs sm:text-sm font-bold text-[#1F2937]">
            Demo Payment Session Timer
          </span>
        </div>

        <span
          className={`inline-flex items-center rounded-lg px-3 py-1 text-sm font-extrabold tabular-nums ${
            isUrgent
              ? "bg-[#DC2626] text-white"
              : "bg-white border border-[#E5E7EB] text-[#1F2937]"
          }`}
          aria-live="polite"
        >
          {formatCountdownMMSS(remainingSeconds)}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isUrgent ? "bg-[#DC2626]" : "bg-[#B91C1C]"
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <p className="text-xs text-[#6B7280]">
        Complete this simulated demo payment within 2 minutes. If the session expires, your donor
        details will be preserved for retry.
      </p>
    </div>
  );
}

export function SessionExpiredCard({ templeSlug, onRetry }) {
  return (
    <div className="rounded-2xl border border-[#FCA5A5] bg-white p-6 sm:p-8 text-center shadow-sm space-y-5">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <div className="space-y-2 max-w-md mx-auto">
        <h3 className="text-xl font-extrabold text-[#1F2937]">
          Demo payment session expired. Please try again.
        </h3>
        <p className="text-sm text-[#6B7280]">
          The 02:00 demonstration timer ended before payment confirmation. Your donor details are
          still saved so you do not need to fill out the form again.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={onRetry}
          className="tourism-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Retry Payment</span>
        </button>
        <Link
          to={`/tourism/destinations/${templeSlug}`}
          className="tourism-btn-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Temple Details</span>
        </Link>
      </div>
    </div>
  );
}
