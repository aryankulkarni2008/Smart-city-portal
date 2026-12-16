import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import ListingCard from './ListingCard';
import HotelListGrouped from './HotelListGrouped';

export default function CategoryListPanel({ category, onClose, onDirections }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const panelRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 380);
    if (panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return () => clearTimeout(timer);
  }, []);

  const filtered = category.data.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return Object.values(item)
      .filter((v) => typeof v === 'string')
      .some((v) => v.toLowerCase().includes(q));
  });

  return (
    <div
      ref={panelRef}
      className="mt-8 scroll-mt-6 rounded-2xl border border-line bg-surface-white p-5 shadow-md sm:p-7"
    >
      {/* Panel Header */}
      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-extrabold text-text-heading sm:text-2xl">
            {category.title}
          </h3>
          <span className="rounded-full bg-surface-pale px-3 py-1 text-xs font-bold text-brand-dark">
            {filtered.length} {filtered.length === 1 ? 'listing' : 'listings'}
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search within ${category.title}...`}
              aria-label={`Search within ${category.title}`}
              className="w-full rounded-xl border border-line bg-surface-veryLight py-2 pl-9 pr-4 text-sm text-text-heading placeholder:text-text-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30 sm:w-64"
            />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface-white px-4 py-2 text-sm font-semibold text-text-heading transition-colors hover:border-brand-primary hover:bg-surface-soft hover:text-brand-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Close
          </button>
        </div>
      </div>

      {/* Content or Skeleton */}
      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-56 animate-pulse rounded-2xl border border-line bg-surface-soft p-5"
              >
                <div className="h-5 w-24 rounded-full bg-surface-pale" />
                <div className="mt-3 h-6 w-3/4 rounded bg-surface-pale" />
                <div className="mt-3 h-4 w-full rounded bg-surface-pale" />
                <div className="mt-2 h-4 w-5/6 rounded bg-surface-pale" />
                <div className="mt-6 h-8 w-28 rounded-xl bg-surface-pale" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface-veryLight p-10 text-center">
            <p className="text-base font-semibold text-text-heading">
              No matching {category.title.toLowerCase()} found.
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Try clearing your filter or searching a different keyword or area.
            </p>
          </div>
        ) : category.id === 'hotels' ? (
          <HotelListGrouped hotels={filtered} onDirections={onDirections} />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <ListingCard
                key={item.id}
                item={item}
                categoryId={category.id}
                onDirections={onDirections}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
