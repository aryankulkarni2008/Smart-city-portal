import React, { useEffect } from 'react';
import { X, ExternalLink, MapPin } from 'lucide-react';
import { buildDirectionsUrl, buildEmbedUrl } from '../utils/directions';

export default function DirectionsModal({ place, onClose }) {
  useEffect(() => {
    if (!place) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [place, onClose]);

  if (!place) return null;

  const directionsUrl = buildDirectionsUrl(place.name, place.address, place.lat, place.lng);
  const embedUrl = buildEmbedUrl(place.name, place.address);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-heading/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="directions-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface-white shadow-2xl animate-popIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line bg-surface-soft px-6 py-4">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-surface-white">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="directions-modal-title" className="text-lg font-bold text-text-heading">
                {place.name}
              </h3>
              {place.address && (
                <p className="mt-0.5 text-xs text-text-muted">{place.address}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close directions modal"
            className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-surface-pale hover:text-brand-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          <div className="overflow-hidden rounded-xl border border-line bg-surface-veryLight">
            <iframe
              title={`Map of ${place.name}`}
              src={embedUrl}
              className="h-72 w-full border-0 sm:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-line bg-surface-white px-5 py-2.5 text-sm font-semibold text-text-heading transition-colors hover:border-brand-primary hover:bg-surface-soft"
            >
              Close
            </button>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-surface-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Get Directions in Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
