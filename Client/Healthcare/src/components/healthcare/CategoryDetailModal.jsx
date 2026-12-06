import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORY_META } from '../../data/healthcare';
import { AHILYANAGAR_AREAS } from '../../utils/healthcareHelpers';
import FacilityCard from './FacilityCard';
import OrganDonationExtras from './OrganDonationExtras';

/**
 * Full-panel category detail modal with in-panel search, specialty & area filters.
 */
export default function CategoryDetailModal({
  isOpen,
  activeCategory,
  facilities,
  globalFilters,
  scrollToFacilityId,
  onClose,
  onShowOnMap,
  onShowToast,
}) {
  const [localSearch, setLocalSearch] = useState('');
  const [localArea, setLocalArea] = useState('all');
  const [localSpecialty, setLocalSpecialty] = useState('all');
  const bodyRef = useRef(null);

  const categoryMeta = CATEGORY_META.find((c) => c.key === activeCategory);

  useEffect(() => {
    if (!isOpen) return;
    setLocalSearch(globalFilters?.query || '');
    setLocalArea(globalFilters?.area || 'all');
    setLocalSpecialty(globalFilters?.specialty || 'all');
  }, [isOpen, activeCategory, globalFilters]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !scrollToFacilityId || !bodyRef.current) return;
    const target = bodyRef.current.querySelector(
      `[data-facility-id="${scrollToFacilityId}"]`
    );
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isOpen, scrollToFacilityId, facilities]);

  const categorySpecialties = useMemo(() => {
    const set = new Set();
    facilities.forEach((f) => {
      const list = f.specialties || f.vaccines || f.organsHandled || [];
      list.forEach((s) => set.add(s));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [facilities]);

  const filteredFacilities = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    return facilities.filter((item) => {
      if (localArea !== 'all' && item.area !== localArea) return false;
      const specs = item.specialties || item.vaccines || item.organsHandled || [];
      if (localSpecialty !== 'all' && !specs.includes(localSpecialty)) return false;
      if (!q) return true;
      const people = item.doctors || item.coordinators || [];
      return (
        item.name.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q) ||
        item.facilityType.toLowerCase().includes(q) ||
        specs.some((s) => s.toLowerCase().includes(q)) ||
        people.some((p) => p.name.toLowerCase().includes(q))
      );
    });
  }, [facilities, localArea, localSpecialty, localSearch]);

  if (!isOpen || !categoryMeta) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl flex flex-col overflow-hidden animate-modal-in"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#DC2626] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h3 id="category-modal-title" className="text-lg sm:text-xl font-bold">
              {categoryMeta.title}
            </h3>
            <p className="text-xs text-white/90 mt-0.5">{categoryMeta.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close category directory"
            className="p-1.5 rounded-xl hover:bg-[#B91C1C] transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* In-panel Filter Bar */}
        <div className="p-4 bg-[#FEF2F2]/70 border-b border-[#E5E7EB] shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
            <div className="sm:col-span-5 relative">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="modal-inpanel-search" className="sr-only">
                Search inside {categoryMeta.title}
              </label>
              <input
                id="modal-inpanel-search"
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Filter by name, doctor, specialty..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="modal-area-filter" className="sr-only">
                Filter by area
              </label>
              <select
                id="modal-area-filter"
                aria-label="Filter by area"
                value={localArea}
                onChange={(e) => setLocalArea(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <option value="all">All Areas</option>
                {AHILYANAGAR_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="modal-specialty-filter" className="sr-only">
                Filter by specialty
              </label>
              <select
                id="modal-specialty-filter"
                aria-label="Filter by specialty"
                value={localSpecialty}
                onChange={(e) => setLocalSpecialty(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <option value="all">All Specialties</option>
                {categorySpecialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-1 text-right">
              <span className="inline-block text-xs font-bold text-[#DC2626]">
                {filteredFacilities.length} found
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div ref={bodyRef} className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1 bg-white">
          {activeCategory === 'organ' && (
            <OrganDonationExtras onShowToast={onShowToast} />
          )}

          {filteredFacilities.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#6B7280]">
              No facilities match your current filter in {categoryMeta.title}.
            </div>
          ) : (
            filteredFacilities.map((facility) => (
              <FacilityCard
                key={facility.id}
                facility={facility}
                isHighlighted={scrollToFacilityId === facility.id}
                onShowOnMap={(item) => {
                  onClose();
                  onShowOnMap(item);
                }}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
