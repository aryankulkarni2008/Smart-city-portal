import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Globe,
  Clock,
  Mail,
  ExternalLink,
  GraduationCap,
} from "lucide-react";

function formatHours(hours) {
  if (!hours) return null;
  const lower = hours.toLowerCase();
  if (lower.includes("not confirmed") || lower.includes("aren't confirmed")) {
    return "Operating hours are not confirmed in the listing";
  }
  return hours;
}

export default function CategoryListingCard({ item, icon: Icon = GraduationCap }) {
  const [imgError, setImgError] = useState(false);

  const hasImage = Boolean(item.image && !imgError);
  const displayHours = formatHours(item.hours);
  const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${item.name}, ${item.address || "Ahilyanagar"}`
  )}`;
  const websiteHref = item.website
    ? item.website.startsWith("http")
      ? item.website
      : `https://${item.website}`
    : null;

  return (
    <article className="bg-white border border-[#E5E7EB] hover:border-[#DC2626]/60 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between transition">
      <div>
        {hasImage ? (
          <div className="h-44 w-full bg-[#FEF2F2] overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="h-14 w-full bg-[#FEF2F2] border-b border-[#FEE2E2] px-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#DC2626]">
              <span className="w-8 h-8 rounded-lg bg-[#FEE2E2] flex items-center justify-center">
                <Icon className="w-4 h-4 text-[#DC2626]" />
              </span>
              <span className="text-xs font-semibold text-[#B91C1C] truncate max-w-[200px]">
                {item.type}
              </span>
            </div>
            {typeof item.rating === "number" && (
              <span className="text-xs font-bold text-[#1F2937] bg-white border border-[#FEE2E2] px-2 py-0.5 rounded-lg">
                {item.rating.toFixed(1)} ★
              </span>
            )}
          </div>
        )}

        <div className="p-5 space-y-2.5 text-sm">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C]">
                {item.type}
              </span>
              <h4 className="font-bold text-base text-[#1F2937] leading-snug">
                {item.name}
              </h4>
            </div>
            {hasImage && typeof item.rating === "number" && (
              <span className="inline-flex items-center text-xs font-bold bg-[#FFF7F7] border border-[#FEE2E2] px-2 py-1 rounded-lg text-[#1F2937] shrink-0">
                {item.rating.toFixed(1)} ★
              </span>
            )}
          </div>

          {item.status && (
            <p className="text-xs font-semibold text-[#B91C1C]">{item.status}</p>
          )}

          {item.description && (
            <p className="text-xs text-[#6B7280] leading-relaxed">{item.description}</p>
          )}

          {item.address && (
            <p className="text-xs text-[#1F2937] flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
              <span>{item.address}</span>
            </p>
          )}

          {displayHours && (
            <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
              <span>{displayHours}</span>
            </p>
          )}

          {item.contactNumber && (
            <p className="text-xs text-[#1F2937] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <a
                href={`tel:${item.contactNumber.replace(/\s+/g, "")}`}
                className="font-semibold text-[#DC2626] hover:underline"
              >
                {item.contactNumber}
              </a>
            </p>
          )}

          {item.email && (
            <p className="text-xs text-[#6B7280] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span>{item.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="px-5 py-3 border-t border-[#E5E7EB] bg-[#FFF7F7]/50 flex flex-wrap items-center justify-between gap-2">
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C] hover:underline"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View on Map
        </a>

        {websiteHref && (
          <a
            href={websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] px-2.5 py-1 rounded-lg"
          >
            <Globe className="w-3.5 h-3.5" />
            {item.website}
          </a>
        )}
      </div>
    </article>
  );
}
