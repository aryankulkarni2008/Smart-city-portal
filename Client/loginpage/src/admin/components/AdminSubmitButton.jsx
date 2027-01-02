import { Loader2 } from 'lucide-react';

export default function AdminSubmitButton({
  children,
  loading = false,
  loadingText = 'Submitting…',
  disabled = false,
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type="submit"
      disabled={isDisabled}
      className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2 ${
        isDisabled
          ? 'cursor-not-allowed bg-[#DC2626]/55'
          : 'bg-[#DC2626] shadow-sm hover:bg-[#B91C1C] active:bg-[#B91C1C]'
      }`}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      <span>{loading ? loadingText : children}</span>
    </button>
  );
}
