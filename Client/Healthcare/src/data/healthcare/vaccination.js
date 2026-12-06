import {
  deriveArea,
  extractPincode,
  getAreaCoordinatesWithJitter,
} from '../../utils/healthcareHelpers';

const VACCINATION_IMAGES = [
  'https://images.unsplash.com/photo-1615631648086-325025c9e51e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
];

const RAW_VACCINATION = [
  {
    name: 'District Civil Hospital Immunization Center',
    facilityType: 'Government District Hospital Vaccination Unit',
    address: 'Tarakpur Road, Near Civil Hospital Chowk, Savedi, Ahilyanagar - 414001',
    contact: '+91 98220 77001',
    vaccines: ['Universal Immunization Program (BCG, OPV, Pentavalent, Rotavirus, Measles-Rubella, DPT)', 'Anti-Rabies & Tetanus Toxoid'],
    doctors: [
      { name: 'Dr. Suresh Auti', role: 'District Immunization Officer', qualification: 'MBBS, DPH' },
      { name: 'Dr. Sunita Tambe', role: 'Pediatric Medical Officer', qualification: 'MBBS, DCH' },
    ],
    info: 'Primary government immunization hub providing free childhood, maternal, and emergency anti-rabies vaccinations with dedicated cold-chain storage.',
    isMajor: true,
  },
  {
    name: 'Savitribai Phule Sankul Civil Health Post — Savedi',
    facilityType: 'Municipal Urban Health & Vaccination Post',
    address: 'Savitribai Phule Sankul, TV Center Road, Near Akashwani Kendra, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 77002',
    vaccines: ['Infant & Child Routine Immunization', 'Td Maternal Vaccines', 'Adult Booster & Seasonal Flu Shots'],
    doctors: [
      { name: 'Dr. Vandana Deshmukh', role: 'Urban Health Medical Officer', qualification: 'MBBS' },
    ],
    info: 'Ahilyanagar Municipal Corporation (AMC) civic vaccination post offering scheduled weekly pediatric immunization sessions and digital U-WIN/Co-WIN certification.',
  },
  {
    name: 'Jijamata Urban Health Center (UHC)',
    facilityType: 'Municipal Urban Health & Vaccination Center',
    address: 'Bhosle Akhada, Bandgarden Road, Ahilyanagar - 414001',
    contact: '+91 98220 77003',
    vaccines: ['National Childhood Immunization Schedule', 'Hepatitis B', 'Td & Adult Vaccines'],
    doctors: [
      { name: 'Dr. Nitin Zaware', role: 'Medical Officer', qualification: 'MBBS' },
    ],
    info: 'High-capacity civic health center providing free infant vaccinations, antenatal immunization counseling, and walk-in registration.',
  },
  {
    name: 'Mukundnagar Urban Health Center (UHC)',
    facilityType: 'Municipal Urban Health & Vaccination Center',
    address: 'Main Road, Mukundnagar, Ahilyanagar - 414001',
    contact: '+91 98220 77004',
    vaccines: ['Infant & Toddler Routine Vaccines', 'Measles-Rubella', 'Vitamin A Supplementation & Adult Boosters'],
    doctors: [
      { name: 'Dr. Kavita Pawar', role: 'Lady Medical Officer', qualification: 'MBBS' },
    ],
    info: 'Community immunization clinic serving Mukundnagar and surrounding wards with temperature-monitored ILR vaccine storage and maternal tracking.',
  },
  {
    name: 'Nagapur UHC (Kakasaheb Mhaske Hospital Vaccination Unit)',
    facilityType: 'Urban Health & Industrial Vaccination Center',
    address: 'Nagapur MIDC Road, Near Bolhegaon Phata, Nagapur, Ahilyanagar - 414111',
    contact: '+91 98220 77005',
    vaccines: ['Child Routine Immunization', 'Hepatitis B', 'Typhoid & Industrial Tetanus/Rabies Vaccines'],
    doctors: [
      { name: 'Dr. Mahendra Gawali', role: 'Medical Officer', qualification: 'MBBS' },
    ],
    info: 'Civic and industrial health vaccination center catering to Nagapur MIDC families and Bolhegaon residents with weekday immunization OPDs.',
  },
  {
    name: 'Cantonment Board General Hospital Vaccination Wing',
    facilityType: 'Cantonment Hospital Immunization Unit',
    address: 'Bhingar Camp Road, Cantonment Area, Bhingar, Ahilyanagar - 414002',
    contact: '+91 98220 77006',
    vaccines: ['Pediatric Routine Vaccines', 'Pneumococcal (PCV)', 'Influenza', 'Typhoid & Anti-Rabies'],
    doctors: [
      { name: 'Dr. Ganesh Pawar', role: 'Resident Medical Officer', qualification: 'MBBS' },
    ],
    info: 'Well-maintained public hospital immunization department serving Bhingar and Camp residents with morning vaccination clinics and digital health records.',
  },
  {
    name: 'Balaji Child Care & Complete Vaccination Clinic',
    facilityType: 'Private Pediatric & Travel Vaccination Center',
    address: 'Tapovan Road, Near Nirmal Nagar, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 77007',
    vaccines: ['Painless Hexavalent (6-in-1)', 'Meningococcal', 'Varicella (Chickenpox)', 'Hepatitis A', 'HPV & Pneumococcal Vaccines'],
    doctors: [
      { name: 'Dr. Sunil Sable', role: 'Senior Pediatrician & Immunization Specialist', qualification: 'MD Pediatrics' },
      { name: 'Dr. Rachana Sable', role: 'Consultant Pediatrician', qualification: 'DNB Pediatrics' },
    ],
    info: 'Specialized private vaccination clinic maintaining strict 2°C–8°C digital cold-chain storage, automated SMS due-date reminders, and painless pediatric shots.',
  },
  {
    name: 'Saideep Healthcare Preventive & Travel Vaccination Clinic',
    facilityType: 'Multispeciality Hospital Immunization Desk',
    address: 'Viraj Estate, Behind Yashwant Colony, Tarakpur Bus Stand Road, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 77008',
    vaccines: ['International Travel Vaccines (Meningococcal, Typhoid, Hepatitis A/B, Rabies)', 'Adult Pneumonia', 'Shingles (Herpes Zoster) & HPV'],
    doctors: [
      { name: 'Dr. Hemant Patwardhan', role: 'Internal Medicine & Adult Immunization Specialist', qualification: 'MD Medicine' },
      { name: 'Dr. Sagar Jagtap', role: 'Consultant Pediatrician', qualification: 'MD Pediatrics' },
    ],
    info: 'Comprehensive hospital vaccination department offering student visa immunization certificates, senior citizen flu/pneumonia drives, and pediatric boosters.',
  },
  {
    name: "Sankalp Children's & Vaccination Hospital",
    facilityType: 'Pediatric & Adolescent Immunization Hospital',
    address: 'Station Road, Behind Sitaban Lawns, Maliwada, Ahilyanagar - 414001',
    contact: '+91 98220 77009',
    vaccines: ['All IAP-Recommended Newborn & Child Vaccines', 'Cervical Cancer (HPV) Vaccine & Annual Flu Shots'],
    doctors: [
      { name: 'Dr. Prashant Jadhav', role: 'Senior Pediatrician', qualification: 'MD Pediatrics' },
    ],
    info: "Dedicated children's hospital providing growth monitoring alongside scheduled childhood and adolescent immunizations with zero-wait booking slots.",
  },
  {
    name: 'Dr. Vikhe Patil Memorial Hospital Immunization Clinic',
    facilityType: 'Medical College Hospital Vaccination Center',
    address: 'Nagar–Manmad Highway, Vilad Ghat, Ahilyanagar - 414111',
    contact: '+91 98220 77010',
    vaccines: ['Universal Immunization Vaccines', 'Anti-Rabies Clinic (ARC)', 'Hepatitis B & Maternal Immunization'],
    doctors: [
      { name: 'Dr. Sharad Vikhe', role: 'Professor & Head of Pediatrics', qualification: 'MD Pediatrics' },
      { name: 'Dr. Anjali Gore', role: 'Community Medicine & Immunization Officer', qualification: 'MD PSM' },
    ],
    info: 'Large tertiary teaching hospital operating a daily pediatric immunization OPD and a dedicated 24x7 animal-bite anti-rabies vaccination clinic.',
    isMajor: true,
  },
  {
    name: "Moraya Children's & Immunization Hospital",
    facilityType: 'Pediatric Hospital & Vaccination Center',
    address: 'Kashid Heights, 2nd Floor, Station Road, Ahilyanagar - 414001',
    contact: '+91 98220 77011',
    vaccines: ['Painless Infant Vaccines', 'Rotavirus', 'MMR', 'Chickenpox', 'Typhoid Conjugate & Flu Vaccines'],
    doctors: [
      { name: 'Dr. Nitin Gaikwad', role: 'Consultant Pediatrician & Neonatologist', qualification: 'MD Pediatrics' },
    ],
    info: 'Child-friendly pediatric clinic offering gentle vaccination administration, pre-vaccination fever counseling, and digital immunization booklets.',
  },
  {
    name: 'Kedgaon Primary Health & Immunization Center',
    facilityType: 'Civic Primary Health & Vaccination Post',
    address: 'Shahu Nagar, Near Kedgaon Devi Mandir, Kedgaon, Ahilyanagar - 414005',
    contact: '+91 98220 77012',
    vaccines: ['Infant Routine Immunization', 'Maternal Td Vaccines', 'JE & Measles-Rubella Drives'],
    doctors: [
      { name: 'Dr. Sachin Kardile', role: 'Medical Officer', qualification: 'MBBS' },
    ],
    info: 'Public vaccination center serving Kedgaon and Pune Highway neighborhoods with scheduled weekly immunization days and free essential vaccines.',
  },
  {
    name: 'Matoshree Women & Newborn Vaccination Center',
    facilityType: 'Maternity & Neonatal Immunization Hospital',
    address: 'Balikashram Road, Near Mahalaxmi Udyan, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 77013',
    vaccines: ['Birth-Dose Vaccines (BCG, OPV-0, Hep-B)', 'Tdap Pregnancy Vaccines', 'HPV & Infant Boosters'],
    doctors: [
      { name: 'Dr. Madhuri Kulkarni', role: 'Senior Obstetrician & Gynecologist', qualification: 'MD OBGY' },
      { name: 'Dr. Priyanka Patil', role: 'Consultant Neonatologist', qualification: 'DCH, DNB' },
    ],
    info: 'Maternity and newborn care hospital offering immediate birth-dose immunization, antenatal Tdap protection, and adolescent cervical cancer vaccination.',
  },
  {
    name: 'Naik Pediatric & Vaccination Center',
    facilityType: 'Pediatric & Immunization Clinic',
    address: 'Nagar–Shirdi Road, Near Premdan Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 77014',
    vaccines: ['Complete IAP Pediatric Vaccination Schedule', 'Catch-Up Immunizations & Seasonal Influenza'],
    doctors: [
      { name: 'Dr. Vijay Naik', role: 'Senior Pediatrician', qualification: 'MD Pediatrics' },
    ],
    info: 'Established Savedi pediatric center providing personalized catch-up vaccination schedules for missed doses and cold-chain certified biologics.',
  },
  {
    name: 'Ahmednagar Community Health Center (CHC) Immunization Unit',
    facilityType: 'Government Community Health Center',
    address: 'Herambha Colony, Bhistabag Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 77015',
    vaccines: ['Universal Immunization Program Vaccines', 'Anti-Rabies', 'Tetanus & Senior Citizen Wellness Vaccines'],
    doctors: [
      { name: 'Dr. Ashwini Shelke', role: 'Consultant Pediatrician', qualification: 'MD Pediatrics' },
      { name: 'Dr. Vilas Gore', role: 'Senior Medical Officer', qualification: 'MD Medicine' },
    ],
    info: 'Government community health facility providing free routine immunizations, maternal care, and public health vaccination campaigns for Savedi residents.',
  },
];

export const vaccinationData = RAW_VACCINATION.map((item, idx) => {
  const area = deriveArea(item.address);
  const { lat, lng } = getAreaCoordinatesWithJitter(area, idx + 110);
  return {
    id: `vacc-${idx + 1}`,
    category: 'vaccination',
    name: item.name,
    facilityType: item.facilityType,
    address: item.address,
    area,
    pincode: extractPincode(item.address),
    contact: item.contact,
    vaccines: item.vaccines,
    doctors: item.doctors,
    info: item.info,
    image: VACCINATION_IMAGES[idx % VACCINATION_IMAGES.length],
    lat,
    lng,
    isMajor: Boolean(item.isMajor),
  };
});
