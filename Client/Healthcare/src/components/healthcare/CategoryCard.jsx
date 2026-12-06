import {
  Activity,
  Building2,
  Eye,
  FlaskConical,
  HeartHandshake,
  Plus,
  Smile,
  Stethoscope,
  Syringe,
} from 'lucide-react';
import { useState } from 'react';

const CATEGORY_ICONS = {
  hospitals: Building2,
  clinics: Stethoscope,
  dental: Smile,
  eye: Eye,
  diagnostics: Activity,
  pathology: FlaskConical,
  vaccination: Syringe,
  organ: HeartHandshake,
};

/**
 * Single healthcare category card in the 8-box service directory.
 */
export default function CategoryCard({
  category,
  count,
  isHighlighted,
  onOpenCategory,
  onOpenAddService,
}) {
  const [imgError, setImgError] = useState(false);
  const Icon = CATEGORY_ICONS[category.key] || Building2;

  return (
    <div
      id={category.key === 'organ' ? 'organ-donation' : category.id}
      role="button"
      tabIndex={0}
      onClick={() => onOpenCategory(category.key)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenCategory(category.key);
        }
      }}
      aria-label={`Open ${category.title} (${count} listings)`}
      className={`group cursor-pointer rounded-2xl bg-white border overflow-hidden flex flex-col justify-between transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#DC2626] ${
        isHighlighted
          ? 'border-[#DC2626] ring-2 ring-[#DC2626]/30 shadow-lg -translate-y-0.5'
          : 'border-[#E5E7EB] shadow-xs hover:shadow-md hover:-translate-y-0.5'
      }`}
    >
      <div>
        {/* Cover Image */}
        <div className="relative h-36 w-full overflow-hidden bg-gradient-to-br from-[#FEF2F2] to-white">
          {!imgError ? (
            <img
              src={category.coverImage}
              alt={category.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FEF2F2] via-white to-[#FEF2F2]">
              <Icon className="w-12 h-12 text-[#DC2626]" aria-hidden="true" />
            </div>
          )}

          {/* Live Count Badge */}
          <span className="absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-white/95 text-[#DC2626] border border-[#E5E7EB] shadow-xs">
            {count} {count === 1 ? 'listing' : 'listings'}
          </span>

          {/* Floating Category Icon */}
          <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shadow-md">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <h3 className="text-base font-bold text-[#1F2937] group-hover:text-[#DC2626] transition-colors">
            {category.title}
          </h3>
          <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Footer Action */}
      <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#6B7280] group-hover:text-[#1F2937]">
          View directory →
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenAddService(category.key);
          }}
          aria-label={`Add service to ${category.title}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Add Service</span>
        </button>
      </div>
    </div>
  );
}
