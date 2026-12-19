import { resolveTourismImage } from "./tourismImages";

export const AHILYANAGAR_CENTER = [19.0948, 74.748];

const FALLBACK_IMAGE_PATHS = {
  fort: "/tourism-photos/fort-main-gate.jpg",
  temple: "/tourism-photos/vishal-ganpati-mandir.jpg",
  garden: "/tourism-photos/garden-ganga-udyan.jpg",
  trek: "/tourism-photos/kalsubai.jpg",
  photo: "/tourism-photos/chand-bibi-mahal.jpg",
  resort: "/tourism-photos/waterpark-anandban.jpg",
  water: "/tourism-photos/bhandardara-lake.jpg",
};

export const FALLBACK_IMAGES = {
  fort: resolveTourismImage(FALLBACK_IMAGE_PATHS.fort),
  temple: resolveTourismImage(FALLBACK_IMAGE_PATHS.temple),
  garden: resolveTourismImage(FALLBACK_IMAGE_PATHS.garden),
  trek: resolveTourismImage(FALLBACK_IMAGE_PATHS.trek),
  photo: resolveTourismImage(FALLBACK_IMAGE_PATHS.photo),
  resort: resolveTourismImage(FALLBACK_IMAGE_PATHS.resort),
  water: resolveTourismImage(FALLBACK_IMAGE_PATHS.water),
};

function getFallbackPathForCategory(category) {
  if (category === "Famous Temples") return FALLBACK_IMAGE_PATHS.temple;
  if (category === "Gardens & Parks") return FALLBACK_IMAGE_PATHS.garden;
  if (category === "Trekking Places") return FALLBACK_IMAGE_PATHS.trek;
  if (category === "Photography Locations") return FALLBACK_IMAGE_PATHS.photo;
  if (category === "Waterparks, Agro Tourism & Resorts") return FALLBACK_IMAGE_PATHS.resort;
  if (category === "Lakes & Dams") return FALLBACK_IMAGE_PATHS.water;
  return FALLBACK_IMAGE_PATHS.fort;
}

export function getFallbackForCategory(category) {
  return resolveTourismImage(getFallbackPathForCategory(category));
}

const RAW_TOURISM_CATEGORIES = [
  {
    id: "historical-places",
    name: "Historical Places",
    shortDescription:
      "Forts, Nizam Shahi palaces, tombs, mosques, gates, museums and heritage temples.",
    image: "/tourism-photos/salabat-khan-tomb-2.jpg",
    fallbackImage:
      "/tourism-photos/fort-main-gate.jpg",
  },
  {
    id: "famous-temples",
    name: "Famous Temples",
    shortDescription:
      "Sacred shrines and spiritual landmarks across Ahilyanagar city and district.",
    image: "/tourism-photos/vishal-ganpati-mandir.jpg",
    fallbackImage:
      "/tourism-photos/shani-navagraha.jpg",
  },
  {
    id: "gardens-parks",
    name: "Gardens & Parks",
    shortDescription:
      "Urban parks, riverside gardens, temple gardens and agro-recreation spaces.",
    image: "/tourism-photos/garden-ganga-udyan.jpg",
    fallbackImage:
      "/tourism-photos/garden-siddhi-baag.jpg",
  },
  {
    id: "trekking-places",
    name: "Trekking Places",
    shortDescription:
      "Sahyadri summits, valleys, forts and seasonal waterfalls across the district.",
    image: "/tourism-photos/kalsubai.jpg",
    fallbackImage:
      "/tourism-photos/harishchandragad.jpg",
  },
  {
    id: "photography-locations",
    name: "Photography Locations",
    shortDescription:
      "Scenic viewpoints, heritage sites, lakes, falls and local photography studios.",
    image: "/tourism-photos/chand-bibi-mahal.jpg",
    fallbackImage:
      "/tourism-photos/bhandardara-lake.jpg",
  },
  {
    id: "waterparks-agro-tourism-resorts",
    name: "Waterparks, Agro Tourism & Resorts",
    shortDescription:
      "Water parks, Hurda gatherings, agro-tourism farms and family resorts.",
    image: "/tourism-photos/waterpark-anandban.jpg",
    fallbackImage:
      "/tourism-photos/agro-hurda-mh16.jpg",
  },
  {
    id: "lakes-dams",
    name: "Lakes & Dams",
    shortDescription:
      "Reservoirs, lakes and dams across Akole, Rahuri, Parner and Ahilyanagar.",
    image: "/tourism-photos/wilson-dam.jpg",
    fallbackImage:
      "/tourism-photos/bhandardara-lake.jpg",
  },
];

export const TOURISM_CATEGORIES = RAW_TOURISM_CATEGORIES.map((category) => ({
  ...category,
  image: resolveTourismImage(category.image, category.fallbackImage),
  fallbackImage: resolveTourismImage(category.fallbackImage),
}));

const RAW_DESTINATIONS = [
  // 1. Historical Places
  {
    slug: "ahilyanagar-fort-bhuikot-fort",
    name: "Ahilyanagar Fort / Bhuikot Fort",
    category: "Historical Places",
    subCategory: "Land Fort",
    location: "Ahilyanagar",
    rating: 4.4,
    reviewCountDisplay: "~2.5K reviews",
    shortDescription:
      "Historic land fort with a surrounding moat and 24 bastions where freedom fighters including Jawaharlal Nehru and Sardar Vallabhbhai Patel were imprisoned.",
    description:
      "Ahilyanagar Fort (Bhuikot Fort) is a historic land fort enclosed by a moat and ringed by 24 bastions.",
    historicalSignificance:
      "Associated with regional history and the Indian independence movement; freedom fighters including Jawaharlal Nehru and Sardar Vallabhbhai Patel were imprisoned here.",
    visitingHours: "Check local access permissions",
    entryFee: "Not specified",
    activities: ["Heritage landmark sightseeing (where permitted)"],
    safetyAndTravelNotes: [
      "Some areas may have restricted access because of military use.",
      "Photography restrictions must be respected.",
    ],
    image: "/tourism-photos/fort-main-gate.jpg",
    featured: true,
    coordinates: { lat: 19.0948, lng: 74.7555 },
    googleMapsQuery: "Ahilyanagar Fort Bhuikot Fort",
  },
  {
    slug: "cavalry-tank-museum",
    name: "Cavalry Tank Museum",
    category: "Historical Places",
    subCategory: "Museum",
    location: "Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~2.3K reviews",
    shortDescription:
      "Established in 1994; displays historical armoured vehicles and tanks. Open Tuesday to Sunday, approx. 9 AM to 5 PM.",
    description:
      "Established in 1994, the Cavalry Tank Museum showcases historical armoured vehicles and tanks.",
    historicalSignificance: "Preserves armoured vehicle history since its establishment in 1994.",
    visitingHours: "Tuesday to Sunday, approx. 9:00 AM to 5:00 PM",
    entryFee: "Check museum ticket counter",
    activities: ["Viewing historical armoured vehicles and tanks"],
    safetyAndTravelNotes: ["Follow museum visitor guidelines and exhibit boundaries."],
    image:
      "/tourism-photos/cavalry-tank-museum.jpg",
    featured: false,
    coordinates: { lat: 19.0719, lng: 74.7492 },
    googleMapsQuery: "Cavalry Tank Museum Ahilyanagar",
  },
  {
    slug: "harishchandragad-fort",
    name: "Harishchandragad Fort",
    category: "Historical Places",
    subCategory: "Hill Fort",
    location: "Akole Taluka, Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~5.5K reviews",
    shortDescription:
      "Historic Sahyadri hill fort known for ancient temples, caves and Konkan Kada.",
    description: "Harishchandragad Fort is a prominent hill fort in the Sahyadri range.",
    historicalSignificance:
      "Ancient hill fort featuring historic temples, caves and cliffside fortifications.",
    visitingHours: "Daylight hours",
    entryFee: "None reported",
    activities: ["Fort and cave exploration", "Scenic cliff viewpoints"],
    safetyAndTravelNotes: [
      "Stay away from steep cliff edges and avoid solo night treks.",
    ],
    image: "/tourism-photos/harishchandragad-view.jpg",
    featured: false,
    coordinates: { lat: 19.3879, lng: 73.7768 },
    googleMapsQuery: "Harishchandragad Fort Maharashtra",
  },
  {
    slug: "ratangad-fort",
    name: "Ratangad Fort",
    category: "Historical Places",
    subCategory: "Hill Fort",
    location: "Ratanwadi, Akole Taluka, Ahilyanagar",
    rating: 4.8,
    reviewCountDisplay: "~924 reviews",
    shortDescription: "Historic Sahyadri hill fort rising to approx. 4,250 feet.",
    description: "Ratangad Fort is a historic mountain fort in Ahilyanagar district.",
    historicalSignificance: "Longstanding Sahyadri fort with traditional stone fortifications.",
    visitingHours: "Daylight hours",
    entryFee: "None reported",
    activities: ["Fort trail walk", "Mountain views"],
    safetyAndTravelNotes: ["Wear sturdy footwear and carry sufficient water."],
    image:
      "/tourism-photos/ratangad-from-ratanwadi.jpg",
    featured: false,
    coordinates: { lat: 19.5, lng: 73.69 },
    googleMapsQuery: "Ratangad Fort Ratanwadi Maharashtra",
  },
  {
    slug: "salabat-khans-tomb-chand-bibi-mahal",
    name: "Salabat Khan's Tomb / Chand Bibi Mahal",
    category: "Historical Places",
    subCategory: "Monument",
    location: "Shah Dongar Hill, Near Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription:
      "Three-storey octagonal stone monument on a hilltop; approx. visiting hours 8 AM to 6 PM.",
    description:
      "Salabat Khan's Tomb (Chand Bibi Mahal) is a three-storey octagonal stone monument situated on a hilltop.",
    historicalSignificance:
      "Notable octagonal stone architecture on a hilltop near Ahilyanagar.",
    visitingHours: "Approx. 8:00 AM to 6:00 PM",
    entryFee: "Check on site",
    activities: ["Architectural viewing", "Hilltop vistas"],
    safetyAndTravelNotes: ["Watch your step on stone stairs and uneven ground."],
    image: "/tourism-photos/salabat-khan-tomb-2.jpg",
    featured: true,
    coordinates: { lat: 19.0934, lng: 74.8401 },
    googleMapsQuery: "Chand Bibi Mahal Salabat Khan Tomb Ahilyanagar",
  },
  {
    slug: "farah-bagh",
    name: "Farah Bagh",
    category: "Historical Places",
    subCategory: "Palace & Garden",
    location: "Ahilyanagar",
    rating: 4.1,
    reviewCountDisplay: "~526 reviews",
    shortDescription:
      "Historical Nizam Shahi palace and garden known for its octagonal architecture.",
    description:
      "Farah Bagh is a historical Nizam Shahi palace and garden featuring octagonal architecture.",
    historicalSignificance: "Nizam Shahi era palace complex and garden layout.",
    visitingHours: "Check local timings",
    entryFee: "Not specified",
    activities: ["Heritage garden walk", "Architectural observation"],
    safetyAndTravelNotes: ["Respect monument structures and garden premises."],
    image: "/tourism-photos/faria-bagh-palace.jpg",
    featured: false,
    coordinates: { lat: 19.0683, lng: 74.7521 },
    googleMapsQuery: "Farah Bagh Ahilyanagar",
  },
  {
    slug: "bagh-rauza",
    name: "Bagh Rauza",
    category: "Historical Places",
    subCategory: "Historical Tomb",
    location: "Near Sina River, Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription:
      "Historical tomb of Ahmed Nizam Shah located near the Sina River.",
    description:
      "Bagh Rauza is the historical tomb of Ahmed Nizam Shah near the Sina River.",
    historicalSignificance: "Tomb of Ahmed Nizam Shah from the Nizam Shahi period.",
    visitingHours: "Daytime hours",
    entryFee: "Not specified",
    activities: ["Historical site visit"],
    safetyAndTravelNotes: ["Keep safe distance from the riverbank."],
    image:
      "/tourism-photos/bagh-rauza.jpg",
    featured: false,
    coordinates: { lat: 19.101, lng: 74.7279 },
    googleMapsQuery: "Bagh Rauza Sina River Ahilyanagar",
  },
  {
    slug: "damdi-masjid",
    name: "Damdi Masjid",
    category: "Historical Places",
    subCategory: "Historic Mosque",
    location: "Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription: "Historical mosque landmark in Ahilyanagar.",
    description: "Damdi Masjid is a historical mosque in Ahilyanagar.",
    historicalSignificance: "Historic architecture in Ahilyanagar.",
    visitingHours: "Check local visiting hours",
    entryFee: "Not specified",
    activities: ["Heritage architecture visit"],
    safetyAndTravelNotes: ["Dress modestly and maintain quiet conduct."],
    image: "/tourism-photos/damdi-masjid.jpg",
    featured: false,
    coordinates: { lat: 19.1037, lng: 74.7603 },
    googleMapsQuery: "Damdi Masjid Ahilyanagar",
  },
  {
    slug: "delhi-gate",
    name: "Delhi Gate",
    category: "Historical Places",
    subCategory: "Historic Gate",
    location: "Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription: "Historical city gate landmark in Ahilyanagar.",
    description: "Delhi Gate is a historical gateway landmark in Ahilyanagar.",
    historicalSignificance: "Historic urban gateway in Ahilyanagar.",
    visitingHours: "Open / daytime viewing",
    entryFee: "None",
    activities: ["Street and heritage landmark viewing"],
    safetyAndTravelNotes: ["Be mindful of surrounding city traffic."],
    image:
      "/tourism-photos/fort-inside-gate.jpg",
    featured: false,
    coordinates: { lat: 19.0969, lng: 74.7319 },
    googleMapsQuery: "Delhi Gate Ahilyanagar",
  },
  {
    slug: "historical-museum-research-centre",
    name: "Historical Museum & Research Centre",
    category: "Historical Places",
    subCategory: "Museum",
    location: "Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription:
      "Established in 1960; displays historical manuscripts, coins, weapons and sculptures. Approx. 10 AM to 5 PM; closed on Thursday.",
    description:
      "Established in 1960, the Historical Museum & Research Centre houses historical manuscripts, coins, weapons and sculptures.",
    historicalSignificance:
      "Preserves regional manuscripts, numismatics, weaponry and sculptures since 1960.",
    visitingHours: "Approx. 10:00 AM to 5:00 PM (Closed on Thursday)",
    entryFee: "Check museum counter",
    activities: ["Viewing manuscripts, coins, weapons and sculptures"],
    safetyAndTravelNotes: ["Follow museum handling and photography rules."],
    image: "/tourism-photos/farah-bagh-view.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Historical Museum Research Centre Ahilyanagar",
  },
  {
    slug: "amruteshwar-temple-historical",
    name: "Amruteshwar Temple",
    category: "Historical Places",
    subCategory: "Heritage Temple",
    location: "Ratanwadi, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~1.9K reviews",
    shortDescription:
      "Historic stone temple in Ratanwadi known for traditional carving and heritage.",
    description:
      "Amruteshwar Temple at Ratanwadi is a historic temple in Ahilyanagar district.",
    historicalSignificance:
      "Traditional stone temple heritage in the Sahyadri foothills.",
    visitingHours: "Daytime temple hours",
    entryFee: "Free entry",
    activities: ["Temple visit and heritage stone carving viewing"],
    safetyAndTravelNotes: [
      "Follow temple etiquette and check monsoon path conditions.",
    ],
    image: "/tourism-photos/amruteshwar-ratanwadi.jpg",
    featured: false,
    coordinates: { lat: 19.5177, lng: 73.723 },
    googleMapsQuery: "Amruteshwar Temple Ratanwadi Maharashtra",
  },
  {
    slug: "parner-shiva-temples",
    name: "Parner Shiva Temples",
    category: "Historical Places",
    subCategory: "Heritage Temples",
    location: "Parner Taluka, Ahilyanagar District",
    rating: null,
    reviewCountDisplay: "",
    shortDescription:
      "Historic Shiva temples located in Parner taluka of Ahilyanagar district.",
    description: "Parner Shiva Temples represent historic temple heritage in Parner taluka.",
    historicalSignificance: "Historic temple landmarks in Parner.",
    visitingHours: "Check local temple timings",
    entryFee: "Free entry",
    activities: ["Temple visit"],
    safetyAndTravelNotes: ["Observe temple customs and local timings."],
    image:
      "/tourism-photos/amruteshwar-details.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Parner Shiva Temples Maharashtra",
  },

  // 2. Famous Temples - Ahilyanagar City
  {
    slug: "shri-vishal-ganpati-mandir",
    name: "Shri Vishal Ganpati Mandir",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar City",
    location: "Ahilyanagar City",
    rating: 4.7,
    reviewCountDisplay: "~4.5K reviews",
    shortDescription: "Prominent temple in Ahilyanagar city; approx. timings 9 AM to 9 PM.",
    description: "Shri Vishal Ganpati Mandir is a well-known temple in Ahilyanagar city.",
    historicalSignificance: "Major spiritual landmark in Ahilyanagar city.",
    visitingHours: "Approx. 9:00 AM to 9:00 PM",
    entryFee: "Free darshan",
    activities: ["Darshan", "Festival visits"],
    safetyAndTravelNotes: [
      "Expect larger crowds during festivals and follow queue guidance.",
    ],
    image: "/tourism-photos/vishal-ganpati-mandir.jpg",
    featured: true,
    coordinates: { lat: 19.0952, lng: 74.7385 },
    googleMapsQuery: "Shri Vishal Ganpati Mandir Ahilyanagar",
  },
  {
    slug: "shri-datta-devasthan-trust-vedantnagar",
    name: "Shri Datta Devasthan Trust, Vedantnagar",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar City",
    location: "Vedantnagar, Ahilyanagar City",
    rating: 4.8,
    reviewCountDisplay: "~894 reviews",
    shortDescription:
      "Known for pink Makrana marble architecture; timings 7 AM to 11:30 AM and 3 PM to 9 PM.",
    description:
      "Shri Datta Devasthan Trust in Vedantnagar is known for its pink Makrana marble architecture.",
    historicalSignificance:
      "Recognized locally for pink Makrana marble craftsmanship.",
    visitingHours: "7:00 AM to 11:30 AM and 3:00 PM to 9:00 PM",
    entryFee: "Free darshan",
    activities: ["Darshan", "Marble architecture viewing"],
    safetyAndTravelNotes: [
      "Observe quiet hours during midday closure between 11:30 AM and 3:00 PM.",
    ],
    image:
      "/tourism-photos/datta-devasthan-marble.jpg",
    featured: true,
    coordinates: null,
    googleMapsQuery: "Shri Datta Devasthan Trust Vedantnagar Ahilyanagar",
  },
  {
    slug: "shukleshwar-mahadev-temple",
    name: "Shukleshwar Mahadev Temple",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar City",
    location: "Ahilyanagar City",
    rating: 4.8,
    reviewCountDisplay: "~98 reviews",
    shortDescription: "City temple dedicated to Mahadev; timings 4 AM to 10 PM.",
    description:
      "Shukleshwar Mahadev Temple is open from early morning until night in Ahilyanagar city.",
    historicalSignificance: "Local Mahadev temple in Ahilyanagar city.",
    visitingHours: "4:00 AM to 10:00 PM",
    entryFee: "Free darshan",
    activities: ["Morning and evening darshan"],
    safetyAndTravelNotes: ["Follow temple premises and crowd rules."],
    image: "/tourism-photos/mahadev-stone-temple.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Shukleshwar Mahadev Temple Ahilyanagar",
  },
  {
    slug: "siddheshwar-temple",
    name: "Siddheshwar Temple",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar City",
    location: "Ahilyanagar City",
    rating: 4.7,
    reviewCountDisplay: "~90 reviews",
    shortDescription: "Temple in Ahilyanagar city; rating 4.7 with approx. 90 reviews.",
    description: "Siddheshwar Temple is a temple landmark in Ahilyanagar city.",
    historicalSignificance: "Local spiritual site in Ahilyanagar city.",
    visitingHours: "Check temple timings",
    entryFee: "Free darshan",
    activities: ["Darshan and prayer"],
    safetyAndTravelNotes: ["Maintain peaceful temple decorum."],
    image:
      "/tourism-photos/shani-navagraha.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Siddheshwar Temple Ahilyanagar",
  },
  {
    slug: "iskcon-ahilyanagar",
    name: "ISKCON Ahilyanagar",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar City",
    location: "Ahilyanagar City",
    rating: 4.6,
    reviewCountDisplay: "~420 reviews",
    shortDescription:
      "ISKCON temple in Ahilyanagar; timings 4:30 AM to 1 PM and 4:30 PM to 8:30 PM.",
    description:
      "ISKCON Ahilyanagar welcomes visitors across morning and evening sessions.",
    historicalSignificance: "Vaishnava temple and cultural center in Ahilyanagar.",
    visitingHours: "4:30 AM to 1:00 PM and 4:30 PM to 8:30 PM",
    entryFee: "Free darshan",
    activities: ["Darshan", "Aarti and devotional sessions"],
    safetyAndTravelNotes: ["Follow temple dress and conduct guidelines."],
    image: "/tourism-photos/iskcon-temple-india.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "ISKCON Ahilyanagar",
  },
  {
    slug: "tulja-bhavani-mandir-burhanagar",
    name: "Tulja Bhavani Mandir, Burhanagar",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar City",
    location: "Burhanagar, Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~362 reviews",
    shortDescription:
      "Tulja Bhavani Mandir at Burhanagar; timings 7 AM to 9 PM.",
    description: "Tulja Bhavani Mandir in Burhanagar operates from 7:00 AM to 9:00 PM.",
    historicalSignificance: "Local shrine at Burhanagar.",
    visitingHours: "7:00 AM to 9:00 PM",
    entryFee: "Free darshan",
    activities: ["Darshan"],
    safetyAndTravelNotes: ["Follow temple queue instructions during peak hours."],
    image:
      "/tourism-photos/devi-temple-maharashtra.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Tulja Bhavani Mandir Burhanagar Ahilyanagar",
  },

  // 2. Famous Temples - Ahilyanagar District
  {
    slug: "shani-shingnapur-temple",
    name: "Shani Shingnapur Temple",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar District",
    location: "Shani Shingnapur, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~49.6K reviews",
    shortDescription:
      "Major pilgrimage temple in Ahilyanagar district; timings 4 AM to 10:30 PM.",
    description:
      "Shani Shingnapur Temple is a widely visited shrine in Ahilyanagar district.",
    historicalSignificance: "Prominent pilgrimage temple in the district.",
    visitingHours: "4:00 AM to 10:30 PM",
    entryFee: "Free darshan",
    activities: ["Darshan", "Pilgrimage visit"],
    safetyAndTravelNotes: ["Plan ahead for heavy weekend and festival crowds."],
    image: "/tourism-photos/shani-shingnapur.jpg",
    featured: false,
    coordinates: { lat: 19.4, lng: 74.8167 },
    googleMapsQuery: "Shani Shingnapur Temple Maharashtra",
  },
  {
    slug: "amruteshwar-temple-ratanwadi",
    name: "Amruteshwar Temple, Ratanwadi",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar District",
    location: "Ratanwadi, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~1.9K reviews",
    shortDescription:
      "Temple in Ratanwadi near Bhandardara/Sahyadris; rating 4.7 with approx. 1.9K reviews.",
    description:
      "Amruteshwar Temple in Ratanwadi is set in the upper Pravara / Sahyadri region.",
    historicalSignificance: "Historic temple site in Ratanwadi.",
    visitingHours: "Daytime temple hours",
    entryFee: "Free darshan",
    activities: ["Darshan", "Heritage temple visit"],
    safetyAndTravelNotes: ["Check road and weather conditions during heavy monsoon rain."],
    image:
      "/tourism-photos/amruteshwar-ratanwadi.jpg",
    featured: false,
    coordinates: { lat: 19.5177, lng: 73.723 },
    googleMapsQuery: "Amruteshwar Temple Ratanwadi",
  },
  {
    slug: "mohata-devi-temple-pathardi",
    name: "Mohata Devi Temple, Pathardi",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar District",
    location: "Pathardi, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~11.5K reviews",
    shortDescription:
      "Temple in Pathardi; rating 4.7 with approx. 11.5K reviews; timings 5 AM to 10 PM.",
    description:
      "Mohata Devi Temple in Pathardi welcomes devotees from 5:00 AM to 10:00 PM.",
    historicalSignificance: "Well-known temple in Pathardi taluka.",
    visitingHours: "5:00 AM to 10:00 PM",
    entryFee: "Free darshan",
    activities: ["Darshan"],
    safetyAndTravelNotes: ["Follow temple safety guidelines during busy days."],
    image: "/tourism-photos/mohata-devi-temple.jpg",
    featured: false,
    coordinates: { lat: 19.1242, lng: 75.2239 },
    googleMapsQuery: "Mohata Devi Temple Pathardi Maharashtra",
  },
  {
    slug: "vriddheshwar-temple-ghatshiras",
    name: "Vriddheshwar Temple, Ghatshiras",
    category: "Famous Temples",
    subCategory: "Temple in Ahilyanagar District",
    location: "Ghatshiras, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~842 reviews",
    shortDescription:
      "Temple at Ghatshiras in Ahilyanagar district; rating 4.7 with approx. 842 reviews.",
    description:
      "Vriddheshwar Temple at Ghatshiras is a notable temple destination in Ahilyanagar district.",
    historicalSignificance: "Temple landmark at Ghatshiras.",
    visitingHours: "Check local temple hours",
    entryFee: "Free darshan",
    activities: ["Darshan and temple visit"],
    safetyAndTravelNotes: ["Respect local temple customs and timings."],
    image:
      "/tourism-photos/amruteshwar-details.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Vriddheshwar Temple Ghatshiras Maharashtra",
  },

  // 3. Gardens & Parks
  {
    slug: "ganga-udyan",
    name: "Ganga Udyan",
    category: "Gardens & Parks",
    subCategory: "Park & Garden",
    location: "Ahilyanagar",
    rating: 4.1,
    reviewCountDisplay: "~1.7K reviews",
    shortDescription:
      "7.9-acre park; rating 4.1 with approx. 1.7K reviews; entry fee approx. ₹10 for adults and ₹5 for children.",
    description:
      "Ganga Udyan spans approximately 7.9 acres with walking paths and green spaces.",
    historicalSignificance: "Public garden in Ahilyanagar.",
    visitingHours: "Check garden hours",
    entryFee: "Approx. ₹10 for adults and ₹5 for children",
    activities: ["Walking", "Relaxation in 7.9-acre green grounds"],
    safetyAndTravelNotes: ["Keep park grounds clean and follow garden rules."],
    image: "/tourism-photos/garden-ganga-udyan.jpg",
    featured: false,
    coordinates: { lat: 19.117, lng: 74.733 },
    googleMapsQuery: "Ganga Udyan Ahilyanagar",
  },
  {
    slug: "siddhi-baag",
    name: "Siddhi Baag",
    category: "Gardens & Parks",
    subCategory: "Garden",
    location: "Ahilyanagar",
    rating: 3.7,
    reviewCountDisplay: "~1.5K reviews",
    shortDescription: "Garden in Ahilyanagar; rating 3.7 with approx. 1.5K reviews.",
    description: "Siddhi Baag is a garden destination in Ahilyanagar.",
    historicalSignificance: "Local garden space in Ahilyanagar.",
    visitingHours: "Check local timings",
    entryFee: "Not specified",
    activities: ["Leisure stroll"],
    safetyAndTravelNotes: ["Follow garden guidelines."],
    image:
      "/tourism-photos/garden-siddhi-baag.jpg",
    featured: false,
    coordinates: { lat: 19.095, lng: 74.743 },
    googleMapsQuery: "Siddhi Baag Ahilyanagar",
  },
  {
    slug: "shambho-garden",
    name: "Shambho Garden",
    category: "Gardens & Parks",
    subCategory: "Garden",
    location: "Ahilyanagar",
    rating: 4.3,
    reviewCountDisplay: "~93 reviews",
    shortDescription:
      "Garden in Ahilyanagar; rating 4.3 with approx. 93 reviews; timings 10 AM to 8 PM.",
    description: "Shambho Garden operates from 10:00 AM to 8:00 PM.",
    historicalSignificance: "Local garden space in Ahilyanagar.",
    visitingHours: "10:00 AM to 8:00 PM",
    entryFee: "Not specified",
    activities: ["Family garden visit"],
    safetyAndTravelNotes: ["Observe garden closing time at 8:00 PM."],
    image: "/tourism-photos/garden-existing-1.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Shambho Garden Ahilyanagar",
  },
  {
    slug: "shilpa-garden",
    name: "Shilpa Garden",
    category: "Gardens & Parks",
    subCategory: "Garden",
    location: "Ahilyanagar",
    rating: 4.1,
    reviewCountDisplay: "~586 reviews",
    shortDescription: "Garden in Ahilyanagar; rating 4.1 with approx. 586 reviews.",
    description: "Shilpa Garden is a park/garden in Ahilyanagar.",
    historicalSignificance: "Local garden in Ahilyanagar.",
    visitingHours: "Check local timings",
    entryFee: "Not specified",
    activities: ["Leisure walk"],
    safetyAndTravelNotes: ["Follow garden rules."],
    image:
      "/tourism-photos/garden-shilpa.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Shilpa Garden Ahilyanagar",
  },
  {
    slug: "mahalaxmi-garden",
    name: "MahaLaxmi Garden",
    category: "Gardens & Parks",
    subCategory: "Garden",
    location: "Ahilyanagar",
    rating: 3.9,
    reviewCountDisplay: "~755 reviews",
    shortDescription:
      "Garden in Ahilyanagar; rating 3.9 with approx. 755 reviews; timings 5 AM to 8 PM.",
    description: "MahaLaxmi Garden is open from 5:00 AM to 8:00 PM.",
    historicalSignificance: "Local morning and evening garden space.",
    visitingHours: "5:00 AM to 8:00 PM",
    entryFee: "Not specified",
    activities: ["Morning walk", "Evening relaxation"],
    safetyAndTravelNotes: ["Follow garden timings and cleanliness rules."],
    image: "/tourism-photos/garden-existing-2.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "MahaLaxmi Garden Ahilyanagar",
  },
  {
    slug: "saiban-krushi-paryatan-kendra-nimblak",
    name: "Saiban Krushi Paryatan Kendra, Nimblak",
    category: "Gardens & Parks",
    subCategory: "Krushi Paryatan Kendra",
    location: "Nimblak, Ahilyanagar",
    rating: 3.9,
    reviewCountDisplay: "~899 reviews",
    shortDescription:
      "Nimblak; rating 3.9 with approx. 899 reviews; boating, puppet shows and adventure activities; timings approx. 9 AM to 6 PM.",
    description:
      "Saiban Krushi Paryatan Kendra at Nimblak offers boating, puppet shows and adventure activities.",
    historicalSignificance: "Krushi paryatan center at Nimblak.",
    visitingHours: "Approx. 9:00 AM to 6:00 PM",
    entryFee: "Check activity rates on site",
    activities: ["Boating", "Puppet shows", "Adventure activities"],
    safetyAndTravelNotes: [
      "Wear safety gear for boating and adventure activities.",
    ],
    image:
      "/tourism-photos/saiban-nakshatra-van.jpg",
    featured: false,
    coordinates: { lat: 19.145, lng: 74.69 },
    googleMapsQuery: "Saiban Krushi Paryatan Kendra Nimblak",
  },
  {
    slug: "farah-bagh-garden",
    name: "Farah Bagh",
    category: "Gardens & Parks",
    subCategory: "Heritage Garden",
    location: "Ahilyanagar",
    rating: 4.1,
    reviewCountDisplay: "~526 reviews",
    shortDescription:
      "Historic garden and palace grounds in Ahilyanagar; rating 4.1 with approx. 526 reviews.",
    description:
      "Farah Bagh combines historic Nizam Shahi architecture with garden grounds.",
    historicalSignificance: "Nizam Shahi palace garden complex.",
    visitingHours: "Check local timings",
    entryFee: "Not specified",
    activities: ["Garden walk", "Heritage sightseeing"],
    safetyAndTravelNotes: ["Respect garden and monument surroundings."],
    image: "/tourism-photos/farah-bagh.jpg",
    featured: false,
    coordinates: { lat: 19.0683, lng: 74.7521 },
    googleMapsQuery: "Farah Bagh Ahilyanagar",
  },
  {
    slug: "dnyaneshwar-mandir-garden-newasa",
    name: "Dnyaneshwar Mandir Garden, Newasa",
    category: "Gardens & Parks",
    subCategory: "Temple Garden",
    location: "Newasa, Ahilyanagar District",
    rating: 4.5,
    reviewCountDisplay: "~51 reviews",
    shortDescription:
      "Garden at Newasa; rating 4.5 with approx. 51 reviews.",
    description: "Dnyaneshwar Mandir Garden is located in Newasa, Ahilyanagar district.",
    historicalSignificance: "Garden space associated with Newasa.",
    visitingHours: "Check local timings",
    entryFee: "Not specified",
    activities: ["Quiet garden walk"],
    safetyAndTravelNotes: ["Maintain peaceful surroundings."],
    image:
      "/tourism-photos/meherabad.jpg",
    featured: false,
    coordinates: { lat: 19.528, lng: 74.925 },
    googleMapsQuery: "Dnyaneshwar Mandir Garden Newasa",
  },

  // 4. Trekking Places
  {
    slug: "kalsubai-peak",
    name: "Kalsubai Peak",
    category: "Trekking Places",
    subCategory: "Mountain Peak Trek",
    location: "Base village: Bari, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~4.8K reviews",
    shortDescription:
      "Height approx. 5,400 feet; base village Bari; recommended season October to March.",
    description:
      "Kalsubai Peak rises to approximately 5,400 feet with Bari as its base village.",
    historicalSignificance: "Highest mountain peak in Maharashtra.",
    visitingHours: "Daylight trek recommended",
    entryFee: "Check local rules",
    activities: ["Summit trekking from Bari"],
    recommendedSeason: "October to March",
    baseVillage: "Bari",
    height: "Approx. 5,400 feet",
    safetyAndTravelNotes: [
      "Recommended season: October to March.",
      "Carry water, sturdy shoes and a flashlight; avoid hazardous weather.",
    ],
    image: "/tourism-photos/kalsubai.jpg",
    featured: false,
    coordinates: { lat: 19.6012, lng: 73.7091 },
    googleMapsQuery: "Kalsubai Peak Bari Maharashtra",
  },
  {
    slug: "harishchandragad",
    name: "Harishchandragad",
    category: "Trekking Places",
    subCategory: "Fort & Cliff Trek",
    location: "Akole Taluka, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~5.5K reviews",
    shortDescription:
      "Height approx. 4,672 feet; famous for Konkan Kada, ancient temples and caves.",
    description:
      "Harishchandragad stands at approximately 4,672 feet and is known for Konkan Kada, ancient temples and caves.",
    historicalSignificance: "Historic Sahyadri fort, temples and caves.",
    visitingHours: "Daylight hours",
    entryFee: "None reported",
    activities: ["Trekking", "Konkan Kada viewpoint", "Temple and cave visits"],
    height: "Approx. 4,672 feet",
    safetyAndTravelNotes: [
      "Stay well back from the steep Konkan Kada cliff edge.",
      "Check weather and trail conditions before starting.",
    ],
    image:
      "/tourism-photos/harishchandragad.jpg",
    featured: false,
    coordinates: { lat: 19.3879, lng: 73.7768 },
    googleMapsQuery: "Harishchandragad Konkan Kada Maharashtra",
  },
  {
    slug: "sandhan-valley",
    name: "Sandhan Valley",
    category: "Trekking Places",
    subCategory: "Valley & Canyon Trek",
    location: "Samrad, Ahilyanagar District",
    rating: 4.8,
    reviewCountDisplay: "~136 reviews",
    shortDescription:
      "Samrad; height approx. 4,255 feet; recommended season September to May.",
    description:
      "Sandhan Valley near Samrad reaches approximately 4,255 feet and is best visited from September to May.",
    historicalSignificance: "Notable valley trek near Samrad.",
    visitingHours: "Daylight hours",
    entryFee: "Check local rules",
    activities: ["Valley trek"],
    recommendedSeason: "September to May",
    height: "Approx. 4,255 feet",
    safetyAndTravelNotes: [
      "Recommended season: September to May.",
      "Observe water-level and trekking safety precautions inside narrow gorge sections.",
    ],
    image: "/tourism-photos/sandhan-valley.jpg",
    featured: false,
    coordinates: { lat: 19.5188, lng: 73.6866 },
    googleMapsQuery: "Sandhan Valley Samrad Maharashtra",
  },
  {
    slug: "ratangad-fort-trek",
    name: "Ratangad Fort",
    category: "Trekking Places",
    subCategory: "Fort Trek",
    location: "Ratanwadi, Ahilyanagar District",
    rating: 4.8,
    reviewCountDisplay: "~924 reviews",
    shortDescription: "Height approx. 4,250 feet; rating 4.8 with approx. 924 reviews.",
    description:
      "Ratangad Fort reaches approximately 4,250 feet in the Sahyadri range.",
    historicalSignificance: "Historic hill fort in Ahilyanagar district.",
    visitingHours: "Daylight hours",
    entryFee: "None reported",
    activities: ["Fort trekking"],
    height: "Approx. 4,250 feet",
    safetyAndTravelNotes: [
      "Watch footing on rocky ascents and carry sufficient drinking water.",
    ],
    image:
      "/tourism-photos/ratangad-nedhe.jpg",
    featured: false,
    coordinates: { lat: 19.5, lng: 73.69 },
    googleMapsQuery: "Ratangad Fort Maharashtra",
  },
  {
    slug: "alang-fort",
    name: "Alang Fort",
    category: "Trekking Places",
    subCategory: "Technical Fort Trek",
    location: "Kalsubai Range, Ahilyanagar District",
    rating: 4.8,
    reviewCountDisplay: "~311 reviews",
    shortDescription:
      "Known for challenging trekking and technical rappelling; rating 4.8 with approx. 311 reviews.",
    description:
      "Alang Fort is known for challenging trekking and technical rappelling.",
    historicalSignificance: "Fort in the Alang-Madan-Kulang range.",
    visitingHours: "Daylight hours",
    entryFee: "Check local rules",
    activities: ["Challenging trek", "Technical rappelling"],
    safetyAndTravelNotes: [
      "Requires technical climbing/rappelling preparation and experienced guidance.",
    ],
    image: "/tourism-photos/kalbhairav-pinnacle.jpg",
    featured: false,
    coordinates: { lat: 19.5827, lng: 73.6612 },
    googleMapsQuery: "Alang Fort Maharashtra",
  },
  {
    slug: "gavali-wada-waterfall",
    name: "Gavali Wada Waterfall",
    category: "Trekking Places",
    subCategory: "Waterfall",
    location: "Vilad, Ahilyanagar District",
    rating: 4.4,
    reviewCountDisplay: "~216 reviews",
    shortDescription:
      "Waterfall at Vilad; rating 4.4 with approx. 216 reviews.",
    description: "Gavali Wada Waterfall is located at Vilad in Ahilyanagar district.",
    historicalSignificance: "Waterfall spot at Vilad.",
    visitingHours: "Daylight hours",
    entryFee: "Not specified",
    activities: ["Waterfall visit and short walk"],
    safetyAndTravelNotes: [
      "Avoid slippery rocks, strong currents and deep water pools.",
    ],
    image:
      "/tourism-photos/waterfall-sahyadri.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Gavali Wada Waterfall Vilad Maharashtra",
  },

  // 5. Photography Locations - Tourist Spots
  {
    slug: "photo-ahilyanagar-fort",
    name: "Ahilyanagar Fort",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Ahilyanagar",
    rating: 4.4,
    reviewCountDisplay: "~2.5K reviews",
    shortDescription:
      "Historic fort landmark; rating 4.4 with approx. 2.5K reviews. Observe photography restrictions.",
    description:
      "Ahilyanagar Fort is a historic landmark where visitors must follow local access and camera rules.",
    historicalSignificance: "Historic land fort in Ahilyanagar.",
    visitingHours: "Check local access permissions",
    entryFee: "Not specified",
    activities: ["Exterior heritage photography where permitted"],
    safetyAndTravelNotes: [
      "Photography restrictions and military-use access rules must be respected.",
    ],
    image: "/tourism-photos/fort-inside-gate.jpg",
    featured: false,
    coordinates: { lat: 19.0948, lng: 74.7555 },
    googleMapsQuery: "Ahilyanagar Fort",
  },
  {
    slug: "photo-salabat-khan-ii-tomb",
    name: "Salabat Khan II Tomb",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Shah Dongar Hill, Near Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription:
      "Hilltop octagonal stone monument; approx. visiting hours 8 AM to 6 PM.",
    description:
      "Salabat Khan II Tomb (Chand Bibi Mahal) offers hilltop stone architecture views.",
    historicalSignificance: "Hilltop octagonal stone monument near Ahilyanagar.",
    visitingHours: "Approx. 8:00 AM to 6:00 PM",
    entryFee: "Check on site",
    activities: ["Architectural and hilltop photography"],
    safetyAndTravelNotes: ["Watch footing on stone steps and slopes."],
    image:
      "/tourism-photos/chand-bibi-mahal.jpg",
    featured: false,
    coordinates: { lat: 19.0934, lng: 74.8401 },
    googleMapsQuery: "Salabat Khan Tomb Ahilyanagar",
  },
  {
    slug: "photo-farah-bagh",
    name: "Farah Bagh",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Ahilyanagar",
    rating: 4.1,
    reviewCountDisplay: "~526 reviews",
    shortDescription:
      "Historical Nizam Shahi palace and garden; rating 4.1 with approx. 526 reviews.",
    description:
      "Farah Bagh features octagonal Nizam Shahi architecture surrounded by garden grounds.",
    historicalSignificance: "Nizam Shahi palace and garden.",
    visitingHours: "Check local timings",
    entryFee: "Not specified",
    activities: ["Garden and architecture photography"],
    safetyAndTravelNotes: ["Follow monument and garden rules."],
    image: "/tourism-photos/farah-bagh.jpg",
    featured: false,
    coordinates: { lat: 19.0683, lng: 74.7521 },
    googleMapsQuery: "Farah Bagh Ahilyanagar",
  },
  {
    slug: "photo-cavalry-tank-museum",
    name: "Cavalry Tank Museum",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~2.3K reviews",
    shortDescription:
      "Established in 1994; rating 4.7 with approx. 2.3K reviews; Tuesday to Sunday, approx. 9 AM to 5 PM.",
    description:
      "Cavalry Tank Museum displays historical armoured vehicles and tanks.",
    historicalSignificance: "Museum established in 1994.",
    visitingHours: "Tuesday to Sunday, approx. 9:00 AM to 5:00 PM",
    entryFee: "Check museum counter",
    activities: ["Museum exhibit photography where permitted"],
    safetyAndTravelNotes: ["Follow museum visitor and camera regulations."],
    image:
      "/tourism-photos/cavalry-rolls-royce.jpg",
    featured: false,
    coordinates: { lat: 19.0719, lng: 74.7492 },
    googleMapsQuery: "Cavalry Tank Museum Ahilyanagar",
  },
  {
    slug: "photo-meherabad",
    name: "Meherabad",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Near Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription: "Scenic landmark near Ahilyanagar.",
    description: "Meherabad is a quiet landmark near Ahilyanagar.",
    historicalSignificance: "Regional landmark near Ahilyanagar.",
    visitingHours: "Daytime hours",
    entryFee: "Not specified",
    activities: ["Calm landscape photography"],
    safetyAndTravelNotes: ["Maintain quiet respect for visitors."],
    image: "/tourism-photos/meherabad-tower.jpg",
    featured: false,
    coordinates: { lat: 19.0295, lng: 74.719 },
    googleMapsQuery: "Meherabad Ahilyanagar Maharashtra",
  },
  {
    slug: "photo-shirdi-sai-baba-temple",
    name: "Shirdi Sai Baba Temple",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Shirdi, Ahilyanagar District",
    rating: 4.7,
    reviewCountDisplay: "~82.9K reviews",
    shortDescription:
      "Major pilgrimage destination in Ahilyanagar district; rating 4.7 with approx. 82.9K reviews.",
    description:
      "Shirdi Sai Baba Temple is a prominent pilgrimage site in Ahilyanagar district.",
    historicalSignificance: "Major spiritual center in Shirdi.",
    visitingHours: "Check official temple schedule",
    entryFee: "Free darshan",
    activities: ["Pilgrimage visit and photography where allowed"],
    safetyAndTravelNotes: ["Follow temple premises photography rules."],
    image: "/tourism-photos/shirdi-samadhi.jpg",
    featured: false,
    coordinates: { lat: 19.7645, lng: 74.4766 },
    googleMapsQuery: "Shirdi Sai Baba Temple Maharashtra",
  },
  {
    slug: "photo-bhandardara-lake",
    name: "Bhandardara Lake",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Akole Taluka, Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~117 reviews",
    shortDescription: "Lakeside scenery surrounded by hills in Bhandardara.",
    description:
      "Bhandardara Lake offers wide water reflections framed by Sahyadri hills.",
    historicalSignificance: "Scenic reservoir in the Sahyadri hills.",
    visitingHours: "Daylight hours",
    entryFee: "Not specified",
    activities: ["Lakeside and landscape photography"],
    safetyAndTravelNotes: ["Stay away from deep water edges."],
    image: "/tourism-photos/bhandardara-lake.jpg",
    featured: false,
    coordinates: { lat: 19.5458, lng: 73.7606 },
    googleMapsQuery: "Bhandardara Lake Maharashtra",
  },
  {
    slug: "photo-randha-falls",
    name: "Randha Falls",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Near Bhandardara, Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription: "Waterfall near Bhandardara in Ahilyanagar district.",
    description: "Randha Falls is a scenic waterfall in Ahilyanagar district.",
    historicalSignificance: "Natural waterfall landmark near Bhandardara.",
    visitingHours: "Daylight hours",
    entryFee: "Not specified",
    activities: ["Waterfall photography"],
    safetyAndTravelNotes: ["Keep safe distance from cliff edges and wet rocks."],
    image:
      "/tourism-photos/randha-falls.jpg",
    featured: false,
    coordinates: { lat: 19.5412, lng: 73.8049 },
    googleMapsQuery: "Randha Falls Maharashtra",
  },
  {
    slug: "photo-harishchandragad",
    name: "Harishchandragad",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Akole Taluka, Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~5.5K reviews",
    shortDescription:
      "Highland fort, caves and Konkan Kada viewpoints for mountain photography.",
    description:
      "Harishchandragad offers cliffside and heritage photography subjects.",
    historicalSignificance: "Historic Sahyadri fort.",
    visitingHours: "Daylight hours",
    entryFee: "None reported",
    activities: ["Mountain and heritage photography"],
    safetyAndTravelNotes: ["Avoid leaning over steep cliffs."],
    image: "/tourism-photos/harishchandragad-top.jpg",
    featured: false,
    coordinates: { lat: 19.3879, lng: 73.7768 },
    googleMapsQuery: "Harishchandragad Maharashtra",
  },
  {
    slug: "photo-sandhan-valley",
    name: "Sandhan Valley",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Samrad, Ahilyanagar",
    rating: 4.8,
    reviewCountDisplay: "~136 reviews",
    shortDescription: "Valley scenery near Samrad; rating 4.8 with approx. 136 reviews.",
    description: "Sandhan Valley near Samrad features valley and rock formations.",
    historicalSignificance: "Valley landmark near Samrad.",
    visitingHours: "Daylight hours",
    entryFee: "Check local rules",
    activities: ["Valley photography"],
    safetyAndTravelNotes: ["Follow water-level and trekking safety precautions."],
    image: "/tourism-photos/sandhan-valley.jpg",
    featured: false,
    coordinates: { lat: 19.5188, lng: 73.6866 },
    googleMapsQuery: "Sandhan Valley Maharashtra",
  },
  {
    slug: "photo-cine-town-sandve",
    name: "A Cine Town near Samarth Agro Tourism",
    category: "Photography Locations",
    subCategory: "Tourist Photography Location",
    isPhotographyService: false,
    location: "Nagar-Jamkhed Road, Sandve, Chichondi Patil",
    rating: null,
    reviewCountDisplay: "",
    shortDescription:
      "Located near Samarth Agro Tourism on Nagar-Jamkhed Road, Sandve, Chichondi Patil.",
    description:
      "Located near Samarth Agro Tourism along Nagar-Jamkhed Road at Sandve, Chichondi Patil.",
    historicalSignificance: "Set and location spot near Samarth Agro Tourism.",
    visitingHours: "Check local timings",
    entryFee: "Check on site",
    activities: ["Location photography", "Group shoots"],
    safetyAndTravelNotes: ["Confirm shoot permissions and timings in advance."],
    image:
      "/tourism-photos/faria-bagh-palace.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Samarth Agro Tourism Sandve Nagar Jamkhed Road",
  },

  // 5. Photography Locations - Service Providers
  {
    slug: "service-hemant-sharma-photography",
    name: "Hemant Sharma Photography",
    category: "Photography Locations",
    subCategory: "Photography Service Provider",
    isPhotographyService: true,
    location: "Ahilyanagar",
    rating: 5.0,
    reviewCountDisplay: "~103 reviews",
    shortDescription:
      "Photography service provider; rating 5.0 with approx. 103 reviews.",
    description:
      "Local photography service provider serving clients in and around Ahilyanagar.",
    historicalSignificance: "",
    visitingHours: "By appointment / inquiry",
    entryFee: "Service rates on inquiry",
    activities: ["Portrait, event and commercial photography services"],
    safetyAndTravelNotes: ["Book directly with the studio for availability and packages."],
    image: "/tourism-photos/kalsubai-peak.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Hemant Sharma Photography Ahilyanagar",
  },
  {
    slug: "service-classic-capture-photography-by-madhuri",
    name: "Classic Capture Photography by Madhuri",
    category: "Photography Locations",
    subCategory: "Photography Service Provider",
    isPhotographyService: true,
    location: "Ahilyanagar",
    rating: 4.9,
    reviewCountDisplay: "~147 reviews",
    shortDescription:
      "Photography service provider; rating 4.9 with approx. 147 reviews; approx. timings 8 AM to 10 PM.",
    description:
      "Photography service provider operating approximately 8:00 AM to 10:00 PM.",
    historicalSignificance: "",
    visitingHours: "Approx. 8:00 AM to 10:00 PM",
    entryFee: "Service rates on inquiry",
    activities: ["Event, portrait and studio photography services"],
    safetyAndTravelNotes: ["Confirm booking slots in advance."],
    image:
      "/tourism-photos/ratangad-entrance.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Classic Capture Photography Ahilyanagar",
  },
  {
    slug: "service-pixl-the-photography-studio",
    name: "PiXL The Photography Studio",
    category: "Photography Locations",
    subCategory: "Photography Service Provider",
    isPhotographyService: true,
    location: "Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription: "Photography studio service provider in Ahilyanagar.",
    description: "Photography studio offering photo services in Ahilyanagar.",
    historicalSignificance: "",
    visitingHours: "Check studio timings",
    entryFee: "Service rates on inquiry",
    activities: ["Studio and event photography services"],
    safetyAndTravelNotes: ["Contact studio directly for hours and bookings."],
    image: "/tourism-photos/farah-bagh-view.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "PiXL The Photography Studio Ahilyanagar",
  },
  {
    slug: "service-elements-studio",
    name: "Elements Studio",
    category: "Photography Locations",
    subCategory: "Photography Service Provider",
    isPhotographyService: true,
    location: "Ahilyanagar",
    rating: 5.0,
    reviewCountDisplay: "~18 reviews",
    shortDescription:
      "Photography studio service provider; rating 5.0 with approx. 18 reviews.",
    description: "Photography studio service provider in Ahilyanagar.",
    historicalSignificance: "",
    visitingHours: "Check studio timings",
    entryFee: "Service rates on inquiry",
    activities: ["Photography studio services"],
    safetyAndTravelNotes: ["Confirm appointments ahead of time."],
    image:
      "/tourism-photos/harishchandragad-view.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Elements Studio Ahilyanagar",
  },

  // 6. Waterparks, Agro Tourism & Resorts
  {
    slug: "anandban-waterpark-hurda-party",
    name: "AnandBan Waterpark & Hurda Party",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Waterpark & Agro Tourism",
    location: "Jamkhed Road, opposite Vishwabharti College, Nimbodi",
    rating: 4.3,
    reviewCountDisplay: "~1,047 reviews",
    shortDescription:
      "Approx. 10 AM to 5 PM; water slides, wave pool, zipline, go-karting, boating, animal cart rides and Hurda.",
    description:
      "AnandBan Waterpark & Hurda Party at Nimbodi features water slides, wave pool, zipline, go-karting, boating, animal cart rides and Hurda experiences.",
    historicalSignificance: "",
    visitingHours: "Approx. 10:00 AM to 5:00 PM",
    entryFee: "Check package rates on site",
    activities: [
      "Water slides",
      "Wave pool",
      "Zipline",
      "Go-karting",
      "Boating",
      "Animal cart rides",
      "Hurda experiences",
    ],
    safetyAndTravelNotes: ["Follow pool, ride and adventure safety rules."],
    image: "/tourism-photos/waterpark-anandban.jpg",
    featured: false,
    coordinates: { lat: 19.0653, lng: 74.7975 },
    googleMapsQuery: "AnandBan Waterpark Nimbodi Jamkhed Road",
  },
  {
    slug: "rainbow-water-world",
    name: "Rainbow Water World",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Waterpark",
    location: "Kalyan Road, Nepti",
    rating: 3.9,
    reviewCountDisplay: "~154 reviews",
    shortDescription:
      "Located at Kalyan Road, Nepti; timings approx. 10 AM to 5 PM.",
    description:
      "Rainbow Water World on Kalyan Road at Nepti offers water recreation during daytime hours.",
    historicalSignificance: "",
    visitingHours: "Approx. 10:00 AM to 5:00 PM",
    entryFee: "Check ticket rates at park",
    activities: ["Water park recreation"],
    safetyAndTravelNotes: ["Follow lifeguards and pool safety instructions."],
    image:
      "/tourism-photos/waterpark-rainbow.jpg",
    featured: false,
    coordinates: { lat: 19.135, lng: 74.745 },
    googleMapsQuery: "Rainbow Water World Kalyan Road Nepti Ahilyanagar",
  },
  {
    slug: "sand-s-water-park-resort",
    name: "S&S Water Park & Resort",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Water Park & Resort",
    location: "Shevgaon Road, Kherda Phata, Pathardi",
    rating: 4.5,
    reviewCountDisplay: "~76 reviews",
    shortDescription:
      "Located at Shevgaon Road, Kherda Phata, Pathardi; timings approx. 10 AM to 10 PM.",
    description:
      "S&S Water Park & Resort at Kherda Phata on Shevgaon Road in Pathardi operates from morning until night.",
    historicalSignificance: "",
    visitingHours: "Approx. 10:00 AM to 10:00 PM",
    entryFee: "Check park and stay rates",
    activities: ["Water park and resort stay"],
    safetyAndTravelNotes: ["Follow water and property safety rules."],
    image: "/tourism-photos/resort-existing-1.jpg",
    featured: false,
    coordinates: { lat: 19.1725, lng: 75.1741 },
    googleMapsQuery: "S&S Water Park Resort Kherda Phata Pathardi",
  },
  {
    slug: "mh16-hurda-party-resort",
    name: "MH16 Hurda Party & Resort",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Hurda Party & Resort",
    location: "Nimbodi Gaon",
    rating: 4.8,
    reviewCountDisplay: "~289 reviews",
    shortDescription:
      "Located at Nimbodi Gaon; rating 4.8 with approx. 289 reviews.",
    description:
      "MH16 Hurda Party & Resort in Nimbodi Gaon offers rural resort and Hurda gathering experiences.",
    historicalSignificance: "",
    visitingHours: "Check resort timings",
    entryFee: "Check package rates",
    activities: ["Hurda party", "Resort leisure"],
    safetyAndTravelNotes: ["Confirm seasonal availability in advance."],
    image:
      "/tourism-photos/agro-hurda-mh16.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "MH16 Hurda Party Resort Nimbodi Gaon",
  },
  {
    slug: "samarth-agro-tourism",
    name: "Samarth Agro Tourism",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Agro Tourism",
    location: "Sandve / Mandave",
    rating: 4.4,
    reviewCountDisplay: "~264 reviews",
    shortDescription:
      "Located at Sandve/Mandave; timings approx. 10 AM to 5:30 PM.",
    description:
      "Samarth Agro Tourism at Sandve/Mandave offers countryside agro-tourism experiences during daytime hours.",
    historicalSignificance: "",
    visitingHours: "Approx. 10:00 AM to 5:30 PM",
    entryFee: "Check agro-tourism charges",
    activities: ["Agro-tourism farm visit", "Rural leisure"],
    safetyAndTravelNotes: ["Follow farm and group guidelines."],
    image: "/tourism-photos/ratangad-from-ratanwadi.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Samarth Agro Tourism Sandve Mandave",
  },
  {
    slug: "laxmi-agri-tourism-holiday-homes",
    name: "Laxmi Agri Tourism Holiday Homes",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Agri Tourism & Holiday Homes",
    location: "Newasa Road, Shrirampur",
    rating: 4.1,
    reviewCountDisplay: "~924 reviews",
    shortDescription:
      "Newasa Road, Shrirampur; approx. 10 AM to 5 PM; waterpark, rain dance, swimming pool, boating, horse riding and Hurda.",
    description:
      "Laxmi Agri Tourism Holiday Homes on Newasa Road in Shrirampur features a waterpark, rain dance, swimming pool, boating, horse riding and Hurda.",
    historicalSignificance: "",
    visitingHours: "Approx. 10:00 AM to 5:00 PM",
    entryFee: "Check activity and stay rates",
    activities: [
      "Waterpark",
      "Rain dance",
      "Swimming pool",
      "Boating",
      "Horse riding",
      "Hurda",
    ],
    safetyAndTravelNotes: [
      "Follow safety instructions for water and horse-riding activities.",
    ],
    image:
      "/tourism-photos/arthur-lake-02.jpg",
    featured: false,
    coordinates: { lat: 19.6195, lng: 74.6603 },
    googleMapsQuery: "Laxmi Agri Tourism Holiday Homes Shrirampur",
  },
  {
    slug: "vanrai-village-resort",
    name: "Vanrai Village Resort",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Village Resort",
    location: "MIDC-Shendi Bypass, Wadgaon Gupta",
    rating: 4.1,
    reviewCountDisplay: "~735 reviews",
    shortDescription:
      "MIDC-Shendi Bypass, Wadgaon Gupta; timings approx. 10 AM to 11 PM.",
    description:
      "Vanrai Village Resort at Wadgaon Gupta on MIDC-Shendi Bypass operates from 10:00 AM to 11:00 PM.",
    historicalSignificance: "",
    visitingHours: "Approx. 10:00 AM to 11:00 PM",
    entryFee: "Check resort rates",
    activities: ["Resort dining and leisure"],
    safetyAndTravelNotes: ["Verify room or day-visit availability beforehand."],
    image: "/tourism-photos/garden-existing-1.jpg",
    featured: false,
    coordinates: { lat: 19.167, lng: 74.7204 },
    googleMapsQuery: "Vanrai Village Resort Wadgaon Gupta Ahilyanagar",
  },
  {
    slug: "funki-land",
    name: "FUNKI LAND",
    category: "Waterparks, Agro Tourism & Resorts",
    subCategory: "Recreation & Entertainment",
    location: "Manmad Road, Savedi",
    rating: 4.8,
    reviewCountDisplay: "~1,740 reviews",
    shortDescription:
      "Manmad Road, Savedi; weekdays approx. 11 AM–11 PM, weekends approx. 9 AM–11 PM.",
    description:
      "FUNKI LAND on Manmad Road in Savedi welcomes visitors on weekdays and weekends.",
    historicalSignificance: "",
    visitingHours:
      "Weekdays: approx. 11:00 AM to 11:00 PM; Weekends: approx. 9:00 AM to 11:00 PM",
    entryFee: "Check admission and activity rates",
    activities: ["Family recreation and entertainment"],
    safetyAndTravelNotes: ["Follow attraction guidelines and age/height rules."],
    image:
      "/tourism-photos/garden-shilpa.jpg",
    featured: false,
    coordinates: { lat: 19.1242, lng: 74.7399 },
    googleMapsQuery: "FUNKI LAND Manmad Road Savedi Ahilyanagar",
  },

  // 7. Lakes & Dams
  {
    slug: "bhandardara-lake-wilson-dam",
    name: "Bhandardara Lake / Wilson Dam",
    category: "Lakes & Dams",
    subCategory: "Lake & Dam",
    location: "Pravara River near Akole, Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~117 reviews",
    shortDescription: "Located on the Pravara River near Akole.",
    description:
      "Bhandardara Lake and Wilson Dam sit on the Pravara River near Akole surrounded by Sahyadri hills.",
    historicalSignificance: "Major dam and reservoir on the Pravara River.",
    visitingHours: "Daylight hours",
    entryFee: "Check local access rules",
    activities: ["Lakeside and dam viewpoints", "Nature sightseeing"],
    safetyAndTravelNotes: [
      "Follow dam safety barriers and avoid entering restricted water zones.",
    ],
    image: "/tourism-photos/wilson-dam.jpg",
    featured: false,
    coordinates: { lat: 19.5458, lng: 73.7606 },
    googleMapsQuery: "Bhandardara Lake Wilson Dam Akole Maharashtra",
  },
  {
    slug: "mula-dam-dnyaneshwar-sagar",
    name: "Mula Dam / Dnyaneshwar Sagar",
    category: "Lakes & Dams",
    subCategory: "Dam & Reservoir",
    location: "Near Baragaon Nandur, Rahuri, Ahilyanagar",
    rating: 4.8,
    reviewCountDisplay: "~4 reviews",
    shortDescription:
      "Near Baragaon Nandur, Rahuri; rating 4.8 with approx. 4 reviews.",
    description:
      "Mula Dam (Dnyaneshwar Sagar) is located near Baragaon Nandur in Rahuri taluka.",
    historicalSignificance: "Major irrigation reservoir in Rahuri taluka.",
    visitingHours: "Daylight hours",
    entryFee: "Check local access rules",
    activities: ["Reservoir sightseeing"],
    safetyAndTravelNotes: [
      "Observe restricted dam zones and water safety warnings.",
    ],
    image:
      "/tourism-photos/bhandardara-dam.jpg",
    featured: false,
    coordinates: { lat: 19.3293, lng: 74.5296 },
    googleMapsQuery: "Mula Dam Dnyaneshwar Sagar Rahuri Maharashtra",
  },
  {
    slug: "nilwande-dam",
    name: "Nilwande Dam",
    category: "Lakes & Dams",
    subCategory: "Dam",
    location: "Pravara Basin, Ahilyanagar",
    rating: 4.5,
    reviewCountDisplay: "~147 reviews",
    shortDescription:
      "Located in the Pravara basin; rating 4.5 with approx. 147 reviews.",
    description: "Nilwande Dam is situated in the Pravara basin in Ahilyanagar district.",
    historicalSignificance: "Dam project in the Pravara river basin.",
    visitingHours: "Daylight hours",
    entryFee: "Check local rules",
    activities: ["Scenic dam area visit"],
    safetyAndTravelNotes: ["Follow local safety and restricted area signage."],
    image: "/tourism-photos/nilwande-dam.jpg",
    featured: false,
    coordinates: { lat: 19.5461, lng: 73.9014 },
    googleMapsQuery: "Nilwande Dam Pravara Basin Maharashtra",
  },
  {
    slug: "mandohol-dam",
    name: "Mandohol Dam",
    category: "Lakes & Dams",
    subCategory: "Dam",
    location: "Shindewadi, Parner, Ahilyanagar",
    rating: 4.6,
    reviewCountDisplay: "~253 reviews",
    shortDescription:
      "Located at Shindewadi, Parner; rating 4.6 with approx. 253 reviews.",
    description: "Mandohol Dam is located at Shindewadi in Parner taluka.",
    historicalSignificance: "Water reservoir in Parner taluka.",
    visitingHours: "Daylight hours",
    entryFee: "Check local rules",
    activities: ["Lakeside and dam views"],
    safetyAndTravelNotes: ["Stay away from deep water and restricted embankments."],
    image:
      "/tourism-photos/mandohol-dam.jpg",
    featured: false,
    coordinates: { lat: 19.1989, lng: 74.3078 },
    googleMapsQuery: "Mandohol Dam Shindewadi Parner",
  },
  {
    slug: "visapur-dam",
    name: "Visapur Dam",
    category: "Lakes & Dams",
    subCategory: "Dam",
    location: "Pimpalgaon Pisa, Ahilyanagar",
    rating: null,
    reviewCountDisplay: "",
    shortDescription: "Located at Pimpalgaon Pisa in Ahilyanagar district.",
    description: "Visapur Dam is located near Pimpalgaon Pisa in Ahilyanagar district.",
    historicalSignificance: "Local dam at Pimpalgaon Pisa.",
    visitingHours: "Daylight hours",
    entryFee: "Not specified",
    activities: ["Water body sightseeing"],
    safetyAndTravelNotes: ["Exercise caution near water edges."],
    image: "/tourism-photos/arthur-lake.jpg",
    featured: false,
    coordinates: { lat: 18.8036, lng: 74.5827 },
    googleMapsQuery: "Visapur Dam Pimpalgaon Pisa Maharashtra",
  },
  {
    slug: "bhatodi-dam",
    name: "Bhatodi Dam",
    category: "Lakes & Dams",
    subCategory: "Dam",
    location: "Pargaon Bhatodi, Ahilyanagar",
    rating: 5.0,
    reviewCountDisplay: "~5 reviews",
    shortDescription:
      "Located at Pargaon Bhatodi; rating 5.0 with approx. 5 reviews.",
    description:
      "Bhatodi Dam is situated at Pargaon Bhatodi in Ahilyanagar district.",
    historicalSignificance: "Historic regional reservoir at Pargaon Bhatodi.",
    visitingHours: "Daylight hours",
    entryFee: "Check local rules",
    activities: ["Dam and surrounding landscape visit"],
    safetyAndTravelNotes: ["Follow local safety restrictions around the reservoir."],
    image:
      "/tourism-photos/bhandardara-lake.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Bhatodi Dam Pargaon Bhatodi Maharashtra",
  },
  {
    slug: "arthur-hill-lake-bhandardara-lake",
    name: "Arthur Hill Lake / Bhandardara Lake",
    category: "Lakes & Dams",
    subCategory: "Lake",
    location: "Muthkhel, Ahilyanagar",
    rating: 4.7,
    reviewCountDisplay: "~117 reviews",
    shortDescription:
      "Located near Muthkhel; rating 4.7 with approx. 117 reviews.",
    description:
      "Arthur Hill Lake (Bhandardara Lake) near Muthkhel offers lakeside views in Ahilyanagar district.",
    historicalSignificance: "Scenic reservoir lake in the Bhandardara region.",
    visitingHours: "Daylight hours",
    entryFee: "Not specified",
    activities: ["Lakeside views", "Nature photography"],
    safetyAndTravelNotes: ["Do not swim or enter unsafe water areas."],
    image: "/tourism-photos/arthur-lake-02.jpg",
    featured: false,
    coordinates: { lat: 19.5458, lng: 73.7606 },
    googleMapsQuery: "Arthur Hill Lake Bhandardara Muthkhel",
  },
  {
    slug: "kapurwadi-lake",
    name: "Kapurwadi Lake",
    category: "Lakes & Dams",
    subCategory: "Lake",
    location: "Ahilyanagar",
    rating: 3.9,
    reviewCountDisplay: "~47 reviews",
    shortDescription:
      "Lake in Ahilyanagar; approximate timings 8 AM to 6 PM.",
    description:
      "Kapurwadi Lake is a lakeside spot in Ahilyanagar open approximately 8:00 AM to 6:00 PM.",
    historicalSignificance: "Local lake spot in Ahilyanagar.",
    visitingHours: "Approx. 8:00 AM to 6:00 PM",
    entryFee: "Not specified",
    activities: ["Lakeside walk", "Relaxation"],
    safetyAndTravelNotes: ["Stay on safe banks and respect closing hours."],
    image:
      "/tourism-photos/arthur-lake.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Kapurwadi Lake Ahilyanagar Maharashtra",
  },
  {
    slug: "deothan-reservoir",
    name: "Deothan Reservoir",
    category: "Lakes & Dams",
    subCategory: "Reservoir",
    location: "Akole Taluka, Ahilyanagar",
    rating: 4.2,
    reviewCountDisplay: "~41 reviews",
    shortDescription:
      "Reservoir in Ahilyanagar district; rating 4.2 with approx. 41 reviews.",
    description:
      "Deothan Reservoir is a water reservoir in Ahilyanagar district.",
    historicalSignificance: "Regional water reservoir in Ahilyanagar district.",
    visitingHours: "Daylight hours",
    entryFee: "Not specified",
    activities: ["Reservoir scenery"],
    safetyAndTravelNotes: ["Follow local safety signage near water."],
    image: "/tourism-photos/wilson-dam.jpg",
    featured: false,
    coordinates: null,
    googleMapsQuery: "Deothan Reservoir Maharashtra",
  },
];

export const DESTINATIONS = RAW_DESTINATIONS.map((destination) => ({
  ...destination,
  image: resolveTourismImage(
    destination.image,
    getFallbackPathForCategory(destination.category)
  ),
}));

export const VISHAL_GANPATI_REFERENCE_RATINGS = [
  {
    source: "Tripadvisor",
    ratingText: "Approx. 4.4 / 5",
    reviewsText: "External rating reference",
    url: "https://www.tripadvisor.com/Search?q=Shri+Vishal+Ganpati+Mandir+Ahmednagar",
  },
  {
    source: "Wanderlog",
    ratingText: "Approx. 4.7 / 5",
    reviewsText: "External rating reference",
    url: "https://wanderlog.com/search?q=Shri+Vishal+Ganpati+Mandir",
  },
  {
    source: "Justdial",
    ratingText: "Approx. 5.0 / 5",
    reviewsText: "Approx. 4.4K reviews",
    url: "https://www.justdial.com/Ahmednagar/Vishal-Ganpati-Mandir",
  },
];

export const COMMON_REVIEW_THEMES = [
  "Spiritual atmosphere",
  "Beautiful Ganpati idol",
  "Temple architecture",
  "Maintenance and cleanliness",
  "Festivals and crowd management",
];

export function computeTourismStats(destinations = DESTINATIONS) {
  const countBy = (cat) => destinations.filter((d) => d.category === cat).length;
  return {
    historicalPlaces: countBy("Historical Places"),
    temples: countBy("Famous Temples"),
    gardens: countBy("Gardens & Parks"),
    trekkingPlaces: countBy("Trekking Places"),
    photographyLocations: countBy("Photography Locations"),
    waterparksAndResorts: countBy("Waterparks, Agro Tourism & Resorts"),
    lakesAndDams: countBy("Lakes & Dams"),
  };
}

export function getGoogleMapsSearchUrl(queryOrDestination) {
  const q =
    typeof queryOrDestination === "string"
      ? queryOrDestination
      : queryOrDestination?.googleMapsQuery ||
        `${queryOrDestination?.name || ""} ${queryOrDestination?.location || "Ahilyanagar"}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function getGoogleMapsDirectionsUrl(origin, stops = []) {
  const cleanOrigin = (origin || "Ahilyanagar, Maharashtra").trim();
  const validStops = stops.filter(Boolean);
  if (validStops.length === 0) {
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(cleanOrigin)}`;
  }
  const destination =
    validStops[validStops.length - 1].googleMapsQuery ||
    `${validStops[validStops.length - 1].name}, ${validStops[validStops.length - 1].location}`;
  const waypoints = validStops
    .slice(0, -1)
    .map((s) => s.googleMapsQuery || `${s.name}, ${s.location}`)
    .join("|");

  const params = new URLSearchParams({
    api: "1",
    origin: cleanOrigin,
    destination,
  });
  if (waypoints) {
    params.set("waypoints", waypoints);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function calculateStraightLineKm(lat1, lng1, lat2, lng2) {
  if ([lat1, lng1, lat2, lng2].some((v) => typeof v !== "number" || Number.isNaN(v))) {
    return null;
  }
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(1));
}