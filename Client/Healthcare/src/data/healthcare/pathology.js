import {
  deriveArea,
  extractPincode,
  getAreaCoordinatesWithJitter,
} from '../../utils/healthcareHelpers';

const PATHOLOGY_IMAGES = [
  'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
];

const RAW_PATHOLOGY = [
  {
    name: 'Metropolis Labs — Bhistabag Chowk',
    facilityType: 'NABL-Accredited Pathology & Blood Testing Lab',
    address: 'Plot No. 04, Kushthadham Road, Near Chintamani Colony, Bhistabag Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 66001',
    specialties: ['Hematology', 'Clinical Biochemistry', 'Hormonal Assays', 'Allergy Panels & Full Body Checkups'],
    doctors: [
      { name: 'Dr. Arvind Deshmukh', role: 'Chief Pathologist', qualification: 'MD Pathology' },
      { name: 'Dr. Sneha Kulkarni', role: 'Clinical Biochemist', qualification: 'DNB Pathology' },
    ],
    info: 'High-accuracy diagnostic laboratory offering 60-minute home sample collection across Savedi, automated barcode tracking, and digital WhatsApp/email reports within 6 hours.',
  },
  {
    name: 'Lupin Diagnostics — Market Yard Road',
    facilityType: 'National Reference Pathology Lab',
    address: 'Below Savata Lodge, Kothi Yash Palace Road, Market Yard Road, Ahilyanagar - 414001',
    contact: '+91 98220 66002',
    specialties: ['CBC', 'HbA1c', 'Thyroid Profile', 'Liver & Kidney Function Tests', 'Vitamin B12/D3 & Fever Panels'],
    doctors: [
      { name: 'Dr. Milind Patwardhan', role: 'Senior Pathologist', qualification: 'MD Pathology' },
      { name: 'Dr. Pooja Joshi', role: 'Consultant Microbiologist', qualification: 'MD Microbiology' },
    ],
    info: '100% NABL-accredited laboratory featuring smart trend-analysis health reports, temperature-controlled sample logistics, wheelchair accessibility, and free home phlebotomy.',
  },
  {
    name: 'Agilus Diagnostics — Sarasnagar',
    facilityType: 'Clinical Pathology & Preventive Lab',
    address: 'Sr. No. 129, Ground Floor, Iwale Nagar, Near Bhavani Nagar, Sarasnagar, Ahilyanagar - 414001',
    contact: '+91 98220 66003',
    specialties: ['Diabetes & Heart Profiles', 'Autoimmune & Cancer Markers', 'Beta hCG', 'Allergy & Pediatric Blood Tests'],
    doctors: [
      { name: 'Dr. Vaishali Bhosale', role: 'Lab Director & Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Modern pathology center offering pre-marriage, student, and senior citizen wellness packages with quick morning doorstep collection.',
  },
  {
    name: 'Dr. Tanwade Computerized Pathology Lab',
    facilityType: 'Clinical Pathology & Cytology Lab',
    address: 'Station Road, Opposite Tarakpur Bus Stand, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 66004',
    specialties: ['Routine Hematology', 'Coagulation Profiles (PT/INR)', 'Serology', 'Urine & Stool Culture'],
    doctors: [
      { name: 'Dr. Suhas Tanwade', role: 'Senior Pathologist', qualification: 'MD Pathology' },
      { name: 'Dr. Madhuri Tanwade', role: 'Clinical Pathologist', qualification: 'DCP' },
    ],
    info: 'Well-established central pathology lab known for urgent pre-operative blood panels, dengue/malaria rapid antigen & ELISA testing, and reliable reporting.',
  },
  {
    name: 'Shinde Diagnostics & Pathology Laboratory',
    facilityType: 'Multispeciality Pathology Lab',
    address: 'Gulmohar Road, Near Premdan Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 66005',
    specialties: ['Clinical Chemistry', 'Thyroid & Fertility Hormones', 'Lipid Profile', 'Iron Studies & Hb Electrophoresis'],
    doctors: [
      { name: 'Dr. Rajendra Shinde', role: 'Consultant Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Automated clinical laboratory equipped with fully automated biochemistry analyzers, pediatric micro-sampling, and home collection across Gulmohar and Tapovan Road.',
  },
  {
    name: 'Omega Diagnostic & Pathology Centre',
    facilityType: 'Pathology & Microbiology Lab',
    address: 'Balikashram Road, Near Delhi Gate, Ahilyanagar - 414001',
    contact: '+91 98220 66006',
    specialties: ['Blood Culture & Sensitivity', 'Sputum AFB', 'Dengue/Typhoid Serology', 'Renal & Liver Profiles'],
    doctors: [
      { name: 'Dr. Prashant Jadhav', role: 'Microbiologist & Pathologist', qualification: 'MD Microbiology' },
    ],
    info: 'Hygienic pathology and microbiology lab offering rapid infection diagnostics, antibiotic sensitivity testing, and affordable senior citizen blood checkups.',
  },
  {
    name: 'Manthan Clinical Laboratory',
    facilityType: 'Clinical Pathology Lab',
    address: 'Pipeline Road, Near Bhutkarwadi Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 66007',
    specialties: ['Complete Blood Count', 'Fasting/PP Blood Sugar', 'HbA1c', 'Electrolytes & Thyroid Screening'],
    doctors: [
      { name: 'Dr. Nilesh Tambe', role: 'Consulting Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Neighborhood clinical laboratory providing same-day morning test results, diabetes monitoring packages, and gentle home blood collection.',
  },
  {
    name: 'Medisure Clinical Laboratory',
    facilityType: 'Automated Pathology Lab',
    address: 'Tapovan Road, Near Nirmal Nagar, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 66008',
    specialties: ['Preventive Health Checkups', 'Vitamin Panels', 'Arthritis Profile (RA/CRP/Uric Acid) & Cardiac Markers'],
    doctors: [
      { name: 'Dr. Kavita Pawar', role: 'Clinical Pathologist', qualification: 'DNB Pathology' },
    ],
    info: 'ISO-certified pathology facility with online portal report access, corporate health screening, and dedicated early-morning fasting collection slots.',
  },
  {
    name: 'Aastha Pathology Laboratory',
    facilityType: 'Clinical Pathology & Hematology Lab',
    address: 'Nagar–Pune Highway, Near Ambika Bus Stop, Kedgaon, Ahilyanagar - 414005',
    contact: '+91 98220 66009',
    specialties: ['Antenatal Pregnancy Profiles', 'Blood Grouping', 'CBC', 'Thyroid & Fever Panels'],
    doctors: [
      { name: 'Dr. Sagar Walzade', role: 'Consultant Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Trusted diagnostic lab serving Kedgaon and Shahu Nagar with rapid 2-hour fever test turnaround, pregnancy blood panels, and doorstep sample pickup.',
  },
  {
    name: 'Hitech Computerized Pathology Lab',
    facilityType: 'Clinical Pathology Lab',
    address: 'Kalyan Road, Near Jadhav Petrol Pump, Ahilyanagar - 414001',
    contact: '+91 98220 66010',
    specialties: ['Hematology', 'Clinical Biochemistry', 'Kidney & Liver Profiles', 'Semen Analysis'],
    doctors: [
      { name: 'Dr. Hemant Sonawane', role: 'Pathologist & Lab Director', qualification: 'DCP, MD Pathology' },
    ],
    info: 'Modern computerized laboratory featuring dual-cell counters, strict internal quality control, and subsidized diagnostic rates for senior citizens.',
  },
  {
    name: 'N Square Diagnostics & Pathology Lab',
    facilityType: 'Pathology & Preventive Health Lab',
    address: 'Nagapur MIDC Road, Near Bolhegaon Phata, Nagapur, Ahilyanagar - 414111',
    contact: '+91 98220 66011',
    specialties: ['Pre-Employment Industrial Checkups', 'CBC', 'Lipid Profile', 'Liver Function & Heavy Metal Screening'],
    doctors: [
      { name: 'Dr. Mahendra Gawali', role: 'Consulting Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Diagnostic laboratory catering to Nagapur MIDC industrial staff and Bolhegaon residents with corporate annual health camps and home collection.',
  },
  {
    name: 'Manipal TRUtest Pathology Collection & Lab Center',
    facilityType: 'Reference Pathology Lab',
    address: 'Professor Colony Chowk, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 66012',
    specialties: ['Histopathology', 'Molecular PCR', 'Hormone Panels', 'Diabetes & Cardiac Risk Profiles'],
    doctors: [
      { name: 'Dr. Anjali Gore', role: 'Senior Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Part of the Manipal diagnostic network, providing specialized oncology markers, infectious disease PCR panels, and app-based report tracking.',
  },
  {
    name: 'Redcliffe Labs — Savedi Collection & Processing Hub',
    facilityType: 'Digital Pathology & Home Collection Lab',
    address: 'Gulmohar Road, Near Hotel Sanket, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 66013',
    specialties: ['Smart Full Body Checkups', 'Thyroid', 'HbA1c', 'Vitamin D/B12', 'Allergy & Genetic Screening'],
    doctors: [
      { name: 'Dr. Deepak Bhandari', role: 'Regional Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Technology-driven pathology service offering 1-hour doorstep sample collection across Ahilyanagar, cold-chain transport, and interactive smart health reports.',
  },
  {
    name: 'Sai Krupa Pathology & Blood Testing Lab',
    facilityType: 'Clinical Pathology Lab',
    address: 'Bhingar Camp Road, Near Cantonment Board, Bhingar, Ahilyanagar - 414002',
    contact: '+91 98220 66014',
    specialties: ['Routine Blood & Urine Tests', 'Fever Profiles', 'Thyroid & Diabetes Monitoring'],
    doctors: [
      { name: 'Dr. Sunita Tambe', role: 'Consultant Pathologist', qualification: 'DCP, MD Pathology' },
    ],
    info: 'Accessible neighborhood pathology lab serving Bhingar and Camp areas with affordable blood test packages and home visits for elderly patients.',
  },
  {
    name: 'Hindlabs Pathology & Blood Testing Center',
    facilityType: 'Government-Partnered Pathology Lab',
    address: 'Jai Residency, Near Jagdamba Cloth, Bhistabag Chowk, Pipeline Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 66015',
    specialties: ['Complete Blood Panels', 'Hormonal Assays', 'Infectious Serology & Preventive Health Packages'],
    doctors: [
      { name: 'Dr. Vikramaditya Shinde', role: 'Chief Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Standardized diagnostic laboratory providing reliable pathology testing at transparent, affordable pricing with digital report delivery.',
  },
];

export const pathologyData = RAW_PATHOLOGY.map((item, idx) => {
  const area = deriveArea(item.address);
  const { lat, lng } = getAreaCoordinatesWithJitter(area, idx + 95);
  return {
    id: `path-${idx + 1}`,
    category: 'pathology',
    name: item.name,
    facilityType: item.facilityType,
    address: item.address,
    area,
    pincode: extractPincode(item.address),
    contact: item.contact,
    specialties: item.specialties,
    doctors: item.doctors,
    info: item.info,
    image: PATHOLOGY_IMAGES[idx % PATHOLOGY_IMAGES.length],
    lat,
    lng,
    isMajor: false,
  };
});
