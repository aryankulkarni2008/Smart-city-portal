export const UNVERIFIED_NOTICE =
  "Directory details below are provided as unverified reference entries until confirmed with official municipal or service authorities.";

export const HELPLINES = [
  { id: "medical", name: "Medical Emergency", number: "112" },
  { id: "police", name: "Police Control", number: "100" },
  { id: "fire", name: "Fire Brigade", number: "101" },
  { id: "ambulance", name: "Ambulance", number: "108" },
  { id: "women", name: "Women Helpline", number: "1091" },
  { id: "disaster", name: "Disaster Management", number: "1077" },
];

export const CATEGORY_POSTERS = [
  {
    id: "ambulances",
    title: "Ambulance Services",
    description: "Cardiac, oxygen, ventilator, and patient transfer ambulances in Ahilyanagar.",
    route: "/emergency/ambulances",
    image:
      "https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "blood-banks",
    title: "Blood Bank Services",
    description: "District blood centres, hospital blood banks, and availability references.",
    route: "/emergency/blood-banks",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e610a0a4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "police-stations",
    title: "Police Stations",
    description: "City, rural, camp, and MIDC police station addresses and contact lines.",
    route: "/emergency/police-stations",
    image:
      "https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "medical-services",
    title: "24×7 Medical Services",
    description: "Round-the-clock pharmacies and medical stores across Ahilyanagar.",
    route: "/emergency/medical-services",
    image:
      "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=80",
  },
];

export const AMBULANCE_LISTINGS = [
  {
    id: "amb-1",
    name: "SHREYA AMBULANCE SERVICES",
    rating: "5.0 (8 reviews)",
    category: "Ambulance Service",
    address: "MacCare Hospital, Bishop Lloyd Colony, Ahilyanagar 414003",
    availability: "Open 24 Hours",
    phone: "+91 70578 82863",
    services: "Oxygen, cardiac and ventilator ambulances, patient shifting.",
  },
  {
    id: "amb-2",
    name: "Kaal Bhairavnath Ambulance Services",
    rating: "5.0 (1 review)",
    category: "Ambulance Service",
    address: "Near Life-Line Hospital, Viraj Estate, in front of Tarakpur Bus Stand, Ahilyanagar 414003",
    availability: "Open 24 Hours",
    phone: "+91 94052 07757",
    services: "Cardiac ambulance support.",
  },
  {
    id: "amb-3",
    name: "Falcon Emergency Air and Train Ambulance Services",
    rating: "5.0 (1 review)",
    category: "Emergency Ambulance Service",
    address: "124, Kothi - Yash Palace Road, near Anandrishiji Hospital, Maniknagar, Ahilyanagar 414001",
    availability: "Open 24 Hours",
    phone: "+91 92059 09876",
    services: "Emergency air and train ambulance coordination.",
  },
  {
    id: "hosp-ref-1",
    name: "Anandrishiji Hospital and Medical Research Center",
    rating: "3.6 (347 reviews)",
    category: "General Hospital",
    address: "Anandrishiji Marg, 124, Burudgaon Road, Ahilyanagar",
    availability: "Hospital Reference",
    phone: "0241 232 0474",
    services: "General hospital reference.",
  },
];

export const BLOOD_BANK_LISTINGS = [
  { id: "bb-1", name: "Arpan Blood Bank", rating: "4.2 (12 reviews)", address: "1st Floor, Sahakar Kranti Building, Market Yard, Pune - Ahilyanagar Highway", phone: "0241 245 1800", availability: "Open 24 Hours" },
  { id: "bb-2", name: "Jankalyan Blood Centre – Thalassemia Free Ahilyanagar District Campaign", rating: "5.0 (14 reviews)", address: "Gadgil Patangan, Nalegaon Road, near Ahilyanagar", phone: "", availability: "Open 24 Hours" },
  { id: "bb-3", name: "Saiseva Blood Bank", rating: "4.5 (8 reviews)", address: "Behind Punjab National Bank, Sarjepura Road, near Appu Hatti", phone: "092700 95050", availability: "Open 24 Hours" },
  { id: "bb-4", name: "Surabhi Blood Bank", rating: "5.0 (3 reviews)", address: "Opposite Hotel Gulmohar Pride, Ahmednagar - Aurangabad Highway, Gulmohar Road", phone: "", availability: "Verify current hours" },
  { id: "bb-5", name: "Anandrishiji Blood Bank", rating: "4.5 (4 reviews)", address: "3PJJ+3Q7, Kothi - Yash Palace Road, behind Anandrishiji Hospital", phone: "0241 232 0472", availability: "Open 24 Hours" },
  { id: "bb-6", name: "Skylab Super Specialty Ashtvinayak Blood Bank", rating: "4.1 (7 reviews)", address: "4P8P+Q9R", phone: "", availability: "Verify current hours" },
  { id: "bb-7", name: "Ahmednagar Blood Bank", rating: "4.0 (1 review)", address: "F-17, Market Yard Road, near Merchant Bank", phone: "094036 44841", availability: "Verify current hours" },
  { id: "bb-8", name: "Ahilyanagar Blood Centre", rating: "", address: "2nd Floor, F.P. No. 17, Market Yard Road, near Merchant Bank", phone: "", availability: "Verify current hours" },
  { id: "bb-9", name: "Padmashri Dr. Vithalrao Vikhe Patil Foundation Medical College Hospital Blood Bank", rating: "5.0 (2 reviews)", address: "Vadgaon Gupta Road", phone: "0241 277 8042", availability: "Verify current hours" },
  { id: "bb-10", name: "Ahmednagar Blood Bank MIDC", rating: "1.0 (2 reviews)", address: "Nagapur, Maharashtra", phone: "072197 75544", availability: "Open 24 Hours" },
  { id: "bb-11", name: "Poonam Janjagruti Sanstha Sanchit, Ashtavinayak Blood Bank", rating: "5.0 (1 review)", address: "4P8P+R9C, Chowk", phone: "0241 242 1334", availability: "Verify current hours" },
  { id: "bb-12", name: "Civil Surgeon General Hospital Blood Bank", rating: "4.5 (2 reviews)", address: "Savedi Road", phone: "0241 243 0127", availability: "Verify current hours" },
  { id: "bb-13", name: "Aadhar Blood Bank", rating: "4.7 (6 reviews)", address: "Opposite Dhanwantari Hospital, Tajne Mala, Navin Nagar Road", phone: "", availability: "Verify current hours" },
  { id: "bb-14", name: "Shivneri Blood Centre", rating: "5.0 (5 reviews)", address: "Manchar, Maharashtra", phone: "098601 40320", availability: "Verify current hours" },
  { id: "bb-15", name: "Dr. Jondhale Nityaseva Blood Bank", rating: "4.6 (5 reviews)", address: "Panchayat Samiti, Tehsil Kacheri Road, Karmeveer Chowk", phone: "088885 54255", availability: "Verify current hours" },
  { id: "bb-16", name: "Arpan Blood Bank Sangamner", rating: "4.6 (14 reviews)", address: "Malpani Plaza, 2nd Floor, Janta Raja Marg, Sangamner", phone: "02425 226 036", availability: "Verify current hours" },
  { id: "bb-17", name: "Anandrishiji Hospital", rating: "3.6 (347 reviews)", address: "Anandrishiji Marg, 124, Burudgaon Road", phone: "0241 232 0474", availability: "Verify current hours" },
  { id: "bb-18", name: "Ahmednagar Municipal Council Blood Bank", rating: "", address: "Ganpati, Ahilyanagar - Loni - Dhanora Road", phone: "0241 243 1018", availability: "Verify current hours" },
];

export const POLICE_STATIONS = [
  { id: "ps-1", name: "Kotwali Police Station", address: "Manik Chowk Road, near Asha Multiplex, Nalegaon, Ahilyanagar 414001", phone: "0241-2416117" },
  { id: "ps-2", name: "Tofkhana Police Station", address: "Professor Chowk, opposite Akashwani, Narayan Doho, Savedi, Ahilyanagar 414003", phone: "0241-2416118" },
  { id: "ps-3", name: "Bhingar Camp Police Station", address: "Bhingar, Ahilyanagar 414002", phone: "0241-2416121" },
  { id: "ps-4", name: "Ahilyanagar Taluka Police Station (Rural)", address: "In front of Cantonment Board, Bypass, Ahilyanagar–Pathardi Road, Bhingar", phone: "0241-2416122" },
  { id: "ps-5", name: "MIDC Police Station", address: "Solapur–Dhule National Highway, near Garware Chowk, MIDC, Nagapur, Ahilyanagar", phone: "0241-2416123" },
];

export const MEDICAL_SERVICES = [
  { id: "med-1", name: "Wellness Forever Pharmacy – Meera Height, Suman Colony, Savedi Road", address: "Meera Height, Savedi Road, opposite Shraddha Hotel", phone: "086570 65191", availability: "Open 24 Hours" },
  { id: "med-2", name: "Wellness Forever Pharmacy – Opposite Bank of Baroda, Chitale Road", address: "Chitale Road, opposite Bank of Baroda", phone: "086570 03187", availability: "Open 24 Hours" },
  { id: "med-3", name: "Lifeline Medico 24/7", address: "Nepti Road, near Satpute Dairy", phone: "095275 93100", availability: "Open 24 Hours" },
  { id: "med-4", name: "Asian Pharmacy", address: "Shop No. 1, in front of Samarth School, Professor Colony Chowk Road", phone: "070649 19191", availability: "Open 24 Hours" },
  { id: "med-5", name: "Medbazzar Pharma & Daily Needs", address: "Vedant Icon, Premdan Chowk, near Asian Noble Hospital", phone: "088065 00400", availability: "Open 24 Hours" },
  { id: "med-6", name: "Changedia Medical", address: "Vasant Talkies Road", phone: "0241 235 7470", availability: "" },
  { id: "med-7", name: "Janseva Medical", address: "Shop No. 02, Plot No. 32, near Kakasaheb Mhaske Medical College, Bolhegaon", phone: "079720 92313", availability: "" },
  { id: "med-8", name: "Vishweshwar Medical", address: "Shop No. 01", phone: "", availability: "" },
  { id: "med-9", name: "Zopadi 24x7 Medical", address: "Shop No. 4, Ground Floor, Zopadi Canteen, Omkar Apartment, Nagar-Manmad Road", phone: "082754 50791", availability: "Open 24 Hours" },
  { id: "med-10", name: "Mahalakshmi Pharma", address: "4QG2+P2H", phone: "099758 77310", availability: "Open 24 Hours" },
  { id: "med-11", name: "Wellness Forever Pharmacy – Kushtadham Road", address: "Shop No. 1, Ariana Apartment, Kushtadham Road, Bhistbagh Chowk", phone: "086051 59159", availability: "" },
  { id: "med-12", name: "Wellness Forever Pharmacy – Maliwada Bus Stand", address: "Pune - Ahilyanagar Highway, opposite Maliwada Bus Stand", phone: "086559 68445", availability: "Open 24 Hours" },
  { id: "med-13", name: "Hashmi Pharmacy", address: "Shop No. 03, Main Road", phone: "099366 49292", availability: "Open 24 Hours" },
  { id: "med-14", name: "MedPlus Chanakya Chowk", address: "Shop No. 6 & 7, ITI Chowk, Saisona Paradise, Chanakya Chowk, Burudgaon Road", phone: "093923 02547", availability: "" },
  { id: "med-15", name: "MedPlus Akashwani Professor Colony", address: "Shop No. 5 & 6, Professor Colony, opposite Akashwani", phone: "063016 24795", availability: "" },
  { id: "med-16", name: "PrimeMeds Pharma", address: "Gulmohar Road, near Samarth School", phone: "082920 68282", availability: "Open 24 Hours" },
  { id: "med-17", name: "Shree Medical", address: "Ahilyanagar, Maharashtra", phone: "099608 62583", availability: "" },
  { id: "med-18", name: "Prashant Medical & General Store", address: "Shop No. 1, Saket Apartment, Pipeline Road, near Bharat Petroleum", phone: "098810 59243", availability: "" },
  { id: "med-19", name: "Khedkar Medicals", address: "Nayara Petrol Pump Chowk, Balikashram Road", phone: "090280 31783", availability: "" },
  { id: "med-20", name: "Shree Ganesh Medical & General Store", address: "Shop No. 1, Barsakar Complex, Raghvendra Swami Mandir Road", phone: "072193 81310", availability: "Open 24 Hours" },
];

export const CIVIL_HOSPITAL = {
  name: "Civil Hospital / District Hospital, Ahilyanagar",
  address: "Tarakpur Road, Opposite Sarda College, Near Patrakar Chowk, Ahilyanagar, Maharashtra 414001",
  phone: "0241-2430506",
};

export const SAVEDI_FIRE_SUBSTATION = {
  name: "Savedi Fire and Rescue Substation",
  address: "Contact details to be verified",
  phone: "Contact details to be verified",
};

export function getGoogleMapsSearchUrl(queryText) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryText)}`;
}