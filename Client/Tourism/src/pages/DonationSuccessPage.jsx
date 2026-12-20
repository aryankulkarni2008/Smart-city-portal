import React, { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Download,
  FileText,
  ArrowLeft,
  AlertCircle,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import {
  getTempleWithDonationMeta,
  isTempleDonationEligible,
} from "../data/templeDonationData";
import { useDonation } from "../context/useDonation";
import { formatInrAmount } from "../utils/donationUtils";
import { generateDonationReceiptPdf } from "../utils/receiptPdfGenerator";
import DonationFlowShell from "../components/DonationFlowShell";

export default function DonationSuccessPage({ destinations }) {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const txIdParam = searchParams.get("tx");
  const { findCompletedTransaction } = useDonation();

  const [downloading, setDownloading] = useState(false);
  const [pdfMessage, setPdfMessage] = useState("");
  const [pdfError, setPdfError] = useState("");

  const rawDestination = useMemo(
    () => destinations.find((d) => d.slug === slug),
    [destinations, slug]
  );
  const temple = useMemo(
    () => (isTempleDonationEligible(rawDestination) ? getTempleWithDonationMeta(rawDestination) : null),
    [rawDestination]
  );

  const transaction = useMemo(
    () => findCompletedTransaction(slug, txIdParam),
    [findCompletedTransaction, slug, txIdParam]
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

  if (!transaction || transaction.status !== "DEMO SUCCESSFUL") {
    return (
      <DonationFlowShell
        temple={temple}
        currentStep="receipt"
        backTo={`/tourism/destinations/${temple.slug}`}
        backLabel={`Back to ${temple.name}`}
      >
        <div className="rounded-2xl border border-[#FCA5A5] bg-white p-6 sm:p-8 text-center space-y-4 shadow-sm">
          <AlertCircle className="h-10 w-10 text-[#DC2626] mx-auto" />
          <h1 className="text-xl font-extrabold text-[#1F2937]">
            No Completed Demo Transaction Found
          </h1>
          <p className="text-sm text-[#6B7280] max-w-md mx-auto">
            A successful payment confirmation and e-receipt are only generated after entering the
            valid demo confirmation code.
          </p>
          <Link
            to={`/tourism/donate/${temple.slug}`}
            className="tourism-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <HeartHandshake className="h-4 w-4" />
            <span>Start Demo Donation</span>
          </Link>
        </div>
      </DonationFlowShell>
    );
  }

  async function handleDownloadPdf() {
    setDownloading(true);
    setPdfError("");
    setPdfMessage("");
    try {
      const fileName = await generateDonationReceiptPdf(transaction);
      setPdfMessage(`Receipt downloaded: ${fileName}`);
    } catch (err) {
      setPdfError(
        err?.message || "Failed to generate the PDF receipt. Please try again or use View Receipt."
      );
    } finally {
      setDownloading(false);
    }
  }

  return (
    <DonationFlowShell
      temple={temple}
      currentStep="receipt"
      amount={transaction.amount}
      backTo={`/tourism/destinations/${temple.slug}`}
      backLabel={`Back to ${temple.name}`}
    >
      <div className="rounded-2xl border border-[#BBF7D0] bg-white shadow-sm overflow-hidden">
        {/* Green Success Hero Header */}
        <div className="bg-gradient-to-br from-[#F0FDF4] via-[#DCFCE7] to-[#FFFFFF] px-5 py-8 sm:p-10 text-center border-b border-[#BBF7D0] space-y-4">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg ring-8 ring-[#DCFCE7]">
            <span className="text-5xl font-extrabold leading-none" aria-hidden="true">
              ₹
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#15803D]">
              Donation Successful!
            </h1>
            <p className="text-xs sm:text-sm text-[#1F2937]">
              Simulated demo donation recorded for{" "}
              <strong className="font-bold">{transaction.templeName}</strong>
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#86EFAC] bg-[#DCFCE7] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
            <span>Status: {transaction.status}</span>
          </div>
        </div>

        {/* Transaction Details */}
        <div className="p-5 sm:p-8 space-y-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-3.5">
              <dt className="text-xs font-bold uppercase text-[#6B7280]">Paid To</dt>
              <dd className="mt-1 text-sm sm:text-base font-bold text-[#1F2937]">
                {transaction.templeName}
              </dd>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-3.5">
              <dt className="text-xs font-bold uppercase text-[#6B7280]">Donor Name</dt>
              <dd className="mt-1 text-sm sm:text-base font-bold text-[#1F2937]">
                {transaction.donorName}
              </dd>
            </div>

            <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5">
              <dt className="text-xs font-bold uppercase text-[#15803D]">Donation Amount</dt>
              <dd className="mt-1 text-xl font-extrabold text-[#15803D] tabular-nums">
                {formatInrAmount(transaction.amount)}
              </dd>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-3.5">
              <dt className="text-xs font-bold uppercase text-[#6B7280]">Demo Transaction ID</dt>
              <dd className="mt-1 font-mono text-xs sm:text-sm font-bold text-[#1F2937] break-all">
                {transaction.transactionId}
              </dd>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
              <dt className="text-xs font-bold uppercase text-[#6B7280]">Transaction Date</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1F2937]">
                {transaction.transactionDate}
              </dd>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
              <dt className="text-xs font-bold uppercase text-[#6B7280]">Transaction Time</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1F2937]">
                {transaction.transactionTime}
              </dd>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
              <dt className="text-xs font-bold uppercase text-[#6B7280]">Payment Method</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1F2937]">
                {transaction.paymentMethod}
              </dd>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
              <dt className="text-xs font-bold uppercase text-[#6B7280]">Demo Receipt Number</dt>
              <dd className="mt-1 font-mono text-xs sm:text-sm font-bold text-[#B91C1C]">
                {transaction.receiptNumber}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl border border-[#86EFAC] bg-[#F0FDF4] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#15803D]">
            <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#16A34A]" />
            <span>
              <strong>Demo Confirmation Only:</strong> No real money was transferred and no live
              payment gateway was invoked.
            </span>
          </div>

          {pdfMessage && (
            <div
              role="status"
              className="rounded-xl border border-[#86EFAC] bg-[#F0FDF4] px-4 py-3 text-xs sm:text-sm font-semibold text-[#15803D]"
            >
              {pdfMessage}
            </div>
          )}

          {pdfError && (
            <div
              role="alert"
              className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-semibold text-[#B91C1C]"
            >
              {pdfError}
            </div>
          )}

          {/* Receipt Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-[#E5E7EB]">
            <Link
              to={`/tourism/donate/${temple.slug}/receipt?tx=${encodeURIComponent(
                transaction.transactionId
              )}`}
              className="tourism-btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
            >
              <FileText className="h-4 w-4" />
              <span>View Receipt</span>
            </Link>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="tourism-btn-success inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-bold shadow-sm"
            >
              <Download className="h-4 w-4" />
              <span>{downloading ? "Generating PDF..." : "Download Your Receipt"}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-semibold">
            <Link
              to={`/tourism/destinations/${temple.slug}`}
              className="tourism-btn-text inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to {temple.name}</span>
            </Link>

            <Link
              to="/tourism/category/famous-temples"
              className="tourism-btn-text inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5"
            >
              <span>Browse All Famous Temples</span>
            </Link>
          </div>
        </div>
      </div>
    </DonationFlowShell>
  );
}
