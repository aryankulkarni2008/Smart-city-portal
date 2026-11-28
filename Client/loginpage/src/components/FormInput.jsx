import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';

/** Reusable labelled field. `as` = 'input' | 'textarea' | 'select'. Password type gets a visibility toggle. */
export default function FormInput({ id, label, icon: Icon, error, type = 'text', as = 'input', children, ...rest }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const Tag = as;
  const errId = `${id}-error`;

  const cls = [
    'w-full rounded-lg border py-2.5 text-sm text-ink outline-none transition-all duration-200',
    'placeholder:text-mute/70 focus:border-brand focus:ring-4 focus:ring-brand/15',
    Icon ? 'pl-10' : 'pl-3.5',
    isPassword || as === 'select' ? 'pr-10' : 'pr-3.5',
    error ? 'border-brand bg-blush/60' : 'border-mute/30 bg-white hover:border-mute/60',
    as === 'textarea' ? 'resize-none' : '',
    as === 'select' ? 'appearance-none' : '',
  ].join(' ');

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      <div className="relative">
        {Icon && (
          <Icon aria-hidden="true" className={`pointer-events-none absolute left-3 h-4 w-4 text-mute ${as === 'textarea' ? 'top-3.5' : 'top-1/2 -translate-y-1/2'}`} />
        )}
        <Tag
          id={id}
          className={cls}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          {...(as === 'input' ? { type: isPassword && show ? 'text' : type } : {})}
          {...rest}
        >
          {children}
        </Tag>
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-mute transition-colors hover:text-brand"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={show ? 'off' : 'on'} initial={{ opacity: 0, rotate: -30 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 30 }} transition={{ duration: 0.12 }}>
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
        )}
        {as === 'select' && <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p id={errId} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-xs font-medium text-brand">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
