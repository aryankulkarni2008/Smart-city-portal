import React, { useState, useRef } from 'react';
import { X, Search } from 'lucide-react';
import { CATEGORIES, SEATING_PREFERENCES } from './data/categories';
import { INITIAL_REVIEWS } from './data/reviews';
import { useLocalStorage } from './hooks/useLocalStorage';
import HeroBanner from './components/HeroBanner';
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
import DirectionsModal from './components/DirectionsModal';
import BankDetailsModal from './components/BankDetailsModal';
import PinModal from './components/PinModal';
import PaymentProcessing from './components/PaymentProcessing';
import PaymentSuccess from './components/PaymentSuccess';
import PassModal from './components/PassModal';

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

export default function HotelsFoodPage() {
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
  const [paymentStage, setPaymentStage] = useState(null); // 'bank' | 'pin' | 'processing' | 'success'
  const [completedBooking, setCompletedBooking] = useState(null);
  const [activePassBooking, setActivePassBooking] = useState(null);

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

  // Simulated Payment Flow
  const handleStartPayment = (draft) => {
    setDraftBooking(draft);
    setPaymentStage('bank');
  };

  const handleConfirmPin = () => {
    setPaymentStage('processing');
    setTimeout(() => {
      const { tableNo, floor } = generateTableAssignment(
        draftBooking.hotel,
        draftBooking.seating,
        draftBooking.slot
      );
      const newBooking = {
        bookingId: `AHN-BK-${Math.floor(100000 + Math.random() * 900000)}`,
        txnId: `TXN-${Date.now().toString().slice(-8)}`,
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
      setBookings((prev) => [newBooking, ...prev]);
      setCompletedBooking(newBooking);
      setPaymentStage('success');
    }, 3000);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.bookingId === bookingId ? { ...b, status: 'Cancelled' } : b))
    );
  };

  const latestActiveBooking =
    bookings.find((b) => b.status === 'Confirmed') || bookings[0] || null;

  return (
    <div className="min-h-screen bg-surface-white text-text-heading">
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

      {/* Section 10: My Bookings & Passes (LAST section) */}
      <MyBookingsPasses
        bookings={bookings}
        onViewPass={setActivePassBooking}
        onCancelBooking={handleCancelBooking}
      />

      {/* Portal Footer */}
      <footer className="border-t border-line bg-surface-white px-4 py-8 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold text-text-heading">
            Ahilyanagar Smart City Portal · Hotels &amp; Food Module
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Ahilyanagar Municipal Corporation (AMC) &amp; Ahilyanagar Smart City Development Corporation Ltd. (ASDCL) · Client-side Demo
          </p>
        </div>
      </footer>

      {/* Modals & Payment Flow Overlays */}
      <DirectionsModal place={directionsPlace} onClose={() => setDirectionsPlace(null)} />

      {paymentStage === 'bank' && (
        <BankDetailsModal
          draftBooking={draftBooking}
          onProceedToPin={() => setPaymentStage('pin')}
          onClose={() => {
            setPaymentStage(null);
            setDraftBooking(null);
          }}
        />
      )}

      {paymentStage === 'pin' && draftBooking && (
        <PinModal
          amount={draftBooking.amount}
          onConfirm={handleConfirmPin}
          onCancel={() => setPaymentStage('bank')}
        />
      )}

      {paymentStage === 'processing' && <PaymentProcessing />}

      {paymentStage === 'success' && completedBooking && (
        <PaymentSuccess
          booking={completedBooking}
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
          onClose={() => {
            setPaymentStage(null);
            setDraftBooking(null);
          }}
        />
      )}

      <PassModal
        booking={activePassBooking}
        onClose={() => setActivePassBooking(null)}
      />
    </div>
  );
}
