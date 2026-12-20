import React, { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Printer,
  AlertCircle,
  CheckCircle2,
  HeartHandshake,
} from "lucide-react";
import {
  getTempleWithDonationMeta,
  isTempleDonationEligible,
} from "../data/templeDonationData";
import { useDonation } from "../context/useDonation";
import { formatInrAmount } from "../utils/donationUtils";
import { generateDonationReceiptPdf } from "../utils/receiptPdfGenerator";

export default function DonationReceiptPage({ destinations }) {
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
      <div className="mx-auto max-w-3xl px-4 py-12 text-center space-y-4">
        <AlertCircle className="h-10 w-10 text-[#DC2626] mx-auto" />
        <h1 className="text-2xl font-bold text-[#1F2937]">Receipt Not Available</h1>
        <p className="text-sm text-[#6B7280]">
          A demo e-receipt is only available after a completed demo payment confirmation.
        </p>
        <Link
          to={`/tourism/donate/${temple.slug}`}
          className="tourism-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          <HeartHandshake className="h-4 w-4" />
          <span>Go to Temple Donation</span>
        </Link>
      </div>
    );
  }

  async function handleDownloadPdf() {
    setDownloading(true);
    setPdfError("");
    setPdfMessage("");
    try {
      const fileName = await generateDonationReceiptPdf(transaction);
      setPdfMessage(`PDF Receipt saved as ${fileName}`);
    } catch (err) {
      setPdfError(
        err?.message || "PDF download could not complete. Please retry or use Print."
      );
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
      {/* Action Bar */}
      <div className="tourism-no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/tourism/donate/${temple.slug}/success?tx=${encodeURIComponent(
            transaction.transactionId
          )}`}
          className="tourism-btn-text inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Payment Confirmation</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="tourism-btn-secondary inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold"
          >
            <Printer className="h-4 w-4" />
            <span>Print Preview</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="tourism-btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2 text-xs sm:text-sm font-bold shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>{downloading ? "Generating PDF..." : "Download Your Receipt"}</span>
          </button>
        </div>
      </div>

      {pdfMessage && (
        <div
          role="status"
          className="tourism-no-print rounded-xl border border-[#86EFAC] bg-[#F0FDF4] px-4 py-3 text-xs sm:text-sm font-semibold text-[#15803D]"
        >
          {pdfMessage}
        </div>
      )}

      {pdfError && (
        <div
          role="alert"
          className="tourism-no-print rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-semibold text-[#B91C1C]"
        >
          {pdfError}
        </div>
      )}

      {/* Printable E-Receipt Document Preview */}
      <article className="tourism-receipt-paper rounded-2xl border border-[#E5E7EB] bg-white shadow-md overflow-hidden">
        <div className="h-2.5 w-full bg-[#DC2626]" />

        <div className="p-6 sm:p-10 space-y-7">
          {/* Header */}
          <header className="text-center border-b border-[#E5E7EB] pb-6 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#B91C1C]">
              Ahilyanagar Tourism Module • Temple Donation Demo
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] break-words">
              {transaction.templeName}
            </h1>
            <p className="text-xs sm:text-sm text-[#6B7280] max-w-xl mx-auto">
              {transaction.templeAddress}
            </p>
            <div className="pt-2">
              <span className="inline-block rounded-lg border-2 border-[#DC2626] bg-[#FEF2F2] px-5 py-1.5 text-sm sm:text-base font-extrabold tracking-widest text-[#B91C1C]">
                E-RECEIPT
              </span>
            </div>
          </header>

          {/* Receipt Reference & Status Strip */}
          <div className="rounded-xl border border-[#FEE2E2] bg-[#FFF7F7] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                Demo Receipt Number
              </p>
              <p className="font-mono text-sm sm:text-base font-extrabold text-[#1F2937]">
                {transaction.receiptNumber}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                Payment Status
              </p>
              <p className="inline-flex items-center gap-1 text-sm font-extrabold text-[#15803D]">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                <span>{transaction.status}</span>
              </p>
            </div>
          </div>

          {/* Donor Information Section */}
          <section className="space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#B91C1C] border-b-2 border-[#DC2626] pb-1.5 inline-block">
              Donor Information
            </h2>

            <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <tbody>
                  <tr className="border-b border-[#E5E7EB] bg-[#FFF7F7]">
                    <th className="w-2/5 sm:w-1/3 px-4 py-3 font-bold text-[#6B7280]">
                      Donor Full Name
                    </th>
                    <td className="px-4 py-3 font-semibold text-[#1F2937]">
                      {transaction.donorName}
                    </td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-white">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Age</th>
                    <td className="px-4 py-3 text-[#1F2937]">{transaction.donorAge} Years</td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-[#FFF7F7]">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Residential Address</th>
                    <td className="px-4 py-3 text-[#1F2937] break-words">
                      {transaction.donorAddress}
                    </td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-white">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Email Address</th>
                    <td className="px-4 py-3 text-[#1F2937] break-all">
                      {transaction.donorEmail}
                    </td>
                  </tr>
                  <tr className="bg-[#FFF7F7]">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Phone Number</th>
                    <td className="px-4 py-3 text-[#1F2937]">+91 {transaction.donorPhone}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Donation Information Section */}
          <section className="space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#B91C1C] border-b-2 border-[#DC2626] pb-1.5 inline-block">
              Donation Information
            </h2>

            <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <tbody>
                  <tr className="border-b border-[#E5E7EB] bg-[#FFF7F7]">
                    <th className="w-2/5 sm:w-1/3 px-4 py-3 font-bold text-[#6B7280]">
                      Temple Name
                    </th>
                    <td className="px-4 py-3 font-bold text-[#1F2937]">
                      {transaction.templeName}
                    </td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-white">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Donation Amount</th>
                    <td className="px-4 py-3 text-base sm:text-lg font-extrabold text-[#B91C1C] tabular-nums">
                      {formatInrAmount(transaction.amount)}
                    </td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-[#FFF7F7]">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Transaction Reference</th>
                    <td className="px-4 py-3 font-mono text-xs sm:text-sm font-bold text-[#1F2937] break-all">
                      {transaction.transactionId}
                    </td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-white">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Transaction Date</th>
                    <td className="px-4 py-3 text-[#1F2937]">{transaction.transactionDate}</td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-[#FFF7F7]">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Transaction Time</th>
                    <td className="px-4 py-3 text-[#1F2937]">{transaction.transactionTime}</td>
                  </tr>
                  <tr className="border-b border-[#E5E7EB] bg-white">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Payment Method</th>
                    <td className="px-4 py-3 text-[#1F2937]">{transaction.paymentMethod}</td>
                  </tr>
                  <tr className="bg-[#FFF7F7]">
                    <th className="px-4 py-3 font-bold text-[#6B7280]">Payment Status</th>
                    <td className="px-4 py-3 font-extrabold text-[#15803D]">
                      {transaction.status}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Footer Thank-You & Mandatory Disclaimer */}
          <footer className="space-y-4 pt-2 border-t border-[#E5E7EB]">
            <p className="text-xs sm:text-sm text-[#1F2937] leading-relaxed text-center max-w-2xl mx-auto">
              Thank you for your generous contribution towards the temple. Your support is valuable
              for preserving religious, cultural and community activities.
            </p>

            <div className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-center">
              <p className="text-xs sm:text-sm font-extrabold text-[#B91C1C]">
                This is a computer-generated DEMO receipt. No real payment has been processed and
                no actual donation has been transferred.
              </p>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}
