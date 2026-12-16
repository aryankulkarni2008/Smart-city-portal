import React from 'react';
import { Utensils, Hotel, Coffee, Sparkles } from 'lucide-react';
import SearchFilterBar from './SearchFilterBar';

export default function HeroBanner({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  selectedFoodType,
  onFoodTypeChange,
  onExplore,
}) {
  return (
    <section className="bg-surface-white px-4 pb-6 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-line border-l-4 border-l-brand-primary bg-gradient-to-br from-surface-soft via-surface-veryLight to-surface-white p-6 shadow-md sm:p-10">
          {/* Decorative blurred circles */}
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-light/10 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-surface-pale/70 blur-2xl"
            aria-hidden="true"
          />

          {/* Decorative subtle hospitality icons */}
          <div className="pointer-events-none absolute right-8 top-6 hidden items-center gap-3 opacity-20 md:flex" aria-hidden="true">
            <Hotel className="h-8 w-8 text-brand-primary" />
            <Utensils className="h-8 w-8 text-brand-primary" />
            <Coffee className="h-8 w-8 text-brand-primary" />
          </div>

          <div className="relative z-10 max-w-4xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-pale px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-dark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Ahilyanagar Smart City · Hospitality &amp; Dining Portal
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-text-heading sm:text-4xl lg:text-5xl">
              Discover · Dine · Enjoy{' '}
              <span className="text-brand-primary">Ahilyanagar</span>
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
              Explore certified local restaurants, taste authentic Khandeshi and Maharashtrian food, reserve celebrations, and book reliable accommodation.
            </p>
          </div>

          <div className="relative z-10">
            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={onSearchChange}
              selectedLocation={selectedLocation}
              onLocationChange={onLocationChange}
              selectedFoodType={selectedFoodType}
              onFoodTypeChange={onFoodTypeChange}
              onExplore={onExplore}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
