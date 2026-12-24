import bloodBankImg from "../assets/blood-bank.jpg";
import { BLOOD_BANK_LISTINGS } from "./emergencyDirectory";

const BLOOD_BANK_META = {
  "bb-1": {
    email: "arpan.market@ahilyanagar-demo.in",
    operatingHours: "Open 24 Hours (24×7 Emergency Counter)",
    shortDescription:
      "Round-the-clock regional blood bank near Market Yard supporting whole blood, packed cells, and cross-matching requests.",
    hasInventoryData: true,
    isDemoInventory: true,
    availableBloodGroups: ["A+", "B+", "O+", "AB+", "O-"],
    supportsMultiUnit: true,
    maxUnits: 3,
  },
  "bb-2": {
    email: "jankalyan.nalegaon@ahilyanagar-demo.in",
    operatingHours: "Open 24 Hours (District Thalassemia Support)",
    shortDescription:
      "Voluntary blood centre on Nalegaon Road supporting thalassemia care and district emergency blood coordination.",
    hasInventoryData: true,
    isDemoInventory: true,
    availableBloodGroups: ["A+", "A-", "B+", "O+", "AB+"],
    supportsMultiUnit: true,
    maxUnits: 2,
  },
  "bb-3": {
    email: "saiseva.sarjepura@ahilyanagar-demo.in",
    operatingHours: "Open 24 Hours",
    shortDescription:
      "Central city blood bank located off Sarjepura Road handling urgent hospital and surgical blood requisitions.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-4": {
    email: "surabhi.gulmohar@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Blood bank serving Gulmohar Road and Aurangabad Highway corridors for scheduled and emergency transfusion needs.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-5": {
    email: "anandrishiji.bb@ahilyanagar-demo.in",
    operatingHours: "Open 24 Hours",
    shortDescription:
      "Hospital-attached blood bank on Kothi – Yash Palace Road supporting trauma, ICU, and surgical transfusions.",
    hasInventoryData: true,
    isDemoInventory: true,
    availableBloodGroups: ["A+", "B+", "B-", "O+", "O-", "AB+"],
    supportsMultiUnit: true,
    maxUnits: 3,
  },
  "bb-6": {
    email: "skylab.ashtvinayak@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Specialty diagnostic and blood bank centre coordinating component screening and hospital requisitions.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-7": {
    email: "ahmednagar.bb@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Established blood bank at Market Yard Road providing blood grouping, cross-matching, and issue desk services.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-8": {
    email: "ahilyanagar.centre@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "City blood centre near Market Yard Road assisting patients and clinics with screened blood requests.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-9": {
    email: "vikhepatil.medbb@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Medical college teaching hospital blood bank on Vadgaon Gupta Road handling clinical and emergency blood requisitions.",
    hasInventoryData: true,
    isDemoInventory: true,
    availableBloodGroups: ["A+", "B+", "O+", "AB+", "AB-"],
    supportsMultiUnit: true,
    maxUnits: 2,
  },
  "bb-10": {
    email: "midc.nagapur@ahilyanagar-demo.in",
    operatingHours: "Open 24 Hours",
    shortDescription:
      "24×7 blood bank facility in Nagapur MIDC serving industrial zones and northern Ahilyanagar hospitals.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-11": {
    email: "poonam.ashtavinayak@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Community trust blood bank supporting local surgical clinics and routine transfusion requisitions.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-12": {
    email: "civilhospital.bb@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "District Civil Surgeon General Hospital blood bank on Savedi Road supporting public and emergency care.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: true,
    maxUnits: 2,
  },
  "bb-13": {
    email: "aadhar.tajnemal@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Blood bank opposite Dhanwantari Hospital on Navin Nagar Road supporting patient referrals.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-14": {
    email: "shivneri.centre@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Regional blood centre catering to district hospital transfers and emergency blood requisitions.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-15": {
    email: "jondhale.nityaseva@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Nityaseva blood bank near Karmeveer Chowk providing testing, screening, and requisition desk support.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-16": {
    email: "arpan.sangamner@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Sangamner branch blood bank serving regional clinics and maternity/surgical blood needs.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-17": {
    email: "anandrishiji.hosp@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Multi-specialty hospital blood support unit on Burudgaon Road for inpatient and emergency requisitions.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
  "bb-18": {
    email: "municipal.bb@ahilyanagar-demo.in",
    operatingHours: "Verify current hours with blood bank",
    shortDescription:
      "Municipal council blood bank supporting civic healthcare facilities across Ahilyanagar.",
    hasInventoryData: false,
    availableBloodGroups: [],
    supportsMultiUnit: false,
    maxUnits: 1,
  },
};

function getInitials(name = "") {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "BB";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function enrichBloodBankItem(item) {
  const meta = BLOOD_BANK_META[item.id] || {};
  const customGroups = Array.isArray(item.bloodGroups) && item.bloodGroups.length > 0 ? item.bloodGroups : null;

  return {
    ...item,
    image: item.image || bloodBankImg,
    logoInitials: getInitials(item.name),
    displayPhone: item.phone?.trim() || "Verify with blood bank desk",
    email: item.email?.trim() || meta.email || "bloodbank.desk@ahilyanagar-demo.in",
    isDemoEmail: !item.email?.trim(),
    operatingHours: meta.operatingHours || item.availability || "Verify current hours",
    shortDescription:
      item.shortDescription ||
      meta.shortDescription ||
      item.services ||
      "Licensed blood bank directory listing in Ahilyanagar Smart City Portal.",
    hasInventoryData: Boolean(customGroups || meta.hasInventoryData),
    isDemoInventory: Boolean(customGroups || meta.isDemoInventory),
    availableBloodGroups: customGroups || meta.availableBloodGroups || [],
    supportsMultiUnit: Boolean(meta.supportsMultiUnit),
    maxUnits: meta.maxUnits || 1,
  };
}

export const ENRICHED_BLOOD_BANKS = BLOOD_BANK_LISTINGS.map(enrichBloodBankItem);

export function findBloodBankById(id, extraItems = []) {
  const merged = [...extraItems.map(enrichBloodBankItem), ...ENRICHED_BLOOD_BANKS];
  return merged.find((b) => b.id === id) || null;
}
