import { diagnosticsData } from './diagnostics';

export const DIAGNOSTIC_CATEGORIES = [
  { key: 'radiology', label: 'Radiology & Imaging' },
  { key: 'cardiology', label: 'Cardiology Diagnostic Services' },
  { key: 'pathology', label: 'Pathology & Laboratory Tests' },
  { key: 'other', label: 'Other Diagnostic Services' },
];

/**
 * Complete 33-service catalog with illustrative college-project DEMO prices,
 * estimated durations, and preparation instructions.
 */
export const DIAGNOSTIC_SERVICES_CATALOG = [
  // A. Radiology & Imaging (11)
  {
    id: 'rad-xray',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'X-Ray',
    defaultPrice: 500,
    duration: '10–15 mins',
    description: 'Standard plain radiograph for bone, chest, or joint evaluation.',
    preparation: 'Remove metallic jewelry or accessories near the scan area.',
  },
  {
    id: 'rad-digital-xray',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'Digital X-Ray',
    defaultPrice: 700,
    duration: '10–15 mins',
    description: 'High-resolution low-radiation digital radiography with instant film/digital copy.',
    preparation: 'Wear comfortable clothing without metal zippers or buttons.',
  },
  {
    id: 'rad-ct',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'CT Scan',
    defaultPrice: 4000,
    duration: '20–30 mins',
    description: 'Multi-slice cross-sectional computed tomography imaging.',
    preparation: 'Carry prior scan reports; light fasting may be advised.',
  },
  {
    id: 'rad-mri',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'MRI Scan',
    defaultPrice: 5000,
    duration: '30–45 mins',
    description: 'High-field magnetic resonance imaging for brain, spine, and soft tissues.',
    preparation: 'Remove all metal objects; inform staff of implants or pacemakers.',
  },
  {
    id: 'rad-ultrasound',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'Ultrasound / Sonography',
    defaultPrice: 1200,
    duration: '15–25 mins',
    description: 'High-frequency ultrasound imaging for abdomen, pelvis, or obstetrics.',
    preparation: 'Drink 3–4 glasses of water 1 hour prior for pelvic/lower abdomen scan.',
  },
  {
    id: 'rad-doppler',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'Doppler Ultrasound',
    defaultPrice: 2000,
    duration: '25–35 mins',
    description: 'Color Doppler evaluation of arterial and venous blood flow.',
    preparation: 'No special fasting required unless combined with abdominal scan.',
  },
  {
    id: 'rad-mammography',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'Mammography',
    defaultPrice: 1800,
    duration: '20–30 mins',
    description: 'Digital low-dose breast screening and diagnostic imaging.',
    preparation: 'Avoid deodorant, powder, or lotion on underarms/chest on scan day.',
  },
  {
    id: 'rad-dexa',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'DEXA / Bone Density Scan',
    defaultPrice: 2000,
    duration: '15–20 mins',
    description: 'Dual-energy X-ray absorptiometry for osteoporosis and bone mineral density.',
    preparation: 'Avoid calcium supplements 24 hours prior to the scan.',
  },
  {
    id: 'rad-pet',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'PET Scan',
    defaultPrice: 12000,
    duration: '90–120 mins',
    description: 'Whole-body positron emission tomography metabolic imaging.',
    preparation: '6 hours strict fasting (plain water allowed); avoid strenuous exercise 24h prior.',
  },
  {
    id: 'rad-contrast-ct',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'Contrast CT Scan',
    defaultPrice: 6000,
    duration: '30–45 mins',
    description: 'Contrast-enhanced CT angiography / organ perfusion study.',
    preparation: '4–6 hours fasting required; recent Serum Creatinine report recommended.',
  },
  {
    id: 'rad-contrast-mri',
    category: 'radiology',
    categoryLabel: 'Radiology & Imaging',
    name: 'Contrast MRI',
    defaultPrice: 7000,
    duration: '45–60 mins',
    description: 'Gadolinium contrast-enhanced MRI for detailed vascular/lesion evaluation.',
    preparation: '4 hours fasting; recent KFT/Creatinine report and no metal implants.',
  },

  // B. Cardiology Diagnostic Services (5)
  {
    id: 'card-2d-echo',
    category: 'cardiology',
    categoryLabel: 'Cardiology Diagnostic Services',
    name: '2D Echo',
    defaultPrice: 2000,
    duration: '20–30 mins',
    description: 'Transthoracic echocardiography assessing heart chambers and valves.',
    preparation: 'No fasting required; wear a loose two-piece outfit.',
  },
  {
    id: 'card-ecg',
    category: 'cardiology',
    categoryLabel: 'Cardiology Diagnostic Services',
    name: 'ECG',
    defaultPrice: 400,
    duration: '10 mins',
    description: '12-lead resting electrocardiogram for heart rhythm and electrical activity.',
    preparation: 'Rest for 5–10 minutes prior; avoid applying chest lotion.',
  },
  {
    id: 'card-tmt',
    category: 'cardiology',
    categoryLabel: 'Cardiology Diagnostic Services',
    name: 'TMT / Stress Test',
    defaultPrice: 2000,
    duration: '30–45 mins',
    description: 'Computerized treadmill cardiac stress test under medical supervision.',
    preparation: 'Light meal 2 hours prior; wear sports shoes and comfortable clothes.',
  },
  {
    id: 'card-holter',
    category: 'cardiology',
    categoryLabel: 'Cardiology Diagnostic Services',
    name: 'Holter Monitoring',
    defaultPrice: 2500,
    duration: '24 Hours (Setup: 20 mins)',
    description: 'Continuous 24-hour ambulatory ECG rhythm recording.',
    preparation: 'Bathe before hook-up; keep recorder dry during monitoring.',
  },
  {
    id: 'card-color-doppler-echo',
    category: 'cardiology',
    categoryLabel: 'Cardiology Diagnostic Services',
    name: 'Colour Doppler Echo',
    defaultPrice: 2500,
    duration: '25–35 mins',
    description: '2D Echocardiography with color-flow Doppler valve & shunt assessment.',
    preparation: 'No fasting required; carry previous cardiac prescriptions if any.',
  },

  // C. Pathology & Laboratory Tests (11)
  {
    id: 'path-cbc',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Complete Blood Count (CBC)',
    defaultPrice: 400,
    duration: '10 mins sample (Report: 4 hrs)',
    description: 'Hemoglobin, RBC, WBC, differential count, and platelet analysis.',
    preparation: 'No fasting required.',
  },
  {
    id: 'path-blood-sugar',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Blood Sugar Test',
    defaultPrice: 150,
    duration: '10 mins sample (Report: 2 hrs)',
    description: 'Fasting / Post-Prandial / Random blood glucose measurement.',
    preparation: '8–10 hours overnight fasting for Fasting Blood Sugar (FBS).',
  },
  {
    id: 'path-lipid',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Lipid Profile',
    defaultPrice: 800,
    duration: '10 mins sample (Report: 6 hrs)',
    description: 'Total Cholesterol, HDL, LDL, VLDL, and Triglycerides panel.',
    preparation: '10–12 hours overnight fasting (plain water allowed).',
  },
  {
    id: 'path-lft',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Liver Function Test (LFT)',
    defaultPrice: 700,
    duration: '10 mins sample (Report: 6 hrs)',
    description: 'Bilirubin, SGOT, SGPT, Alkaline Phosphatase, and Serum Proteins.',
    preparation: '8 hours fasting recommended; avoid alcohol 24 hours prior.',
  },
  {
    id: 'path-kft',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Kidney Function Test (KFT)',
    defaultPrice: 700,
    duration: '10 mins sample (Report: 6 hrs)',
    description: 'Serum Urea, Creatinine, Uric Acid, and Electrolytes (Na/K/Cl).',
    preparation: 'No special fasting required; stay normally hydrated.',
  },
  {
    id: 'path-thyroid',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Thyroid Profile',
    defaultPrice: 600,
    duration: '10 mins sample (Report: 6 hrs)',
    description: 'T3, T4, and TSH hormone assessment.',
    preparation: 'Morning sample preferred; take thyroid tablet after sample if advised.',
  },
  {
    id: 'path-hba1c',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'HbA1c',
    defaultPrice: 500,
    duration: '10 mins sample (Report: 4 hrs)',
    description: '3-month average glycated hemoglobin diabetes control test.',
    preparation: 'No fasting required.',
  },
  {
    id: 'path-urine',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Urine Routine Test',
    defaultPrice: 250,
    duration: '10 mins (Report: 3 hrs)',
    description: 'Physical, chemical, and microscopic urinalysis.',
    preparation: 'Collect mid-stream clean-catch urine in sterile container provided.',
  },
  {
    id: 'path-vit-d',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Vitamin D Test',
    defaultPrice: 1200,
    duration: '10 mins sample (Report: 12 hrs)',
    description: '25-Hydroxy Vitamin D blood level assay.',
    preparation: 'No fasting required.',
  },
  {
    id: 'path-vit-b12',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Vitamin B12 Test',
    defaultPrice: 900,
    duration: '10 mins sample (Report: 12 hrs)',
    description: 'Serum Cyanocobalamin (Vitamin B12) nutritional & nerve health test.',
    preparation: 'Morning sample preferred; no strict fasting needed.',
  },
  {
    id: 'path-full-body',
    category: 'pathology',
    categoryLabel: 'Pathology & Laboratory Tests',
    name: 'Full Body Checkup',
    defaultPrice: 2500,
    duration: '20 mins sample (Report: 12–24 hrs)',
    description: 'Comprehensive CBC, Sugar, Lipid, LFT, KFT, Thyroid, Urine & Vitamins.',
    preparation: '10–12 hours overnight fasting required.',
  },

  // D. Other Diagnostic Services (6)
  {
    id: 'oth-eeg',
    category: 'other',
    categoryLabel: 'Other Diagnostic Services',
    name: 'EEG',
    defaultPrice: 2000,
    duration: '30–45 mins',
    description: 'Digital electroencephalogram recording brain wave electrical activity.',
    preparation: 'Wash hair with plain shampoo; avoid hair oil or gel before the test.',
  },
  {
    id: 'oth-emg',
    category: 'other',
    categoryLabel: 'Other Diagnostic Services',
    name: 'EMG / Nerve Conduction Study',
    defaultPrice: 2500,
    duration: '30–45 mins',
    description: 'Electromyography & nerve conduction velocity evaluation for neuropathy.',
    preparation: 'Avoid skin lotions/creams on arms and legs on the day of the test.',
  },
  {
    id: 'oth-spirometry',
    category: 'other',
    categoryLabel: 'Other Diagnostic Services',
    name: 'Spirometry / Pulmonary Function Test',
    defaultPrice: 1000,
    duration: '20–30 mins',
    description: 'Computerized lung volume and airflow capacity test (PFT).',
    preparation: 'Avoid heavy meals and bronchodilator inhalers 4 hours prior if advised.',
  },
  {
    id: 'oth-audiometry',
    category: 'other',
    categoryLabel: 'Other Diagnostic Services',
    name: 'Audiometry',
    defaultPrice: 800,
    duration: '20–25 mins',
    description: 'Pure-tone audiometry hearing threshold assessment in sound-treated booth.',
    preparation: 'Avoid loud noise exposure 12 hours prior.',
  },
  {
    id: 'oth-endoscopy',
    category: 'other',
    categoryLabel: 'Other Diagnostic Services',
    name: 'Endoscopy',
    defaultPrice: 3500,
    duration: '25–40 mins',
    description: 'Upper GI video endoscopy for esophagus, stomach, and duodenum.',
    preparation: 'Minimum 8 hours fasting (nothing by mouth) prior to procedure.',
  },
  {
    id: 'oth-colonoscopy',
    category: 'other',
    categoryLabel: 'Other Diagnostic Services',
    name: 'Colonoscopy',
    defaultPrice: 5000,
    duration: '40–60 mins',
    description: 'Lower GI video colonoscopy for colon and rectal evaluation.',
    preparation: 'Bowel cleansing solution & clear liquid diet 24 hours prior as instructed.',
  },
];

const CENTER_SLOTS_POOL = [
  [
    '08:00 AM – 09:00 AM',
    '09:00 AM – 10:00 AM',
    '10:00 AM – 11:00 AM',
    '11:00 AM – 12:00 PM',
    '12:00 PM – 01:00 PM',
    '02:00 PM – 03:00 PM',
    '03:00 PM – 04:00 PM',
    '04:00 PM – 05:00 PM',
  ],
  [
    '08:00 AM – 09:00 AM',
    '09:00 AM – 10:00 AM',
    '10:00 AM – 11:00 AM',
    '11:00 AM – 12:00 PM',
    '02:00 PM – 03:00 PM',
    '04:00 PM – 05:00 PM',
  ],
  [
    '08:30 AM – 09:30 AM',
    '09:30 AM – 10:30 AM',
    '11:00 AM – 12:00 PM',
    '12:00 PM – 01:00 PM',
    '03:00 PM – 04:00 PM',
    '04:00 PM – 05:00 PM',
  ],
];

// Realistic center-by-center service offerings so each center only displays tests it offers
const CENTER_SERVICE_PROFILES = [
  // 0: Matrix Diagnostic Centre (Full-suite 24x7 MRI/CT/Cardio/Path/Neuro)
  DIAGNOSTIC_SERVICES_CATALOG.map((s) => s.id),
  // 1: Unity CT & MRI Scan Centre (Radiology + Cardiology + Neuro)
  [
    'rad-xray', 'rad-digital-xray', 'rad-ct', 'rad-mri', 'rad-ultrasound',
    'rad-doppler', 'rad-mammography', 'rad-dexa', 'rad-contrast-ct', 'rad-contrast-mri',
    'card-2d-echo', 'card-ecg', 'card-color-doppler-echo', 'oth-eeg', 'oth-emg',
  ],
  // 2: Diagnopein Radiology & Scan Centre
  [
    'rad-xray', 'rad-digital-xray', 'rad-ct', 'rad-mri', 'rad-ultrasound',
    'rad-doppler', 'card-ecg', 'card-2d-echo', 'path-cbc', 'path-lipid', 'path-full-body',
  ],
  // 3: Krsnaa Diagnostics — CT Scan & MRI Center
  [
    'rad-xray', 'rad-digital-xray', 'rad-ct', 'rad-mri', 'rad-contrast-ct', 'rad-contrast-mri',
    'rad-pet', 'path-cbc', 'path-blood-sugar', 'path-lft', 'path-kft', 'path-thyroid', 'path-hba1c',
  ],
  // 4: Global Diagnostic & Biopsy Center (Pathology + Endoscopy/Colonoscopy)
  [
    'path-cbc', 'path-blood-sugar', 'path-lipid', 'path-lft', 'path-kft',
    'path-thyroid', 'path-hba1c', 'path-urine', 'path-vit-d', 'path-vit-b12',
    'path-full-body', 'oth-endoscopy', 'oth-colonoscopy',
  ],
  // 5: Dr. Kardile Diagnostic & Nishkarsha Sonography Centre
  [
    'rad-ultrasound', 'rad-doppler', 'rad-digital-xray', 'card-ecg',
    'path-cbc', 'path-blood-sugar', 'path-thyroid', 'path-urine', 'path-full-body',
  ],
  // 6: Hindlabs Diagnostic & Pathology Center
  [
    'path-cbc', 'path-blood-sugar', 'path-lipid', 'path-lft', 'path-kft',
    'path-thyroid', 'path-hba1c', 'path-urine', 'path-vit-d', 'path-vit-b12',
    'path-full-body', 'card-ecg',
  ],
  // 7: Kulkarni Imaging & Sonography Centre
  [
    'rad-xray', 'rad-digital-xray', 'rad-ultrasound', 'rad-doppler',
    'rad-mammography', 'rad-dexa', 'card-ecg', 'card-2d-echo',
  ],
  // 8: Agilus Diagnostics (Pathology & Reference Lab)
  [
    'path-cbc', 'path-blood-sugar', 'path-lipid', 'path-lft', 'path-kft',
    'path-thyroid', 'path-hba1c', 'path-urine', 'path-vit-d', 'path-vit-b12',
    'path-full-body', 'oth-spirometry',
  ],
  // 9: Atharva Sonography & Fetal Medicine Clinic
  [
    'rad-ultrasound', 'rad-doppler', 'card-2d-echo', 'card-color-doppler-echo',
    'path-cbc', 'path-thyroid', 'path-blood-sugar',
  ],
  // 10: Dr. Walzade Diagnostic & Pathology Center
  [
    'rad-xray', 'rad-digital-xray', 'card-ecg', 'card-tmt',
    'path-cbc', 'path-blood-sugar', 'path-lipid', 'path-lft', 'path-kft',
    'path-thyroid', 'path-hba1c', 'path-urine', 'path-full-body',
  ],
  // 11: Health Plus Pathology Laboratory
  [
    'path-cbc', 'path-blood-sugar', 'path-lipid', 'path-lft', 'path-kft',
    'path-thyroid', 'path-hba1c', 'path-urine', 'path-vit-d', 'path-vit-b12',
  ],
  // 12: Thyrocare Aarogyam Diagnostic Centre — Nagapur MIDC
  [
    'path-cbc', 'path-blood-sugar', 'path-lipid', 'path-lft', 'path-kft',
    'path-thyroid', 'path-hba1c', 'path-urine', 'path-vit-d', 'path-vit-b12',
    'path-full-body', 'oth-spirometry', 'oth-audiometry',
  ],
  // 13: Nidaan Sonography & Digital X-Ray Centre
  [
    'rad-xray', 'rad-digital-xray', 'rad-ultrasound', 'rad-doppler',
    'card-ecg', 'oth-audiometry', 'oth-spirometry',
  ],
  // 14: Globus Diagnostic & Pathology Centre
  [
    'card-ecg', 'card-2d-echo', 'card-holter', 'card-tmt',
    'path-cbc', 'path-blood-sugar', 'path-lipid', 'path-lft', 'path-kft',
    'path-thyroid', 'path-full-body', 'oth-eeg', 'oth-emg',
  ],
];

const OPENING_HOURS_LIST = [
  'Open 24x7 (Routine OPD: 7:00 AM – 10:00 PM)',
  'Mon–Sat: 7:30 AM – 9:30 PM | Sun: 8:00 AM – 2:00 PM',
  'Mon–Sun: 7:00 AM – 9:00 PM',
  'Mon–Sat: 8:00 AM – 8:30 PM | Sun: 8:30 AM – 1:30 PM',
];

function slugifyCenter(name = '') {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 26);
}

export const DIAGNOSTIC_CENTERS = diagnosticsData.map((center, idx) => {
  const serviceIds = CENTER_SERVICE_PROFILES[idx % CENTER_SERVICE_PROFILES.length];
  const priceOffset = (idx % 3 === 1 ? 50 : idx % 3 === 2 ? -50 : 0);

  const offeredServices = DIAGNOSTIC_SERVICES_CATALOG.filter((s) =>
    serviceIds.includes(s.id)
  ).map((s) => ({
    ...s,
    price: Math.max(100, s.defaultPrice + (s.defaultPrice >= 1000 ? priceOffset * 2 : 0)),
  }));

  return {
    ...center,
    contact: `+91 90005 ${String(5001 + idx).padStart(5, '0')}`,
    email: `diag.${slugifyCenter(center.name)}.${idx + 1}@ahilyanagar-demo.in`,
    openingHours: OPENING_HOURS_LIST[idx % OPENING_HOURS_LIST.length],
    rating: Number((4.5 + ((idx * 2) % 5) * 0.1).toFixed(1)),
    supportsCombinedBooking: true,
    offeredServices,
    availableSlots: CENTER_SLOTS_POOL[idx % CENTER_SLOTS_POOL.length],
    isDemo: true,
  };
});
