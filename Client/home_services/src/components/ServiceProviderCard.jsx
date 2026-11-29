import React, { useState } from "react";
import { Star, MapPin, Clock, Phone, UserCheck } from "lucide-react";

export default function ServiceProviderCard({
  provider,
  onViewDetails,
  onRequestService,
  onBookNow,
}) {
  const [showContactNote, setShowContactNote] = useState(false);

  return (
    <article className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs hover:border-[#DC2626]/60 transition flex flex-col justify-between">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C] mb-1">
              {provider.badgeLabel || "Demo Listing"} • {provider.verificationStatus || "Verification Pending"}
            </span>
            <h3 className="font-bold text-base text-[#1F2937]">{provider.businessName}</h3>
            <p className="text-xs text-[#6B7280] flex items-center gap-1 mt-0.5">
              <UserCheck className="w-3.5 h-3.5 text-[#DC2626]" />
              {provider.ownerName} • {provider.categoryName}
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F2937] bg-gray-100 px-2 py-1 rounded-lg">
              <Star className="w-3.5 h-3.5 text-[#DC2626] fill-[#DC2626]" />
              {provider.rating} ({provider.reviewsCount})
            </span>
          </div>
        </div>

        <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#6B7280] shrink-0 mt-0.5" />
          <span>{provider.address}</span>
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#1F2937] pt-1">
          <span className="font-bold text-[#DC2626]">
            From ₹{provider.startingFee} ({provider.pricingType})
          </span>
          <span className="inline-flex items-center gap-1 text-[#6B7280]">
            <Clock className="w-3.5 h-3.5" />
            {provider.workingHours}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <span className={provider.availableNow ? "text-emerald-700 font-semibold" : "text-[#6B7280]"}>
            {provider.availableNow ? "Available for Booking" : "Scheduled Slots Only"}
          </span>
          <button
            type="button"
            onClick={() => setShowContactNote((prev) => !prev)}
            className="inline-flex items-center gap-1 font-medium text-[#1F2937] hover:text-[#DC2626] cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
            Contact Info
          </button>
        </div>

        {showContactNote && (
          <div className="p-2.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 text-xs text-[#1F2937]">
            <div><strong>Number:</strong> {provider.phone}</div>
            <div className="text-[#6B7280] mt-0.5">
              Manual dial only — no automatic call placed.
            </div>
          </div>
        )}

        <p className="text-xs text-[#6B7280] line-clamp-2">{provider.description}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E7EB] grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(provider)}
          className="px-2.5 py-2 rounded-xl border border-[#E5E7EB] hover:bg-[#FEF2F2] text-xs font-semibold text-[#1F2937] cursor-pointer"
        >
          View Details
        </button>
        <button
          type="button"
          onClick={() => onRequestService(provider)}
          className="px-2.5 py-2 rounded-xl bg-[#FEF2F2] hover:bg-[#DC2626] hover:text-white text-xs font-semibold text-[#B91C1C] transition cursor-pointer"
        >
          Request Service
        </button>
        <button
          type="button"
          onClick={() => onBookNow(provider)}
          className="px-2.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </article>
  );
}