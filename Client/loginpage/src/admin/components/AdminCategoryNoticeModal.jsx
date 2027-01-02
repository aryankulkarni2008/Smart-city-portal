import { useEffect } from 'react';
import { Database, X } from 'lucide-react';

export default function AdminCategoryNoticeModal({
  category,
  moduleName,
  onClose,
}) {
  useEffect(() => {
    if (!category) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-notice-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2937]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
              <Database className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#DC2626]">
                {moduleName}
              </p>
              <h2 id="category-notice-title" className="text-lg font-bold text-[#1F2937]">
                {category.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close category dialog"
            className="rounded-xl p-1.5 text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">
          {category.description}
        </p>

        <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/60 p-3.5 text-xs leading-relaxed text-[#1F2937]">
          This category poster is configured and ready for database integration. Live listings will populate here once connected to the municipal records feed.
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[#DC2626] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
