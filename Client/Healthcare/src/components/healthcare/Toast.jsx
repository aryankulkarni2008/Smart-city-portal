import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useEffect } from 'react';

/**
 * Top-right auto-dismissing toast notification (3s).
 */
export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => {
      onDismiss();
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 right-4 z-[9999] max-w-sm w-full sm:w-auto"
    >
      <div
        className={`flex items-start gap-3 rounded-xl px-4 py-3 shadow-lg border transition-all ${
          isError
            ? 'bg-[#DC2626] text-white border-[#B91C1C]'
            : 'bg-[#1F2937] text-white border-[#1F2937]'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-5 h-5 shrink-0 text-white mt-0.5" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="w-5 h-5 shrink-0 text-green-400 mt-0.5" aria-hidden="true" />
        )}
        <p className="text-sm font-medium leading-snug flex-1">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-white/80 hover:text-white rounded p-0.5 focus:outline-none focus:ring-2 focus:ring-white"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
