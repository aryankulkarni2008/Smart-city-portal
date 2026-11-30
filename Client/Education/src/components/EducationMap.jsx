import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin } from "lucide-react";

const AHILYANAGAR_CENTER = [19.0948, 74.7384];
const MAP_FILTERS = [
  "All",
  "Government Schools",
  "Private Schools",
  "Colleges",
  "Engineering Colleges",
  "Polytechnic Colleges",
];

export default function EducationMap({ institutions = [] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);

  const verifiedCoordsInstitutions = institutions.filter((inst) => {
    const hasCoords =
      typeof inst.latitude === "number" &&
      typeof inst.longitude === "number" &&
      !Number.isNaN(inst.latitude) &&
      !Number.isNaN(inst.longitude);
    if (!hasCoords) return false;
    if (activeFilter === "All") return true;
    return inst.category === activeFilter || inst.institutionType === activeFilter;
  });

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    const map = L.map(mapRef.current, { center: AHILYANAGAR_CENTER, zoom: 13, zoomControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);
    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !layerGroupRef.current) return;
    layerGroupRef.current.clearLayers();

    verifiedCoordsInstitutions.forEach((inst) => {
      const marker = L.circleMarker([inst.latitude, inst.longitude], {
        radius: 8,
        color: "#B91C1C",
        fillColor: "#DC2626",
        fillOpacity: 0.85,
      });
      marker.bindPopup(
        `<strong>${inst.institutionName}</strong><br/>${inst.category}<br/>${inst.address}<br/><a href="/education/institution/${inst._id}">View Details</a>`
      );
      marker.addTo(layerGroupRef.current);
    });
  }, [verifiedCoordsInstitutions]);

  return (
    <section aria-labelledby="edu-map-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="edu-map-heading" className="text-2xl font-bold text-[#1F2937]">
              Explore Educational Institutions Near You
            </h2>
            <p className="text-sm text-[#6B7280] mt-1">
              Find schools, colleges and educational facilities across Ahilyanagar. Only verified coordinates are plotted on the map.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
            <MapPin className="w-3.5 h-3.5" />
            {verifiedCoordsInstitutions.length} Verified Map Locations
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {MAP_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                activeFilter === f
                  ? "bg-[#DC2626] text-white border-[#DC2626]"
                  : "bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {verifiedCoordsInstitutions.length === 0 && (
          <div className="p-3.5 rounded-xl bg-[#FFF7F7] border border-[#FEE2E2] text-xs text-[#1F2937]">
            No verified map locations available for this filter yet. Institutions without confirmed coordinates remain available in the directory listings above without unverified pins.
          </div>
        )}

        <div ref={mapRef} className="w-full h-96 rounded-xl border border-[#E5E7EB] overflow-hidden z-10" />
      </div>
    </section>
  );
}