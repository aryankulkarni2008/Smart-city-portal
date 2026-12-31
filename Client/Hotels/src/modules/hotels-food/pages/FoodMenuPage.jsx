import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Coffee,
  ExternalLink,
  Leaf,
  MapPin,
  Search,
  ShoppingBag,
  Star,
  Utensils,
  X,
} from 'lucide-react';
import { findOrderingHotel } from '../data/orderingHotels';
import { FOOD_MENU_ITEMS } from '../data/foodMenuData';
import { FOOD_FILTER_TABS, calculateOrderTotals, formatInr } from '../data/foodOrderConfig';
import { buildDirectionsUrl } from '../utils/directions';
import { useFoodOrder } from '../context/useFoodOrder';
import FoodMenuItemCard from '../components/FoodMenuItemCard';

const FILTER_ICONS = {
  veg: Leaf,
  'non-veg': Utensils,
  'beverages-desserts': Coffee,
};

export default function FoodMenuPage() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const { getCartMap, getCartItems, toggleItemSelection, setItemQuantity } = useFoodOrder();

  const hotel = useMemo(() => findOrderingHotel(hotelId), [hotelId]);

  const [activeFilter, setActiveFilter] = useState('veg');
  const [filterRipple, setFilterRipple] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [emptyOrderHint, setEmptyOrderHint] = useState(false);

  const cartMap = getCartMap(hotel?.id);
  const cartItems = getCartItems(hotel?.id);
  const totals = useMemo(() => calculateOrderTotals(cartItems), [cartItems]);

  const filterCounts = useMemo(() => {
    const counts = { veg: 0, 'non-veg': 0, 'beverages-desserts': 0 };
    FOOD_MENU_ITEMS.forEach((item) => {
      if (counts[item.dietType] !== undefined) counts[item.dietType] += 1;
    });
    return counts;
  }, []);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matchingItems = FOOD_MENU_ITEMS.filter((item) => {
      if (item.dietType !== activeFilter) return false;
      if (!q) return true;
      const inName = item.name.toLowerCase().includes(q);
      const inDesc = item.description.toLowerCase().includes(q);
      const inSection = item.sectionTitle.toLowerCase().includes(q);
      const inVariants = item.variants?.some((v) => v.label.toLowerCase().includes(q));
      return inName || inDesc || inSection || Boolean(inVariants);
    });

    // Preserve exact menu section ordering
    const sectionMap = new Map();
    matchingItems.forEach((item) => {
      const groupKey = `${item.mealCategory}__${item.sectionTitle}`;
      if (!sectionMap.has(groupKey)) {
        sectionMap.set(groupKey, {
          key: groupKey,
          mealCategory: item.mealCategory,
          sectionTitle: item.sectionTitle,
          items: [],
        });
      }
      sectionMap.get(groupKey).items.push(item);
    });

    return Array.from(sectionMap.values());
  }, [activeFilter, searchQuery]);

  if (!hotel) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-line bg-surface-white p-8 shadow-sm space-y-4">
          <h1 className="text-2xl font-extrabold text-text-heading">Hotel Not Found</h1>
          <p className="text-sm text-text-muted">
            We could not find the selected hotel menu. Please choose a hotel from the Ahilyanagar Hotel Listing page.
          </p>
          <Link
            to="/hotels-food/hotels"
            className="hf-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Browse Participating Hotels
          </Link>
        </div>
      </div>
    );
  }

  const directionsUrl = buildDirectionsUrl(hotel.name, hotel.address, hotel.lat, hotel.lng);

  const handleOrderNow = () => {
    if (totals.itemCount === 0 || totals.totalQuantity === 0) {
      setEmptyOrderHint(true);
      return;
    }
    setEmptyOrderHint(false);
    navigate(`/hotels-food/order/${hotel.id}/checkout`);
  };

  return (
    <div className="min-h-screen bg-surface-veryLight pb-36">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
        {/* Top Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/hotels-food/hotels"
            className="hf-btn-text inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Hotels
          </Link>

          <Link
            to="/hotels-food"
            className="text-xs font-semibold text-text-muted hover:text-brand-primary"
          >
            Hotels &amp; Food Home
          </Link>
        </div>

        {/* Selected Hotel Header + Search + Food-Type Filter */}
        <section className="overflow-hidden rounded-2xl border border-line bg-surface-white shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Hotel Image */}
            <div className="relative h-52 bg-surface-soft md:col-span-4 md:h-auto">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-1 text-xs font-bold text-surface-white shadow-sm">
                <span>{hotel.rating}</span>
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </div>
            </div>

            {/* Hotel Info + Search + 3 Food-Type Filters */}
            <div className="p-5 sm:p-7 md:col-span-8 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-surface-pale px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-dark">
                    {hotel.area} · Online Food Menu
                  </span>
                  <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
                    {hotel.name}
                  </h1>
                  <p className="mt-1.5 flex items-start gap-2 text-xs leading-relaxed text-text-muted sm:text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{hotel.address}</span>
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-text-muted">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{hotel.hours}</span>
                  </p>
                </div>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hf-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Directions</span>
                  <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                </a>
              </div>

              {/* Search Food Input */}
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes in this filter (e.g., Pohe, Masala Dosa, Paneer, Chicken, Lassi)..."
                  aria-label="Search food items"
                  className="w-full rounded-xl border border-line bg-surface-veryLight py-2.5 pl-10 pr-9 text-sm text-text-heading placeholder:text-text-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear food search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-text-muted hover:bg-surface-pale hover:text-brand-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Three Clearly Visible Food-Type Filter Buttons */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-2">
                  Food Type Filter (Switching preserves your selected cart items)
                </span>
                <div
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                  role="tablist"
                  aria-label="Food type filter"
                >
                  {FOOD_FILTER_TABS.map((tab) => {
                    const Icon = FILTER_ICONS[tab.id] || Utensils;
                    const isActive = activeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setActiveFilter(tab.id);
                          setFilterRipple((c) => c + 1);
                        }}
                        className={`ct-tactile-item flex items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 text-left ${
                          isActive
                            ? 'ct-active-glow bg-brand-primary text-surface-white'
                            : 'border-line bg-surface-white text-text-heading hover:border-brand-primary hover:bg-surface-soft'
                        }`}
                      >
                        {isActive && filterRipple > 0 && (
                          <span
                            key={`tab-${tab.id}-${filterRipple}`}
                            className="ct-ripple-ring"
                            aria-hidden="true"
                          />
                        )}
                        <div className="flex items-center gap-2">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive
                                ? 'text-surface-white'
                                : tab.id === 'veg'
                                ? 'text-emerald-600'
                                : 'text-brand-primary'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-extrabold sm:text-sm">{tab.label}</span>
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            isActive
                              ? 'bg-surface-white text-brand-primary'
                              : 'bg-surface-pale text-brand-dark'
                          }`}
                        >
                          {filterCounts[tab.id]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filtered Menu Sections */}
        {filteredSections.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface-white p-10 text-center shadow-sm">
            <p className="text-base font-bold text-text-heading">
              No dishes matched &ldquo;{searchQuery}&rdquo; under{' '}
              {FOOD_FILTER_TABS.find((t) => t.id === activeFilter)?.label}.
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Try clearing your search or checking another food category filter above.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="hf-btn-primary mt-4 rounded-xl px-5 py-2 text-xs font-bold"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredSections.map((section) => (
              <section key={section.key} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                      {section.mealCategory}
                    </p>
                    <h2 className="text-xl font-extrabold text-text-heading sm:text-2xl">
                      {section.sectionTitle}
                    </h2>
                  </div>
                  <span className="rounded-full bg-surface-pale px-3 py-1 text-xs font-bold text-brand-dark">
                    {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {section.items.map((item) => (
                    <FoodMenuItemCard
                      key={item.id}
                      item={item}
                      cartMap={cartMap}
                      onToggleSelect={(menuItem, variant) => {
                        setEmptyOrderHint(false);
                        toggleItemSelection(hotel.id, menuItem, variant);
                      }}
                      onQuantityChange={(menuItem, variant, qty) => {
                        setEmptyOrderHint(false);
                        setItemQuantity(hotel.id, menuItem, variant, qty);
                      }}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Sticky Cart & Order Now Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-surface-white/95 shadow-[0_-8px_30px_rgba(31,41,55,0.10)] backdrop-blur-md lg:pl-[260px] hf-sticky-cart-bar">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-pale text-brand-primary">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Selected Items
                </p>
                <p className="text-sm font-extrabold text-text-heading" data-testid="cart-selected-count">
                  {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
                </p>
              </div>
            </div>

            <div className="h-8 w-px bg-line hidden sm:block" aria-hidden="true" />

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Total Quantity
              </p>
              <p className="text-sm font-extrabold text-text-heading tabular-nums" data-testid="cart-total-qty">
                {totals.totalQuantity}
              </p>
            </div>

            <div className="h-8 w-px bg-line hidden sm:block" aria-hidden="true" />

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Subtotal
              </p>
              <p className="text-base font-extrabold text-brand-primary tabular-nums" data-testid="cart-subtotal">
                {formatInr(totals.subtotal)}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-1.5 sm:items-end">
            {emptyOrderHint && (
              <p className="text-xs font-semibold text-brand-primary" role="alert">
                Select at least one food item before placing your order.
              </p>
            )}
            <button
              type="button"
              onClick={handleOrderNow}
              disabled={totals.totalQuantity === 0}
              className="hf-btn-primary ct-shimmer-btn ct-tactile-item inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-7 py-2.5 text-sm font-extrabold shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>Order Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
