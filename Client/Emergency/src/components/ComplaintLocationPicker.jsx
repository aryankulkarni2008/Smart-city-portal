import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, LoaderCircle, MapPin, Search, X } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const AHILYANAGAR_CENTER = [19.0948, 74.7384];

export default function ComplaintLocationPicker({ initialLocation, onClose, onSave }) {
  const mapElementRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const lookupIdRef = useRef(0);
  const [point, setPoint] = useState(initialLocation);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!mapElementRef.current || mapRef.current) return undefined;

    const map = L.map(mapElementRef.current, {
      center: initialLocation
        ? [initialLocation.latitude, initialLocation.longitude]
        : AHILYANAGAR_CENTER,
      zoom: initialLocation ? 16 : 13,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);
    mapRef.current = map;

    const lookupAddress = async (latitude, longitude, lookupId) => {
      try {
        const params = new URLSearchParams({
          format: "jsonv2",
          lat: String(latitude),
          lon: String(longitude),
        });
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`);
        if (!response.ok) throw new Error("Address lookup is unavailable.");
        const result = await response.json();
        if (lookupId === lookupIdRef.current) {
          setPoint((current) => ({
            ...current,
            address: result.display_name || "",
          }));
        }
      } catch {
        if (lookupId === lookupIdRef.current) {
          setError("The address could not be found. The selected coordinates can still be saved.");
        }
      }
    };

    const placeMarker = (latitude, longitude, address = "") => {
      const location = { latitude, longitude, address };
      setPoint(location);
      setError("");

      if (markerRef.current) markerRef.current.remove();
      markerRef.current = L.marker([latitude, longitude], {
        draggable: true,
        icon: L.divIcon({
          className: "complaint-location-marker",
          html: '<span class="complaint-location-marker__dot"></span>',
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        }),
      }).addTo(map);

      markerRef.current.on("dragend", () => {
        const position = markerRef.current.getLatLng();
        const lookupId = ++lookupIdRef.current;
        setPoint({
          latitude: position.lat,
          longitude: position.lng,
          address: "",
        });
        lookupAddress(position.lat, position.lng, lookupId);
      });

      const lookupId = ++lookupIdRef.current;
      if (!address) lookupAddress(latitude, longitude, lookupId);
    };

    if (initialLocation) {
      placeMarker(
        initialLocation.latitude,
        initialLocation.longitude,
        initialLocation.address
      );
    }

    map.on("click", (event) => {
      placeMarker(event.latlng.lat, event.latlng.lng);
    });
    const resizeTimer = window.setTimeout(() => map.invalidateSize(), 100);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      lookupIdRef.current += 1;
    };
  }, [initialLocation]);

  const searchLocation = async (event) => {
    event.preventDefault();
    const searchText = query.trim();
    if (!searchText) return;

    setSearching(true);
    setError("");
    setResults([]);
    try {
      const params = new URLSearchParams({
        format: "jsonv2",
        q: searchText,
        limit: "5",
        addressdetails: "1",
      });
      const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`);
      if (!response.ok) throw new Error("Location search is unavailable right now.");
      const matches = await response.json();
      setResults(matches);
      if (matches.length === 0) setError("No matching locations found. Try a nearby place or address.");
    } catch (searchError) {
      setError(searchError.message || "Location search failed. You can still select a point on the map.");
    } finally {
      setSearching(false);
    }
  };

  const chooseSearchResult = (result) => {
    const latitude = Number(result.lat);
    const longitude = Number(result.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;

    setResults([]);
    setQuery(result.display_name);
    setError("");
    setPoint({ latitude, longitude, address: result.display_name || "" });
    if (markerRef.current) markerRef.current.remove();
    markerRef.current = L.marker([latitude, longitude], {
      draggable: true,
      icon: L.divIcon({
        className: "complaint-location-marker",
        html: '<span class="complaint-location-marker__dot"></span>',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      }),
    }).addTo(mapRef.current);
    markerRef.current.on("dragend", () => {
      const position = markerRef.current.getLatLng();
      const lookupId = ++lookupIdRef.current;
      setPoint({
        latitude: position.lat,
        longitude: position.lng,
        address: "",
      });
      fetch(
        `https://nominatim.openstreetmap.org/reverse?${new URLSearchParams({
          format: "jsonv2",
          lat: String(position.lat),
          lon: String(position.lng),
        })}`
      )
        .then((response) => {
          if (!response.ok) throw new Error("Address lookup is unavailable.");
          return response.json();
        })
        .then((location) => {
          if (lookupId === lookupIdRef.current) {
            setPoint((current) => ({ ...current, address: location.display_name || "" }));
          }
        })
        .catch(() => {
          if (lookupId === lookupIdRef.current) {
            setError("The address could not be found. The selected coordinates can still be saved.");
          }
        });
    });
    mapRef.current.setView([latitude, longitude], 16);
  };

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-white" role="dialog" aria-modal="true" aria-labelledby="incident-map-title">
      <header className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] px-4 py-3 sm:px-6">
        <div>
          <h2 id="incident-map-title" className="text-lg font-bold text-[#1F2937]">Select incident location</h2>
          <p className="text-xs text-[#6B7280]">Search for a place or click the map to set the exact point.</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close map" className="emergency-icon-action text-[#6B7280]">
          <X className="h-5 w-5" />
        </button>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col">
        <form onSubmit={searchLocation} className="absolute left-3 right-3 top-3 z-[500] mx-auto flex max-w-2xl flex-col gap-2 sm:left-6 sm:right-6 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search address, landmark or locality"
              aria-label="Search a location"
              className="w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pl-10 pr-3 text-sm shadow-lg outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-red-100"
            />
            {results.length > 0 && (
              <ul className="absolute left-0 right-0 top-full mt-1 max-h-56 overflow-y-auto rounded-xl border border-[#E5E7EB] bg-white shadow-xl">
                {results.map((result) => (
                  <li key={result.place_id}>
                    <button
                      type="button"
                      onClick={() => chooseSearchResult(result)}
                      className="w-full px-4 py-3 text-left text-sm text-[#1F2937] hover:bg-[#FEF2F2]"
                    >
                      {result.display_name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button type="submit" disabled={searching} className="emergency-btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm disabled:opacity-60">
            {searching ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            Search
          </button>
        </form>

        <div ref={mapElementRef} className="h-full min-h-0 w-full flex-1" />

        <div className="absolute bottom-3 left-3 right-3 z-[500] mx-auto max-w-3xl rounded-2xl border border-[#E5E7EB] bg-white/95 p-3 shadow-lg backdrop-blur sm:bottom-5 sm:left-6 sm:right-6 sm:p-4">
          {error && (
            <p role="status" className="mb-2 flex items-start gap-2 text-xs text-[#B91C1C]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </p>
          )}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-2 text-sm text-[#1F2937]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
              <span className="min-w-0">
                {point
                  ? point.address || `${point.latitude.toFixed(6)}, ${point.longitude.toFixed(6)}`
                  : "No location selected yet"}
                {point && <span className="block text-xs text-[#6B7280]">{point.latitude.toFixed(6)}, {point.longitude.toFixed(6)}</span>}
              </span>
            </div>
            <button
              type="button"
              disabled={!point}
              onClick={() => point && onSave(point)}
              className="emergency-btn-primary inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl px-5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
