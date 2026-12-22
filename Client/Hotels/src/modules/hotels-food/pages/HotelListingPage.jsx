import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  Search,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { ORDERING_HOTELS, ORDERING_HOTEL_AREAS } from '../data/orderingHotels';
import { buildDirectionsUrl } from '../utils/directions';
import { useFoodOrder } from '../context/useFoodOrder';

export default function HotelListingPage() {
  const navigate = useNavigate();
  const { getCartItems } = useFoodOrder();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('All Areas');

  const filteredHotels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ORDERING_HOTELS.filter((hotel) => {
      const matchesArea = selectedArea === 'All Areas' || hotel.area === selectedArea;
      const matchesSearch =
        !q ||
        hotel.name.toLowerCase().includes(q) ||
        hotel.address.toLowerCase().includes(q) ||
        hotel.area.toLowerCase().includes(q) ||
        hotel.description.toLowerCase().includes(q);
      return matchesArea && matchesSearch;
    });
  }, [searchQuery, selectedArea]);

  return (
    <div className="min-h-screen bg-surface-veryLight px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Back Navigation & Page Header */}
        <div className="rounded-2xl border border-line border-l-4 border-l-brand-primary bg-surface-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/hotels-food"
              className="hf-btn-text inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Hotels &amp; Food Portal
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-pale px-3 py-1 text-xs font-bold text-brand-dark">
              <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
              {ORDERING_HOTELS.length} Partner Hotels · Online Food Ordering
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-text-heading sm:text-4xl">
            Order Food from Ahilyanagar Hotels
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
            Select a certified hotel across Ahilyanagar to browse Veg, Non-Veg, and Cold Beverages &amp; Desserts menus, place your order, and download a demo e-receipt.
          </p>

          {/* Search and Area Filters */}
          <div className="mt-6 flex flex-col gap-4">
            <div className="relative max-w-xl">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hotels by name, road, or locality..."
                aria-label="Search hotels for food ordering"
                className="w-full rounded-xl border border-line bg-surface-veryLight py-3 pl-10 pr-4 text-sm text-text-heading placeholder:text-text-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter hotels by area">
              {ORDERING_HOTEL_AREAS.map((area) => {
                const active = selectedArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedArea(area)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'border-brand-primary bg-brand-primary text-surface-white shadow-sm'
                        : 'border-line bg-surface-white text-text-heading hover:border-brand-primary hover:bg-surface-soft hover:text-brand-primary'
                    }`}
                  >
                    {area}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hotel Cards Grid */}
        {filteredHotels.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface-white p-12 text-center shadow-sm">
            <p className="text-base font-bold text-text-heading">
              No hotels matched your search criteria.
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Try clearing your search or switching back to All Areas.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedArea('All Areas');
              }}
              className="hf-btn-primary mt-4 rounded-xl px-5 py-2.5 text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredHotels.map((hotel) => {
              const directionsUrl = buildDirectionsUrl(
                hotel.name,
                hotel.address,
                hotel.lat,
                hotel.lng
              );
              const existingCartCount = getCartItems(hotel.id).reduce(
                (acc, entry) => acc + Number(entry.quantity || 0),
                0
              );

              return (
                <article
                  key={hotel.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary hover:shadow-md"
                >
                  <div>
                    {/* Hotel Image / Poster */}
                    <div className="relative h-48 w-full overflow-hidden bg-surface-soft">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-surface-white/95 px-2.5 py-0.5 text-xs font-semibold text-text-heading shadow-sm">
                          {hotel.type}
                        </span>
                        <span className="rounded-full bg-surface-pale/95 px-2.5 py-0.5 text-xs font-bold text-brand-dark shadow-sm">
                          {hotel.area}
                        </span>
                      </div>
                      <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-0.5 text-xs font-bold text-surface-white shadow-sm">
                        <span>{hotel.rating}</span>
                        <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Hotel Details */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-lg font-extrabold text-text-heading leading-snug">
                          {hotel.name}
                        </h2>
                        {existingCartCount > 0 && (
                          <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                            {existingCartCount} in cart
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-text-muted">
                        {hotel.description}
                      </p>

                      <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-text-heading">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <span>{hotel.address}</span>
                      </p>

                      {hotel.hours && (
                        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-text-muted">
                          <Clock
                            className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                            aria-hidden="true"
                          />
                          <span>{hotel.hours}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Two Buttons at Bottom: Directions (Left) & Order Food (Right) */}
                  <div className="flex items-center justify-between gap-3 border-t border-line bg-surface-veryLight/70 px-5 py-3.5">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hf-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Directions</span>
                      <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => navigate(`/hotels-food/order/${hotel.id}`)}
                      className="hf-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm"
                    >
                      <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Order Food</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
