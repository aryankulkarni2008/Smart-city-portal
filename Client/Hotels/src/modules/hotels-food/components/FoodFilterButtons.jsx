import React, { useState } from 'react';
import { POPULAR_FILTER_BUTTONS } from '../data/categories';

export default function FoodFilterButtons({ activeFilter, onSelect }) {
  const [rippleKey, setRippleKey] = useState(null);

  const handleClick = (label) => {
    setRippleKey(`${label}-${Date.now()}`);
    onSelect(label);
  };

  return (
    <div
      className="flex flex-wrap items-center gap-2.5"
      role="tablist"
      aria-label="Filter popular places by food highlight"
    >
      {POPULAR_FILTER_BUTTONS.map((label) => {
        const isActive = activeFilter === label;
        const isRippling = rippleKey && rippleKey.startsWith(`${label}-`);

        return (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => handleClick(label)}
            className={`relative overflow-hidden rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1 sm:text-sm ${
              isActive
                ? 'border-brand-primary bg-brand-primary text-surface-white shadow-md shadow-brand-primary/25'
                : 'border-line bg-surface-white text-text-heading hover:border-brand-primary hover:bg-surface-soft hover:text-brand-primary hover:shadow-sm'
            }`}
          >
            {isRippling && (
              <span
                key={rippleKey}
                className="animate-btn-ripple pointer-events-none absolute inset-0 rounded-xl bg-surface-white/40"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{label}</span>
            {isActive && (
              <span
                className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-surface-white/90 animate-pulse"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
