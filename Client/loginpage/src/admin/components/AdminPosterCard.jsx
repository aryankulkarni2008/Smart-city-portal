import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import AdminIcon from './AdminIcon.jsx';

export default function AdminPosterCard({
  title,
  description,
  image,
  countLabel,
  iconKey,
  actionLabel,
  onAction,
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]/50 hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden bg-[#FEF2F2]">
        {!imgError && image ? (
          <img
            src={image}
            alt={title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#FEF2F2] px-4 text-center text-[#B91C1C]">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DC2626]/20 bg-white shadow-xs">
              <AdminIcon iconKey={iconKey} className="h-6 w-6 text-[#DC2626]" />
            </span>
            <span className="text-xs font-semibold text-[#1F2937]">{title}</span>
          </div>
        )}

        {countLabel && (
          <span className="absolute right-3 top-3 rounded-full border border-[#E5E7EB] bg-white/95 px-2.5 py-1 text-xs font-bold text-[#B91C1C] shadow-xs">
            {countLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start gap-2.5">
            {iconKey && (
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DC2626]/20 bg-[#FEF2F2] text-[#DC2626] transition-colors group-hover:bg-[#DC2626] group-hover:text-white">
                <AdminIcon iconKey={iconKey} className="h-4 w-4" />
              </span>
            )}
            <h2 className="text-base font-bold leading-snug text-[#1F2937] group-hover:text-[#DC2626] transition-colors">
              {title}
            </h2>
          </div>

          {description && (
            <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">{description}</p>
          )}
        </div>

        {actionLabel && onAction && (
          <div className="mt-5 border-t border-[#E5E7EB] pt-4">
            <button
              type="button"
              onClick={onAction}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
