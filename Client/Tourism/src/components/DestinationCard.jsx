import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Star, Clock, Navigation, ArrowRight } from "lucide-react";
import { FALLBACK_IMAGES, getGoogleMapsSearchUrl } from "../data/tourismData";

function getFallbackForCategory(category) {
  if (category === "Famous Temples") return FALLBACK_IMAGES.temple;
  if (category === "Gardens & Parks") return FALLBACK_IMAGES.garden;
  if (category === "Trekking Places") return FALLBACK_IMAGES.trek;
  if (category === "Photography Locations") return FALLBACK_IMAGES.photo;
  if (category === "Waterparks, Agro Tourism & Resorts") return FALLBACK_IMAGES.resort;
  if (category === "Lakes & Dams") return FALLBACK_IMAGES.water;
  return FALLBACK_IMAGES.fort;
}

export default function DestinationCard({ destination, compact = false }) {
  const [imgSrc, setImgSrc] = useState(
    destination.image || getFallbackForCategory(destination.category)
  );

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FCA5A5] hover:shadow-md overflow-hidden">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FEF2F2]">
          <img
            src={imgSrc}
            alt={destination.name}
            onError={() => setImgSrc(getFallbackForCategory(destination.category))}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#B91C1C] shadow-xs">
            {destination.isPhotographyService ? "Photography Service" : destination.category}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-[#1F2937] leading-snug">
              {destination.name}
            </h3>
            {typeof destination.rating === "number" && (
              <div className="shrink-0 inline-flex items-center gap-1 rounded-md bg-[#FEF2F2] px-2 py-1 text-xs font-semibold text-[#B91C1C]">
                <Star className="h-3.5 w-3.5 fill-[#DC2626] text-[#DC2626]" />
                <span>{destination.rating.toFixed(1)}/5</span>
              </div>
            )}
          </div>

          {destination.reviewCountDisplay && (
            <p className="mt-1 text-xs font-medium text-[#6B7280]">{destination.reviewCountDisplay}</p>
          )}

          <div className="mt-2.5 flex items-center gap-1.5 text-xs sm:text-sm text-[#6B7280]">
            <MapPin className="h-4 w-4 shrink-0 text-[#DC2626]" />
            <span>{destination.location}</span>
          </div>

          {!compact && destination.visitingHours && (
            <div className="mt-1.5 flex items-start gap-1.5 text-xs text-[#6B7280]">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#DC2626] mt-0.5" />
              <span>{destination.visitingHours}</span>
            </div>
          )}

          <p className="mt-3 text-sm text-[#6B7280] leading-relaxed line-clamp-3">
            {destination.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] bg-[#FFF7F7] px-4 py-3">
        <Link
          to={`/tourism/destinations/${destination.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        {!compact && (
          <a
            href={getGoogleMapsSearchUrl(destination)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#1F2937] transition hover:border-[#DC2626] hover:text-[#DC2626]"
          >
            <Navigation className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>Get Directions</span>
          </a>
        )}
      </div>
    </article>
  );
}