import { MapPin, Search, Stethoscope, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORY_META } from '../../data/healthcare';
import { AHILYANAGAR_AREAS } from '../../utils/healthcareHelpers';

/**
 * Live debounced (250ms) search bar with Category, Area, and Specialty filters.
 */
export default function SearchFilterBar({
  filters,
  onFiltersChange,
  allFacilities,
  allSpecialties,
  doctorSearchMode,
  searchInputRef,
  onSelectResult,
}) {
  const [localQuery, setLocalQuery] = useState(filters.query || '');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setLocalQuery(filters.query || '');
  }, [filters.query]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localQuery !== filters.query) {
        onFiltersChange({ ...filters, query: localQuery });
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [localQuery, filters, onFiltersChange]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const hasActiveSearchOrFilter =
    localQuery.trim().length > 0 ||
    filters.category !== 'all' ||
    filters.area !== 'all' ||
    filters.specialty !== 'all';

  const matchingResults = useMemo(() => {
    if (!hasActiveSearchOrFilter) return [];
    const q = localQuery.trim().toLowerCase();

    return allFacilities.filter((item) => {
      if (filters.category !== 'all' && item.category !== filters.category) {
        return false;
      }
      if (filters.area !== 'all' && item.area !== filters.area) {
        return false;
      }
      const specs = item.specialties || item.vaccines || item.organsHandled || [];
      if (filters.specialty !== 'all' && !specs.includes(filters.specialty)) {
        return false;
      }
      if (!q) return true;

      const people = item.doctors || item.coordinators || [];
      if (doctorSearchMode) {
        return people.some(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            (p.role && p.role.toLowerCase().includes(q))
        );
      }

      const nameMatch = item.name.toLowerCase().includes(q);
      const areaMatch = item.area.toLowerCase().includes(q);
      const specMatch = specs.some((s) => s.toLowerCase().includes(q));
      const docMatch = people.some((p) => p.name.toLowerCase().includes(q));
      return nameMatch || areaMatch || specMatch || docMatch;
    });
  }, [allFacilities, filters, localQuery, doctorSearchMode, hasActiveSearchOrFilter]);

  const topSix = matchingResults.slice(0, 6);

  const handleClear = () => {
    setLocalQuery('');
    onFiltersChange({
      query: '',
      category: 'all',
      area: 'all',
      specialty: 'all',
    });
    setDropdownOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-5xl mx-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-sm p-2.5 sm:p-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-center">
          {/* Search Input */}
          <div className="lg:col-span-5 relative flex items-center">
            <Search
              className="w-5 h-5 text-[#6B7280] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="healthcare-global-search" className="sr-only">
              {doctorSearchMode
                ? 'Search doctors by name or specialty'
                : 'Search hospitals, doctors, specialties or area'}
            </label>
            <input
              ref={searchInputRef}
              id="healthcare-global-search"
              type="text"
              value={localQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setLocalQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder={
                doctorSearchMode
                  ? 'Search doctor name (e.g., Dr. Kulkarni, Cardiologist)...'
                  : 'Search hospital, doctor, specialty or area...'
              }
              className="w-full pl-11 pr-9 py-2.5 text-sm text-[#1F2937] placeholder-[#6B7280] bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-[#DC2626]"
            />
            {localQuery && (
              <button
                type="button"
                onClick={() => setLocalQuery('')}
                aria-label="Clear search text"
                className="absolute right-2.5 p-1 text-[#6B7280] hover:text-[#1F2937] rounded-full focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-category" className="sr-only">
              Filter by Category
            </label>
            <select
              id="filter-category"
              aria-label="Filter by Category"
              value={filters.category}
              onChange={(e) => {
                onFiltersChange({ ...filters, category: e.target.value });
                setDropdownOpen(true);
              }}
              className="w-full px-3 py-2.5 text-sm text-[#1F2937] bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <option value="all">All Categories</option>
              {CATEGORY_META.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>

          {/* Area / Zone Dropdown */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-area" className="sr-only">
              Filter by Area or Zone
            </label>
            <select
              id="filter-area"
              aria-label="Filter by Area or Zone"
              value={filters.area}
              onChange={(e) => {
                onFiltersChange({ ...filters, area: e.target.value });
                setDropdownOpen(true);
              }}
              className="w-full px-3 py-2.5 text-sm text-[#1F2937] bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <option value="all">All Areas / Zones</option>
              {AHILYANAGAR_AREAS.filter((a) => a !== 'Other').map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          {/* Specialty Dropdown */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <div className="flex-1">
              <label htmlFor="filter-specialty" className="sr-only">
                Filter by Specialty
              </label>
              <select
                id="filter-specialty"
                aria-label="Filter by Specialty"
                value={filters.specialty}
                onChange={(e) => {
                  onFiltersChange({ ...filters, specialty: e.target.value });
                  setDropdownOpen(true);
                }}
                className="w-full px-3 py-2.5 text-sm text-[#1F2937] bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <option value="all">All Specialties</option>
                {allSpecialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveSearchOrFilter && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Reset all search filters"
                className="px-3 py-2.5 text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] hover:bg-[#DC2626] hover:text-white rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live Search Results Dropdown */}
      {dropdownOpen && hasActiveSearchOrFilter && (
        <div
          role="region"
          aria-label="Live search results"
          className="absolute left-0 right-0 mt-2 bg-white border border-[#E5E7EB] rounded-2xl shadow-xl z-40 overflow-hidden"
        >
          <div className="px-4 py-2.5 bg-[#FEF2F2] border-b border-[#E5E7EB] flex items-center justify-between text-xs font-medium text-[#1F2937]">
            <span>
              {matchingResults.length === 0
                ? 'No matching services found'
                : `Showing ${topSix.length} of ${matchingResults.length} matching services`}
            </span>
            <button
              type="button"
              onClick={() => setDropdownOpen(false)}
              className="text-[#6B7280] hover:text-[#1F2937] font-semibold focus:outline-none"
            >
              Close
            </button>
          </div>

          {topSix.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-[#6B7280]">
              No matching services found. Try clearing a filter or searching another area.
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E7EB] max-h-80 overflow-y-auto">
              {topSix.map((item) => {
                const catTitle =
                  CATEGORY_META.find((c) => c.key === item.category)?.title || item.category;
                const specs = item.specialties || item.vaccines || item.organsHandled || [];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        onSelectResult(item);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-[#FEF2F2] transition-colors flex items-start justify-between gap-3 focus:outline-none focus:bg-[#FEF2F2]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1F2937] truncate">
                          {item.name}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[#6B7280]">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                            {item.area}
                          </span>
                          {specs[0] && (
                            <span className="inline-flex items-center gap-1">
                              <Stethoscope className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                              {specs.slice(0, 2).join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20">
                        {catTitle}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
