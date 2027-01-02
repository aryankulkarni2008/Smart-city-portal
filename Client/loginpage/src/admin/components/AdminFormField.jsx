import { useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function AdminFormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  icon: Icon,
  required = true,
  readOnly = false,
  maxLength,
  inputMode,
  hint,
}) {
  const [showSecret, setShowSecret] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showSecret ? 'text' : type;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#1F2937]">
        {label} {required && <span className="text-[#DC2626]">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
          />
        )}

        <input
          id={id}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          readOnly={readOnly}
          maxLength={maxLength}
          inputMode={inputMode}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-11 w-full rounded-xl border text-sm text-[#1F2937] placeholder:text-[#6B7280]/70 transition-colors focus:outline-none focus:ring-2 ${
            Icon ? 'pl-10' : 'pl-3.5'
          } ${isPassword ? 'pr-10' : 'pr-3.5'} ${
            readOnly ? 'bg-[#FEF2F2]/60 text-[#1F2937] font-semibold cursor-default' : 'bg-white'
          } ${
            error
              ? 'border-[#DC2626] bg-[#FEF2F2]/40 focus:border-[#DC2626] focus:ring-[#DC2626]/20'
              : 'border-[#E5E7EB] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowSecret((prev) => !prev)}
            aria-label={showSecret ? 'Hide password' : 'Show password'}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
          >
            {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>

      {hint && !error && <p className="mt-1 text-xs text-[#6B7280]">{hint}</p>}

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
