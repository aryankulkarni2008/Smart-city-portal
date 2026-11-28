import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Alert({ type = 'error', children }) {
  const ok = type === 'success';
  const Icon = ok ? CheckCircle2 : AlertCircle;
  return (
    <motion.div
      role={ok ? 'status' : 'alert'}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start gap-2.5 rounded-lg border p-3 text-sm ${ok ? 'border-ink/15 bg-blush text-ink' : 'border-brand/30 bg-blush text-brand'}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
      <span>{children}</span>
    </motion.div>
  );
}
