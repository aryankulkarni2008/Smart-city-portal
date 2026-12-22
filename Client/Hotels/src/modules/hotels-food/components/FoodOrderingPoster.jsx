import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import { ORDERING_HOTELS } from '../data/orderingHotels';
import { FOOD_MENU_ITEMS } from '../data/foodMenuData';

export default function FoodOrderingPoster() {
  return (
    <section className="bg-surface-white px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-brand-light/40 bg-gradient-to-r from-brand-primary via-brand-primary to-brand-dark p-6 text-surface-white shadow-md sm:p-8">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-surface-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-surface-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                  Online Food Ordering · Ahilyanagar
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-white/15 px-2.5 py-1 text-[11px] font-semibold">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {ORDERING_HOTELS.length} Partner Hotels · {FOOD_MENU_ITEMS.length} Menu Dishes
                </span>
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Order Fresh Breakfast, Meals, Shakes &amp; Desserts Online
              </h2>
              <p className="text-xs leading-relaxed text-surface-white/90 sm:text-sm">
                Browse certified Ahilyanagar hotels, filter by Veg, Non-Veg, or Cold Beverages &amp; Desserts, confirm your delivery bill with simulated Demo PIN payment, and download your A4 PDF e-receipt.
              </p>

              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-surface-white/90">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Demo Checkout Only · No real payment gateway or actual money transfer
              </p>
            </div>

            <Link
              to="/hotels-food/hotels"
              className="hf-btn-secondary inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold shadow-md transition-transform hover:-translate-y-0.5"
            >
              <span>Browse Hotels &amp; Order Food</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
