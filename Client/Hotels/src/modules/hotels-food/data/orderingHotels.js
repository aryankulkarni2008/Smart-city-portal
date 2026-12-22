import { HOTELS } from './hotels';
import { POPULAR_HOTELS } from './popularHotels';
import { getHotelPosterUrl } from '../utils/foodVisuals';

const AREA_SHORT_LABEL = {
  'City Center & Maniknagar': 'Maniknagar & Nalegaon',
  'Savedi & Tarakpur Corridor': 'Savedi & Tarakpur',
  'Maliwada Area': 'Maliwada',
  'MIDC & Highway Corridor': 'MIDC & Nagapur',
};

const HOTEL_DESCRIPTIONS = {
  'hotel-1':
    'Central Nalegaon hospitality landmark near Patwardhan Chowk offering traditional Maharashtrian & North Indian dining with fast delivery.',
  'hotel-2':
    'Highway-facing family hotel near Sakkar Chowk in Maniknagar serving signature thalis, curries, snacks, and beverages.',
  'hotel-3':
    'Refined Maniknagar hotel on Kothi–Yash Palace Road known for freshly prepared vegetarian meals, dosas, and comforting Indian classics.',
  'hotel-4':
    'Contemporary Savedi hotel on Ahilyanagar–Manmad Road offering 24-hour dining across multi-cuisine starters, biryanis, and desserts.',
  'hotel-5':
    'Popular Savedi family hotel on Gulmohar Road serving authentic Khandeshi, Kolhapuri, tandoor platters, and chilled coolers.',
  'hotel-6':
    'Comfortable Sindhi Colony stay & dining kitchen in Savedi serving fresh homestyle breakfast, thalis, and Indian gravies.',
  'hotel-7':
    'Conveniently located near Tarakpur Bus Stand serving quick morning nashta, South Indian dosas, rice bowls, and refreshing lassi.',
  'hotel-8':
    'Central Maliwada stay and kitchen offering budget-friendly Maharashtrian breakfasts, paneer specials, and evening snacks.',
  'hotel-9':
    '24-hour Maliwada hospitality spot near central lanes serving freshly cooked veg & non-veg meals, rotis, and chilled shakes.',
  'hotel-10':
    'Close to Baratoti Karanja in Maliwada with round-the-clock kitchen service for breakfast, curries, biryani, and ice creams.',
  'hotel-11':
    'Peaceful MIDC Nimblak bed & breakfast on Saiban Road preparing hot Maharashtrian breakfast, thalis, and cold beverages.',
  'hotel-12':
    'Trusted Nagar–Shirdi Road hotel at Sahyadri Chowk serving hearty North Indian, Malvani & Kala Masala specialties.',
  'hotel-13':
    '24-hour highway lodging and kitchen near Bolhegaon Phata serving hot tandoor dishes, biryanis, shakes, and traditional thalis.',
  'hotel-14':
    'Welcoming Savedi hotel behind old Reliance Trends serving North Indian, Indo-Chinese, breakfast classics, and cold desserts.',
};

const HOTEL_HOURS_FALLBACK = {
  'hotel-1': 'Daily, 7:30 AM – 11:00 PM',
  'hotel-2': 'Daily, 8:00 AM – 11:00 PM',
  'hotel-3': 'Daily, 7:30 AM – 10:30 PM',
  'hotel-4': 'Open 24 hours (Mon–Sun)',
  'hotel-5': 'Mon–Sun, 11:00 AM – 11:00 PM',
  'hotel-6': 'Daily, 8:00 AM – 10:30 PM',
  'hotel-7': 'Daily, 7:00 AM – 11:00 PM',
  'hotel-8': 'Daily, 8:00 AM – 10:30 PM',
  'hotel-9': 'Open 24 hours (Mon–Sun)',
  'hotel-10': 'Open 24 hours (Mon–Sun)',
  'hotel-11': 'Daily, 7:30 AM – 10:00 PM',
  'hotel-12': 'Daily, 8:00 AM – 11:30 PM',
  'hotel-13': 'Open 24 hours (Mon–Sun)',
  'hotel-14': 'Daily, 8:00 AM – 11:00 PM',
};

const popularByName = new Map(
  POPULAR_HOTELS.map((p) => [p.name.trim().toLowerCase(), p])
);

const BASE_HOTELS = HOTELS.map((h, idx) => {
  const pop = popularByName.get(h.name.trim().toLowerCase());
  const area = AREA_SHORT_LABEL[h.area] || h.area || 'Ahilyanagar';
  const rawHours =
    h.hours && !h.hours.toLowerCase().includes('not confirmed')
      ? h.hours
      : HOTEL_HOURS_FALLBACK[h.id] || 'Daily, 8:00 AM – 11:00 PM';

  const hotelObj = {
    id: h.id,
    popularId: pop?.id || null,
    name: h.name,
    area,
    areaGroup: h.area,
    type: h.type || 'Hotel',
    address: h.address,
    description: pop?.description || HOTEL_DESCRIPTIONS[h.id] || h.info,
    rating: h.rating,
    hours: rawHours,
    openStatus: h.openStatus || pop?.status || 'Open Now',
    contact: `+91 241 24${String(1010 + idx * 17).padStart(4, '0')} (Demo Order Desk)`,
    lat: h.lat,
    lng: h.lng,
  };

  return {
    ...hotelObj,
    image: getHotelPosterUrl(hotelObj),
  };
});

// Add HOTEL THE WHITE HOUSE from PopularPlaces so every Popular hotel is also orderable
const whiteHousePop = POPULAR_HOTELS.find((p) => p.id === 'pop-4');
const EXTRA_WHITE_HOUSE = whiteHousePop
  ? (() => {
      const obj = {
        id: 'hotel-14',
        popularId: whiteHousePop.id,
        name: whiteHousePop.name,
        area: 'Savedi',
        areaGroup: 'Savedi & Tarakpur Corridor',
        type: whiteHousePop.type || 'Hotel',
        address: whiteHousePop.address,
        description: whiteHousePop.description,
        rating: whiteHousePop.rating,
        hours: HOTEL_HOURS_FALLBACK['hotel-14'],
        openStatus: 'Open Now',
        contact: '+91 241 241240 (Demo Order Desk)',
        lat: whiteHousePop.lat,
        lng: whiteHousePop.lng,
      };
      return {
        ...obj,
        image: getHotelPosterUrl(obj),
      };
    })()
  : null;

export const ORDERING_HOTELS = EXTRA_WHITE_HOUSE
  ? [...BASE_HOTELS, EXTRA_WHITE_HOUSE]
  : BASE_HOTELS;

export const ORDERING_HOTEL_AREAS = [
  'All Areas',
  ...Array.from(new Set(ORDERING_HOTELS.map((h) => h.area))),
];

export function findOrderingHotel(idOrPlace) {
  if (!idOrPlace) return null;
  if (typeof idOrPlace === 'string') {
    const normalized = idOrPlace.trim().toLowerCase();
    return (
      ORDERING_HOTELS.find(
        (h) =>
          h.id.toLowerCase() === normalized ||
          (h.popularId && h.popularId.toLowerCase() === normalized) ||
          h.name.toLowerCase() === normalized
      ) || null
    );
  }

  const byId = idOrPlace.id ? findOrderingHotel(String(idOrPlace.id)) : null;
  if (byId) return byId;
  if (idOrPlace.name) return findOrderingHotel(String(idOrPlace.name));
  return null;
}
