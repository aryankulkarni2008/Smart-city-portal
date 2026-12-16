# Hotels & Food Module — Ahilyanagar Smart City Portal

A frontend-only React + Vite + Tailwind CSS module for the **Integrated Smart City Management System — Ahilyanagar City (AMC / ASDCL)**.

## Tech Stack
- React 19 + Vite
- Tailwind CSS v3 (strict red/white theme tokens in `tailwind.config.js`)
- `lucide-react` icons
- `react-leaflet` + `leaflet` with OpenStreetMap tiles (no API key required)
- `localStorage` persistence (`hf_bookings`, `hf_reviews`, `hf_registrations`)

## Install & Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Module Structure (`src/modules/hotels-food/`)
- `HotelsFoodPage.jsx` — Assembles all 10 page sections in order and coordinates simulated payment/modals.
- `hooks/` — `useLocalStorage.js`, `useCountUp.js`, `useInView.js`
- `utils/directions.js` — `buildDirectionsUrl`, `buildEmbedUrl`, and `inferFoodBadge`
- `components/` — `HeroBanner`, `SearchFilterBar`, `StatsStrip`, `CategoryGrid`, `CategoryListPanel`, `ListingCard`, `HotelListGrouped`, `DirectionsModal`, `PopularPlaces`, `FoodFilterButtons`, `ReserveTableSection`, `BankDetailsModal`, `PinModal`, `PaymentProcessing`, `PaymentSuccess`, `TableStatusCards`, `HospitalityMap`, `CitizenReviews`, `ReviewModal`, `FlexBusinessBanner`, `BusinessRegistrationModal`, `MyBookingsPasses`, `PassModal`
- `data/` — Static datasets:
  - `hotels.js` (13 hotels grouped across 4 areas)
  - `restaurants.js` (20 restaurants)
  - `popularHotels.js` (5 popular hotels with unique placeholder images)
  - `cafes.js` (20 cafes)
  - `streetFood.js` (20 street food stalls)
  - `bakeries.js` (20 bakeries)
  - `sweetShops.js` (20 sweet shops)
  - `tiffinServices.js`, `fastFood.js`, `catering.js`, `banquetHalls.js`, `marriageHalls.js`, `lodges.js`, `resorts.js`
  - `bookingHotels.js` (20 hotels for Reserve Dining Table)
  - `reviews.js` (3 initial citizen reviews)
  - `mapPoints.js` (Ahilyanagar hotel coordinates for Leaflet map)
  - `categories.js` (13 hospitality categories + filter constants)
