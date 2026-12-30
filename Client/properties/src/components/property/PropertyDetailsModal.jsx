import React, { useEffect, useMemo, useState } from "react";
import { X, Phone, MessageCircle, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { LOCALITY_COORDINATES } from "../../data/ahilyanagarPropertyData";

function createRedMarkerIcon() {
  return L.divIcon({
    className: "ahilyanagar-pin-icon",
    html: `<div style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50% 50% 50% 0;background:#DC2626;border:2px solid #FFFFFF;transform:rotate(-45deg);box-shadow:0 3px 8px rgba(0,0,0,0.3);"><span style="width:9px;height:9px;border-radius:50%;background:#FFFFFF;transform:rotate(45deg);"></span></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -26],
  });
}

export default function PropertyDetailsModal({ item, onClose }) {
  const markerIcon = useMemo(() => createRedMarkerIcon(), []);
  const [imgState, setImgState] = useState({ itemId: null, idx: 0 });

  const images = useMemo(() => {
    if (!item) return [];
    const list = [];
    if (item.image) list.push(item.image);
    if (Array.isArray(item.gallery)) {
      item.gallery.forEach((src) => {
        if (src && !list.includes(src)) {
          list.push(src);
        }
      });
    }
    return list;
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const currentKey = item.id || item.name || "";
  const activeImgIdx =
    imgState.itemId === currentKey && imgState.idx < images.length ? imgState.idx : 0;
  const setActiveImgIdx = (updater) => {
    setImgState((prev) => {
      const baseIdx = prev.itemId === currentKey && prev.idx < images.length ? prev.idx : 0;
      const nextIdx = typeof updater === "function" ? updater(baseIdx) : updater;
      return { itemId: currentKey, idx: nextIdx };
    });
  };

  const isAgent = Boolean(item.mahareraNo);
  const title = isAgent ? item.agencyName : item.name;
  const address = isAgent ? item.officeAddress : item.address;
  const coords = LOCALITY_COORDINATES[item.locality] || [19.0948, 74.7492];
  const telHref = (item.contact || "").replace(/[^\d+]/g, "");
  const waDigits = (item.contact || "").replace(/[^\d]/g, "");
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}`;
  const currentImg = images[activeImgIdx] || images[0] || "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-text-heading/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-details-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line bg-surface-veryLight px-6 py-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
              {isAgent ? "MahaRERA Registered Agent Record" : item.leaseLabel || item.listingType}
            </span>
            <h3 id="property-details-title" className="text-lg font-bold text-text-heading">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-surface-pale hover:text-text-heading"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[80vh] space-y-4 overflow-y-auto p-6">
          {currentImg && (
            <div className="space-y-2.5">
              <div className="relative overflow-hidden rounded-xl border border-line bg-surface-veryLight">
                <img
                  src={currentImg}
                  alt={`${title} photo ${activeImgIdx + 1}`}
                  className="h-56 w-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length)
                      }
                      aria-label="Previous property image"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1F2937] shadow hover:bg-[#DC2626] hover:text-white transition"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveImgIdx((prev) => (prev + 1) % images.length)}
                      aria-label="Next property image"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1F2937] shadow hover:bg-[#DC2626] hover:text-white transition"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="absolute bottom-2.5 right-2.5 rounded-md bg-[#1F2937]/80 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {activeImgIdx + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {images.map((src, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        idx === activeImgIdx
                          ? "border-[#DC2626] ring-2 ring-[#FEE2E2]"
                          : "border-[#E5E7EB] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${title} thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {!isAgent && (
            <p className="text-xl font-extrabold text-brand-primary">
              {item.priceLabel || "Not provided"}
            </p>
          )}

          <div className="grid grid-cols-1 gap-3 rounded-xl border border-surface-pale bg-surface-veryLight p-4 text-xs sm:grid-cols-2">
            {isAgent ? (
              <>
                <div>
                  <span className="block text-text-muted">Agent Name</span>
                  <strong className="text-text-heading">{item.agentName}</strong>
                </div>
                <div>
                  <span className="block text-text-muted">MahaRERA Registration</span>
                  <strong className="text-brand-primary">{item.mahareraNo}</strong>
                </div>
                <div className="sm:col-span-2">
                  <span className="block text-text-muted">Specialization</span>
                  <strong className="text-text-heading">{item.specialization}</strong>
                </div>
                <div className="sm:col-span-2">
                  <span className="block text-text-muted">Brokerage</span>
                  <strong className="text-text-heading">{item.brokerage}</strong>
                </div>
              </>
            ) : (
              <>
                {item.propertyType && (
                  <div>
                    <span className="block text-text-muted">Property Type</span>
                    <strong className="text-text-heading">{item.propertyType}</strong>
                  </div>
                )}
                {item.floorInfo && (
                  <div>
                    <span className="block text-text-muted">Floor Info</span>
                    <strong className="text-text-heading">{item.floorInfo}</strong>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <span className="block text-text-muted">Configuration</span>
                  <strong className="text-text-heading">{item.configuration || "Not provided"}</strong>
                </div>
                <div>
                  <span className="block text-text-muted">Plot Area</span>
                  <strong className="text-text-heading">{item.plotArea || "Not provided"}</strong>
                </div>
                <div>
                  <span className="block text-text-muted">Built-up / Carpet Area</span>
                  <strong className="text-text-heading">
                    {item.builtUpArea || "Not provided"}
                    {item.carpetArea ? ` (Carpet: ${item.carpetArea})` : ""}
                  </strong>
                </div>
                <div>
                  <span className="block text-text-muted">Owner</span>
                  <strong className="text-text-heading">{item.ownerName || "Not provided"}</strong>
                </div>
                <div>
                  <span className="block text-text-muted">Contact</span>
                  <strong className="text-text-heading">{item.contact || "Not provided"}</strong>
                </div>
              </>
            )}

            <div>
              <span className="block text-text-muted">Landmark</span>
              <strong className="text-text-heading">{item.landmark || "Not provided"}</strong>
            </div>
            <div>
              <span className="block text-text-muted">Locality</span>
              <strong className="text-text-heading">{item.locality || "Not provided"}</strong>
            </div>
            <div className="sm:col-span-2">
              <span className="block text-text-muted">Full Address</span>
              <strong className="text-text-heading">{address || "Not provided"}</strong>
            </div>
          </div>

          <div className="h-52 w-full overflow-hidden rounded-xl border border-line">
            <MapContainer
              key={item.id || title}
              center={coords}
              zoom={13}
              className="h-full w-full"
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={coords} icon={markerIcon}>
                <Popup>
                  <span className="font-semibold text-text-heading">{title}</span>
                  <br />
                  <span className="text-xs text-text-muted">{item.locality || "Ahilyanagar"}</span>
                </Popup>
              </Marker>
            </MapContainer>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {telHref && (
              <a
                href={`tel:${telHref}`}
                className="prop-btn-primary inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-xs font-semibold text-surface-white transition hover:bg-brand-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {item.contact}
              </a>
            )}
            {waDigits && (
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-surface-pale bg-surface-soft px-4 py-2.5 text-xs font-semibold text-brand-primary transition hover:bg-surface-pale"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            )}
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="prop-link-outline inline-flex items-center gap-2 rounded-lg border border-line bg-surface-white px-4 py-2.5 text-xs font-semibold text-text-heading transition hover:border-brand-primary hover:bg-surface-veryLight hover:text-brand-primary"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
