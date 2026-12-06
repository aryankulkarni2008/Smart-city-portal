import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';

// Fix default Leaflet marker icon paths in Vite builds
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const AHILYANAGAR_CENTER = [19.0948, 74.7480];

function createMajorHospitalIcon() {
  return L.divIcon({
    className: 'ahilyanagar-major-marker',
    html: `
      <div style="position:relative;width:32px;height:32px;display:flex;align-items:center;justify-content:center;">
        <span class="ahilyanagar-major-pulse" style="position:absolute;inset:0;border-radius:9999px;background:rgba(220,38,38,0.35);"></span>
        <span style="position:relative;width:24px;height:24px;border-radius:9999px;background:#DC2626;border:2.5px solid #FFFFFF;color:#FFFFFF;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.35);">+</span>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -14],
  });
}

function createRegularFacilityIcon() {
  return L.divIcon({
    className: 'ahilyanagar-regular-marker',
    html: `<span style="display:block;width:11px;height:11px;border-radius:9999px;background:#6B7280;border:2px solid #FFFFFF;box-shadow:0 1px 3px rgba(0,0,0,0.3);"></span>`,
    iconSize: [11, 11],
    iconAnchor: [5, 5],
    popupAnchor: [0, -6],
  });
}

function MapFocusController({ focusedFacility, markerRefs }) {
  const map = useMap();

  useEffect(() => {
    if (!focusedFacility) return;
    const { lat, lng, id } = focusedFacility;
    if (typeof lat !== 'number' || typeof lng !== 'number') return;

    map.flyTo([lat, lng], 15, { duration: 0.7 });
    const marker = markerRefs.current[id];
    if (marker) {
      setTimeout(() => {
        marker.openPopup();
      }, 350);
    }
  }, [focusedFacility, map, markerRefs]);

  return null;
}

function ScrollWheelFocusToggle() {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const enable = () => map.scrollWheelZoom.enable();
    const disable = () => map.scrollWheelZoom.disable();

    container.addEventListener('click', enable);
    container.addEventListener('mouseleave', disable);
    return () => {
      container.removeEventListener('click', enable);
      container.removeEventListener('mouseleave', disable);
    };
  }, [map]);

  return null;
}

/**
 * Interactive OpenStreetMap GIS Map for Ahilyanagar healthcare facilities.
 * Lazy-renders when nearing viewport (or immediately when a facility is focused).
 */
export default function HealthMap({ allFacilities, focusedFacility }) {
  const sectionRef = useRef(null);
  const markerRefs = useRef({});
  const [shouldRenderMap, setShouldRenderMap] = useState(false);
  const [onlyMajor, setOnlyMajor] = useState(false);

  const majorIcon = useMemo(() => createMajorHospitalIcon(), []);
  const regularIcon = useMemo(() => createRegularFacilityIcon(), []);

  useEffect(() => {
    if (focusedFacility) {
      setShouldRenderMap(true);
      return undefined;
    }
    const el = sectionRef.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldRenderMap(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRenderMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [focusedFacility]);

  const visibleFacilities = useMemo(() => {
    return allFacilities.filter((f) => {
      if (typeof f.lat !== 'number' || typeof f.lng !== 'number') return false;
      if (onlyMajor) return Boolean(f.isMajor);
      return true;
    });
  }, [allFacilities, onlyMajor]);

  return (
    <section
      id="map"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        {/* Header & Controls */}
        <div className="p-5 sm:p-6 border-b border-[#E5E7EB] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2937] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
              <span>Ahilyanagar GIS Healthcare Map</span>
            </h2>
            <p className="text-xs text-[#6B7280] mt-1">
              Click map to enable scroll zoom • Sample locations, approximate
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Legend */}
            <div className="flex items-center gap-4 text-xs text-[#1F2937]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#DC2626] ring-4 ring-[#DC2626]/20 inline-block" />
                <span>Major Hospital</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6B7280] inline-block" />
                <span>Other facilities</span>
              </span>
            </div>

            {/* Layer Toggle */}
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#1F2937] bg-[#FEF2F2] px-3 py-1.5 rounded-xl border border-[#DC2626]/20">
              <input
                type="checkbox"
                checked={onlyMajor}
                onChange={(e) => setOnlyMajor(e.target.checked)}
                className="accent-[#DC2626] rounded"
              />
              <span>Show only major hospitals</span>
            </label>
          </div>
        </div>

        {/* Map Canvas */}
        <div className="h-[420px] sm:h-[480px] w-full bg-[#FEF2F2]/40 relative">
          {!shouldRenderMap ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-sm text-[#6B7280]">
              <Navigation className="w-8 h-8 text-[#DC2626] mb-2" aria-hidden="true" />
              <p>Loading Ahilyanagar GIS Healthcare Map...</p>
            </div>
          ) : (
            <MapContainer
              center={AHILYANAGAR_CENTER}
              zoom={12}
              scrollWheelZoom={false}
              className="w-full h-full z-10"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <ScrollWheelFocusToggle />
              <MapFocusController
                focusedFacility={focusedFacility}
                markerRefs={markerRefs}
              />

              {visibleFacilities.map((facility) => {
                const specs =
                  facility.specialties ||
                  facility.vaccines ||
                  facility.organsHandled ||
                  [];
                const telHref = `tel:${facility.contact.replace(/[^+\d]/g, '')}`;
                return (
                  <Marker
                    key={facility.id}
                    position={[facility.lat, facility.lng]}
                    icon={facility.isMajor ? majorIcon : regularIcon}
                    ref={(instance) => {
                      if (instance) {
                        markerRefs.current[facility.id] = instance;
                      }
                    }}
                  >
                    <Popup>
                      <div className="text-xs space-y-1 max-w-[230px]">
                        <p className="font-bold text-[#1F2937] text-sm leading-snug">
                          {facility.name}
                        </p>
                        <p className="text-[#6B7280] leading-snug">{facility.address}</p>
                        <p>
                          <a
                            href={telHref}
                            className="font-semibold text-[#DC2626] underline"
                          >
                            {facility.contact}
                          </a>
                        </p>
                        {specs.length > 0 && (
                          <p className="text-[#1F2937]">
                            <strong>Specialties:</strong> {specs.slice(0, 3).join(', ')}
                          </p>
                        )}
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          )}
        </div>
      </div>
    </section>
  );
}
