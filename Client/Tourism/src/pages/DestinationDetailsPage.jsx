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
  HeartHandshake,
  Landmark,
  Info,
  Images,
} from "lucide-react";
import { getFallbackForCategory, getGoogleMapsSearchUrl } from "../data/tourismData";
import { resolveTourismImage } from "../data/tourismImages";
import {
  getTempleWithDonationMeta,
  isTempleDonationEligible,
} from "../data/templeDonationData";
import DestinationCard from "../components/DestinationCard";

export default function DestinationDetailsPage({ destinations }) {
  const { slug } = useParams();
  const destination = useMemo(
    () => destinations.find((d) => d.slug === slug),
    [destinations, slug]
  );

  const isTemple = isTempleDonationEligible(destination);
  const templeMeta = useMemo(
    () => (isTemple ? getTempleWithDonationMeta(destination) : null),
    [isTemple, destination]
  );

  const galleryUrls = useMemo(() => {
    if (!templeMeta) return [];
    const fallback = getFallbackForCategory(destination?.category);
    const urls = templeMeta.galleryImages
      .map((path) => resolveTourismImage(path, fallback))
      .filter(Boolean);
    return Array.from(new Set(urls));
  }, [templeMeta, destination]);

  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const [failedSrc, setFailedSrc] = useState(null);

  const fallbackSrc = getFallbackForCategory(destination?.category);
  const primarySrc =
    (isTemple && galleryUrls[selectedGalleryIndex]) || destination?.image || fallbackSrc;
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
          className="tourism-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={isTemple ? "/tourism/category/famous-temples" : "/tourism/destinations"}
          className="tourism-btn-text inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{isTemple ? "Back to Famous Temples" : "Back to Destinations"}</span>
        </Link>

        {isTemple && (
          <Link
            to={`/tourism/donate/${destination.slug}`}
            className="tourism-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold shadow-sm"
          >
            <HeartHandshake className="h-4 w-4" />
            <span>Donate to This Temple</span>
          </Link>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="h-64 sm:h-96 w-full overflow-hidden bg-[#FEF2F2]">
          <img
            src={imgSrc}
            alt={destination.name}
            onError={() => setFailedSrc(primarySrc)}
            className="h-full w-full object-cover"
          />
        </div>

        {isTemple && galleryUrls.length > 1 && (
          <div className="border-b border-[#E5E7EB] bg-[#FFF7F7] px-5 py-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
              <Images className="h-4 w-4 text-[#DC2626]" />
              <span>Temple Gallery ({galleryUrls.length} Photos):</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {galleryUrls.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => {
                    setFailedSrc(null);
                    setSelectedGalleryIndex(idx);
                  }}
                  aria-label={`View photo ${idx + 1} of ${destination.name}`}
                  className={`h-14 w-20 overflow-hidden rounded-lg border-2 transition ${
                    selectedGalleryIndex === idx
                      ? "border-[#DC2626] ring-2 ring-[#FEE2E2]"
                      : "border-[#E5E7EB] opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={url}
                    alt={`${destination.name} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-semibold text-[#B91C1C]">
                  {destination.category}
                </span>
                {isTemple && templeMeta?.deity && (
                  <span className="inline-block rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#1F2937]">
                    {templeMeta.deity}
                  </span>
                )}
              </div>

              <h1 className="mt-2.5 text-2xl sm:text-4xl font-extrabold text-[#1F2937] break-words">
                {destination.name}
              </h1>

              <div className="mt-2.5 space-y-1 text-sm text-[#6B7280]">
                <div className="flex items-start gap-1.5">
                  <MapPin className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#1F2937]">Location:</strong> {destination.location}
                  </span>
                </div>
                {isTemple && templeMeta?.templeAddress && (
                  <p className="pl-5.5 text-xs sm:text-sm text-[#6B7280]">
                    <strong className="text-[#1F2937]">Address:</strong> {templeMeta.templeAddress}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2.5 shrink-0">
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

              <div className="flex flex-wrap gap-2.5">
                {isTemple && (
                  <Link
                    to={`/tourism/donate/${destination.slug}`}
                    className="tourism-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold shadow-sm"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>Donate to This Temple</span>
                  </Link>
                )}

                <a
                  href={getGoogleMapsSearchUrl(destination)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${
                    isTemple ? "tourism-btn-secondary" : "tourism-btn-primary"
                  } inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold`}
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Prominent Temple Donation Callout Banner for all 10 Temples */}
          {isTemple && (
            <div className="rounded-2xl border border-[#FCA5A5] bg-gradient-to-r from-[#FEF2F2] to-[#FFF7F7] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#B91C1C] border border-[#FEE2E2]">
                  <HeartHandshake className="h-3.5 w-3.5 text-[#DC2626]" />
                  <span>Temple Offering • Demo Mode</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-[#1F2937]">
                  Support {destination.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#6B7280] max-w-2xl">
                  Contribute towards religious, cultural, and community activities with a simulated
                  demo payment flow and instant downloadable e-receipt.
                </p>
              </div>
              <Link
                to={`/tourism/donate/${destination.slug}`}
                className="tourism-btn-primary shrink-0 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm whitespace-nowrap"
              >
                <HeartHandshake className="h-4 w-4" />
                <span>Donate to This Temple</span>
              </Link>
            </div>
          )}

          {/* Timings (only when verified for temples) & Entry Info */}
          <div className="tourism-two-col-sm rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-4">
            {isTemple ? (
              templeMeta?.hasVerifiedTimings ? (
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#1F2937]">
                      Temple Timings (Verified Directory Reference)
                    </p>
                    <p className="text-sm text-[#6B7280]">{templeMeta.verifiedTimingsNote}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#1F2937]">Temple Timings</p>
                    <p className="text-sm text-[#6B7280]">
                      Specific daily darshan timings are not verified; please check locally at the
                      temple.
                    </p>
                  </div>
                </div>
              )
            ) : (
              destination.visitingHours && (
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#1F2937]">Visiting Hours</p>
                    <p className="text-sm text-[#6B7280]">{destination.visitingHours}</p>
                  </div>
                </div>
              )
            )}

            {destination.entryFee && (
              <div className="flex items-start gap-2.5">
                <IndianRupee className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-[#1F2937]">
                    {isTemple ? "Darshan & Entry" : "Entry Fee"}
                  </p>
                  <p className="text-sm text-[#6B7280]">{destination.entryFee}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#1F2937]">
              {isTemple ? "Introduction & Overview" : "Overview & Description"}
            </h2>
            <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
              {destination.description}
            </p>
            {isTemple && destination.shortDescription && (
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {destination.shortDescription}
              </p>
            )}
          </div>

          {destination.historicalSignificance && (
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937] inline-flex items-center gap-1.5">
                <Landmark className="h-4 w-4 text-[#DC2626]" />
                <span>{isTemple ? "History & Background" : "Historical & Cultural Context"}</span>
              </h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {destination.historicalSignificance}
              </p>
            </div>
          )}

          {isTemple && templeMeta?.culturalSignificance && (
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937]">
                Religious & Cultural Significance
              </h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {templeMeta.culturalSignificance}
              </p>
            </div>
          )}

          {isTemple && templeMeta?.visitorInformation?.length > 0 && (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-4 space-y-2">
              <h2 className="text-base font-bold text-[#1F2937] inline-flex items-center gap-1.5">
                <Info className="h-4 w-4 text-[#DC2626]" />
                <span>Visitor Information</span>
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#6B7280]">
                {templeMeta.visitorInformation.map((info) => (
                  <li key={info}>{info}</li>
                ))}
              </ul>
            </div>
          )}

          {destination.activities?.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#1F2937] inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#DC2626]" />
                <span>{isTemple ? "Devotional Activities & Other Details" : "Activities & Attractions"}</span>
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
          <div className="tourism-cards-grid-3">
            {relatedDestinations.map((rel) => (
              <DestinationCard key={rel.slug} destination={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
