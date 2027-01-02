import React from "react";
import { Navigation, Eye, Phone, FilePlus2, CreditCard } from "lucide-react";
import { getGoogleMapsSearchUrl } from "../data/emergencyDirectory";

export default function ServiceCard({
  item,
  onViewDetails,
  onRegisterComplaint,
  payFineUrl,
}) {
  const mapsUrl = getGoogleMapsSearchUrl(`${item.name} ${item.address}`);
  const actionCount = 2 + (onRegisterComplaint ? 1 : 0) + (payFineUrl ? 1 : 0);
  const actionGridCols =
    actionCount === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2";

  return (
    <article className="group bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs hover:border-[#DC2626]/60 hover:shadow-md transition-all duration-200 flex flex-col justify-between">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-base text-[#1F2937]">{item.name}</h3>
          {item.rating && (
            <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
              ★ {item.rating}
            </span>
          )}
        </div>

        {item.category && <p className="text-xs font-medium text-[#DC2626]">{item.category}</p>}

        <p className="text-sm text-[#6B7280]">{item.address}</p>

        {item.availability && (
          <p className="text-xs font-semibold text-[#1F2937]">Availability: {item.availability}</p>
        )}

        {item.services && (
          <p className="text-xs text-[#6B7280]">Services: {item.services}</p>
        )}

        {item.phone && (
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F2937] pt-1">
            <span className="emergency-icon-chip inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#FEF2F2] text-[#DC2626] shrink-0">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span>{item.phone}</span>
          </p>
        )}
      </div>

      <div className={`mt-5 pt-3 border-t border-[#E5E7EB] grid items-stretch gap-2.5 ${actionGridCols}`}>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="emergency-btn-primary inline-flex w-full min-w-0 min-h-[42px] items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold relative z-10 opacity-100 visible"
        >
          <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="min-w-0">Directions</span>
        </a>
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="emergency-btn-outline inline-flex w-full min-w-0 min-h-[42px] items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FEF2F2] text-[#1F2937] text-xs font-semibold cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>View Details</span>
        </button>
        {onRegisterComplaint && (
          <button
            type="button"
            onClick={() => onRegisterComplaint(item)}
            className="emergency-btn-primary inline-flex w-full min-w-0 min-h-[42px] items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Register Complaint</span>
          </button>
        )}
        {payFineUrl && (
          <a
            href={payFineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="emergency-btn-primary inline-flex w-full min-w-0 min-h-[42px] items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-[#FFFFFF] text-xs font-semibold text-center relative z-10 opacity-100 visible"
          >
            <CreditCard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0">Pay Vehicle Fine</span>
          </a>
        )}
      </div>
    </article>
  );
}