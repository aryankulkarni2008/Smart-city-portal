import React, { useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { buildCartEntryKey, formatInr } from '../data/foodOrderConfig';
import { getFoodThumbnailUrl } from '../utils/foodVisuals';

function DietSymbol({ isVeg, dietType }) {
  const isNonVeg = !isVeg;
  const borderClass = isNonVeg
    ? 'border-brand-primary'
    : dietType === 'beverages-desserts'
    ? 'border-emerald-600'
    : 'border-emerald-600';
  const fillClass = isNonVeg ? 'bg-brand-primary' : 'bg-emerald-600';
  const label = isNonVeg ? 'Non-Veg' : dietType === 'beverages-desserts' ? 'Veg Cooler / Dessert' : 'Pure Veg';

  return (
    <span
      title={label}
      aria-label={label}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${borderClass} bg-surface-white`}
    >
      <span className={`h-2 w-2 rounded-full ${fillClass}`} />
    </span>
  );
}

export default function FoodMenuItemCard({
  item,
  cartMap,
  onToggleSelect,
  onQuantityChange,
}) {
  const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
  const [selectedVariantId, setSelectedVariantId] = useState(
    hasVariants ? item.variants[0].id : 'default'
  );
  const [pulseCount, setPulseCount] = useState(0);

  const activeVariant = useMemo(() => {
    if (!hasVariants) return null;
    return item.variants.find((v) => v.id === selectedVariantId) || item.variants[0];
  }, [hasVariants, item.variants, selectedVariantId]);

  const activeEntryKey = buildCartEntryKey(item.id, activeVariant);
  const activeCartEntry = cartMap[activeEntryKey];
  const activeQty = activeCartEntry ? Number(activeCartEntry.quantity || 0) : 0;
  const isChecked = activeQty > 0;

  const activePrice = activeVariant ? activeVariant.price : item.price;

  // Show any other variants of this dish currently in cart so switching variants stays transparent
  const otherVariantsInCart = useMemo(() => {
    if (!hasVariants) return [];
    return item.variants
      .filter((v) => v.id !== activeVariant?.id)
      .map((v) => {
        const entry = cartMap[buildCartEntryKey(item.id, v)];
        return entry && entry.quantity > 0 ? { label: v.label, qty: entry.quantity } : null;
      })
      .filter(Boolean);
  }, [hasVariants, item.variants, item.id, activeVariant, cartMap]);

  const thumbnailSrc = useMemo(() => getFoodThumbnailUrl(item), [item]);
  const checkboxId = `menu-chk-${item.id}-${activeVariant?.id || 'default'}`;

  return (
    <article
      className={`ct-tactile-item flex flex-col justify-between rounded-2xl border p-4 sm:p-5 ${
        isChecked || otherVariantsInCart.length > 0
          ? 'ct-active-glow bg-surface-soft/50'
          : 'border-line bg-surface-white shadow-sm hover:border-brand-light hover:shadow-md'
      }`}
    >
      {pulseCount > 0 && (
        <span
          key={`card-pulse-${item.id}-${pulseCount}`}
          className="ct-ripple-ring"
          aria-hidden="true"
        />
      )}
      <div className="flex items-start gap-3.5">
        {/* Food Thumbnail */}
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-veryLight sm:h-24 sm:w-24">
          <img
            src={thumbnailSrc}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Name, Diet Indicator, Price & Description */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <DietSymbol isVeg={item.isVeg} dietType={item.dietType} />
              <h4 className="text-sm font-extrabold text-text-heading sm:text-base leading-snug">
                {item.name}
              </h4>
            </div>
            <span className="shrink-0 rounded-lg bg-surface-pale px-2.5 py-1 text-xs font-extrabold text-brand-dark sm:text-sm tabular-nums">
              {formatInr(activePrice)}
            </span>
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
            {item.description}
          </p>

          {/* Variant Selector for multi-price / multi-option items */}
          {hasVariants && (
            <div className="mt-3">
              <span className="block text-[11px] font-bold uppercase tracking-wide text-text-muted">
                Select Option:
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Options for ${item.name}`}>
                {item.variants.map((variant) => {
                  const isActiveVar = activeVariant?.id === variant.id;
                  const varEntry = cartMap[buildCartEntryKey(item.id, variant)];
                  const varQty = varEntry?.quantity || 0;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="radio"
                      aria-checked={isActiveVar}
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setPulseCount((c) => c + 1);
                      }}
                      className={`ct-tactile-item inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                        isActiveVar
                          ? 'border-brand-primary bg-brand-primary text-surface-white shadow-xs'
                          : 'border-line bg-surface-white text-text-heading hover:border-brand-primary hover:bg-surface-soft'
                      }`}
                    >
                      <span>{variant.label}</span>
                      <span className={isActiveVar ? 'text-surface-white/90' : 'text-brand-primary'}>
                        · {formatInr(variant.price)}
                      </span>
                      {varQty > 0 && (
                        <span
                          className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] ${
                            isActiveVar
                              ? 'bg-surface-white text-brand-primary'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          ×{varQty}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {otherVariantsInCart.length > 0 && (
            <p className="mt-2 text-[11px] font-semibold text-emerald-700">
              Also in cart:{' '}
              {otherVariantsInCart.map((ov) => `${ov.label} ×${ov.qty}`).join(', ')}
            </p>
          )}
        </div>
      </div>

      {/* Checkbox + Quantity Stepper Controls */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
        <label
          htmlFor={checkboxId}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-text-heading select-none"
        >
          <input
            id={checkboxId}
            type="checkbox"
            checked={isChecked}
            onChange={() => {
              setPulseCount((c) => c + 1);
              onToggleSelect(item, activeVariant);
            }}
            className="h-4 w-4 rounded accent-brand-primary cursor-pointer"
          />
          <span>
            {isChecked
              ? activeVariant
                ? `Selected (${activeVariant.label})`
                : 'Selected'
              : activeVariant
              ? `Select ${activeVariant.label}`
              : 'Select Item'}
          </span>
        </label>

        <div className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-white px-1.5 py-1 shadow-2xs">
          <button
            type="button"
            onClick={() => {
              setPulseCount((c) => c + 1);
              onQuantityChange(item, activeVariant, activeQty - 1);
            }}
            disabled={activeQty <= 0}
            aria-label={`Decrease quantity of ${activeVariant?.cartLabel || item.name}`}
            className="ct-tactile-item flex h-7 w-7 items-center justify-center rounded-lg bg-surface-soft text-brand-primary hover:bg-surface-pale disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span
            className="min-w-[24px] text-center text-xs font-extrabold text-text-heading tabular-nums"
            aria-label={`Quantity of ${activeVariant?.cartLabel || item.name}`}
          >
            {activeQty}
          </span>

          <button
            type="button"
            onClick={() => {
              setPulseCount((c) => c + 1);
              onQuantityChange(item, activeVariant, activeQty + 1);
            }}
            aria-label={`Increase quantity of ${activeVariant?.cartLabel || item.name}`}
            className="ct-tactile-item flex h-7 w-7 items-center justify-center rounded-lg bg-brand-primary text-surface-white hover:bg-brand-dark"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
