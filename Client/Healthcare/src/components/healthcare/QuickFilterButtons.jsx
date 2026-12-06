import {
  Building2,
  Droplets,
  Microscope,
  Syringe,
  UserRoundSearch,
} from 'lucide-react';

const QUICK_FILTERS = [
  { key: 'doctors', label: 'Find Doctors', icon: UserRoundSearch },
  { key: 'hospitals', label: 'Hospitals & ICU', icon: Building2 },
  { key: 'diagnostics_pathology', label: 'Diagnostics & Pathology', icon: Microscope },
  { key: 'blood_banks', label: 'Blood Banks', icon: Droplets },
  { key: 'vaccination', label: 'Vaccination Centers', icon: Syringe },
];

/**
 * Quick action filter pills below the hero search bar.
 */
export default function QuickFilterButtons({ activeQuickFilter, onToggleQuickFilter }) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2.5 mt-5"
      role="group"
      aria-label="Quick healthcare filters"
    >
      {QUICK_FILTERS.map(({ key, label, icon: Icon }) => {
        const isActive = activeQuickFilter === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onToggleQuickFilter(key)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2 ${
              isActive
                ? 'bg-[#DC2626] text-white border-[#DC2626] shadow-sm hover:bg-[#B91C1C]'
                : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2]'
            }`}
          >
            <Icon
              className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#DC2626]'}`}
              aria-hidden="true"
            />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
