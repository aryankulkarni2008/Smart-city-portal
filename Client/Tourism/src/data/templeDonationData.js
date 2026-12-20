// Verified supplementary metadata for the 10 Famous Temples in Ahilyanagar.
// Preserves all existing tourismData.js fields; does not invent contact numbers or unverified timings.

export const DEMO_CONFIRMATION_CODE = "1234";
export const PAYMENT_SESSION_SECONDS = 120; // 2-minute demo payment window

export const DEMO_PAYMENT_METHODS = [
  {
    id: "upi-demo",
    title: "UPI – Demo Payment",
    shortLabel: "UPI (Demo)",
    subtitle: "Simulated UPI transfer confirmation",
    badge: "Instant Demo",
    demoBankPreview: {
      heading: "Simulated UPI Handle (Demo Only)",
      accountLabel: "Demo UPI ID",
      accountValue: "devotee.demo@simulatedupi",
      secondaryLabel: "Demo Beneficiary Handle",
      secondaryValue: "templetrust.demo@simulatedbank",
      note: "Sample demo UPI details only. Do not enter a real UPI ID or UPI PIN.",
    },
  },
  {
    id: "debit-card-demo",
    title: "Debit Card – Demo Payment",
    shortLabel: "Debit Card (Demo)",
    subtitle: "Simulated debit card checkout flow",
    badge: "Card Demo",
    demoBankPreview: {
      heading: "Simulated Debit Card Preview (Demo Only)",
      accountLabel: "Demo Card Number",
      accountValue: "4111 •••• •••• 0000",
      secondaryLabel: "Demo Card Network",
      secondaryValue: "Demo RuPay / Visa (Simulated)",
      note: "Sample demo card details only. Do not enter real card numbers, CVV, or ATM PIN.",
    },
  },
  {
    id: "credit-card-demo",
    title: "Credit Card – Demo Payment",
    shortLabel: "Credit Card (Demo)",
    subtitle: "Simulated credit card checkout flow",
    badge: "Card Demo",
    demoBankPreview: {
      heading: "Simulated Credit Card Preview (Demo Only)",
      accountLabel: "Demo Card Number",
      accountValue: "5500 •••• •••• 0000",
      secondaryLabel: "Demo Card Network",
      secondaryValue: "Demo Mastercard / Visa (Simulated)",
      note: "Sample demo card details only. Do not enter real card numbers, CVV, or PIN.",
    },
  },
  {
    id: "net-banking-demo",
    title: "Net Banking – Demo Payment",
    shortLabel: "Net Banking (Demo)",
    subtitle: "Simulated bank transfer demonstration",
    badge: "Bank Demo",
    demoBankPreview: {
      heading: "Simulated Net Banking Account (Demo Only)",
      accountLabel: "Demo Account Number",
      accountValue: "DEMO-0000-1234-5678",
      secondaryLabel: "Demo IFSC Code",
      secondaryValue: "DEMO0001234",
      note: "Sample dummy bank data only. Never enter real bank account numbers, IFSC, or passwords.",
    },
  },
];

export const TEMPLE_EXTRA_DETAILS = {
  "shri-vishal-ganpati-mandir": {
    address:
      "Old Maliwada Road, Behind Old Bus Stand, Maliwada, Ahilyanagar, Maharashtra 414001",
    deity: "Lord Ganesha (Presiding Deity / Gram Daivat of Ahilyanagar)",
    hasVerifiedTimings: true,
    verifiedTimingsNote: "Approx. 9:00 AM to 9:00 PM daily",
    culturalSignificance:
      "Revered as the Gram Daivat (presiding guardian deity) of Ahilyanagar city, Shri Vishal Ganpati Mandir is centered around a towering idol of Lord Ganesha and hosts large community celebrations during Ganeshotsav and Sankashti Chaturthi.",
    visitorInformation: [
      "Free darshan is available for all devotees.",
      "Expect higher visitor footfall on Tuesdays, Sankashti Chaturthi, and during Ganeshotsav.",
      "Footwear must be placed outside the main sanctum area; follow queue lines during peak hours.",
    ],
    galleryImages: ["/tourism-photos/vishal-ganpati-mandir.jpg"],
  },
  "shri-datta-devasthan-trust-vedantnagar": {
    address: "Vedantnagar, Savedi Road Area, Ahilyanagar, Maharashtra",
    deity: "Lord Dattatreya",
    hasVerifiedTimings: true,
    verifiedTimingsNote: "7:00 AM to 11:30 AM and 3:00 PM to 9:00 PM",
    culturalSignificance:
      "Founded in 1974 by H.H. Shree Ramakrishna Kshirsagar Swamiji, the temple and trust preserve Vedic traditions and Vedanta philosophy. Its pink Makrana marble shrine is celebrated as a peaceful center for spiritual study and devotion.",
    visitorInformation: [
      "Temple closes for midday hours between 11:30 AM and 3:00 PM.",
      "Maintain silence inside the marble prayer hall and Vedic study spaces.",
      "Free darshan for all visitors.",
    ],
    galleryImages: ["/tourism-photos/datta-devasthan-marble.jpg"],
  },
  "shukleshwar-mahadev-temple": {
    address: "Bhingar, Ahilyanagar City, Maharashtra",
    deity: "Lord Shiva (Swayambhu Shiva Lingam)",
    hasVerifiedTimings: true,
    verifiedTimingsNote: "4:00 AM to 10:00 PM",
    culturalSignificance:
      "Located in Bhingar, Shukleshwar Mahadev Temple is an ancient shrine historically associated with pre-Nizamshahi heritage and Maratha-era restoration, regarded locally as a revered center of Shaivite worship.",
    visitorInformation: [
      "Open early from 4:00 AM for morning abhishekam and prayers.",
      "Larger gatherings take place on Mondays, Shravan Somvar, and Maha Shivaratri.",
      "Dress modestly and follow local shrine etiquette.",
    ],
    galleryImages: ["/tourism-photos/mahadev-stone-temple.jpg"],
  },
  "siddheshwar-temple": {
    address: "Ahilyanagar City, District Ahilyanagar, Maharashtra",
    deity: "Lord Shiva (Siddheshwar)",
    hasVerifiedTimings: false,
    verifiedTimingsNote: null,
    culturalSignificance:
      "A peaceful local spiritual shrine dedicated to Lord Shiva in Ahilyanagar, frequented by city residents for daily prayers, Shravan observances, and community spiritual gatherings.",
    visitorInformation: [
      "Free darshan; daily opening and aarti hours are not verified in the directory—please check locally.",
      "Maintain calm and respectful conduct inside the sanctum.",
    ],
    galleryImages: ["/tourism-photos/shani-navagraha.jpg"],
  },
  "iskcon-ahilyanagar": {
    address: "Ahilyanagar City, District Ahilyanagar, Maharashtra",
    deity: "Sri Sri Radha-Krishna",
    hasVerifiedTimings: true,
    verifiedTimingsNote: "4:30 AM to 1:00 PM and 4:30 PM to 8:30 PM",
    culturalSignificance:
      "Part of the International Society for Krishna Consciousness (ISKCON), the Ahilyanagar center fosters Bhakti Yoga through daily kirtans, Bhagavad Gita discourses, youth programs, and Janmashtami festivities.",
    visitorInformation: [
      "Temple observes an afternoon break between 1:00 PM and 4:30 PM.",
      "Aarti, devotional chanting, and spiritual talks are conducted during morning and evening sessions.",
      "Modest traditional or neat attire is appreciated inside the temple hall.",
    ],
    galleryImages: ["/tourism-photos/iskcon-temple-india.jpg"],
  },
  "tulja-bhavani-mandir-burhanagar": {
    address: "Burhanagar, District Ahilyanagar, Maharashtra",
    deity: "Goddess Tulja Bhavani",
    hasVerifiedTimings: true,
    verifiedTimingsNote: "7:00 AM to 9:00 PM",
    culturalSignificance:
      "Burhanagar is cherished in regional tradition as the maternal home (maher) of Goddess Tulja Bhavani, connected to centuries-old ceremonial palanquin (palakhi) traditions during Dussehra and Navaratri.",
    visitorInformation: [
      "Open daily from 7:00 AM to 9:00 PM with free darshan.",
      "Expect festive crowds during Navaratri and Dussehra; follow queue barricades.",
    ],
    galleryImages: ["/tourism-photos/devi-temple-maharashtra.jpg"],
  },
  "shani-shingnapur-temple": {
    address: "Shani Shingnapur, Taluka Newasa, District Ahilyanagar, Maharashtra",
    deity: "Lord Shani (Swayambhu Open-Air Shrine)",
    hasVerifiedTimings: true,
    verifiedTimingsNote: "4:00 AM to 10:30 PM",
    culturalSignificance:
      "One of Maharashtra's most renowned pilgrimage destinations, featuring a self-emerged open-air black stone shrine of Lord Shani. The village is famously known for homes and shops without locked doors as a symbol of faith.",
    visitorInformation: [
      "Major crowds visit on Saturdays and Shani Amavasya; plan travel early.",
      "Follow official temple trust queue pathways and shrine traditions.",
      "Free darshan is available; beware of unauthorized touts outside the complex.",
    ],
    galleryImages: [
      "/tourism-photos/shani-shingnapur.jpg",
      "/tourism-photos/shani-navagraha.jpg",
    ],
  },
  "amruteshwar-temple-ratanwadi": {
    address: "Ratanwadi Village, Taluka Akole, District Ahilyanagar, Maharashtra",
    deity: "Lord Shiva (9th–10th Century Hemadpanthi Architecture)",
    hasVerifiedTimings: false,
    verifiedTimingsNote: null,
    culturalSignificance:
      "Built in classic Hemadpanthi stone style near the Pravara river origin and Bhandardara backwaters, Amruteshwar Temple showcases intricate medieval carvings, star-shaped sanctum architecture, and enduring Sahyadri spiritual heritage.",
    visitorInformation: [
      "Typically visited during daylight hours; exact daily prayer timings are not verified—check locally.",
      "Preserve the ancient carved stone structures; do not lean on or mark historic stonework.",
      "Check monsoon road conditions in Akole taluka before travelling.",
    ],
    galleryImages: [
      "/tourism-photos/amruteshwar-ratanwadi.jpg",
      "/tourism-photos/amruteshwar-details.jpg",
    ],
  },
  "mohata-devi-temple-pathardi": {
    address: "Mohatagad, Taluka Pathardi, District Ahilyanagar, Maharashtra",
    deity: "Goddess Mohata Devi (Jagdamba / Renuka Mata)",
    hasVerifiedTimings: true,
    verifiedTimingsNote: "5:00 AM to 10:00 PM",
    culturalSignificance:
      "Perched atop Mohatagad hill near Pathardi, this widely revered Devi shrine attracts devotees from across Maharashtra, especially during Navaratri and Kojagiri Pournima celebrations.",
    visitorInformation: [
      "Darshan is open daily from 5:00 AM to 10:00 PM.",
      "Hilltop access can get busy on Tuesdays, Fridays, and during Navaratri.",
      "Carry drinking water and follow temple stair and queue safety directions.",
    ],
    galleryImages: ["/tourism-photos/mohata-devi-temple.jpg"],
  },
  "vriddheshwar-temple-ghatshiras": {
    address: "Ghatshiras, Taluka Pathardi, District Ahilyanagar, Maharashtra",
    deity: "Lord Shiva (Vriddheshwar / Mhatardev)",
    hasVerifiedTimings: false,
    verifiedTimingsNote: null,
    culturalSignificance:
      "Nestled in the Garbagiri hills at Ghatshiras, Vriddheshwar Temple is closely associated with Nath Pantha traditions and draws pilgrims especially during Shravan and Maha Shivaratri.",
    visitorInformation: [
      "Daily temple hours are not formally verified in this directory; confirm locally on arrival.",
      "Observe local customs and hilly terrain precautions while approaching the shrine.",
    ],
    galleryImages: ["/tourism-photos/amruteshwar-details.jpg"],
  },
};

export function isTempleDonationEligible(destination) {
  return Boolean(destination && destination.category === "Famous Temples");
}

export function getTempleWithDonationMeta(destination) {
  if (!destination) return null;
  const extra = TEMPLE_EXTRA_DETAILS[destination.slug] || {};
  return {
    ...destination,
    templeAddress: extra.address || `${destination.location}, Maharashtra`,
    deity: extra.deity || "Sacred Shrine",
    hasVerifiedTimings: Boolean(extra.hasVerifiedTimings),
    verifiedTimingsNote: extra.hasVerifiedTimings ? extra.verifiedTimingsNote : null,
    culturalSignificance:
      extra.culturalSignificance || destination.historicalSignificance || destination.description,
    visitorInformation: extra.visitorInformation || destination.safetyAndTravelNotes || [],
    galleryImages: extra.galleryImages || [destination.image],
  };
}
