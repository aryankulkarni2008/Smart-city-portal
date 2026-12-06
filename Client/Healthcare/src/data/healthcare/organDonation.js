import {
  deriveArea,
  extractPincode,
  getAreaCoordinatesWithJitter,
} from '../../utils/healthcareHelpers';

const ORGAN_IMAGES = [
  'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
];

const RAW_ORGAN_DONATION = [
  {
    name: 'Saideep Healthcare & Organ Retrieval Center',
    facilityType: 'Authorized Organ Retrieval & Kidney Transplant Hospital',
    address: 'Viraj Estate, Behind Yashwant Colony, Tarakpur Bus Stand Road, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 88001',
    organsHandled: ['Kidney Transplant', 'Multi-Organ Retrieval (Heart, Liver, Lungs, Kidneys, Cornea)'],
    coordinators: [
      { name: 'Dr. S. S. Kulkarni', role: 'Brain-Stem Death Certification Committee Head', qualification: 'MD Medicine' },
      { name: 'Dr. Milind Kale', role: 'Consultant Nephrologist & Transplant Physician', qualification: 'DM Nephrology' },
      { name: 'Mrs. Priya Deshmukh', role: 'Certified Transplant Coordinator', qualification: 'MSW' },
    ],
    info: '24x7 ICU donor maintenance facility registered under ZTCC Pune zone with dedicated transplant ICU, Green Corridor coordination desk, and family grief counseling.',
  },
  {
    name: 'Anandrishiji Eye Bank & Cornea Retrieval Center',
    facilityType: 'Registered Eye Bank & Keratoplasty Institute',
    address: 'Station Road, Near Maliwada Ves, Ahilyanagar - 414001',
    contact: '+91 98220 88002',
    organsHandled: ['Cornea (Eye Donation) & Scleral Tissue'],
    coordinators: [
      { name: 'Dr. Pratik Kataria', role: 'Cornea & Keratoplasty Surgeon', qualification: 'DNB Ophthalmology' },
      { name: 'Mr. Nikhil Lodha', role: '24x7 Eye Bank Retrieval Coordinator', qualification: '' },
    ],
    info: 'Round-the-clock home and hospital eye retrieval mobile team (responds within 45 minutes across Ahilyanagar), laminar-flow cornea preservation lab, and donor pledge desk.',
  },
  {
    name: 'Dr. Vikhe Patil Memorial Hospital — Organ & Tissue Retrieval Unit',
    facilityType: 'Medical College Multi-Organ Retrieval & Tissue Center',
    address: 'Nagar–Manmad Highway, Vilad Ghat, Ahilyanagar - 414111',
    contact: '+91 98220 88003',
    organsHandled: ['Multi-Organ Retrieval (Liver, Kidneys, Heart)', 'Corneas & Skin Tissue'],
    coordinators: [
      { name: 'Dr. Sharad Vikhe', role: 'Medical Superintendent & Committee Chair', qualification: 'MD' },
      { name: 'Dr. Santosh Shelke', role: 'Transplant & Urology Specialist', qualification: 'MCh Urology' },
      { name: 'Mr. Rohit Kadam', role: 'Medical Social Worker & Organ Donation Coordinator', qualification: '' },
    ],
    info: 'Tertiary teaching hospital equipped with an approved Brain-Stem Death Certification Committee, cold-preservation transport kits, and public pledge registration counter.',
  },
  {
    name: 'District Civil Hospital — Organ Donation & Pledge Facilitation Cell',
    facilityType: 'Government Nodal Organ Donation & SOTTO Desk',
    address: 'Tarakpur Road, Near Civil Hospital Chowk, Savedi, Ahilyanagar - 414001',
    contact: '+91 98220 88004',
    organsHandled: ['Donor Pledge Registration', 'Cornea Retrieval & Multi-Organ Retrieval Facilitation'],
    coordinators: [
      { name: 'Dr. Suresh Auti', role: 'Civil Surgeon & Nodal Officer', qualification: 'MBBS, MS' },
      { name: 'Mrs. Sunita Tambe', role: 'Government Transplant Coordinator', qualification: 'MSW' },
    ],
    info: 'Official government nodal office assisting citizens with NOTTO/Aadhaar-linked Donor Cards, zero-cost post-certification ICU donor maintenance, and legal NOC processing.',
  },
  {
    name: 'Pacific Superspeciality Hospital — Neuro-ICU & Organ Retrieval Wing',
    facilityType: 'Non-Transplant Organ Retrieval Center (NTORC)',
    address: 'Nagar–Manmad Highway, Near Savedi Naka, Ahilyanagar - 414003',
    contact: '+91 98220 88005',
    organsHandled: ['Multi-Organ Retrieval (Heart, Lungs, Liver, Kidneys, Pancreas)'],
    coordinators: [
      { name: 'Dr. Raghav Pargaonkar', role: 'Neurosurgeon & Apnea Test Panelist', qualification: 'MCh Neurosurgery' },
      { name: 'Dr. Sameer Kulkarni', role: 'Critical Care Intensivist', qualification: 'DM Cardiology' },
    ],
    info: 'Certified NTORC facility coordinating directly with ZTCC Pune for rapid organ harvesting and highway Green Corridor transfers to Pune and Mumbai transplant hospitals.',
    isMajor: true,
  },
  {
    name: "Dr. Agarwal's Eye Donation & Cornea Collection Center",
    facilityType: 'Cornea Collection & Transplant Clinic',
    address: '1st & 2nd Floor, Guru Heights, Savedi Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 88006',
    organsHandled: ['Cornea (Eye Donation)'],
    coordinators: [
      { name: 'Dr. Bhushan Bhutada', role: 'Senior Ophthalmic Surgeon', qualification: 'MS Ophthalmology' },
      { name: 'Mr. Akshay Shinde', role: 'Eye Donation Counselor', qualification: '' },
    ],
    info: 'Provides doorstep eye donation pledge cards, community awareness workshops in Savedi, and immediate corneal retrieval coordination.',
  },
  {
    name: 'Siddhivinayak Renal & Living Kidney Transplant Support Center',
    facilityType: 'Living Donor Kidney Transplant & Dialysis Hospital',
    address: 'Nagar–Manmad Highway, Near Patrakar Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 88007',
    organsHandled: ['Living-Related Kidney Donation & Cadaveric Kidney Waitlist Registration'],
    coordinators: [
      { name: 'Dr. Arvind Deshmukh', role: 'Senior Nephrologist', qualification: 'MD, DM Nephrology' },
      { name: 'Dr. Pankaj Shinde', role: 'Renal Transplant Surgeon', qualification: 'MS, MCh Urology' },
    ],
    info: 'Assists end-stage kidney failure patients with ZTCC Pune waiting list registration, HLA tissue typing, and ethical living-donor authorization committee documentation.',
  },
  {
    name: 'Ahilyanagar Skin & Burn Tissue Bank (Ashtavinayak Trauma Wing)',
    facilityType: 'Skin Donation & Burn Care Center',
    address: 'Station Road, Opposite Tarakpur Bus Stand, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 88008',
    organsHandled: ['Cadaveric Skin Tissue (for Severe Burn & Trauma Grafting)'],
    coordinators: [
      { name: 'Dr. Anjali Gore', role: 'Plastic & Reconstructive Burn Surgeon', qualification: 'MS, MCh' },
      { name: 'Mr. Mahesh Pawar', role: 'Tissue Bank Technician', qualification: '' },
    ],
    info: 'Specialized skin harvesting and glycerol-preservation facility collecting thin superficial skin layers within 6 hours of death to save critical burn patients.',
  },
  {
    name: 'Noble Superspeciality Hospital — Organ Retrieval & Liver Care Desk',
    facilityType: 'Non-Transplant Organ Retrieval Center (NTORC)',
    address: 'Nagar–Manmad Road, Near Savedi Naka, Ahilyanagar - 414003',
    contact: '+91 98220 88009',
    organsHandled: ['Liver', 'Kidneys', 'Heart Valves & Corneas'],
    coordinators: [
      { name: 'Dr. Chetan Deshmukh', role: 'Hepatologist & Liver Transplant Coordinator', qualification: 'DM Gastro' },
      { name: 'Mrs. Kavita Joshi', role: 'ICU Transplant Counselor', qualification: '' },
    ],
    info: 'Equipped with 24x7 ICU hemodynamic monitoring for potential donors and dedicated liver transplant waitlist counseling for cirrhosis patients.',
  },
  {
    name: 'Swastik Eye Bank & Sight Restoration Trust',
    facilityType: 'Eye Donation & Cornea Retrieval Center',
    address: 'Nagar–Manmad Road, Front of Rajpal, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 88010',
    organsHandled: ['Cornea (Eye Donation)'],
    coordinators: [
      { name: 'Dr. Praful Chaudhary', role: 'Chief Ophthalmic & Cornea Surgeon', qualification: 'MS Ophthalmology' },
    ],
    info: '24x7 helpline for family-consented eye donation after demise, mobile enucleation kit team, and free corneal transplant support for underprivileged patients.',
  },
  {
    name: 'Jeevan-Jyot Organ & Body Donation Awareness Foundation',
    facilityType: 'Registered Organ & Body Donation NGO',
    address: 'Office No. 8, Gulmohar Square, Gulmohar Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 88011',
    organsHandled: ['Organ Pledge Cards', 'Eye/Skin Donation Coordination & Whole-Body Donation to Medical Colleges'],
    coordinators: [
      { name: 'Adv. Vivek Patwardhan', role: 'Legal & THOA Compliance Advisor', qualification: '' },
      { name: 'Mrs. Madhuri Kulkarni', role: 'Volunteer Campaign Coordinator', qualification: '' },
    ],
    info: 'Non-profit civic group conducting college/corporate organ pledge drives across Ahilyanagar, assisting families during emergencies, and issuing donor identity cards.',
  },
  {
    name: 'Matrusneh Pratishthan — Eye & Organ Donation Helpline',
    facilityType: '24x7 Community Donation Coordination Desk',
    address: 'Balikashram Road, Near Delhi Gate, Ahilyanagar - 414001',
    contact: '+91 98220 88012',
    organsHandled: ['Eye Donation', 'Skin Donation & Ambulance Support'],
    coordinators: [
      { name: 'Mr. Rajeshwar Kale', role: 'Chief Coordinator', qualification: '' },
    ],
    info: '24-hour community helpline connecting grieving families with registered eye banks and medical college anatomy departments within Ahilyanagar city.',
  },
];

export const organDonationData = RAW_ORGAN_DONATION.map((item, idx) => {
  const area = deriveArea(item.address);
  const { lat, lng } = getAreaCoordinatesWithJitter(area, idx + 125);
  return {
    id: `organ-${idx + 1}`,
    category: 'organ',
    name: item.name,
    facilityType: item.facilityType,
    address: item.address,
    area,
    pincode: extractPincode(item.address),
    contact: item.contact,
    organsHandled: item.organsHandled,
    coordinators: item.coordinators,
    info: item.info,
    image: ORGAN_IMAGES[idx % ORGAN_IMAGES.length],
    lat,
    lng,
    isMajor: Boolean(item.isMajor),
  };
});
