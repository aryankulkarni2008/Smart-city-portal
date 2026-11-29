import React from "react";
import { Navigation, Eye, Phone } from "lucide-react";
import { getGoogleMapsSearchUrl } from "../data/emergencyDirectory";

export default function ServiceCard({ item, onViewDetails }) {
  const mapsUrl = getGoogleMapsSearchUrl(`${item.name} ${item.address}`);

  return (
    <article className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs hover:border-[#DC2626]/60 transition flex flex-col justify-between">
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
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F2937] pt-1">
            <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
            {item.phone}
          </p>
        )}
      </div>

      <div className="mt-5 pt-3 border-t border-[#E5E7EB] flex flex-wrap gap-2.5">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold"
        >
          <Navigation className="w-3.5 h-3.5" />
          Directions
        </a>
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] hover:bg-[#FEF2F2] text-[#1F2937] text-xs font-semibold cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          View Details
        </button>
      </div>
    </article>
  );
}