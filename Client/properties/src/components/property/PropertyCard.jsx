import React from "react";
import { Phone, MessageCircle, Heart, Eye, MapPin } from "lucide-react";

function sanitizeTel(contact) {
  if (!contact || contact === "Not provided") return "";
  return contact.replace(/[^\d+]/g, "");
}

function sanitizeWhatsApp(contact) {
  if (!contact || contact === "Not provided") return "";
  return contact.replace(/[^\d]/g, "");
}

export default function PropertyCard({ property, isSaved, onToggleSave, onViewDetails }) {
  const telHref = sanitizeTel(property.contact);
  const waDigits = sanitizeWhatsApp(property.contact);
  const badgeText = property.leaseLabel || property.listingType || "Not provided";
  const areaDisplay = property.builtUpArea
    ? `Built-up: ${property.builtUpArea}${property.plotArea ? ` · Plot: ${property.plotArea}` : ""}`
    : property.plotArea
    ? `Plot: ${property.plotArea}`
    : "Not provided";

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative h-48 w-full bg-[#FFF7F7]">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 bg-[#DC2626] text-white text-xs font-semibold px-2.5 py-1 rounded-md">
            {badgeText}
          </span>
          <button
            type="button"
            onClick={() => onToggleSave(property.id)}
            aria-label={isSaved ? "Remove from saved" : "Save property"}
            className={`absolute top-3 right-3 p-2 rounded-full border transition ${
              isSaved
                ? "bg-[#DC2626] text-white border-[#DC2626]"
                : "bg-white/95 text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]"
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>

        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-bold text-[#1F2937] leading-snug">{property.name}</h3>
          </div>

          <p className="text-base font-extrabold text-[#DC2626]">
            {property.priceLabel || "Not provided"}
          </p>

          <p className="text-xs font-medium text-[#1F2937]">
            <span className="text-[#6B7280]">Config: </span>
            {property.configuration || property.bhk || "Not provided"}
          </p>

          <p className="text-xs text-[#6B7280]">
            <span className="font-semibold text-[#1F2937]">Area: </span>
            {areaDisplay}
          </p>

          <p className="text-xs text-[#6B7280] flex items-start gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#1F2937]">{property.locality || "Not provided"}:</strong>{" "}
              {property.address || "Not provided"}
            </span>
          </p>

          <div className="pt-2 border-t border-[#E5E7EB] text-xs text-[#6B7280] space-y-0.5">
            <p>
              <span className="font-semibold text-[#1F2937]">Owner:</span>{" "}
              {property.ownerName || "Not provided"}
            </p>
            <p>
              <span className="font-semibold text-[#1F2937]">Contact:</span>{" "}
              {property.contact || "Not provided"}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 pt-0 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(property)}
          className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold py-2.5 transition"
        >
          <Eye className="w-3.5 h-3.5" />
          View Details
        </button>

        {telHref ? (
          <a
            href={`tel:${telHref}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold py-2 border border-[#FEE2E2] transition"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Owner
          </a>
        ) : (
          <span className="inline-flex items-center justify-center rounded-lg bg-gray-100 text-[#6B7280] text-xs py-2">
            No Phone
          </span>
        )}

        {waDigits ? (
          <a
            href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
              `Hello, I am interested in "${property.name}" listed on Ahilyanagar Smart City Portal.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FFF7F7] hover:bg-[#FEF2F2] text-[#1F2937] text-xs font-semibold py-2 border border-[#E5E7EB] transition"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#DC2626]" />
            WhatsApp
          </a>
        ) : (
          <span className="inline-flex items-center justify-center rounded-lg bg-gray-100 text-[#6B7280] text-xs py-2">
            No WhatsApp
          </span>
        )}
      </div>
    </div>
  );
}