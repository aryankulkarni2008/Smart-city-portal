import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Clock, Star, IndianRupee, Utensils, Info, Sparkles, UtensilsCrossed } from 'lucide-react';
import { inferFoodBadge } from '../utils/directions';
import { findOrderingHotel } from '../data/orderingHotels';
import { getHotelPosterUrl } from '../utils/foodVisuals';

function DietBadge({ label }) {
  if (!label) return null;
  const isPureVeg = label === 'Pure Veg';
  const badgeClasses = isPureVeg
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
    : label === 'Non-Veg'
    ? 'bg-surface-pale text-brand-dark border-brand-light/40'
    : 'bg-amber-50 text-amber-800 border-amber-200';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClasses}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isPureVeg ? 'bg-emerald-600' : label === 'Non-Veg' ? 'bg-brand-primary' : 'bg-amber-600'
        }`}
      />
      {label}
    </span>
  );
}

export default function ListingCard({ item, categoryId, onDirections }) {
  const navigate = useNavigate();
  const dietBadge = inferFoodBadge(item);
  const telDigits = item.contact ? item.contact.replace(/[^\d+]/g, '') : '';

  if (categoryId === 'hotels') {
    const isOpen = item.openStatus && item.openStatus.toLowerCase().includes('open');
    const orderingTarget = findOrderingHotel(item);
    const fallbackPoster = getHotelPosterUrl(item);
    return (
      <article className="group flex flex-col justify-between rounded-2xl border border-line bg-surface-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary hover:shadow-md">
        <div>
          {/* Photo placeholder */}
          <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl bg-surface-soft">
            <img
              src={`https://picsum.photos/seed/${item.id}/520/300`}
              alt={item.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackPoster;
              }}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-surface-white/95 px-2.5 py-0.5 text-xs font-semibold text-text-heading shadow-sm">
                {item.type}
              </span>
              {item.openStatus && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold shadow-sm ${
                    isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.openStatus.replace('Status: ', '')}
                </span>
              )}
            </div>
            <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-0.5 text-xs font-bold text-surface-white shadow-sm">
              <span>{item.rating}</span>
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
            </div>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-2">
            <h4 className="text-lg font-bold text-text-heading">{item.name}</h4>
            <DietBadge label={dietBadge} />
          </div>

          <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>{item.address}</span>
          </p>

          {item.rate && (
            <p className="mt-2.5 rounded-lg bg-surface-soft px-3 py-2 text-xs font-semibold text-brand-dark">
              {item.rate}
            </p>
          )}

          {item.features && (
            <p className="mt-2 text-xs leading-relaxed text-text-heading">
              <span className="font-semibold">Features:</span> {item.features}
            </p>
          )}

          {item.info && (
            <p className="mt-1.5 text-xs leading-relaxed text-text-muted">{item.info}</p>
          )}

          <p className="mt-2 flex items-center gap-1.5 text-xs text-text-muted">
            <Clock className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>Hours: {item.hours}</span>
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-line flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onDirections(item)}
            className="hf-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Directions
          </button>

          <button
            type="button"
            onClick={() =>
              navigate(`/hotels-food/order/${orderingTarget?.id || item.id}`)
            }
            className="hf-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
            Order Food
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-line bg-surface-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {typeof item.id === 'number' && categoryId === 'restaurants' && (
              <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-surface-pale px-2 text-xs font-bold text-brand-dark">
                #{item.id}
              </span>
            )}
            <span className="rounded-full bg-surface-pale px-2.5 py-0.5 text-xs font-semibold text-brand-dark">
              {item.category || item.type}
            </span>
            <DietBadge label={dietBadge} />
          </div>
          {item.avgCost && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-surface-soft px-2.5 py-1 text-xs font-bold text-brand-primary">
              <IndianRupee className="h-3 w-3" aria-hidden="true" />
              {item.avgCost.replace('₹', '')} for two
            </span>
          )}
        </div>

        <h4 className="mt-2.5 text-lg font-bold text-text-heading">{item.name}</h4>

        <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-text-muted">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
          <span>{item.address}</span>
        </p>

        {item.contact && (
          <p className="mt-2 flex items-center gap-2 text-xs text-text-heading">
            <Phone className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
            <a
              href={`tel:${telDigits}`}
              className="font-medium text-brand-primary underline-offset-2 hover:underline"
            >
              {item.contact.replace(' (demo contact)', '')}
            </a>
            <span className="rounded bg-surface-soft px-1.5 py-0.5 text-[10px] font-medium text-text-muted">
              demo contact
            </span>
          </p>
        )}

        {/* Category-specific fields */}
        {(item.cuisine || item.menu || item.mustTry || item.specialties || item.plans) && (
          <div className="mt-3 rounded-xl bg-surface-veryLight p-3 text-xs leading-relaxed text-text-heading">
            <span className="inline-flex items-center gap-1 font-semibold text-brand-dark">
              <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
              {item.cuisine
                ? 'Cuisine & Specialties:'
                : item.menu
                ? 'Menu & Specialties:'
                : item.mustTry
                ? 'Must-Try Items:'
                : item.plans
                ? 'Meal Plans & Specialties:'
                : 'Specialties:'}
            </span>{' '}
            {item.cuisine || item.menu || item.mustTry || item.specialties || item.plans}
          </div>
        )}

        {item.rate && (
          <p className="mt-2.5 rounded-xl border border-brand-light/40 bg-surface-pale px-3 py-2 text-xs font-bold text-brand-primary">
            Rate: {item.rate}
          </p>
        )}

        {item.rateInfo && (
          <p className="mt-2.5 rounded-xl bg-surface-veryLight p-3 text-xs leading-relaxed text-text-heading">
            <span className="font-semibold text-brand-dark">Rate &amp; Stay Info: </span>
            {item.rateInfo}
          </p>
        )}

        {item.amenities && (
          <p className="mt-2.5 rounded-xl bg-surface-veryLight p-3 text-xs leading-relaxed text-text-heading">
            <span className="inline-flex items-center gap-1 font-semibold text-brand-dark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Amenities &amp; Stay Info:
            </span>{' '}
            {item.amenities}
          </p>
        )}

        {(item.highlights || item.info) && (
          <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-text-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>{item.highlights || item.info}</span>
          </p>
        )}
      </div>

      <div className="mt-4 flex justify-end border-t border-line pt-3">
        <button
          type="button"
          onClick={() => onDirections(item)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2 text-xs font-semibold text-surface-white transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          Directions
        </button>
      </div>
    </article>
  );
}
