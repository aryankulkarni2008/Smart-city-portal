import React from "react";
import { Phone, MessageCircle, Heart, Eye, MapPin, Images } from "lucide-react";

const FALLBACK_PROPERTY_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80";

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
  const galleryCount = Array.isArray(property.gallery) ? property.gallery.filter(Boolean).length : 0;

  const areaParts = [
    property.builtUpArea ? `Built-up: ${property.builtUpArea}` : null,
    property.carpetArea ? `Carpet: ${property.carpetArea}` : null,
    property.plotArea ? `Plot: ${property.plotArea}` : null,
  ].filter(Boolean);
  const areaDisplay = areaParts.length > 0 ? areaParts.join(" · ") : "Not provided";

  const configText =
    property.configuration && property.configuration !== "Not provided"
      ? property.bhk && !property.configuration.toLowerCase().includes(property.bhk.toLowerCase())
        ? `${property.bhk} · ${property.configuration}`
        : property.configuration
      : property.bhk || "Not provided";

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-primary hover:shadow-md">
      <div>
        <div className="relative h-48 w-full bg-surface-veryLight">
          <img
            src={property.image || FALLBACK_PROPERTY_IMAGE}
            alt={property.name}
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_PROPERTY_IMAGE) {
                e.currentTarget.src = FALLBACK_PROPERTY_IMAGE;
              }
            }}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute left-3 top-3 rounded-md bg-brand-primary px-2.5 py-1 text-xs font-semibold text-surface-white shadow-sm">
            {badgeText}
          </span>
          {galleryCount > 1 && (
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#1F2937]/80 px-2 py-1 text-[11px] font-semibold text-white">
              <Images className="h-3 w-3" aria-hidden="true" />
              {galleryCount} Photos
            </span>
          )}
          <button
            type="button"
            onClick={() => onToggleSave(property.id)}
            aria-label={isSaved ? "Remove from saved" : "Save property"}
            className={`absolute right-3 top-3 rounded-full border p-2 transition focus:outline-none focus:ring-2 focus:ring-brand-primary/30 ${
              isSaved
                ? "border-brand-primary bg-brand-primary text-surface-white"
                : "border-line bg-surface-white/95 text-text-heading hover:bg-surface-soft"
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>

        <div className="space-y-2 p-4 min-w-0">
          <div className="min-w-0">
            {property.propertyType && (
              <span className="inline-block rounded-md bg-[#FEF2F2] border border-[#FEE2E2] px-2 py-0.5 text-[11px] font-bold text-[#DC2626] mb-1">
                {property.propertyType}
              </span>
            )}
            <h3 className="text-base font-bold leading-snug text-text-heading break-words">
              {property.name}
            </h3>
          </div>

          <p className="text-base font-extrabold text-brand-primary">
            {property.priceLabel || "Not provided"}
          </p>

          <p className="text-xs font-medium text-text-heading break-words">
            <span className="text-text-muted">Details: </span>
            {configText}
          </p>

          <p className="text-xs text-text-muted break-words">
            <span className="font-semibold text-text-heading">Area: </span>
            {areaDisplay}
          </p>

          <p className="flex items-start gap-1 text-xs text-text-muted break-words">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" />
            <span className="min-w-0">
              <strong className="text-text-heading">{property.locality || "Not provided"}:</strong>{" "}
              {property.address || "Not provided"}
            </span>
          </p>

          <div className="space-y-0.5 border-t border-line pt-2 text-xs text-text-muted">
            <p className="truncate">
              <span className="font-semibold text-text-heading">Owner:</span>{" "}
              {property.ownerName || "Not provided"}
            </p>
            <p className="truncate">
              <span className="font-semibold text-text-heading">Contact:</span>{" "}
              {property.contact || "Not provided"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 p-4 pt-0">
        <button
          type="button"
          onClick={() => onViewDetails(property)}
          className="prop-btn-primary col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-primary py-2.5 text-xs font-semibold text-surface-white transition hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
        >
          <Eye className="h-3.5 w-3.5" />
          View Details
        </button>

        {telHref ? (
          <a
            href={`tel:${telHref}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-surface-pale bg-surface-soft py-2 text-xs font-semibold text-brand-primary transition hover:bg-surface-pale"
          >
            <Phone className="h-3.5 w-3.5" />
            Call Owner
          </a>
        ) : (
          <span className="inline-flex items-center justify-center rounded-lg bg-surface-veryLight py-2 text-xs text-text-muted">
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