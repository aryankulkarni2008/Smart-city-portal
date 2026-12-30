import React, { useState } from "react";
import {
  HeartPulse,
  Shield,
  Flame,
  Ambulance,
  PhoneCall,
  CloudLightning,
  MapPin,
  X,
} from "lucide-react";
import { HELPLINES } from "../data/emergencyDirectory";

const ICON_MAP = {
  medical: HeartPulse,
  police: Shield,
  fire: Flame,
  ambulance: Ambulance,
  women: PhoneCall,
  disaster: CloudLightning,
};

export default function HelplineSection() {
  const [activeHelpline, setActiveHelpline] = useState(null);
  const [geoState, setGeoState] = useState({ status: "idle", coords: null, error: "" });

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setGeoState({
        status: "error",
        coords: null,
        error: "Geolocation is not supported in this browser.",
      });
      return;
    }

    setGeoState({ status: "loading", coords: null, error: "" });

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoState({
          status: "granted",
          coords: {
            lat: pos.coords.latitude.toFixed(6),
            lng: pos.coords.longitude.toFixed(6),
          },
          error: "",
        });
      },
      (err) => {
        setGeoState({
          status: "error",
          coords: null,
          error: err.message || "Location permission was denied.",
        });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <section aria-labelledby="quick-helplines-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 id="quick-helplines-heading" className="text-xl font-bold text-[#1F2937]">
              Quick Emergency Helplines
            </h2>
            <p className="text-sm text-[#6B7280]">
              Select a helpline to view details and manual dialing instructions.
            </p>
          </div>

          <button
            type="button"
            onClick={requestLocation}
            disabled={geoState.status === "loading"}
            className="emergency-btn-soft inline-flex min-h-[42px] items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 hover:bg-[#DC2626] hover:text-white text-sm font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{geoState.status === "loading" ? "Requesting Location..." : "Share Live Location"}</span>
          </button>
        </div>

        {geoState.status === "granted" && geoState.coords && (
          <div className="mb-6 p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 flex flex-wrap items-center justify-between gap-3 text-sm text-[#1F2937]">
            <span>
              Current Coordinates: <strong>{geoState.coords.lat}, {geoState.coords.lng}</strong>
            </span>
            <a
              href={`https://www.google.com/maps?q=${geoState.coords.lat},${geoState.coords.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#DC2626] hover:text-[#B91C1C] underline"
            >
              View Location on Google Maps
            </a>
          </div>
        )}

        {geoState.status === "error" && (
          <div role="alert" className="mb-6 p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 text-sm text-[#B91C1C]">
            {geoState.error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HELPLINES.map((item) => {
            const IconComponent = ICON_MAP[item.id] || PhoneCall;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveHelpline(item)}
                className="group flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2]/60 hover:shadow-sm transition-all duration-200 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="emergency-icon-badge p-2.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/15 text-[#DC2626] shrink-0">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-semibold text-[#1F2937]">{item.name}</div>
                    <div className="text-xs text-[#6B7280]">Manual dial reminder modal</div>
                  </div>
                </div>
                <span className="text-lg font-extrabold text-[#DC2626]">{item.number}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeHelpline && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="helpline-modal-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3 mb-4">
              <h3 id="helpline-modal-title" className="text-lg font-bold text-[#1F2937]">
                {activeHelpline.name}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveHelpline(null)}
                className="emergency-icon-action text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-3xl font-extrabold text-[#DC2626] mb-3">{activeHelpline.number}</p>
            <p className="text-sm text-[#1F2937] bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl p-3.5 mb-6">
              This portal does not initiate automatic calls. Please dial{" "}
              <strong>{activeHelpline.number}</strong> manually on your phone.
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveHelpline(null)}
                className="emergency-btn-primary inline-flex min-h-[40px] items-center justify-center px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}