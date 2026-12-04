import React, { useState, useMemo, useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import { MapPin, Eye, RotateCcw, Layers } from "lucide-react";
import {
  AHILYANAGAR_LOCALITIES,
  LOCALITY_COORDINATES,
  PROPERTY_CATEGORIES,
} from "../../data/ahilyanagarPropertyData";

const AHILYANAGAR_CENTER = [19.0948, 74.7492];

const CATEGORY_MARKER_STYLES = {
  "houses-villas": { color: "#DC2626", fillColor: "#DC2626", label: "Houses & Villas" },
  "flats-apartments": { color: "#1D4ED8", fillColor: "#2563EB", label: "Flats & Apartments" },
  "residential-houses": { color: "#047857", fillColor: "#10B981", label: "Residential Houses" },
  "na-plots-land": { color: "#B45309", fillColor: "#D97706", label: "NA Plots & Land" },
  "buildings-offices": { color: "#6D28D9", fillColor: "#7C3AED", label: "Offices & Buildings" },
  "boys-pg-hostels": { color: "#0E7490", fillColor: "#06B6D4", label: "Boys PG & Hostels" },
  "girls-pg-hostels": { color: "#BE185D", fillColor: "#EC4899", label: "Girls PG & Hostels" },
  "retail-shops-showrooms": { color: "#374151", fillColor: "#4B5563", label: "Retail Shops" },
};

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
}

export default function AhilyanagarGISMap({ properties, onViewDetails }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocality, setSelectedLocality] = useState("");

  const mappableCategories = useMemo(
    () => PROPERTY_CATEGORIES.filter((c) => CATEGORY_MARKER_STYLES[c.id]),
    []
  );

  const mappedProperties = useMemo(() => {
    const localityCounters = {};
    return properties
      .filter((p) => {
        if (!p.locality || p.locality === "Not provided") return false;
        if (!LOCALITY_COORDINATES[p.locality]) return false;
        if (selectedCategory !== "all" && p.categoryId !== selectedCategory) return false;
        if (selectedLocality && p.locality !== selectedLocality) return false;
        return true;
      })
      .map((p) => {
        const base = LOCALITY_COORDINATES[p.locality];
        const idx = localityCounters[p.locality] || 0;
        localityCounters[p.locality] = idx + 1;
        // Deterministic small radial offset so markers in the same locality remain individually clickable
        const angle = (idx * 137.5 * Math.PI) / 180;
        const radius = idx === 0 ? 0 : 0.0018 + (idx % 4) * 0.0008;
        const lat = base[0] + Math.sin(angle) * radius;
        const lng = base[1] + Math.cos(angle) * radius;
        return { ...p, coords: [lat, lng] };
      });
  }, [properties, selectedCategory, selectedLocality]);

  const mapCenter = selectedLocality && LOCALITY_COORDINATES[selectedLocality]
    ? LOCALITY_COORDINATES[selectedLocality]
    : AHILYANAGAR_CENTER;
  const mapZoom = selectedLocality ? 14 : 12;

  return (
    <section className="my-12">
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626] bg-[#FEF2F2] border border-[#FEE2E2] px-3 py-1 rounded-full mb-2">
          <MapPin className="w-3.5 h-3.5" />
          Interactive Locality Map
        </span>
        <h2 className="text-2xl font-bold text-[#1F2937]">
          Explore Properties on Ahilyanagar GIS Ward Map
        </h2>
        <p className="text-sm text-[#6B7280] mt-1">
          Interactive OpenStreetMap view with approximate locality-level property markers across Ahilyanagar.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-md overflow-hidden">
        {/* Map Filter Toolbar */}
        <div className="p-4 border-b border-[#E5E7EB] bg-[#FFF7F7] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F2937] mr-1">
              <Layers className="w-4 h-4 text-[#DC2626]" />
              Category:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                selectedCategory === "all"
                  ? "bg-[#DC2626] text-white border-[#DC2626]"
                  : "bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]"
              }`}
            >
              All ({properties.filter((p) => LOCALITY_COORDINATES[p.locality]).length})
            </button>
            {mappableCategories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(active ? "all" : cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    active
                      ? "bg-[#DC2626] text-white border-[#DC2626]"
                      : "bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]"
                  }`}
                >
                  {CATEGORY_MARKER_STYLES[cat.id]?.label || cat.title}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
              aria-label="Filter map by locality"
              className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
            >
              <option value="">All Ahilyanagar Localities</option>
              {AHILYANAGAR_LOCALITIES.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            {(selectedCategory !== "all" || selectedLocality) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedLocality("");
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-[#FEF2F2] text-[#DC2626] border border-[#FEE2E2] px-3 py-1.5 text-xs font-semibold hover:bg-[#FEE2E2]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Leaflet Map */}
        <div className="h-[440px] sm:h-[500px] w-full relative">
          <MapContainer
            center={AHILYANAGAR_CENTER}
            zoom={12}
            className="h-full w-full"
            scrollWheelZoom={false}
          >
            <MapController center={mapCenter} zoom={mapZoom} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {mappedProperties.map((prop) => {
              const style = CATEGORY_MARKER_STYLES[prop.categoryId] || {
                color: "#DC2626",
                fillColor: "#DC2626",
                label: "Property",
              };
              return (
                <CircleMarker
                  key={prop.id}
                  center={prop.coords}
                  radius={8}
                  pathOptions={{
                    color: "#FFFFFF",
                    weight: 2,
                    fillColor: style.fillColor,
                    fillOpacity: 0.92,
                  }}
                >
                  <Popup>
                    <div className="min-w-[210px] space-y-1.5 text-xs">
                      <span
                        className="inline-block px-2 py-0.5 rounded text-[10px] font-bold text-white"
                        style={{ backgroundColor: style.fillColor }}
                      >
                        {style.label} · {prop.leaseLabel || prop.listingType}
                      </span>
                      <p className="font-bold text-sm text-[#1F2937] leading-snug">{prop.name}</p>
                      <p className="text-[#6B7280]">
                        Locality: <strong className="text-[#1F2937]">{prop.locality}</strong> (approx.)
                      </p>
                      <p className="font-extrabold text-[#DC2626]">{prop.priceLabel}</p>
                      <button
                        type="button"
                        onClick={() => onViewDetails(prop)}
                        className="mt-1 w-full inline-flex items-center justify-center gap-1 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold py-1.5 px-2.5 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Property
                      </button>
                    </div>
                  </Popup>
                </CircleMarker>
              );
            })}
          </MapContainer>
        </div>

        {/* Legend & Status Bar */}
        <div className="p-3.5 border-t border-[#E5E7EB] bg-white flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            {Object.entries(CATEGORY_MARKER_STYLES).map(([id, st]) => (
              <span key={id} className="inline-flex items-center gap-1.5 text-[#1F2937] font-medium">
                <span
                  className="w-3 h-3 rounded-full inline-block border border-white shadow-sm"
                  style={{ backgroundColor: st.fillColor }}
                />
                {st.label}
              </span>
            ))}
          </div>
          <span className="text-[#6B7280] font-medium">
            Showing <strong className="text-[#1F2937]">{mappedProperties.length}</strong> approximate locality markers
          </span>
        </div>
      </div>
    </section>
  );
}
