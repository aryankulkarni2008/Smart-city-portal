import { GOVERNMENT_SCHOOLS } from "./governmentSchools";
import { PRIVATE_SCHOOLS, PRIVATE_SCHOOLS_GROUPS } from "./privateSchools";
import { COLLEGES, COLLEGES_GROUPS } from "./colleges";
import { ENGINEERING_COLLEGES } from "./engineeringColleges";
import { POLYTECHNIC_COLLEGES } from "./polytechnicColleges";
import { UNIVERSITIES, UNIVERSITIES_GROUPS } from "./universities";
import { COACHING_CLASSES, COACHING_CLASSES_GROUPS } from "./coachingClasses";
import { LIBRARIES } from "./libraries";
import { STUDY_ROOMS, STUDY_ROOMS_GROUPS } from "./studyRooms";
import { COMPUTER_INSTITUTES, COMPUTER_INSTITUTES_GROUPS } from "./computerInstitutes";
import { SPORTS_ACADEMIES, SPORTS_ACADEMIES_GROUPS } from "./sportsAcademies";
import { STUDENT_ACCOMMODATION, STUDENT_ACCOMMODATION_GROUPS } from "./studentAccommodation";

export const EDUCATION_CATEGORIES = [
  {
    slug: "government-schools",
    name: "Government Schools",
    iconKey: "school",
    description: "Public, defence, and state-board schools across Ahilyanagar.",
    count: GOVERNMENT_SCHOOLS.length,
  },
  {
    slug: "private-schools",
    name: "Private Schools",
    iconKey: "building",
    description: "CBSE, international, convent, English-medium, and private high schools.",
    count: PRIVATE_SCHOOLS.length,
  },
  {
    slug: "colleges",
    name: "Colleges",
    iconKey: "graduation",
    description: "Junior and degree colleges across arts, science, and commerce.",
    count: COLLEGES.length,
  },
  {
    slug: "engineering-colleges",
    name: "Engineering Colleges",
    iconKey: "cpu",
    description: "Degree engineering campuses and technical institutes in Ahilyanagar.",
    count: ENGINEERING_COLLEGES.length,
  },
  {
    slug: "polytechnic-colleges",
    name: "Polytechnic Colleges",
    iconKey: "wrench",
    description: "Diploma technical education and polytechnic institutes.",
    count: POLYTECHNIC_COLLEGES.length,
  },
  {
    slug: "universities",
    name: "Universities",
    iconKey: "landmark",
    description: "District universities and major affiliating universities.",
    count: UNIVERSITIES.length,
  },
  {
    slug: "coaching-classes",
    name: "Coaching Classes",
    iconKey: "bookOpen",
    description: "JEE, NEET, MHT-CET, CA/CS, and academic coaching centers.",
    count: COACHING_CLASSES.length,
  },
  {
    slug: "libraries",
    name: "Libraries",
    iconKey: "library",
    description: "Public libraries, reading rooms, and abhyasikas.",
    count: LIBRARIES.length,
  },
  {
    slug: "study-rooms",
    name: "Study Rooms",
    iconKey: "lampDesk",
    description: "Quiet self-study spaces and reading halls for exam aspirants.",
    count: STUDY_ROOMS.length,
  },
  {
    slug: "computer-training-institutes",
    name: "Computer Training Institutes",
    iconKey: "monitor",
    description: "Tally, CAD, coding, MS-CIT, and digital skills training.",
    count: COMPUTER_INSTITUTES.length,
  },
  {
    slug: "sports-academy",
    name: "Sports Academy",
    iconKey: "trophy",
    description: "Cricket, badminton, chess, martial arts, and athletic coaching.",
    count: SPORTS_ACADEMIES.length,
  },
  {
    slug: "student-accommodation",
    name: "Student Accommodation",
    iconKey: "home",
    description: "Boys and girls hostels, PGs, and student housing options.",
    count: STUDENT_ACCOMMODATION.length,
  },
];

export const CATEGORY_DATA_MAP = {
  "government-schools": {
    items: GOVERNMENT_SCHOOLS,
    groups: null,
  },
  "private-schools": {
    items: PRIVATE_SCHOOLS,
    groups: PRIVATE_SCHOOLS_GROUPS,
  },
  colleges: {
    items: COLLEGES,
    groups: COLLEGES_GROUPS,
  },
  "engineering-colleges": {
    items: ENGINEERING_COLLEGES,
    groups: null,
  },
  "polytechnic-colleges": {
    items: POLYTECHNIC_COLLEGES,
    groups: null,
  },
  universities: {
    items: UNIVERSITIES,
    groups: UNIVERSITIES_GROUPS,
  },
  "coaching-classes": {
    items: COACHING_CLASSES,
    groups: COACHING_CLASSES_GROUPS,
  },
  libraries: {
    items: LIBRARIES,
    groups: null,
  },
  "study-rooms": {
    items: STUDY_ROOMS,
    groups: STUDY_ROOMS_GROUPS,
  },
  "computer-training-institutes": {
    items: COMPUTER_INSTITUTES,
    groups: COMPUTER_INSTITUTES_GROUPS,
  },
  "sports-academy": {
    items: SPORTS_ACADEMIES,
    groups: SPORTS_ACADEMIES_GROUPS,
  },
  "student-accommodation": {
    items: STUDENT_ACCOMMODATION,
    groups: STUDENT_ACCOMMODATION_GROUPS,
  },
};

export const FILTER_TYPE_OPTIONS = [
  "All Institutions",
  "Government Schools",
  "Private Schools",
  "Colleges",
  "Engineering Colleges",
  "Polytechnic Colleges",
  "Universities",
  "Coaching Classes",
];

export const GOVERNMENT_POLYTECHNIC_DATA = {
  id: "gp-ahilyanagar",
  institutionName: "Government Polytechnic Ahilyanagar",
  category: "Polytechnic Colleges",
  institutionType: "Polytechnic Colleges",
  address: "Burudgaon Road (near ITI, Bhavani Nagar), Ahilyanagar, Maharashtra – 414001",
  locality: "Burudgaon Road, Bhavani Nagar",
  city: "Ahilyanagar",
  pincode: "414001",
  campusSize: "Approximately 17.39 acres",
  establishedYear: 1990,
  formerName: "Government Polytechnic Ahmednagar",
  approval: "AICTE approved; affiliated with MSBTE",
  contactNumber: "0241-2346192",
  email: "principal@gpnagar.ac.in",
  website: "https://gpnagar.ac.in/index.php",
  admissionUrl: "https://www.gpnagar.ac.in/AdmissionInformation.php",
  description:
    "Government Polytechnic Ahilyanagar (formerly known as Government Polytechnic Ahmednagar) is a state-run technical diploma institute established in 1990. It is approved by AICTE and affiliated with the Maharashtra State Board of Technical Education (MSBTE).",
  admissionSummary: {
    eligibility: "Class 10 / SSC",
    duration: "3 years full-time diploma",
    process: "Admission through state merit and centralized counselling norms.",
    scholarships: "Government scholarships for eligible students.",
    updatesNote: "Check the official admission information page for current cycle schedules.",
  },
  branches: [
    { name: "Civil Engineering", intake: 60 },
    { name: "Computer Engineering", intake: 60 },
    { name: "Computer Technology", intake: 60 },
    { name: "Electrical Engineering", intake: 60 },
    { name: "Electronics & Telecommunication Engineering", intake: 60 },
    { name: "Instrumentation Engineering", intake: 40 },
    { name: "Mechanical Engineering", intake: 120 },
    { name: "Production Engineering", intake: 60 },
  ],
  totalApproximateIntake: 520,
  facilities: [
    "Departmental Laboratories",
    "Central Library",
    "Sports Facilities",
    "Training and Placement Cell",
    "Boys Hostel",
    "Girls Hostel",
  ],
  recruiters: ["L&T", "Bajaj", "Mahindra", "Tata Motors", "Thermax"],
  latitude: null,
  longitude: null,
};

function toInstitutionRecord(item, categoryName, idx) {
  const isGP = item.name === "Government Polytechnic Ahilyanagar";
  return {
    _id: item.id || `${categoryName}-${idx}`,
    institutionName: item.name,
    category: categoryName,
    institutionType: categoryName,
    typeBadge: item.type || categoryName,
    address: item.address || "",
    locality: "",
    city: "Ahilyanagar",
    description: item.description || "",
    contactNumber: item.contactNumber || "",
    email: item.email || "",
    website: item.website
      ? item.website.startsWith("http")
        ? item.website
        : `https://${item.website}`
      : isGP
      ? GOVERNMENT_POLYTECHNIC_DATA.website
      : "",
    hours: item.hours || "",
    status: item.status || "",
    image: item.image || "",
    rating: typeof item.rating === "number" ? item.rating : null,
    reviewCount: 0,
    courses: isGP ? GOVERNMENT_POLYTECHNIC_DATA.branches.map((b) => `Diploma in ${b.name}`) : [],
    facilities: isGP ? GOVERNMENT_POLYTECHNIC_DATA.facilities : [],
    scholarships: isGP ? ["Government scholarships for eligible students (verify on official portal)"] : [],
    notices: isGP ? ["Refer to official admission information page for 2026–27 updates."] : [],
    admissionInformation: isGP
      ? "Class 10 / SSC eligibility; 3-year diploma via state merit & centralized counselling."
      : "Information not available",
    feesInformation: "Information not available",
    latitude: null,
    longitude: null,
    isVerifiedForAds: isGP || categoryName === "Universities" || categoryName === "Engineering Colleges",
    createdAt: "2026-01-10T00:00:00.000Z",
  };
}

export const INITIAL_INSTITUTIONS = [
  ...GOVERNMENT_SCHOOLS.map((item, i) => toInstitutionRecord(item, "Government Schools", i)),
  ...PRIVATE_SCHOOLS.map((item, i) => toInstitutionRecord(item, "Private Schools", i)),
  ...COLLEGES.map((item, i) => toInstitutionRecord(item, "Colleges", i)),
  ...ENGINEERING_COLLEGES.map((item, i) => toInstitutionRecord(item, "Engineering Colleges", i)),
  ...POLYTECHNIC_COLLEGES.map((item, i) => toInstitutionRecord(item, "Polytechnic Colleges", i)),
  ...UNIVERSITIES.map((item, i) => toInstitutionRecord(item, "Universities", i)),
  ...COACHING_CLASSES.map((item, i) => toInstitutionRecord(item, "Coaching Classes", i)),
  ...LIBRARIES.map((item, i) => toInstitutionRecord(item, "Libraries", i)),
  ...STUDY_ROOMS.map((item, i) => toInstitutionRecord(item, "Study Rooms", i)),
  ...COMPUTER_INSTITUTES.map((item, i) => toInstitutionRecord(item, "Computer Training Institutes", i)),
  ...SPORTS_ACADEMIES.map((item, i) => toInstitutionRecord(item, "Sports Academy", i)),
  ...STUDENT_ACCOMMODATION.map((item, i) => toInstitutionRecord(item, "Student Accommodation", i)),
];

export const COURSE_CATALOG = [
  { id: "c-1", name: "Primary Education", type: "School Education", institution: "Podar International School Ahilyanagar (CBSE)", address: "Kotkar Nagar, Kedgaon, Ahilyanagar", duration: "Classes 1–5", eligibility: "Age norms per education board", phone: "" },
  { id: "c-2", name: "Secondary Education", type: "School Education", institution: "Auxilium Convent High School Ahilyanagar", address: "Savedi Road, Ahilyanagar", duration: "Classes 6–10", eligibility: "Completion of primary stage", phone: "" },
  { id: "c-3", name: "Higher Secondary Education", type: "School Education", institution: "Ahmednagar College", address: "Station Road, Ahilyanagar", duration: "2 Years (Class 11–12)", eligibility: "SSC / Class 10 passed", phone: "" },
  { id: "c-4", name: "Science", type: "School Education", institution: "Residential Junior College Ahilyanagar", address: "Lal Taki Road, Tarakpur, Ahilyanagar", duration: "2 Years", eligibility: "SSC / Class 10 passed", phone: "" },
  { id: "c-5", name: "Commerce", type: "School Education", institution: "K G College of Arts and Commerce Ahilyanagar", address: "Kings Rd, Fort Area, Ahilyanagar", duration: "2 Years", eligibility: "SSC / Class 10 passed", phone: "" },
  { id: "c-6", name: "Arts", type: "School Education", institution: "Ahmednagar College", address: "Station Road, Ahilyanagar", duration: "2 Years", eligibility: "SSC / Class 10 passed", phone: "" },
  { id: "c-7", name: "B.A.", type: "Degree Courses", institution: "Ahmednagar College", address: "Station Road, Ahilyanagar", duration: "3 Years", eligibility: "HSC / Class 12", phone: "" },
  { id: "c-8", name: "B.Com.", type: "Degree Courses", institution: "New Arts, Commerce and Science College", address: "Laltaki Road, Tarakpur, Ahilyanagar", duration: "3 Years", eligibility: "HSC / Class 12", phone: "" },
  { id: "c-9", name: "B.Sc.", type: "Degree Courses", institution: "New Arts, Commerce and Science College", address: "Laltaki Road, Tarakpur, Ahilyanagar", duration: "3 Years", eligibility: "HSC / Class 12 (Science)", phone: "" },
  { id: "c-10", name: "BBA", type: "Degree Courses", institution: "Pemraj Sarda college", address: "Savedi Rd, Tarakpur, Ahilyanagar", duration: "3 Years", eligibility: "HSC / Class 12", phone: "" },
  { id: "c-11", name: "BCA", type: "Degree Courses", institution: "Pemraj Sarda college", address: "Savedi Rd, Tarakpur, Ahilyanagar", duration: "3 Years", eligibility: "HSC / Class 12", phone: "" },
  { id: "c-12", name: "BCS", type: "Degree Courses", institution: "Radhabai Kale Mahila Mahavidyalaya", address: "Tarakpur, Ahilyanagar", duration: "3 Years", eligibility: "HSC / Class 12 (Science)", phone: "" },
  ...GOVERNMENT_POLYTECHNIC_DATA.branches.map((b, idx) => ({
    id: `c-gp-${idx + 1}`,
    name: `Diploma in ${b.name}`,
    type: "Engineering and Technical Courses",
    institution: GOVERNMENT_POLYTECHNIC_DATA.institutionName,
    address: GOVERNMENT_POLYTECHNIC_DATA.address,
    duration: "3 Years",
    eligibility: "Class 10 / SSC",
    phone: GOVERNMENT_POLYTECHNIC_DATA.contactNumber,
  })),
  { id: "c-eng-1", name: "B.E. Computer Engineering", type: "Engineering and Technical Courses", institution: "Dr. Vithalrao Vikhe Patil College of Engineering Ahilyanagar", address: "MIDC, Vilad Ghat, Wadgaon Gupta", duration: "4 Years", eligibility: "HSC / Diploma & Entrance norms", phone: "" },
  { id: "c-eng-2", name: "B.E. Mechanical Engineering", type: "Engineering and Technical Courses", institution: "Shri Chhatrapati Shivaji Maharaj College of Engineering", address: "Nepti, Kalyan - Ahilyanagar Hwy", duration: "4 Years", eligibility: "HSC / Diploma & Entrance norms", phone: "" },
  { id: "c-eng-3", name: "B.E. Civil Engineering", type: "Engineering and Technical Courses", institution: "G H Raisoni College of Engineering And Management Ahmednagar", address: "Pune Highway, Village Chass", duration: "4 Years", eligibility: "HSC / Diploma & Entrance norms", phone: "" },
  { id: "c-eng-4", name: "B.E. Electrical Engineering", type: "Engineering and Technical Courses", institution: "Adsul Technical Campus", address: "Chas, Nimblak By Pass Road", duration: "4 Years", eligibility: "HSC / Diploma & Entrance norms", phone: "" },
  { id: "c-pro-1", name: "Medicine & Allied Health Sciences", type: "Professional and Other Courses", institution: "Pravara Institute of Medical Sciences (PIMS), Loni", address: "Loni BK, Taluka Rahata, Ahilyanagar District", duration: "Per program norms", eligibility: "As per council norms", phone: "" },
  { id: "c-pro-2", name: "Agriculture", type: "Professional and Other Courses", institution: "Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri", address: "Taluka Rahuri, Ahilyanagar", duration: "Per program norms", eligibility: "As per university/board norms", phone: "+91 2426 243216" },
  { id: "c-pro-3", name: "Computer Applications & Tally", type: "Professional and Other Courses", institution: "Focus Computers", address: "Maliwada Ves, Ahilyanagar", duration: "Per program norms", eligibility: "As per institute norms", phone: "+91 98220 99709" },
  { id: "c-pro-4", name: "Web & Full-Stack Development", type: "Professional and Other Courses", institution: "Samyak Computer Classes (Savedi)", address: "Adarsha Colony, Savedi, Ahilyanagar", duration: "Per program norms", eligibility: "As per institute norms", phone: "+91 98220 99702" },
];

export const ADVERTISEMENT_TYPES = [
  "Admissions Open",
  "Fee Concession",
  "Scholarship Announcement",
  "New Course Launch",
  "Entrance Examination",
  "College Events",
  "Training Programs",
  "Campus Placement Announcements",
];

export const INITIAL_REVIEWS = [
  {
    _id: "rev-1",
    studentName: "Sample Student A",
    institutionName: "Government Polytechnic Ahilyanagar",
    rating: 5,
    date: "2026-10-12",
    title: "Structured diploma lab environment (Sample Entry)",
    description: "Client-side sample review entry for UI testing.",
    moderationStatus: "Approved",
  },
  {
    _id: "rev-2",
    studentName: "Sample Student B",
    institutionName: "Ahmednagar College",
    rating: 4,
    date: "2026-10-20",
    title: "Accessible central location (Sample Entry)",
    description: "Client-side sample review entry for layout testing.",
    moderationStatus: "Approved",
  },
];
