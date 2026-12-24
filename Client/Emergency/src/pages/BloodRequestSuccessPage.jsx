import React, { useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  ShieldCheck,
} from "lucide-react";
import { downloadBloodRequestReceiptPdf } from "../utils/bloodReceiptPdf";
import {
  BLOOD_REQUEST_STATUSES,
  getBloodRequestById,
  getEmergencyBasePath,
} from "../utils/bloodRequestHelpers";

export default function BloodRequestSuccessPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = getEmergencyBasePath(location.pathname);

  const requestRecord = useMemo(() => {
    const decodedId = requestId ? decodeURIComponent(requestId) : "";
    return (
      getBloodRequestById(decodedId) ||
      location.state?.requestRecord ||
      null
    );
  }, [location.state, requestId]);

  if (!requestRecord) {
    return (
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#1F2937]">Receipt Record Not Found</h1>
        <p className="text-sm text-[#6B7280]">
          We could not find the completed blood request in your current session.
        </p>
        <button
          type="button"
          onClick={() => navigate(`${basePath}/blood-banks`)}
          style={{ color: "#FFFFFF" }}
          className="blood-btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
        >
          Back to Blood Bank Services
        </button>
      </main>
    );
  }

  const charges = requestRecord.charges || {};
  const totalAmount = charges.totalAmount ?? 0;

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-lg overflow-hidden">
        {/* Green Success Header */}
        <div className="p-6 sm:p-8 text-center border-b border-[#E5E7EB] bg-gradient-to-b from-green-50/70 to-white">
          <div className="w-20 h-20 rounded-full bg-green-100 border-2 border-green-600 flex items-center justify-center mx-auto animate-blood-check-pop">
            <CheckCircle2 className="w-11 h-11 text-green-600" aria-hidden="true" />
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
            Payment Successful
          </h1>

          <div className="mt-3 inline-flex items-baseline justify-center gap-1 text-4xl sm:text-5xl font-black text-[#1F2937]">
            <span className="text-[#DC2626]">₹</span>
            <span>{totalAmount}</span>
          </div>

          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#6B7280]">
            Selected Blood Bank
          </p>
          <p className="mt-1 text-base sm:text-lg font-extrabold text-[#DC2626]">
            {requestRecord.bloodBankName}
          </p>

          {/* Separate Request Status Banner */}
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 text-xs sm:text-sm font-bold text-[#B91C1C]">
            <Clock className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
            <span>
              Blood Request Submitted – {requestRecord.requestStatus || BLOOD_REQUEST_STATUSES.AWAITING_CONFIRMATION}
            </span>
          </div>
        </div>

        {/* Full Confirmation Details */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="rounded-xl bg-[#FEF2F2]/45 border border-[#E5E7EB] p-4 sm:p-5 text-xs sm:text-sm space-y-2.5">
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Blood Request ID</span>
              <span className="font-mono font-bold text-[#DC2626]">
                {requestRecord.requestId}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Patient Name</span>
              <span className="font-bold text-[#1F2937] text-right">
                {requestRecord.patientName}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Blood Group</span>
              <span className="font-extrabold text-[#DC2626]">
                {requestRecord.bloodGroup}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Blood Quantity</span>
              <span className="font-semibold text-[#1F2937]">
                {requestRecord.quantityMl || 400} ml ({requestRecord.units || 1} Unit
                {(requestRecord.units || 1) > 1 ? "s" : ""})
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Selected Blood Bank</span>
              <span className="font-semibold text-[#1F2937] text-right">
                {requestRecord.bloodBankName}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Amount Paid</span>
              <span className="font-extrabold text-[#DC2626]">₹{totalAmount}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Transaction ID</span>
              <span className="font-mono font-bold text-[#1F2937]">
                {requestRecord.transactionId}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Receipt ID</span>
              <span className="font-mono font-semibold text-[#1F2937]">
                {requestRecord.receiptId}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Payment Date and Time</span>
              <span className="font-semibold text-[#1F2937] text-right">
                {requestRecord.paymentDateTimeLabel}
              </span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-[#E5E7EB]">
              <span className="text-[#6B7280]">Payment Method</span>
              <span className="font-semibold text-[#1F2937]">
                {requestRecord.paymentMethod || "Demo Payment"}
              </span>
            </div>
            <div className="flex justify-between gap-4 items-center">
              <span className="text-[#6B7280]">Payment Status</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
                {requestRecord.paymentStatus || "DEMO SUCCESSFUL"}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 leading-relaxed">
            <strong>Important Medical &amp; Fulfillment Notice:</strong> Demo payment confirmation does not automatically reserve, approve, or issue blood. The selected licensed blood bank must verify blood availability, cross-matching compatibility, prescription validity, and medical eligibility.
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => downloadBloodRequestReceiptPdf(requestRecord)}
              style={{ color: "#FFFFFF" }}
              className="blood-btn-primary flex-1 py-3.5 px-5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Your Blood Request Receipt</span>
            </button>

            <button
              type="button"
              onClick={() => navigate(`${basePath}/blood-banks`)}
              className="blood-btn-secondary py-3.5 px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Blood Banks</span>
            </button>
          </div>

          <p className="text-[11px] text-center text-[#6B7280] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
            <span>
              Simulated college-project DEMO transaction. No real money has been transferred.
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
