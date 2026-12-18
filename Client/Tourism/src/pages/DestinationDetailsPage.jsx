import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  Clock,
  IndianRupee,
  Navigation,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { getFallbackForCategory, getGoogleMapsSearchUrl } from "../data/tourismData";
import DestinationCard from "../components/DestinationCard";

export default function DestinationDetailsPage({ destinations }) {
  const { slug } = useParams();
  const destination = useMemo(
    () => destinations.find((d) => d.slug === slug),
    [destinations, slug]
  );

  const [failedSrc, setFailedSrc] = useState(null);
  const fallbackSrc = getFallbackForCategory(destination?.category);
  const primarySrc = destination?.image || fallbackSrc;
  const imgSrc = failedSrc === primarySrc ? fallbackSrc : primarySrc;

  if (!destination) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1F2937]">Destination Not Found</h1>
        <p className="text-sm text-[#6B7280]">
          The requested destination could not be found in the Ahilyanagar tourism directory.
        </p>
        <Link
          to="/tourism/destinations"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white hover:bg-[#B91C1C]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Destinations</span>
        </Link>
      </div>
    );
  }

  const relatedDestinations = destinations
    .filter((d) => d.category === destination.category && d.slug !== destination.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link
        to="/tourism/destinations"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:text-[#B91C1C]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Destinations</span>
      </Link>

      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="h-64 sm:h-96 w-full overflow-hidden bg-[#FEF2F2]">
          <img
            src={imgSrc}
            alt={destination.name}
            onError={() => setFailedSrc(primarySrc)}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-semibold text-[#B91C1C]">
                {destination.category}
              </span>
              <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#1F2937]">
                {destination.name}
              </h1>
              <div className="mt-2 flex items-center gap-1.5 text-sm text-[#6B7280]">
                <MapPin className="h-4 w-4 text-[#DC2626]" />
                <span>{destination.location}</span>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2">
              {typeof destination.rating === "number" && (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF2F2] px-3 py-1.5 text-sm font-bold text-[#B91C1C]">
                  <Star className="h-4 w-4 fill-[#DC2626] text-[#DC2626]" />
                  <span>{destination.rating.toFixed(1)} / 5</span>
                  {destination.reviewCountDisplay && (
                    <span className="font-normal text-[#6B7280]">
                      ({destination.reviewCountDisplay})
                    </span>
                  )}
                </div>
              )}

              <a
                href={getGoogleMapsSearchUrl(destination)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-4">
            {destination.visitingHours && (
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-[#1F2937]">Visiting Hours</p>
                  <p className="text-sm text-[#6B7280]">{destination.visitingHours}</p>
                </div>
              </div>
            )}

            {destination.entryFee && (
              <div className="flex items-start gap-2.5">
                <IndianRupee className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-[#1F2937]">Entry Fee</p>
                  <p className="text-sm text-[#6B7280]">{destination.entryFee}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#1F2937]">Overview & Description</h2>
            <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
              {destination.description}
            </p>
          </div>

          {destination.historicalSignificance && (
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">Historical & Cultural Context</h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {destination.historicalSignificance}
              </p>
            </div>
          )}

          {destination.activities?.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937] inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#DC2626]" />
                <span>Activities & Attractions</span>
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#6B7280]">
                {destination.activities.map((act) => (
                  <li key={act}>{act}</li>
                ))}
              </ul>
            </div>
          )}

          {destination.safetyAndTravelNotes?.length > 0 && (
            <div className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] p-4 space-y-2">
              <h2 className="text-sm font-bold text-[#B91C1C] inline-flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4" />
                <span>Travel & Safety Information</span>
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#1F2937]">
                {destination.safetyAndTravelNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {relatedDestinations.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937]">Related Destinations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedDestinations.map((rel) => (
              <DestinationCard key={rel.slug} destination={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}