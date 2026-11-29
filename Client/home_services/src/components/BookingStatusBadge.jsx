import React from "react";

const STYLES = {
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Accepted: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Rejected: "bg-[#FEF2F2] text-[#B91C1C] border-[#DC2626]/30",
  Confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "In Progress": "bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/30",
  Completed: "bg-gray-100 text-[#1F2937] border-[#E5E7EB]",
  Cancelled: "bg-gray-100 text-[#6B7280] border-[#E5E7EB]",
};

export default function BookingStatusBadge({ status = "Pending" }) {
  const cls = STYLES[status] || STYLES.Pending;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}>
      {status}
    </span>
  );
}