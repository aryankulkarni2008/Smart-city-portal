import { ShieldPlus } from 'lucide-react';
import QuickFilterButtons from './QuickFilterButtons';
import SearchFilterBar from './SearchFilterBar';

/**
 * Top Hero section for Ahilyanagar Smart City Right Healthcare Portal.
 */
export default function HeroSection({
  filters,
  onFiltersChange,
  allFacilities,
  allSpecialties,
  activeQuickFilter,
  onToggleQuickFilter,
  doctorSearchMode,
  searchInputRef,
  onSelectResult,
}) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FEF2F2]/65 to-[#FEF2F2] border-b border-[#E5E7EB]"
    >
      {/* Subtle geometric medical grid pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(#DC2626 0.65px, transparent 0.65px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#DC2626] shadow-xs mb-4">
          <ShieldPlus className="w-4 h-4" aria-hidden="true" />
          <span>Ahilyanagar Municipal Corporation (AMC / ASDCL) • Right Healthcare</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1F2937] max-w-4xl mx-auto leading-tight">
          Find Right Healthcare Services in Ahilyanagar
        </h1>

        <p className="mt-4 inline-block px-4 py-1.5 rounded-full bg-[#FEF2F2] border border-[#DC2626]/20 text-sm sm:text-base italic text-[#1F2937] max-w-3xl">
          Hospitals, doctors, diagnostics, blood banks and vaccination, all in one trusted civic portal.
        </p>

        <div className="mt-8">
          <SearchFilterBar
            filters={filters}
            onFiltersChange={onFiltersChange}
            allFacilities={allFacilities}
            allSpecialties={allSpecialties}
            doctorSearchMode={doctorSearchMode}
            searchInputRef={searchInputRef}
            onSelectResult={onSelectResult}
          />
          <QuickFilterButtons
            activeQuickFilter={activeQuickFilter}
            onToggleQuickFilter={onToggleQuickFilter}
          />
        </div>
      </div>
    </section>
  );
}
