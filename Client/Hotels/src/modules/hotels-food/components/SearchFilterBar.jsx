import React from 'react';
import { Search, MapPin, UtensilsCrossed } from 'lucide-react';
import { LOCATIONS, FOOD_TYPES } from '../data/categories';

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  selectedFoodType,
  onFoodTypeChange,
  onExplore,
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onExplore();
    }
  };

  return (
    <div className="mt-7 space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* Search Input */}
        <div className="relative md:col-span-6">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search hotels, restaurants, cafes, dishes…"
            aria-label="Search hotels, restaurants, cafes, dishes"
            className="w-full rounded-xl border border-line bg-surface-white py-3.5 pl-11 pr-4 text-sm text-text-heading placeholder:text-text-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          />
        </div>

        {/* Location Filter */}
        <div className="relative md:col-span-3">
          <MapPin
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-primary"
            aria-hidden="true"
          />
          <select
            value={selectedLocation}
            onChange={(e) => onLocationChange(e.target.value)}
            aria-label="Filter by location"
            className="w-full appearance-none rounded-xl border border-line bg-surface-white py-3.5 pl-10 pr-8 text-sm font-medium text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Food Type Filter */}
        <div className="relative md:col-span-3">
          <UtensilsCrossed
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-primary"
            aria-hidden="true"
          />
          <select
            value={selectedFoodType}
            onChange={(e) => onFoodTypeChange(e.target.value)}
            aria-label="Filter by food type"
            className="w-full appearance-none rounded-xl border border-line bg-surface-white py-3.5 pl-10 pr-8 text-sm font-medium text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          >
            {FOOD_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Large Explore Now Button */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={onExplore}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-8 py-3.5 text-base font-semibold text-surface-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 sm:w-auto sm:min-w-[240px]"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
          Explore Now
        </button>
      </div>
    </div>
  );
}
