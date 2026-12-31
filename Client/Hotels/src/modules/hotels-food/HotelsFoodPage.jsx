import React, { useEffect, useState, useRef } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Coffee,
  Hotel,
  MapPin,
  Phone,
  Search,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { CATEGORIES, SEATING_PREFERENCES } from './data/categories';
import { INITIAL_REVIEWS } from './data/reviews';
import { useLocalStorage } from './hooks/useLocalStorage';
import { FoodOrderProvider } from './context/FoodOrderContext';
import { useFoodOrder } from './context/useFoodOrder';
import HeroBanner from './components/HeroBanner';
import FoodOrderingPoster from './components/FoodOrderingPoster';
import StatsStrip from './components/StatsStrip';
import CategoryGrid from './components/CategoryGrid';
import ListingCard from './components/ListingCard';
import PopularPlaces from './components/PopularPlaces';
import ReserveTableSection from './components/ReserveTableSection';
import TableStatusCards from './components/TableStatusCards';
import HospitalityMap from './components/HospitalityMap';
import CitizenReviews from './components/CitizenReviews';
import FlexBusinessBanner from './components/FlexBusinessBanner';
import MyBookingsPasses from './components/MyBookingsPasses';
import RecentFoodOrders from './components/RecentFoodOrders';
import DirectionsModal from './components/DirectionsModal';
import CrimsonTransactionModal from './components/CrimsonTransactionModal';
import PassModal from './components/PassModal';
import HotelListingPage from './pages/HotelListingPage';
import FoodMenuPage from './pages/FoodMenuPage';
import CheckoutPage from './pages/CheckoutPage';
import FoodDemoPaymentPage from './pages/FoodDemoPaymentPage';
import FoodPaymentSuccessPage from './pages/FoodPaymentSuccessPage';

const FOOD_TYPE_KEYWORDS = {
  Vegetarian: ['veg', 'pure veg', 'vegetarian', 'eggless', 'thali', 'paneer', 'mithai', 'dhokla'],
  'Non-Veg': ['non-veg', 'chicken', 'mutton', 'biryani', 'kheema', 'egg', 'mughlai'],
  'Fast Food': ['burger', 'pizza', 'fries', 'sandwich', 'pav bhaji', 'momos', 'roll', 'franky', 'fast food', 'fast-food'],
  Chinese: ['chinese', 'manchurian', 'noodles', 'schezwan', 'fried rice', 'hakka', 'momos'],
  'South Indian': ['dosa', 'idli', 'sambar', 'south indian', 'udpi', 'uttapam', 'vada', 'filter coffee'],
  Maharashtrian: ['maharashtrian', 'misal', 'pithla', 'bhakri', 'puran poli', 'vada pav', 'papad bhaji', 'kala masala', 'bakarwadi', 'modak', 'shrikhand'],
  'North Indian': ['north indian', 'punjabi', 'tandoor', 'paneer', 'dal tadka', 'chole'],
  'Street Food': ['street', 'chaat', 'bhel', 'pani puri', 'sev puri', 'vada pav', 'dabeli', 'papad bhaji', 'kachori', 'lassi'],
  'Bakery & Desserts': ['bakery', 'cake', 'pastry', 'pastries', 'bread', 'khari', 'biscuit', 'sweet', 'mithai', 'halwa', 'ice', 'waffle', 'brownie', 'dessert', 'rabdi', 'pedha', 'ladoo'],
};

const LOCATION_KEYWORDS = {
  Savedi: ['savedi', 'gulmohar', 'pipeline', 'premdan', 'bhistabag', 'professor', 'sindhi colony'],
  Maniknagar: ['maniknagar', 'sakkar chowk', 'yash palace', 'anand rishiji'],
  Maliwada: ['maliwada', 'baratoti', 'market yard'],
  Tarakpur: ['tarakpur'],
  Nalegaon: ['nalegaon', 'patwardhan', 'anandi bazaar', 'ganj bazaar'],
  'MIDC / Nagapur': ['midc', 'nagapur', 'nimblak', 'bolhegaon', 'sahyadri'],
  Kedgaon: ['kedgaon', 'kamargaon', 'kinetic chowk'],
  Bhingar: ['bhingar'],
  Sarasnagar: ['sarasnagar', 'burudgaon'],
  'Central City': ['central', 'chitale', 'm.g. road', 'chaupati', 'sarjepura', 'station road', 'manik chowk', 'ramchandra'],
};

function generateTableAssignment(hotelName, seating, slot) {
  const seatMeta = SEATING_PREFERENCES.find((s) => s.id === seating);
  const floor = seatMeta ? seatMeta.floor : 'Ground Floor';
  const seed = `${hotelName}-${slot}-${seating}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 1000;
  }
  const tableNum = ((hash % 24) + 1).toString().padStart(2, '0');
  return { tableNo: `T-${tableNum}`, floor };
}

function scrollToHospitalityCategories() {
  window.setTimeout(() => {
    document.getElementById('categories-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, 100);
}

function HotelsPortalOverview() {
  // Search & Category State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedFoodType, setSelectedFoodType] = useState('All');
  const [exploreResults, setExploreResults] = useState(null);
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const resultsRef = useRef(null);

  // Modals & Flow State
  const [directionsPlace, setDirectionsPlace] = useState(null);
  const [draftBooking, setDraftBooking] = useState(null);
  const [paymentStage, setPaymentStage] = useState(null); // 'processing' | 'checkmark' | 'ticket'
  const [completedBooking, setCompletedBooking] = useState(null);
  const [activePassBooking, setActivePassBooking] = useState(null);
  const bookingCommittedRef = useRef(false);

  // Persisted Data in localStorage
  const [bookings, setBookings] = useLocalStorage('hf_bookings', []);
  const [reviews, setReviews] = useLocalStorage('hf_reviews', INITIAL_REVIEWS);
  const [, setRegistrations] = useLocalStorage('hf_registrations', []);

  // Global Explore Now Search
  const handleExplore = () => {
    const q = searchQuery.trim().toLowerCase();
    const locKeys = LOCATION_KEYWORDS[selectedLocation] || [];
    const foodKeys = FOOD_TYPE_KEYWORDS[selectedFoodType] || [];

    const matched = [];

    CATEGORIES.forEach((cat) => {
      cat.data.forEach((item) => {
        const searchable = [
          item.name,
          item.address,
          item.category,
          item.type,
          item.cuisine,
          item.menu,
          item.mustTry,
          item.specialties,
          item.plans,
          item.highlights,
          item.info,
          item.features,
          item.amenities,
          item.rateInfo,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        const matchesQuery = !q || searchable.includes(q);
        const matchesLoc =
          selectedLocation === 'All Locations' ||
          locKeys.some((kw) => searchable.includes(kw));
        const matchesFood =
          selectedFoodType === 'All' ||
          foodKeys.some((kw) => searchable.includes(kw));

        if (matchesQuery && matchesLoc && matchesFood) {
          matched.push({ categoryId: cat.id, categoryTitle: cat.title, item });
        }
      });
    });

    setExploreResults(matched);
    setTimeout(() => {
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  // Unified Table Booking Transaction Flow (triggers cloche immediately on Pay Booking Charge)
  const handleStartPayment = (draft) => {
    bookingCommittedRef.current = false;
    setCompletedBooking(null);
    setDraftBooking(draft);
    setPaymentStage('processing');
  };

  useEffect(() => {
    if (paymentStage !== 'processing' || !draftBooking) return undefined;

    const processingTimer = window.setTimeout(() => {
      if (bookingCommittedRef.current) return;
      bookingCommittedRef.current = true;

      const { tableNo, floor } = generateTableAssignment(
        draftBooking.hotel,
        draftBooking.seating,
        draftBooking.slot
      );
      const newBooking = {
        bookingId: `AHN-BK-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `TXN-${Date.now().toString().slice(-8)}`,
        reference: draftBooking.reference,
        hotel: draftBooking.hotel,
        tableNo,
        floor,
        seating: draftBooking.seating,
        name: draftBooking.name,
        phone: draftBooking.phone,
        date: draftBooking.date,
        slot: draftBooking.slot,
        guests: draftBooking.guests,
        amount: draftBooking.amount,
        location: draftBooking.location,
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) =>
        prev.some((b) => b.reference && b.reference === draftBooking.reference)
          ? prev
          : [newBooking, ...prev]
      );
      setCompletedBooking(newBooking);
      setPaymentStage('checkmark');
    }, 2650);

    return () => window.clearTimeout(processingTimer);
  }, [paymentStage, draftBooking, setBookings]);

  useEffect(() => {
    if (paymentStage !== 'checkmark') return undefined;

    const revealTimer = window.setTimeout(() => {
      setPaymentStage('ticket');
    }, 900);

    return () => window.clearTimeout(revealTimer);
  }, [paymentStage]);

  const handleCancelTableTransaction = () => {
    bookingCommittedRef.current = false;
    setPaymentStage(null);
    setDraftBooking(null);
    setCompletedBooking(null);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.bookingId === bookingId ? { ...b, status: 'Cancelled' } : b))
    );
  };

  const latestActiveBooking =
    bookings.find((b) => b.status === 'Confirmed') || bookings[0] || null;

  return (
    <>
      {/* Section 1: Hero Heading Box with Search Bar & Explore Now */}
      <HeroBanner
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        selectedFoodType={selectedFoodType}
        onFoodTypeChange={setSelectedFoodType}
        onExplore={handleExplore}
      />

      {/* Online Food Ordering Poster / Card Entry */}
      <FoodOrderingPoster />

      {/* Global Explore Results Panel */}
      {exploreResults !== null && (
        <section
          ref={resultsRef}
          className="scroll-mt-4 bg-surface-veryLight px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl rounded-2xl border border-line bg-surface-white p-5 shadow-md sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-2.5">
                <Search className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-text-heading sm:text-xl">
                  Explore Results
                </h2>
                <span className="rounded-full bg-surface-pale px-3 py-0.5 text-xs font-bold text-brand-dark">
                  {exploreResults.length} {exploreResults.length === 1 ? 'match' : 'matches'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExploreResults(null)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3.5 py-1.5 text-xs font-semibold text-text-heading hover:border-brand-primary hover:bg-surface-soft hover:text-brand-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                Clear Results
              </button>
            </div>

            {exploreResults.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-base font-bold text-text-heading">
                  No hospitality listings matched your search criteria.
                </p>
                <p className="mt-1 text-sm text-text-muted">
                  Try broadening your location, food type, or search keywords.
                </p>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {exploreResults.map(({ categoryId, categoryTitle, item }) => (
                  <div key={`${categoryId}-${item.id}`} className="flex flex-col">
                    <span className="mb-1.5 ml-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                      {categoryTitle}
                    </span>
                    <div className="flex-1">
                      <ListingCard
                        item={item}
                        categoryId={categoryId}
                        onDirections={setDirectionsPlace}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Section 2: Stats Strip */}
      <StatsStrip />

      {/* Section 3: Browse by Hospitality Category */}
      <CategoryGrid
        activeCategoryId={activeCategoryId}
        onSelectCategory={setActiveCategoryId}
        onDirections={setDirectionsPlace}
      />

      {/* Section 4: Popular Places in Ahilyanagar */}
      <PopularPlaces onDirections={setDirectionsPlace} />

      {/* Section 5: Reserve Dining Table */}
      <ReserveTableSection onStartPayment={handleStartPayment} />

      {/* Section 6: Table Status Boxes */}
      <TableStatusCards latestBooking={latestActiveBooking} />

      {/* Section 7: Ahilyanagar Map */}
      <HospitalityMap onDirections={setDirectionsPlace} />

      {/* Section 8: Citizen Reviews & Experiences */}
      <CitizenReviews
        reviews={reviews}
        onAddReview={(rev) => setReviews((prev) => [rev, ...prev])}
      />

      {/* Section 9: Flex Your Business Banner */}
      <FlexBusinessBanner
        onRegisterBusiness={(entry) => setRegistrations((prev) => [entry, ...prev])}
      />

      {/* Section 10: My Bookings & Passes */}
      <MyBookingsPasses
        bookings={bookings}
        onViewPass={setActivePassBooking}
        onCancelBooking={handleCancelBooking}
      />

      {/* Online Food Orders History with Bill Download */}
      <RecentFoodOrders />

      {/* Modals & Payment Flow Overlays */}
      <DirectionsModal place={directionsPlace} onClose={() => setDirectionsPlace(null)} />

      <CrimsonTransactionModal
        isOpen={Boolean(paymentStage)}
        type="table"
        phase={paymentStage || 'processing'}
        draftBooking={draftBooking}
        booking={completedBooking}
        onCancel={handleCancelTableTransaction}
        onDone={() => {
          setPaymentStage(null);
          setDraftBooking(null);
        }}
        onViewTableStatus={() => {
          setPaymentStage(null);
          setDraftBooking(null);
          document.getElementById('table-status')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onViewPass={() => {
          setPaymentStage(null);
          setDraftBooking(null);
          setActivePassBooking(completedBooking);
        }}
      />

      <PassModal
        booking={activePassBooking}
        onClose={() => setActivePassBooking(null)}
      />
    </>
  );
}

function HotelsModuleHeader() {
  const { cartsByHotel, completedOrders } = useFoodOrder();
  const navigate = useNavigate();

  const totalCartItems = Object.values(cartsByHotel || {}).reduce((sum, hotelMap) => {
    const qty = Object.values(hotelMap || {}).reduce(
      (inner, item) => inner + Number(item.quantity || 0),
      0
    );
    return sum + qty;
  }, 0);

  const handleOpenOrders = () => {
    navigate('/hotels-food');
    setTimeout(() => {
      document.getElementById('my-food-orders')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface-white/95 backdrop-blur-sm">
      <div className="hotels-navbar-inner mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/hotels-food" className="flex items-center gap-2.5 text-text-heading no-underline">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-surface-white shadow-xs">
            <Hotel className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-text-heading leading-tight">
              Ahilyanagar Hotels &amp; Food
            </p>
            <p className="text-[11px] font-medium text-text-muted leading-tight">
              Dining, Stays &amp; Online Food Ordering
            </p>
          </div>
        </Link>

        <nav aria-label="Hotels and Food Navigation" className="flex flex-wrap items-center gap-2">
          <NavLink
            to="/hotels-food"
            end
            className={({ isActive }) =>
              `rounded-lg px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                isActive
                  ? 'hf-btn-primary'
                  : 'text-text-heading hover:bg-surface-soft hover:text-brand-primary'
              }`
            }
          >
            Portal Overview
          </NavLink>

          <NavLink
            to="/hotels-food/hotels"
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                isActive
                  ? 'hf-btn-primary'
                  : 'text-text-heading hover:bg-surface-soft hover:text-brand-primary'
              }`
            }
          >
            <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Order Food</span>
            {totalCartItems > 0 && (
              <span className="rounded-full bg-surface-pale px-1.5 py-0.5 text-[10px] font-extrabold text-brand-dark">
                {totalCartItems}
              </span>
            )}
          </NavLink>

          {completedOrders.length > 0 && (
            <button
              type="button"
              onClick={handleOpenOrders}
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-veryLight px-3 py-1.5 text-xs font-bold text-text-heading hover:border-brand-primary hover:text-brand-primary"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
              <span>Orders ({completedOrders.length})</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

function HotelsModuleShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="hotels-food-module-root min-h-screen flex flex-col bg-surface-white text-text-heading">
      <HotelsModuleHeader />

      <div className="flex-1">
        <Routes>
          <Route index element={<HotelsPortalOverview />} />
          <Route path="hotels" element={<HotelListingPage />} />
          <Route path="order/:hotelId" element={<FoodMenuPage />} />
          <Route path="order/:hotelId/checkout" element={<CheckoutPage />} />
          <Route path="order/:hotelId/payment" element={<FoodDemoPaymentPage />} />
          <Route path="order/:hotelId/success" element={<FoodPaymentSuccessPage />} />
          <Route path="*" element={<HotelsPortalOverview />} />
        </Routes>
      </div>

      <footer className="mt-10 w-full border-t border-[#E5E7EB]">
        <div className="h-1 bg-[#DC2626]" />
        <div className="bg-[#1F2937] text-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <section>
                <h2 className="text-lg font-bold">Ahilyanagar Smart City</h2>
                <p className="mt-1 text-sm font-semibold italic text-white/80">
                  Hotels, Dining &amp; Hospitality Module
                </p>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Discover trusted hotels, family restaurants, cafes, bakeries, and local dining spots across Savedi, Tarakpur, Kedgaon, Station Road, and Maliwada.
                </p>
              </section>

              <nav aria-label="Hotels and food footer links">
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <Link
                      to="/hotels-food#categories-section"
                      onClick={scrollToHospitalityCategories}
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <Hotel className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Hotels &amp; Lodges
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/hotels-food#categories-section"
                      onClick={scrollToHospitalityCategories}
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <UtensilsCrossed className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Veg &amp; Non-Veg Restaurants
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/hotels-food#categories-section"
                      onClick={scrollToHospitalityCategories}
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <Coffee className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Cafes &amp; Bakeries
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/hotels-food/hotels"
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <BookOpen className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Breakfast &amp; Dining Menus
                    </Link>
                  </li>
                </ul>
              </nav>

              <section>
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                  Hospitality Support
                </h3>
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-white/85">
                  <Phone className="h-4 w-4 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                  <span>
                    Phone:{" "}
                    <a href="tel:+919822099200" className="text-white underline-offset-4 hover:text-[#FCA5A5] hover:underline">
                      +91 98220 99200
                    </a>{" "}
                    | Daily: 8:00 AM – 10:00 PM
                  </span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs text-white/60">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Ahilyanagar
                </p>
              </section>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5 text-xs text-white/60">
              © 2026 Ahilyanagar Smart City Portal. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function HotelsFoodPage() {
  return (
    <FoodOrderProvider>
      <HotelsModuleShell />
    </FoodOrderProvider>
  );
}
