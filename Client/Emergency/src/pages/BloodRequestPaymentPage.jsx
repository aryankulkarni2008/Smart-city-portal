import React, { useCallback, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ShieldAlert,
  Smartphone,
  Building,
} from "lucide-react";
import BloodDropPaymentAnimation from "../components/BloodDropPaymentAnimation";
import {
  BLOOD_REQUEST_STATUSES,
  generateUniquePaymentIds,
  getBloodRequestById,
  getEmergencyBasePath,
  playBloodConfirmationChime,
  updateBloodRequest,
} from "../utils/bloodRequestHelpers";

const DEMO_METHODS = [
  { id: "Demo UPI", label: "Demo UPI (Simulated)", icon: Smartphone },
  { id: "Demo Card", label: "Demo Card (Simulated)", icon: CreditCard },
  { id: "Demo NetBanking", label: "Demo NetBanking (Simulated)", icon: Building },
];

export default function BloodRequestPaymentPage() {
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

  const [selectedDemoMethod, setSelectedDemoMethod] = useState("Demo UPI");
  const [isAnimating, setIsAnimating] = useState(false);

  const handleConfirmDemoPayment = () => {
    setIsAnimating(true);
  };

  const handleAnimationComplete = useCallback(() => {
    if (!requestRecord) return;
    const { transactionId, receiptId } = generateUniquePaymentIds();
    const now = new Date();
    const paymentDateTimeLabel = now.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const finalized = updateBloodRequest(requestRecord.requestId, (prev) => ({
      ...prev,
      transactionId: prev.transactionId || transactionId,
      receiptId: prev.receiptId || receiptId,
      paymentDateTimeLabel,
      paymentMethod: "Demo Payment",
      selectedDemoChannel: selectedDemoMethod,
      paymentStatus: "DEMO SUCCESSFUL",
      requestStatus: BLOOD_REQUEST_STATUSES.AWAITING_CONFIRMATION,
      paidAt: now.toISOString(),
    }));

    playBloodConfirmationChime();
    navigate(
      `${basePath}/blood-banks/success/${encodeURIComponent(requestRecord.requestId)}`,
      { state: { requestRecord: finalized }, replace: true }
    );
  }, [basePath, navigate, requestRecord, selectedDemoMethod]);

  if (!requestRecord) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#1F2937]">Blood Request Not Found</h1>
        <p className="text-sm text-[#6B7280]">
          Please submit a blood request first before opening the simulated payment page.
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

  const totalAmount = requestRecord.charges?.totalAmount ?? 0;
  const alreadyPaid = requestRecord.paymentStatus === "DEMO SUCCESSFUL";

  return (
    <main className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {isAnimating && (
        <BloodDropPaymentAnimation
          amount={totalAmount}
          bloodGroup={requestRecord.bloodGroup}
          onComplete={handleAnimationComplete}
        />
      )}

      <button
        type="button"
        onClick={() =>
          navigate(
            `${basePath}/blood-banks/summary/${encodeURIComponent(requestRecord.requestId)}`,
            { state: { requestRecord } }
          )
        }
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Back to Request Summary</span>
      </button>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-md overflow-hidden">
        {/* Top Banner */}
        <div className="bg-[#DC2626] px-6 py-4 text-white flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/90">
              Simulated Demo Payment • College Project Only
            </p>
            <h1 className="text-lg sm:text-xl font-extrabold mt-0.5">
              Demo Payment Confirmation
            </h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-white text-[#DC2626] font-mono text-xs font-extrabold">
            DEMO
          </span>
        </div>

        <div className="p-6 space-y-5">
          {/* Demo Payment Warning */}
          <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 p-3.5 flex items-start gap-2.5 text-xs text-[#1F2937]">
            <ShieldAlert className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#DC2626]">Simulated Demo Payment Process</p>
              <p className="mt-0.5 text-[#6B7280]">
                No real payment gateway is connected and no actual money is transferred. Do not enter real bank card numbers, UPI PINs, or financial credentials.
              </p>
            </div>
          </div>

          {/* Required Request & Payable Details */}
          <div className="rounded-xl border border-[#E5E7EB] p-4 space-y-2.5 text-sm">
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
              <span className="text-[#6B7280]">Selected Blood Group</span>
              <span className="font-extrabold text-[#DC2626]">
                {requestRecord.bloodGroup}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Selected Blood Bank</span>
              <span className="font-semibold text-[#1F2937] text-right">
                {requestRecord.bloodBankName}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Blood Quantity</span>
              <span className="font-semibold text-[#1F2937]">
                {requestRecord.quantityMl || 400} ml ({requestRecord.units || 1} Unit
                {(requestRecord.units || 1) > 1 ? "s" : ""})
              </span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-[#E5E7EB]">
              <span className="font-bold text-[#1F2937]">Total Amount Payable</span>
              <span className="text-lg font-extrabold text-[#DC2626]">₹{totalAmount}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-[#6B7280]">Payment Status</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                  alreadyPaid
                    ? "bg-green-50 text-green-700 border-green-200"
                    : "bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/30"
                }`}
              >
                {alreadyPaid ? "DEMO SUCCESSFUL" : "Pending"}
              </span>
            </div>
          </div>

          {alreadyPaid ? (
            <div className="rounded-xl bg-green-50 border border-green-200 p-4 text-center space-y-3">
              <p className="text-sm font-bold text-green-800">
                Demo payment has already been completed for this blood request.
              </p>
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `${basePath}/blood-banks/success/${encodeURIComponent(requestRecord.requestId)}`,
                    { state: { requestRecord } }
                  )
                }
                style={{ color: "#FFFFFF" }}
                className="blood-btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                View Payment Receipt &amp; Status
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-[#1F2937] mb-2">
                  Select Simulated Demo Payment Method (No Credentials Required)
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {DEMO_METHODS.map(({ id, label, icon: Icon }) => {
                    const active = selectedDemoMethod === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSelectedDemoMethod(id)}
                        className={`px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition cursor-pointer ${
                          active
                            ? "border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]"
                            : "border-[#E5E7EB] bg-white text-[#1F2937] hover:border-[#DC2626]/50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                        {active && <CheckCircle2 className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmDemoPayment}
                style={{ color: "#FFFFFF" }}
                className="blood-btn-primary w-full py-3.5 px-5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Confirm &amp; Pay ₹{totalAmount} (Demo)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
