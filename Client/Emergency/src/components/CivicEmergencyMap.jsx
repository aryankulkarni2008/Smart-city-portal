import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin } from "lucide-react";

const AHILYANAGAR_CENTER = [19.0948, 74.7384];

export default function CivicEmergencyMap() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: AHILYANAGAR_CENTER,
      zoom: 13,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <section aria-labelledby="civic-map-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h2 id="civic-map-heading" className="text-xl font-bold text-[#1F2937]">
              Live Civic Emergency Map – Ahilyanagar
            </h2>
            <p className="text-sm text-[#6B7280]">
              Centered on Ahilyanagar, Maharashtra. Exact facility coordinates are only plotted when verified; unverified addresses use Google Maps search links on service cards.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-medium text-[#1F2937]">
          <span className="emergency-legend-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> Hospitals
          </span>
          <span className="emergency-legend-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-[#1F2937]">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> Police Stations
          </span>
          <span className="emergency-legend-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-[#1F2937]">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> Ambulance Services
          </span>
          <span className="emergency-legend-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-[#1F2937]">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> Fire Services
          </span>
          <span className="emergency-legend-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-[#1F2937]">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> Blood Banks
          </span>
        </div>

        <div
          ref={mapContainerRef}
          className="w-full h-96 rounded-xl border border-[#E5E7EB] overflow-hidden z-10"
        />
      </div>
    </section>
  );
}