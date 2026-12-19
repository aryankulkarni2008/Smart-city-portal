import React, { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerIcon2xPng from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import { RotateCcw, MapPin } from "lucide-react";
import { AHILYANAGAR_CENTER, getFallbackForCategory } from "../data/tourismData";

const markerIcon = new L.Icon({
  iconUrl: markerIconPng,
  iconRetinaUrl: markerIcon2xPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const FILTER_CATEGORIES = [
  "All",
  "Historical Places",
  "Famous Temples",
  "Gardens & Parks",
  "Trekking Places",
  "Photography Locations",
  "Waterparks, Agro Tourism & Resorts",
  "Lakes & Dams",
];

function MapController({ selectedDestination, resetNonce }) {
  const map = useMap();

  useEffect(() => {
    if (
      selectedDestination?.coordinates &&
      typeof selectedDestination.coordinates.lat === "number" &&
      typeof selectedDestination.coordinates.lng === "number"
    ) {
      map.setView(
        [selectedDestination.coordinates.lat, selectedDestination.coordinates.lng],
        12,
        { animate: true }
      );
    }
  }, [selectedDestination, map]);

  useEffect(() => {
    if (resetNonce > 0) {
      map.setView(AHILYANAGAR_CENTER, 9, { animate: true });
    }
  }, [resetNonce, map]);

  return null;
}

export default function TouristMap({
  destinations,
  selectedCategory,
  onSelectCategory,
  selectedDestination,
  onSelectDestination,
  resetNonce,
  onResetMap,
}) {
  const markerRefs = useRef({});

  const mappableDestinations = useMemo(
    () =>
      destinations.filter(
        (d) =>
          d.coordinates &&
          typeof d.coordinates.lat === "number" &&
          typeof d.coordinates.lng === "number" &&
          (selectedCategory === "All" || d.category === selectedCategory)
      ),
    [destinations, selectedCategory]
  );

  const visibleListDestinations = useMemo(
    () =>
      destinations.filter(
        (d) => selectedCategory === "All" || d.category === selectedCategory
      ),
    [destinations, selectedCategory]
  );

  useEffect(() => {
    if (selectedDestination?.slug && markerRefs.current[selectedDestination.slug]) {
      markerRefs.current[selectedDestination.slug].openPopup();
    }
  }, [selectedDestination]);

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#1F2937]">
            Interactive Ahilyanagar Tourist Map
          </h3>
          <p className="text-xs sm:text-sm text-[#6B7280]">
            Showing verified coordinate markers ({mappableDestinations.length} plotted of{" "}
            {visibleListDestinations.length} in view). Destinations without verified coordinates remain listed below.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetMap}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FFF7F7] px-3 py-2 text-xs sm:text-sm font-semibold text-[#B91C1C] transition hover:bg-[#FEE2E2]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset Map</span>
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {FILTER_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          const shortLabel =
            cat === "Waterparks, Agro Tourism & Resorts" ? "Resorts & Waterparks" : cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-[#DC2626] text-white"
                  : "bg-[#FEF2F2] text-[#1F2937] hover:bg-[#FEE2E2]"
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 h-[380px] sm:h-[440px] w-full overflow-hidden rounded-xl border border-[#E5E7EB] z-0">
          <MapContainer
            center={AHILYANAGAR_CENTER}
            zoom={9}
            zoomControl={true}
            className="h-full w-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapController selectedDestination={selectedDestination} resetNonce={resetNonce} />

            {mappableDestinations.map((dest) => (
              <Marker
                key={dest.slug}
                position={[dest.coordinates.lat, dest.coordinates.lng]}
                icon={markerIcon}
                ref={(el) => {
                  if (el) markerRefs.current[dest.slug] = el;
                }}
                eventHandlers={{
                  click: () => onSelectDestination && onSelectDestination(dest),
                }}
              >
                <Popup>
                  <div className="w-52 space-y-2">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getFallbackForCategory(dest.category);
                      }}
                      className="h-24 w-full rounded-md object-cover"
                    />
                    <p className="text-xs font-semibold text-[#B91C1C]">{dest.category}</p>
                    <h4 className="text-sm font-bold text-[#1F2937] leading-tight">{dest.name}</h4>
                    <Link
                      to={`/tourism/destinations/${dest.slug}`}
                      className="inline-block rounded-md bg-[#DC2626] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#B91C1C]"
                    >
                      View Details
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="max-h-[380px] sm:h-[440px] overflow-y-auto rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-3 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-[#6B7280] px-1">
            Destinations ({visibleListDestinations.length})
          </p>
          {visibleListDestinations.map((dest) => {
            const isSelected = selectedDestination?.slug === dest.slug;
            const hasCoords =
              dest.coordinates &&
              typeof dest.coordinates.lat === "number" &&
              typeof dest.coordinates.lng === "number";

            return (
              <button
                key={dest.slug}
                type="button"
                onClick={() => onSelectDestination && onSelectDestination(dest)}
                className={`w-full text-left rounded-lg border p-2.5 transition ${
                  isSelected
                    ? "border-[#DC2626] bg-[#FEF2F2]"
                    : "border-[#E5E7EB] bg-white hover:border-[#FCA5A5]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-[#1F2937]">{dest.name}</span>
                  <span className="shrink-0 text-[11px] font-medium text-[#6B7280]">
                    {hasCoords ? "On map" : "Listed"}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-[#6B7280]">
                  <MapPin className="h-3 w-3 text-[#DC2626] shrink-0" />
                  <span className="truncate">{dest.location}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}