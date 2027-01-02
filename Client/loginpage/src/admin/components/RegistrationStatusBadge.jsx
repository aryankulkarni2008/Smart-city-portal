const STATUS_STYLES = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  'Under Review': 'bg-sky-50 text-sky-800 border-sky-200',
  Approved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Rejected: 'bg-[#FEF2F2] text-[#B91C1C] border-[#DC2626]/30',
};

export default function RegistrationStatusBadge({ status }) {
  const styleClass = STATUS_STYLES[status] || 'bg-gray-100 text-[#1F2937] border-[#E5E7EB]';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${styleClass}`}
    >
      {status}
    </span>
  );
}
