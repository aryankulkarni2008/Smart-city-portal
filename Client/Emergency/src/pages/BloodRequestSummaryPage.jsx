import React, { useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  Droplets,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import {
  getBloodRequestById,
  getEmergencyBasePath,
} from "../utils/bloodRequestHelpers";

export default function BloodRequestSummaryPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = getEmergencyBasePath(location.pathname);

  const requestRecord = useMemo(() => {
    const decodedId = requestId ? decodeURIComponent(requestId) : "";
    return (
      location.state?.requestRecord ||
      getBloodRequestById(decodedId) ||
      null
    );
  }, [location.state, requestId]);

  if (!requestRecord) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#1F2937]">Blood Request Not Found</h1>
        <p className="text-sm text-[#6B7280]">
          We could not find the requested blood application in your current session.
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
  const relationshipLabel =
    requestRecord.relationship === "Other" && requestRecord.customRelationship
      ? `Other (${requestRecord.customRelationship})`
      : requestRecord.relationship;

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={() =>
          navigate(
            `${basePath}/blood-banks/apply/${encodeURIComponent(requestRecord.bloodBankId)}`,
            { state: { editRequestId: requestRecord.requestId } }
          )
        }
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Edit Request Details</span>
      </button>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-[#DC2626] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">
              Blood Bank Services • Request Summary
            </p>
            <h1 className="text-xl font-extrabold mt-0.5">Blood Request Summary</h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-white text-[#DC2626] font-mono text-xs font-extrabold">
            {requestRecord.requestId}
          </span>
        </div>

        <div className="p-6 space-y-6">
          {/* Core Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                Patient &amp; Blood Details
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Blood Request ID:</span>{" "}
                <strong className="font-mono">{requestRecord.requestId}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Patient Name:</span>{" "}
                <strong>{requestRecord.patientName}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Blood Group:</span>{" "}
                <strong className="text-[#DC2626]">{requestRecord.bloodGroup}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Patient Age:</span>{" "}
                <strong>{requestRecord.patientAge} Years</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Phone Number:</span>{" "}
                <strong>{requestRecord.patientPhone}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Email ID:</span>{" "}
                <strong className="break-all">{requestRecord.patientEmail}</strong>
              </p>
            </div>

            <div className="rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                Receiver &amp; Medical Details
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Receiver Name:</span>{" "}
                <strong>{requestRecord.receiverName}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Relationship to Patient:</span>{" "}
                <strong>{relationshipLabel}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Reason for Blood:</span>{" "}
                <strong>{requestRecord.reasonForBlood}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Reference Doctor:</span>{" "}
                <strong>{requestRecord.referenceDoctorName}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Selected Blood Bank:</span>{" "}
                <strong>{requestRecord.bloodBankName}</strong>
              </p>
              <p className="text-[#1F2937]">
                <span className="text-[#6B7280]">Quantity:</span>{" "}
                <strong>
                  {requestRecord.quantityMl} ml ({requestRecord.units} Unit
                  {requestRecord.units > 1 ? "s" : ""})
                </strong>
              </p>
            </div>
          </div>

          {/* Request Status + Prescription Confirmation */}
          <div className="rounded-xl border border-[#E5E7EB] bg-gray-50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-[#1F2937]">
              <FileCheck2 className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
              <span>
                Prescription Uploaded:{" "}
                <strong>{requestRecord.prescriptionUploaded ? "Yes (Private)" : "No"}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#6B7280]">Request Status:</span>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30">
                {requestRecord.requestStatus}
              </span>
            </div>
          </div>

          {/* Estimated Charges Breakdown */}
          <div className="rounded-xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#FEF2F2] border-b border-[#E5E7EB] text-xs font-bold uppercase tracking-wider text-[#DC2626] flex items-center gap-2">
              <Droplets className="w-4 h-4" aria-hidden="true" />
              <span>Estimated Charges (Illustrative Demo Estimates)</span>
            </div>
            <div className="p-4 space-y-2 text-sm">
              <div className="flex justify-between text-[#1F2937]">
                <span>Blood Request / Processing Charges</span>
                <span className="font-semibold">₹{charges.processingCharges ?? 0}</span>
              </div>
              <div className="flex justify-between text-[#1F2937]">
                <span>Applicable Testing Charges</span>
                <span className="font-semibold">₹{charges.testingCharges ?? 0}</span>
              </div>
              <div className="flex justify-between text-[#1F2937]">
                <span>Applicable Service Charges</span>
                <span className="font-semibold">₹{charges.serviceCharges ?? 0}</span>
              </div>
              <div className="flex justify-between text-[#6B7280]">
                <span>
                  Applicable Tax{" "}
                  {charges.taxEnabled && charges.taxAmount > 0
                    ? `(${charges.taxPercent}% Configured Demo)`
                    : "(None)"}
                </span>
                <span className="font-semibold">₹{charges.taxAmount ?? 0}</span>
              </div>
              <div className="pt-2.5 border-t border-[#E5E7EB] flex justify-between items-center text-base font-extrabold text-[#1F2937]">
                <span>Total Estimated Charges</span>
                <span className="text-xl text-[#DC2626]">₹{charges.totalAmount ?? 0}</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-[#6B7280]">
            <ShieldCheck className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Proceeding to simulated demo payment does not automatically confirm blood availability or issue. Final blood availability and compatibility will be confirmed by {requestRecord.bloodBankName}.
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate(`${basePath}/blood-banks/payment/${encodeURIComponent(requestRecord.requestId)}`, {
                state: { requestRecord },
              })
            }
            style={{ color: "#FFFFFF" }}
            className="blood-btn-primary w-full py-3.5 px-6 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <CreditCard className="w-4 h-4" aria-hidden="true" />
            <span>Pay: ₹{charges.totalAmount ?? 0}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
