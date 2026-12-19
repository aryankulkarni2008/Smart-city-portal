import React, { useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import L from "leaflet";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerIcon2xPng from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Navigation,
  Search,
  Calendar,
  Compass,
} from "lucide-react";
import {
  calculateStraightLineKm,
  getFallbackForCategory,
  getGoogleMapsDirectionsUrl,
} from "../data/tourismData";

const stopIcon = new L.Icon({
  iconUrl: markerIconPng,
  iconRetinaUrl: markerIcon2xPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const VEHICLE_TYPES = [
  "Two-wheeler",
  "Car",
  "Public Transport",
  "Bus",
  "Walking",
];

export default function ItineraryPlanner({ destinations }) {
  const [travelDate, setTravelDate] = useState("");
  const [startingLocation, setStartingLocation] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [selectedStops, setSelectedStops] = useState([]);
  const [pickerSearch, setPickerSearch] = useState("");
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const filteredPool = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q)
    );
  }, [destinations, pickerSearch]);

  function handleAddStop(dest) {
    setErrorMsg("");
    setSelectedStops((prev) => {
      if (prev.some((item) => item.slug === dest.slug)) return prev;
      return [...prev, dest];
    });
  }

  function handleRemoveStop(slug) {
    setSelectedStops((prev) => prev.filter((item) => item.slug !== slug));
  }

  function handleMoveStop(index, direction) {
    setSelectedStops((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
  }

  function handleGenerateItinerary(e) {
    e.preventDefault();
    if (selectedStops.length === 0) {
      setErrorMsg("Please select at least one destination from the right column.");
      return;
    }
    setErrorMsg("");

    const legDistances = [];
    for (let i = 0; i < selectedStops.length - 1; i += 1) {
      const a = selectedStops[i];
      const b = selectedStops[i + 1];
      const hasA = a.coordinates && typeof a.coordinates.lat === "number";
      const hasB = b.coordinates && typeof b.coordinates.lat === "number";
      legDistances.push({
        from: a.name,
        to: b.name,
        straightLineKm:
          hasA && hasB
            ? calculateStraightLineKm(
                a.coordinates.lat,
                a.coordinates.lng,
                b.coordinates.lat,
                b.coordinates.lng
              )
            : null,
      });
    }

    setGeneratedPlan({
      travelDate: travelDate || "Flexible date",
      startingLocation: startingLocation.trim() || "Ahilyanagar",
      vehicleType,
      stops: selectedStops,
      legDistances,
    });
  }

  const mappedStops = useMemo(() => {
    const source = generatedPlan ? generatedPlan.stops : selectedStops;
    return source.filter(
      (s) =>
        s.coordinates &&
        typeof s.coordinates.lat === "number" &&
        typeof s.coordinates.lng === "number"
    );
  }, [generatedPlan, selectedStops]);

  const polylinePositions = useMemo(
    () => mappedStops.map((s) => [s.coordinates.lat, s.coordinates.lng]),
    [mappedStops]
  );

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-6 shadow-sm">
      <div className="border-b border-[#E5E7EB] pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-[#1F2937]">
          Interactive Tourism Itinerary Planner
        </h3>
        <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
          Build a custom route across Ahilyanagar. Straight-line distances are calculated only where
          both stops have verified coordinates; road routing and travel times are opened in Google Maps.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleGenerateItinerary} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#DC2626]" />
                  Travel Date
                </span>
              </label>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                Vehicle Type
              </label>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
              >
                {VEHICLE_TYPES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1.5">
              Starting Location
            </label>
            <input
              type="text"
              value={startingLocation}
              onChange={(e) => setStartingLocation(e.target.value)}
              placeholder="e.g., Ahilyanagar Bus Stand or Railway Station"
              className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wide text-[#1F2937]">
                Selected Destinations ({selectedStops.length})
              </span>
              {selectedStops.length > 0 && (
                <a
                  href={getGoogleMapsDirectionsUrl(startingLocation, selectedStops)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Open Google Maps</span>
                </a>
              )}
            </div>

            {selectedStops.length === 0 ? (
              <p className="text-xs text-[#6B7280] py-4 text-center">
                No destinations added yet. Use the right column to add places to your trip.
              </p>
            ) : (
              <ul className="space-y-2">
                {selectedStops.map((stop, idx) => (
                  <li
                    key={stop.slug}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[#1F2937] truncate">
                        {idx + 1}. {stop.name}
                      </p>
                      <p className="text-xs text-[#6B7280] truncate">{stop.location}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMoveStop(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move up"
                        className="rounded p-1 text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveStop(idx, 1)}
                        disabled={idx === selectedStops.length - 1}
                        aria-label="Move down"
                        className="rounded p-1 text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveStop(stop.slug)}
                        aria-label="Remove stop"
                        className="rounded p-1 text-[#6B7280] hover:bg-[#FEE2E2] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {errorMsg && (
            <p className="rounded-lg bg-[#FEE2E2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
            >
              <Compass className="h-4 w-4" />
              <span>Generate Itinerary</span>
            </button>

            <a
              href={getGoogleMapsDirectionsUrl(startingLocation, selectedStops)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#1F2937] transition hover:border-[#DC2626] hover:text-[#DC2626]"
            >
              <Navigation className="h-4 w-4 text-[#DC2626]" />
              <span>Google Maps Navigation</span>
            </a>
          </div>
        </form>

        <div className="flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-3.5">
          <div className="relative mb-3">
            <Search className="h-4 w-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={pickerSearch}
              onChange={(e) => setPickerSearch(e.target.value)}
              placeholder="Search destinations by name, category or location..."
              className="w-full rounded-lg border border-[#E5E7EB] pl-9 pr-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            />
          </div>

          <div className="max-h-[360px] overflow-y-auto space-y-2.5 pr-1">
            {filteredPool.map((dest) => {
              const added = selectedStops.some((s) => s.slug === dest.slug);
              return (
                <div
                  key={dest.slug}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] p-2.5 hover:bg-[#FFF7F7]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getFallbackForCategory(dest.category);
                      }}
                      className="h-12 w-16 rounded-md object-cover shrink-0"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1F2937] truncate">{dest.name}</p>
                      <p className="text-xs text-[#B91C1C] truncate">{dest.category}</p>
                      <p className="text-xs text-[#6B7280] truncate">{dest.location}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={added}
                    onClick={() => handleAddStop(dest)}
                    className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      added
                        ? "bg-[#FEF2F2] text-[#6B7280] cursor-default"
                        : "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{added ? "Added" : "Add to Trip"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {generatedPlan && (
        <div className="mt-6 border-t border-[#E5E7EB] pt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold text-[#1F2937]">
                Generated Trip Schedule ({generatedPlan.vehicleType})
              </h4>
              <p className="text-xs text-[#6B7280]">
                Start: {generatedPlan.startingLocation} • Date: {generatedPlan.travelDate} • Road
                distance and travel time are not estimated locally—use Google Maps for turn-by-turn
                road routing.
              </p>
            </div>
            <a
              href={getGoogleMapsDirectionsUrl(
                generatedPlan.startingLocation,
                generatedPlan.stops
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C]"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Open Route in Google Maps</span>
            </a>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {generatedPlan.stops.map((stop, index) => (
              <li
                key={stop.slug}
                className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-3.5"
              >
                <p className="text-xs font-bold text-[#B91C1C]">Stop {index + 1}</p>
                <p className="text-sm font-bold text-[#1F2937]">{stop.name}</p>
                <p className="text-xs text-[#6B7280]">{stop.location}</p>
                {stop.visitingHours && (
                  <p className="mt-1 text-xs text-[#6B7280]">Hours: {stop.visitingHours}</p>
                )}
              </li>
            ))}
          </ol>

          {generatedPlan.legDistances.length > 0 && (
            <div className="rounded-xl border border-[#E5E7EB] p-3.5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#1F2937] mb-2">
                Straight-Line Distance Between Mapped Stops (Not Road Distance)
              </p>
              <ul className="space-y-1 text-xs text-[#6B7280]">
                {generatedPlan.legDistances.map((leg, i) => (
                  <li key={`${leg.from}-${leg.to}-${i}`}>
                    {leg.from} → {leg.to}:{" "}
                    <strong className="text-[#1F2937]">
                      {leg.straightLineKm !== null
                        ? `${leg.straightLineKm} km (straight-line)`
                        : "Coordinates not available; use Google Maps for route"}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {mappedStops.length > 0 && (
        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-wide text-[#1F2937] mb-2">
            Selected Trip Map ({mappedStops.length} mapped stop{mappedStops.length > 1 ? "s" : ""})
          </p>
          <div className="h-[300px] w-full overflow-hidden rounded-xl border border-[#E5E7EB] z-0">
            <MapContainer
              center={[mappedStops[0].coordinates.lat, mappedStops[0].coordinates.lng]}
              zoom={9}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {mappedStops.map((stop, index) => (
                <Marker
                  key={stop.slug}
                  position={[stop.coordinates.lat, stop.coordinates.lng]}
                  icon={stopIcon}
                >
                  <Popup>
                    <p className="text-xs font-bold text-[#B91C1C]">Stop {index + 1}</p>
                    <p className="text-sm font-bold text-[#1F2937]">{stop.name}</p>
                  </Popup>
                </Marker>
              ))}
              {polylinePositions.length > 1 && (
                <Polyline
                  positions={polylinePositions}
                  pathOptions={{ color: "#DC2626", weight: 3, dashArray: "6 6" }}
                />
              )}
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
}