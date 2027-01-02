export default function AdminPageHeader({ title, description, badge, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        {badge && (
          <span className="mb-2 inline-flex items-center rounded-full border border-[#DC2626]/20 bg-[#FEF2F2] px-3 py-1 text-xs font-bold tracking-wide text-[#DC2626] uppercase">
            {badge}
          </span>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-[#1F2937] sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
