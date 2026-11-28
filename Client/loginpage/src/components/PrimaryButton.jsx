import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function PrimaryButton({ children, loading = false, loadingText = 'Please wait…', disabled = false, ...rest }) {
  const inactive = disabled || loading;
  return (
    <motion.button
      type="submit"
      disabled={inactive}
      whileHover={inactive ? undefined : { y: -1 }}
      whileTap={inactive ? undefined : { scale: 0.98 }}
      className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white transition-all duration-200 ${
        inactive ? 'cursor-not-allowed bg-brand/45' : 'bg-brand shadow-md hover:shadow-lg hover:shadow-brand/25'
      }`}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {loading ? loadingText : children}
    </motion.button>
  );
}
