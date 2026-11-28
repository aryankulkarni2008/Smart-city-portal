import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Checkbox({ id, checked, onChange, children, error }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5 text-sm text-mute">
        <input id={id} type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 ${
          checked ? 'border-brand bg-brand' : error ? 'border-brand bg-white' : 'border-mute/50 bg-white hover:border-brand'
        }`}>
          <motion.span initial={false} animate={{ scale: checked ? 1 : 0, opacity: checked ? 1 : 0 }} transition={{ duration: 0.15 }}>
            <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
          </motion.span>
        </span>
        <span>{children}</span>
      </label>
      {error && <p role="alert" className="mt-1.5 text-xs font-medium text-brand">{error}</p>}
    </div>
  );
}
