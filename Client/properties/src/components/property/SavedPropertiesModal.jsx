import React, { useEffect } from "react";
import { X, Heart, Eye, MapPin, Trash2 } from "lucide-react";

export default function SavedPropertiesModal({
  isOpen,
  savedProperties,
  onClose,
  onRemove,
  onViewDetails,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-text-heading/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-8 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line bg-surface-veryLight px-6 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-brand-primary text-brand-primary" aria-hidden="true" />
            <div>
              <h3 id="saved-modal-title" className="text-lg font-bold text-text-heading">
                Saved Properties ({savedProperties.length})
              </h3>
              <p className="text-xs text-text-muted">
                Stored locally in your browser for quick comparison.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved properties"
            className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-surface-pale hover:text-text-heading"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-6">
          {savedProperties.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-surface-veryLight p-10 text-center">
              <Heart className="mx-auto h-8 w-8 text-brand-light" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold text-text-heading">No saved properties yet</p>
              <p className="mt-1 text-xs text-text-muted">
                Click the heart icon on any property card to save it here.
              </p>
            </div>
          ) : (
            savedProperties.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-surface-white p-3.5 shadow-sm transition hover:border-brand-primary sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-20 shrink-0 rounded-lg bg-surface-veryLight object-cover"
                  />
                  <div>
                    <span className="inline-block rounded bg-surface-soft px-2 py-0.5 text-[10px] font-bold text-brand-primary">
                      {item.leaseLabel || item.listingType}
                    </span>
                    <h4 className="mt-0.5 text-sm font-bold text-text-heading">{item.name}</h4>
                    <p className="text-xs font-extrabold text-brand-primary">{item.priceLabel}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-text-muted">
                      <MapPin className="h-3 w-3 text-brand-primary" aria-hidden="true" />
                      {item.locality}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewDetails(item);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-brand-primary px-3 py-2 text-xs font-semibold text-surface-white transition-colors hover:bg-brand-dark"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name} from saved`}
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-white px-2.5 py-2 text-xs font-semibold text-brand-primary transition-colors hover:border-brand-primary hover:bg-surface-soft"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
