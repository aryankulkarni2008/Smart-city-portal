import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Clock, Sparkles, UtensilsCrossed } from 'lucide-react';
import { POPULAR_HOTELS } from '../data/popularHotels';
import { findOrderingHotel } from '../data/orderingHotels';
import { getHotelPosterUrl } from '../utils/foodVisuals';
import FoodFilterButtons from './FoodFilterButtons';

export default function PopularPlaces({ onDirections }) {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? POPULAR_HOTELS
      : POPULAR_HOTELS.filter((hotel) => hotel.tags.includes(activeFilter));

  return (
    <section id="popular-places" className="bg-surface-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
            Popular Places in Ahilyanagar
          </h2>
          <p className="mt-1.5 text-sm text-text-muted sm:text-base">
            Top-rated hospitality stays and dining destinations across the city.
          </p>
        </div>

        <div className="mb-8">
          <FoodFilterButtons activeFilter={activeFilter} onSelect={setActiveFilter} />
        </div>

        {filtered.length === 0 ? (
          <div className="animate-fadeSlideUp rounded-2xl border border-dashed border-line bg-surface-veryLight p-10 text-center">
            <p className="text-base font-semibold text-text-heading">
              No places for this filter
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Try selecting &ldquo;All&rdquo; or another cuisine highlight above.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="mt-4 rounded-xl bg-brand-primary px-5 py-2 text-xs font-semibold text-surface-white transition-colors hover:bg-brand-dark"
            >
              Show All Popular Places
            </button>
          </div>
        ) : (
          <div
            key={activeFilter}
            className="grid animate-fadeSlideUp grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((hotel) => {
              const isOpen = hotel.status && hotel.status.toLowerCase().includes('open');
              const orderingTarget = findOrderingHotel(hotel);
              const fallbackPoster = getHotelPosterUrl({ ...hotel, area: 'Ahilyanagar' });
              return (
                <article
                  key={hotel.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary hover:shadow-md"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-surface-soft">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackPoster;
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-surface-white/95 px-2.5 py-0.5 text-xs font-semibold text-text-heading shadow-sm">
                          {hotel.type}
                        </span>
                        {hotel.status && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold shadow-sm ${
                              isOpen
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {hotel.status}
                          </span>
                        )}
                      </div>
                      <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-0.5 text-xs font-bold text-surface-white shadow-sm">
                        <span>{hotel.rating}</span>
                        <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-bold text-text-heading">{hotel.name}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-text-muted">
                        {hotel.description}
                      </p>

                      <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-text-heading">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                        <span>{hotel.address}</span>
                      </p>

                      {hotel.amenities && (
                        <p className="mt-2.5 flex items-start gap-2 rounded-xl bg-surface-veryLight p-2.5 text-xs text-text-heading">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
                          <span>
                            <strong className="font-semibold">Amenities:</strong> {hotel.amenities}
                          </span>
                        </p>
                      )}

                      <p className="mt-2.5 flex items-center gap-1.5 text-xs text-text-muted">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
                        <span>{hotel.hours}</span>
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1">
                        {hotel.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-surface-pale px-2 py-0.5 text-[10px] font-semibold text-brand-dark"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-line bg-surface-veryLight/60 px-5 py-3">
                    <button
                      type="button"
                      onClick={() => onDirections(hotel)}
                      className="hf-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Directions
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/hotels-food/order/${orderingTarget?.id || hotel.id}`)
                      }
                      className="hf-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1"
                    >
                      <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                      Order Food
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
