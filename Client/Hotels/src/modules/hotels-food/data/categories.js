import { HOTELS } from './hotels';
import { RESTAURANTS } from './restaurants';
import { CAFES } from './cafes';
import { STREET_FOOD } from './streetFood';
import { BAKERIES } from './bakeries';
import { SWEET_SHOPS } from './sweetShops';
import { TIFFIN_SERVICES } from './tiffinServices';
import { FAST_FOOD } from './fastFood';
import { CATERING } from './catering';
import { BANQUET_HALLS } from './banquetHalls';
import { MARRIAGE_HALLS } from './marriageHalls';
import { LODGES } from './lodges';
import { RESORTS } from './resorts';

export const BOOKING_CHARGE_PER_GUEST = 50;
export const MIN_BOOKING_CHARGE = 100;

export const LOCATIONS = [
  'All Locations',
  'Savedi',
  'Maniknagar',
  'Maliwada',
  'Tarakpur',
  'Nalegaon',
  'MIDC / Nagapur',
  'Kedgaon',
  'Bhingar',
  'Sarasnagar',
  'Central City',
];

export const FOOD_TYPES = [
  'All',
  'Vegetarian',
  'Non-Veg',
  'Fast Food',
  'Chinese',
  'South Indian',
  'Maharashtrian',
  'North Indian',
  'Street Food',
  'Bakery & Desserts',
];

export const POPULAR_FILTER_BUTTONS = [
  'All',
  'Pure Veg',
  'Non-Veg',
  'Fast Food',
  'Chinese',
  'South Indian',
  'Maharashtrian',
  'North Indian',
  'Street Food',
  'Bakery & Desserts',
];

export const SEATING_PREFERENCES = [
  { id: 'AC', label: 'AC', desc: 'Climate-controlled indoor dining', floor: '1st Floor' },
  { id: 'Family Dining Section', label: 'Family Dining Section', desc: 'Spacious family booths & quiet zone', floor: 'Ground Floor' },
  { id: 'Non-AC', label: 'Non-AC', desc: 'Breezy ventilated hall seating', floor: 'Ground Floor' },
  { id: 'Outdoor / Garden', label: 'Outdoor / Garden', desc: 'Open-air lawn & evening lights', floor: 'Garden Level' },
  { id: 'Rooftop', label: 'Rooftop', desc: 'Elevated city-view terrace dining', floor: 'Rooftop (3rd Floor)' },
];

export const TIME_SLOTS = [
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
  '10:00 PM',
];

export const REGISTRATION_CATEGORIES = [
  'Hotels',
  'Restaurants',
  'Cafes',
  'Street Food Shops',
  'Bakeries',
  'Sweet Shops',
  'Tiffin Services',
  'Catering Services',
  'Banquet Halls',
  'Marriage Halls',
  'Lodges',
  'Resorts',
];

export const CATEGORIES = [
  {
    id: 'hotels',
    title: 'Hotels',
    subtitle: 'City & highway stays across 4 zones',
    icon: 'Building2',
    data: HOTELS,
  },
  {
    id: 'restaurants',
    title: 'Restaurants',
    subtitle: 'Family dining, thalis & multi-cuisine',
    icon: 'Utensils',
    data: RESTAURANTS,
  },
  {
    id: 'cafes',
    title: 'Cafes',
    subtitle: 'Coffee houses, bistros & hangouts',
    icon: 'Coffee',
    data: CAFES,
  },
  {
    id: 'streetFood',
    title: 'Street Food',
    subtitle: 'Papad bhaji, misal, chaat & carts',
    icon: 'Flame',
    data: STREET_FOOD,
  },
  {
    id: 'bakeries',
    title: 'Bakeries',
    subtitle: 'Heritage bakes, cakes & patisseries',
    icon: 'Croissant',
    data: BAKERIES,
  },
  {
    id: 'sweetShops',
    title: 'Sweet Shops',
    subtitle: 'Pure ghee mithai, pedha & farsan',
    icon: 'Sparkles',
    data: SWEET_SHOPS,
  },
  {
    id: 'tiffinServices',
    title: 'Tiffin Services',
    subtitle: 'Daily dabba & monthly student messes',
    icon: 'Package',
    data: TIFFIN_SERVICES,
  },
  {
    id: 'fastFood',
    title: 'Fast Food Centers',
    subtitle: 'Burgers, pizzas, rolls & quick bites',
    icon: 'Sandwich',
    data: FAST_FOOD,
  },
  {
    id: 'catering',
    title: 'Catering Services',
    subtitle: 'Weddings, corporate & festive menus',
    icon: 'ChefHat',
    data: CATERING,
  },
  {
    id: 'banquetHalls',
    title: 'Banquet Halls',
    subtitle: 'AC halls for parties & conferences',
    icon: 'PartyPopper',
    data: BANQUET_HALLS,
  },
  {
    id: 'marriageHalls',
    title: 'Marriage Halls',
    subtitle: 'Grand lawns & mangalkaryalayas',
    icon: 'HeartHandshake',
    data: MARRIAGE_HALLS,
  },
  {
    id: 'lodges',
    title: 'Lodges',
    subtitle: 'Budget rooms & 24-hour transit stays',
    icon: 'BedDouble',
    data: LODGES,
  },
  {
    id: 'resorts',
    title: 'Resorts',
    subtitle: 'Agro retreats, pools & weekend stays',
    icon: 'Trees',
    data: RESORTS,
  },
];

export const ALL_PLACE_NAMES = Array.from(
  new Set([
    ...HOTELS.map((h) => h.name),
    ...RESTAURANTS.map((r) => r.name),
    ...CAFES.map((c) => c.name),
    ...STREET_FOOD.map((s) => s.name),
    ...BAKERIES.map((b) => b.name),
    ...SWEET_SHOPS.map((s) => s.name),
  ])
).sort();
