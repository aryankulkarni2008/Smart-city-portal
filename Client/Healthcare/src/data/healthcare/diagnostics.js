import {
  deriveArea,
  extractPincode,
  getAreaCoordinatesWithJitter,
} from '../../utils/healthcareHelpers';

const DIAGNOSTIC_IMAGES = [
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=800&q=80',
];

const RAW_DIAGNOSTICS = [
  {
    name: 'Matrix Diagnostic Centre (24x7 MRI, CT & Pathology)',
    facilityType: 'Advanced Radiology & Pathology Center',
    address: 'Jahagirdar Compound, Old Station Road, Beside Maliwada, Ahilyanagar - 414001',
    contact: '+91 98220 55001',
    specialties: ['High-Field MRI Scan', 'Multi-Slice CT Scan', 'Digital X-Ray', '4D Sonography', 'ECG & NABL-Aligned Pathology'],
    doctors: [
      { name: 'Dr. Arvind Kulkarni', role: 'Chief Consultant Radiologist', qualification: 'MD Radiodiagnosis' },
      { name: 'Dr. Snehalata Deshmukh', role: 'Consultant Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Round-the-clock emergency diagnostic and imaging center providing brain/spine/joint MRI, whole-body CT, same-day digital & print reports, and wheelchair-friendly access.',
  },
  {
    name: 'Unity CT & MRI Scan Centre',
    facilityType: 'Radiology & Cross-Sectional Imaging Center',
    address: 'Ground Floor, Sonali Building, Mahadev Nagar Corner, Savedi Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 55002',
    specialties: ['1.5 Tesla MRI', '64-Slice CT Scan', 'Color Doppler', 'Digital Mammography & OPG'],
    doctors: [
      { name: 'Dr. Milind Patwardhan', role: 'Senior Radiologist & Imaging Specialist', qualification: 'MD Radiology' },
      { name: 'Dr. Pooja Joshi', role: 'Consultant Radiologist', qualification: 'DNB Radiodiagnosis' },
    ],
    info: 'Dedicated diagnostic imaging facility offering cardiac CT angiography, contrast MRI studies, post-scan radiologist consultation, and rapid emergency reporting.',
  },
  {
    name: 'Diagnopein Radiology & Scan Centre',
    facilityType: 'Radiology & Diagnostic Center',
    address: 'Opposite Hotel Gulmohar Pride, Gulmohar Road Corner, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 55003',
    specialties: ['MRI Scan', 'Low-Radiation CT Scan', 'Ultrasound Sonography', 'Digital X-Ray & ECG'],
    doctors: [
      { name: 'Dr. Vikramaditya Shinde', role: 'Chief Radiologist', qualification: 'MD Radiodiagnosis' },
      { name: 'Dr. Anjali Gore', role: 'Sonography & Fetal Imaging Specialist', qualification: 'DMRD' },
    ],
    info: 'High-precision diagnostic imaging hub featuring fast-scan MRI protocols for patient comfort, low-dose CT imaging, and digital online report delivery.',
  },
  {
    name: 'Krsnaa Diagnostics — CT Scan & MRI Center',
    facilityType: 'Public-Private Diagnostic & Imaging Center',
    address: 'Tarakpur Road, Sarjepura Road, Opposite Sarda College, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 55004',
    specialties: ['CT Scan', 'MRI', 'Biochemistry', 'Hematology & Microbiology'],
    doctors: [
      { name: 'Dr. Prashant Jadhav', role: 'Consultant Radiologist', qualification: 'MD Radiology' },
      { name: 'Dr. Madhuri Kale', role: 'Senior Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'High-volume diagnostic center offering standardized MRI/CT imaging and comprehensive blood panels at accessible government-regulated rates.',
  },
  {
    name: 'Global Diagnostic & Biopsy Center',
    facilityType: 'Multispeciality Pathology & Histopathology Lab',
    address: 'Pipeline Road, Near Bhistabag Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 55005',
    specialties: ['Histopathology', 'FNAC Biopsy', 'Molecular Diagnostics', 'Hormone Assays & Full Body Checkups'],
    doctors: [
      { name: 'Dr. Rajendra Shinde', role: 'Chief Histopathologist & Cytologist', qualification: 'MD Pathology' },
      { name: 'Dr. Sayali Rathod', role: 'Clinical Biochemist & Pathologist', qualification: 'DNB Pathology' },
    ],
    info: 'Specialized pathology and biopsy center known for ultrasound-guided FNAC procedures, oncology tissue biopsies, and automated immunoassay testing.',
  },
  {
    name: 'Dr. Kardile Diagnostic & Nishkarsha Sonography Centre',
    facilityType: 'Sonography & Clinical Pathology Lab',
    address: 'Chitale Road, Near Chaupati Karanja, Ahilyanagar - 414001',
    contact: '+91 98220 55006',
    specialties: ['3D/4D Obstetric Sonography', 'Anomaly Scans', 'Color Doppler & Routine Pathology'],
    doctors: [
      { name: 'Dr. P. B. Kardile', role: 'Senior Sonologist & Radiologist', qualification: 'MD, DMRD' },
      { name: 'Dr. Sunita Kardile', role: 'Clinical Pathologist', qualification: 'DCP, MD' },
    ],
    info: 'Trusted diagnostic center offering antenatal fetal scans, abdominal/pelvic ultrasound, subsidized pathology packages, and fast digital reports.',
  },
  {
    name: 'Hindlabs Diagnostic & Pathology Center',
    facilityType: 'NABL-Standard Pathology & Preventive Health Lab',
    address: 'Jai Residency, Near Bhistabag Chowk, Pipeline Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 55007',
    specialties: ['Complete Blood Count', 'Thyroid', 'Lipid Profile', 'HbA1c', 'Vitamin Panels & Home Blood Collection'],
    doctors: [
      { name: 'Dr. Nilesh Tambe', role: 'Chief Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Automated clinical laboratory offering affordable full-body preventive health packages, barcode-tracked sample processing, and doorstep phlebotomy across Savedi.',
  },
  {
    name: 'Kulkarni Imaging & Sonography Centre',
    facilityType: 'Diagnostic Imaging & Ultrasound Center',
    address: 'Tapovan Road, Near Nirmal Nagar, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 55008',
    specialties: ['High-Resolution Ultrasound', 'Musculoskeletal Sonography', 'Digital X-Ray & ECG'],
    doctors: [
      { name: 'Dr. Mahesh Kulkarni', role: 'Consultant Radiologist', qualification: 'MD Radiodiagnosis' },
    ],
    info: 'Patient-friendly outpatient imaging center specializing in vascular Doppler studies, thyroid and breast ultrasound, and low-dose digital radiography.',
  },
  {
    name: 'Agilus Diagnostics (Pathology & Reference Lab)',
    facilityType: 'National Reference Pathology Lab',
    address: 'Station Road, Opposite Tarakpur Bus Stand, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 55009',
    specialties: ['Clinical Chemistry', 'Hematology', 'Immunology', 'Allergy Panels & Genetic Testing'],
    doctors: [
      { name: 'Dr. Vaishali Bhosale', role: 'Lab Director & Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Hygienic, ISO/NABL-compliant diagnostic collection and processing hub offering 3,000+ specialized blood and urine tests with SMS/WhatsApp report delivery.',
  },
  {
    name: 'Atharva Sonography & Fetal Medicine Clinic',
    facilityType: 'Obstetric Ultrasound & Diagnostic Center',
    address: 'Balikashram Road, Near Delhi Gate, Ahilyanagar - 414001',
    contact: '+91 98220 55010',
    specialties: ['NT-NB Scan', 'TIFFA Anomaly Scan', 'Fetal Echo', 'Follicular Monitoring & Color Doppler'],
    doctors: [
      { name: 'Dr. Swati Nagargoje', role: 'Fetal Medicine & Sonography Specialist', qualification: 'MD, Fellowship in Fetal Medicine' },
    ],
    info: "Dedicated women's diagnostic imaging center equipped with high-definition 4D ultrasound machines and detailed patient report counseling.",
  },
  {
    name: 'Dr. Walzade Diagnostic & Pathology Center',
    facilityType: 'Clinical Pathology & Health Checkup Lab',
    address: 'Nagar–Pune Highway, Near Ambika Bus Stop, Kedgaon, Ahilyanagar - 414005',
    contact: '+91 98220 55011',
    specialties: ['Biochemistry', 'Serology', 'Diabetes & Cardiac Risk Profiles', 'ECG & X-Ray'],
    doctors: [
      { name: 'Dr. Sagar Walzade', role: 'Consultant Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Fast-turnaround diagnostic center serving Kedgaon and Pune Road residents with automated hematology analyzers, home sample collection, and senior citizen packages.',
  },
  {
    name: 'Health Plus Pathology Laboratory',
    facilityType: 'Computerized Pathology Lab',
    address: 'Gulmohar Road, Near Hotel Sanket, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 55012',
    specialties: ['Routine Blood Tests', 'Dengue/Malaria Fever Panels', 'Thyroid', 'Liver & Kidney Function Tests'],
    doctors: [
      { name: 'Dr. Kavita Pawar', role: 'Consulting Pathologist', qualification: 'DNB Pathology' },
    ],
    info: 'Neighborhood pathology laboratory known for accurate reporting, gentle pediatric blood collection, and 2-hour urgent fever profile turnaround.',
  },
  {
    name: 'Thyrocare Aarogyam Diagnostic Centre — Nagapur MIDC',
    facilityType: '24x7 Preventive Health & Pathology Center',
    address: 'Nagapur MIDC Road, Near Bolhegaon Phata, Nagapur, Ahilyanagar - 414111',
    contact: '+91 98220 55013',
    specialties: ['Aarogyam Full-Body Profiles', 'Thyroid', 'Vitamin D/B12', 'Iron Studies & Pre-Employment Health Checkups'],
    doctors: [
      { name: 'Dr. Mahendra Gawali', role: 'Medical Advisor & Pathologist', qualification: 'MD Pathology' },
    ],
    info: 'Round-the-clock diagnostic collection and testing hub serving Nagapur MIDC employees and Bolhegaon families with corporate health checkups and home visits.',
  },
  {
    name: 'Nidaan Sonography & Digital X-Ray Centre',
    facilityType: 'Radiology & Ultrasound Clinic',
    address: 'Satbhai Mala, Near Delhi Gate, Savedi Road, Ahilyanagar - 414003',
    contact: '+91 98220 55014',
    specialties: ['Ultrasound Sonography', 'Digital X-Ray', 'HSG', 'IVP & Portable X-Ray at Home'],
    doctors: [
      { name: 'Dr. Hemant Sonawane', role: 'Consultant Radiologist', qualification: 'DMRD, MD Radiology' },
    ],
    info: 'Well-established radiology center providing high-clarity digital X-rays, abdominal/renal sonography, and bedside portable X-ray services for elderly patients.',
  },
  {
    name: 'Globus Diagnostic & Pathology Centre',
    facilityType: 'Multispeciality Diagnostic Lab',
    address: 'Vedant Nagar, Near Premdan Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 55015',
    specialties: ['Pathology', 'Microbiology Culture & Sensitivity', 'Hormonal Assays & ECG'],
    doctors: [
      { name: 'Dr. Deepak Bhandari', role: 'Senior Microbiologist & Pathologist', qualification: 'MD Microbiology' },
    ],
    info: 'Hygienic, affordable diagnostic center offering bacterial culture testing, preoperative surgical profiles, and quick digital report access.',
  },
];

export const diagnosticsData = RAW_DIAGNOSTICS.map((item, idx) => {
  const area = deriveArea(item.address);
  const { lat, lng } = getAreaCoordinatesWithJitter(area, idx + 80);
  return {
    id: `diag-${idx + 1}`,
    category: 'diagnostics',
    name: item.name,
    facilityType: item.facilityType,
    address: item.address,
    area,
    pincode: extractPincode(item.address),
    contact: item.contact,
    specialties: item.specialties,
    doctors: item.doctors,
    info: item.info,
    image: DIAGNOSTIC_IMAGES[idx % DIAGNOSTIC_IMAGES.length],
    lat,
    lng,
    isMajor: false,
  };
});
