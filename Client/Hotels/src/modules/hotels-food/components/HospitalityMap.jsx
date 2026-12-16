import React, { useMemo, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, RotateCcw, Star } from 'lucide-react';
import { MAP_POINTS } from '../data/mapPoints';

const AHILYANAGAR_CENTER = [19.0952, 74.7496];
const DEFAULT_ZOOM = 12;

function createRedPinIcon() {
  return L.divIcon({
    className: 'custom-red-pin',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50% 50% 50% 0;background:#DC2626;border:2px solid #FFFFFF;transform:rotate(-45deg);box-shadow:0 3px 8px rgba(0,0,0,0.3);"><span style="width:10px;height:10px;border-radius:50%;background:#FFFFFF;transform:rotate(45deg);"></span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

function ResetViewControl({ mapRef }) {
  const map = useMap();
  useEffect(() => {
    mapRef.current = map;
  }, [map, mapRef]);
  return null;
}

export default function HospitalityMap({ onDirections }) {
  const mapRef = useRef(null);
  const redIcon = useMemo(() => createRedPinIcon(), []);

  const handleResetView = () => {
    if (mapRef.current) {
      mapRef.current.setView(AHILYANAGAR_CENTER, DEFAULT_ZOOM, { animate: true });
    }
  };

  return (
    <section id="hospitality-map" className="bg-surface-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
              Find Hotels on the Map
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Explore major hotels and hospitality landmarks across Ahilyanagar city corridors.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-white px-4 py-2 text-xs font-semibold text-text-heading shadow-sm transition-colors hover:border-brand-primary hover:bg-surface-soft hover:text-brand-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset view
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface-veryLight shadow-sm lg:col-span-9">
            <MapContainer
              center={AHILYANAGAR_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={false}
              className="h-[380px] w-full sm:h-[440px]"
            >
              <ResetViewControl mapRef={mapRef} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {MAP_POINTS.map((point) => (
                <Marker
                  key={point.id}
                  position={[point.lat, point.lng]}
                  icon={redIcon}
                >
                  <Popup>
                    <div className="min-w-[200px] space-y-1.5 p-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-text-heading">{point.name}</h4>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-surface-pale px-2 py-0.5 text-[11px] font-bold text-brand-primary">
                          {point.rating}
                          <Star className="h-2.5 w-2.5 fill-current" />
                        </span>
                      </div>
                      <p className="text-xs text-text-muted">{point.address}</p>
                      <button
                        type="button"
                        onClick={() => onDirections(point)}
                        className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-surface-white hover:bg-brand-dark"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Directions
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Legend Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface-veryLight p-5 shadow-sm lg:col-span-3">
            <div>
              <h3 className="flex items-center gap-2 text-base font-bold text-text-heading">
                <MapPin className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                Map Legend &amp; Zones
              </h3>
              <p className="mt-1 text-xs text-text-muted">
                Click any red pin to view rating, address, and route directions.
              </p>

              <ul className="mt-4 space-y-2 text-xs">
                {MAP_POINTS.map((pt) => (
                  <li
                    key={pt.id}
                    className="flex items-center justify-between rounded-xl border border-line bg-surface-white px-3 py-2"
                  >
                    <span className="truncate font-semibold text-text-heading">{pt.name}</span>
                    <span className="ml-2 shrink-0 rounded bg-surface-pale px-1.5 py-0.5 text-[10px] font-bold text-brand-dark">
                      {pt.area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
