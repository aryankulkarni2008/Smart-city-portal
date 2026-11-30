import React from "react";
import { Calendar, Phone } from "lucide-react";

export default function AdvertisementCard({ ad, onViewDetails }) {
  return (
    <article className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs flex flex-col justify-between text-sm">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
            {ad.advertisementType}
          </span>
          {ad.endDate && (
            <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
              <Calendar className="w-3.5 h-3.5" />
              Valid till {ad.endDate}
            </span>
          )}
        </div>
        <h3 className="font-bold text-base text-[#1F2937]">{ad.advertisementTitle}</h3>
        <p className="text-xs font-semibold text-[#1F2937]">{ad.institutionName}</p>
        <p className="text-xs text-[#6B7280]">{ad.description}</p>
        <p className="text-xs text-[#6B7280]">
          <strong>Course / Program:</strong> {ad.course || "Information not available"}
        </p>
        {ad.contactNumber && (
          <p className="text-xs text-[#1F2937] flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
            <a href={`tel:${ad.contactNumber}`} className="hover:text-[#DC2626] font-medium">
              {ad.contactNumber}
            </a>
          </p>
        )}
      </div>

      {onViewDetails && (
        <div className="mt-4 pt-3 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => onViewDetails(ad)}
            className="text-xs font-bold text-[#DC2626] hover:underline cursor-pointer"
          >
            View Details
          </button>
        </div>
      )}
    </article>
  );
}