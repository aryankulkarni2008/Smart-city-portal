import {
  Activity,
  ArrowLeft,
  CalendarPlus,
  Clock,
  Mail,
  MapPin,
  Phone,
  Search,
  Star,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  DIAGNOSTIC_CATEGORIES,
  DIAGNOSTIC_CENTERS,
} from '../../../data/healthcare/diagnosticBookingData';
import { AHILYANAGAR_AREAS } from '../../../utils/healthcareHelpers';

function CenterImage({ src, alt }) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return (
      <div className="w-full h-44 bg-gradient-to-br from-[#FEF2F2] via-white to-[#FEF2F2] flex items-center justify-center text-[#DC2626]">
        <Activity className="w-12 h-12" aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setErr(true)}
      className="w-full h-44 object-cover"
    />
  );
}

/**
 * Dedicated Diagnostic Center Listing Page.
 */
export default function DiagnosticCenterListing({
  initialSearch = '',
  initialArea = 'all',
  onBack,
  onBookCenter,
}) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [areaFilter, setAreaFilter] = useState(initialArea);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredCenters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DIAGNOSTIC_CENTERS.filter((center) => {
      if (areaFilter !== 'all' && center.area !== areaFilter) return false;
      if (
        categoryFilter !== 'all' &&
        !center.offeredServices.some((s) => s.category === categoryFilter)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        center.name.toLowerCase().includes(q) ||
        center.address.toLowerCase().includes(q) ||
        center.offeredServices.some((s) => s.name.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, areaFilter, categoryFilter]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
        >
          <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
          <span>Back to All Healthcare Services</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20">
          College Project DEMO Directory • Illustrative Demo Prices
        </span>
      </div>

      {/* Header & Filters */}
      <div className="bg-gradient-to-r from-[#FFFFFF] to-[#FEF2F2] rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
              Diagnostic Centers in Ahilyanagar
            </h1>
            <div className="mt-1.5 h-1 w-16 rounded-full bg-[#DC2626]" />
            <p className="mt-2.5 text-sm text-[#6B7280] max-w-3xl">
              Compare radiology, cardiology, pathology, and specialized diagnostic centers. Select any center to book tests online.
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white border border-[#E5E7EB] text-right shadow-xs">
            <p className="text-xs text-[#6B7280]">Diagnostic Centers</p>
            <p className="text-xl font-extrabold text-[#DC2626]">{filteredCenters.length}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-5 relative">
            <Search
              className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="diag-list-search" className="sr-only">
              Search diagnostic centers or tests
            </label>
            <input
              id="diag-list-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search center name, area, MRI, CT, 2D Echo..."
              className="w-full pl-10 pr-3 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="diag-list-area" className="sr-only">
              Filter by area
            </label>
            <select
              id="diag-list-area"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <option value="all">All Areas / Zones</option>
              {AHILYANAGAR_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="diag-list-cat" className="sr-only">
              Filter by diagnostic category
            </label>
            <select
              id="diag-list-cat"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <option value="all">All Diagnostic Categories</option>
              {DIAGNOSTIC_CATEGORIES.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Diagnostic Center Cards */}
      {filteredCenters.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-12 text-center text-sm text-[#6B7280]">
          No diagnostic centers match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCenters.map((center) => (
            <article
              key={center.id}
              className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative">
                  <CenterImage src={center.image} alt={center.name} />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-[#DC2626] border border-[#E5E7EB]">
                    {center.facilityType}
                  </span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/95 text-[#1F2937] border border-[#E5E7EB]">
                    <Star className="w-3.5 h-3.5 text-[#DC2626] fill-[#DC2626]" aria-hidden="true" />
                    {center.rating}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <h2 className="text-lg font-extrabold text-[#1F2937] leading-snug">
                    {center.name}
                  </h2>

                  <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{center.address}</span>
                  </p>

                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {center.info}
                  </p>

                  <div className="text-xs text-[#1F2937] flex items-start gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong>Hours:</strong> {center.openingHours}
                    </span>
                  </div>

                  {/* Available Diagnostic Services */}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-1.5">
                      Available Diagnostic Services ({center.offeredServices.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {center.offeredServices.slice(0, 6).map((srv) => (
                        <span
                          key={srv.id}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20"
                        >
                          {srv.name} (₹{srv.price})
                        </span>
                      ))}
                      {center.offeredServices.length > 6 && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-[#6B7280]">
                          +{center.offeredServices.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="pt-2 border-t border-[#E5E7EB] space-y-1 text-xs text-[#6B7280]">
                    <a
                      href={`tel:${center.contact.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-1.5 font-semibold text-[#DC2626] hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{center.contact} (Demo)</span>
                    </a>
                    <a
                      href={`mailto:${center.email}`}
                      className="flex items-center gap-1.5 hover:text-[#DC2626] truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
                      <span className="truncate">{center.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onBookCenter(center)}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
                >
                  <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                  <span>Book Diagnostic Service</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
