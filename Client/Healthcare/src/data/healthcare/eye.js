import {
  deriveArea,
  extractPincode,
  getAreaCoordinatesWithJitter,
} from '../../utils/healthcareHelpers';

const EYE_IMAGES = [
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80',
];

const RAW_EYE = [
  {
    name: 'Anandrishiji Netralaya & Eye Research Institute',
    facilityType: 'Superspeciality Eye Hospital',
    address: 'Station Road, Near Maliwada Ves, Ahilyanagar - 414001',
    contact: '+91 98220 44001',
    specialties: ['Retina', 'Glaucoma', 'Cornea', 'Cataract Phaco Surgery', 'Pediatric Ophthalmology & Squint'],
    doctors: [
      { name: 'Dr. Ashok Mahadik', role: 'Medical Director & Senior Ophthalmologist', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Sandeep Rane', role: 'Glaucoma Specialist & Phaco Surgeon', qualification: 'MS, Fellowship in Glaucoma' },
      { name: 'Dr. Pratik Kataria', role: 'Cornea Specialist & Phaco Surgeon', qualification: 'DNB Ophthalmology' },
      { name: 'Dr. Hiteshi Jain', role: 'Vitreo-Retina Specialist', qualification: 'MS, FVRS' },
    ],
    info: 'Multi-wing charitable and superspeciality eye institute offering advanced retinal surgery, corneal transplants, pediatric squint correction, and community eye camps.',
  },
  {
    name: "Dr. Agarwal's Eye Hospital",
    facilityType: 'Superspeciality Eye Hospital',
    address: '1st & 2nd Floor, Guru Heights, Savedi Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 44002',
    specialties: ['Cataract Phacoemulsification', 'LASIK Laser', 'Diabetic Retinopathy', 'Glaucoma', 'Uveitis & Squint'],
    doctors: [
      { name: 'Dr. Bhushan Kailas Bhutada', role: 'Head of Clinical Services & Senior Ophthalmologist', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Aishwarya Shaunak Tuvar', role: 'Consultant Ophthalmologist', qualification: 'DNB Ophthalmology' },
      { name: 'Dr. Shraddha Anil Rathi', role: 'Consultant Ophthalmologist', qualification: 'DOMS' },
    ],
    info: 'Modern ophthalmic center equipped with Optical Coherence Tomography (OCT), visual field analyzers, corneal topography, modular infection-controlled OTs, and cashless TPA support.',
  },
  {
    name: 'Swastik Eye Institute & Maternity Hospital',
    facilityType: 'Superspeciality Eye & Surgical Hospital',
    address: 'Nagar–Manmad Road, Front of Rajpal, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 44003',
    specialties: ['LASIK & Specs Removal', 'Cataract Surgery', 'Retina Care', 'Corneal Transplant', 'Keratoconus C3R & Pediatric Squint'],
    doctors: [
      { name: 'Dr. Praful Chaudhary', role: 'Chief Ophthalmic & Cataract Surgeon', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Pallavi Chaudhary', role: 'Obstetrician & Gynecologist', qualification: 'MD OBGY' },
    ],
    info: 'Advanced eye care facility featuring painless micro-incision cataract surgery, refractive laser correction, glaucoma diagnostics, and annual senior citizen screening camps.',
  },
  {
    name: 'Gayatri Eye Hospital & Laser Center',
    facilityType: 'Eye Hospital',
    address: 'Shriram Chowk, Pipeline Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 44004',
    specialties: ['Cataract Phaco Surgery', 'Glaucoma Management', 'Medical Retina'],
    doctors: [
      { name: 'Dr. Rajeshwar Deshmukh', role: 'Senior Ophthalmologist & Phaco Surgeon', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Sneha Deshmukh', role: 'Anterior Segment & Glaucoma Consultant', qualification: 'DNB Ophthalmology' },
    ],
    info: 'Dedicated neighborhood eye hospital equipped with topical phacoemulsification systems, YAG laser capsulotomy, computerized vision testing, and in-house opticals.',
  },
  {
    name: 'Varad Netralaya & Laser Eye Center',
    facilityType: 'Eye Hospital',
    address: 'Gulmohar Road, Near Premdan Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 44005',
    specialties: ['Cataract Surgery', 'Pediatric Eye Care', 'Diabetic Eye Screening'],
    doctors: [
      { name: 'Dr. Raosaheb Borude', role: 'Senior Ophthalmic Surgeon', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Smita Patare', role: 'Consultant Ophthalmologist & Pediatric Eye Specialist', qualification: 'DOMS, DNB' },
    ],
    info: 'Patient-friendly ophthalmic hospital offering stitchless cataract surgery, multifocal IOL implants, dry-eye therapy, and comprehensive pediatric refraction.',
  },
  {
    name: 'Potnis Eye & Medical Hospital',
    facilityType: 'Eye & Multispeciality Hospital',
    address: 'Tarakpur Bus Stand Road, Near Professor Colony, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 44006',
    specialties: ['Ophthalmology', 'Cataract & Oculoplasty Surgery', 'General Medicine'],
    doctors: [
      { name: 'Dr. Milind Potnis', role: 'Chief Ophthalmic Surgeon', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Anjali Potnis', role: 'Ophthalmic Surgeon & Retina Specialist', qualification: 'MS Ophthalmology' },
    ],
    info: 'Established eye surgical center with emergency ophthalmic trauma care, operating theater, diagnostic fundus camera, and integrated medical consultation under one roof.',
  },
  {
    name: 'Sai Surya Netra Seva Hospital',
    facilityType: 'Eye Hospital',
    address: 'Balikashram Road, Near Delhi Gate, Ahilyanagar - 414001',
    contact: '+91 98220 44007',
    specialties: ['Cataract Phaco Surgery', 'Glaucoma', 'Corneal Ulcer Management'],
    doctors: [
      { name: 'Dr. Prakash Sonawane', role: 'Senior Ophthalmologist & Micro-Surgeon', qualification: 'MS Ophthalmology' },
    ],
    info: 'Trusted eye care hospital offering affordable phaco cataract packages, biometry IOL power calculation, diabetic retinopathy screening, and in-house pharmacy.',
  },
  {
    name: 'Viva Eye & Pediatric Surgery Hospital',
    facilityType: 'Specialty Eye & Pediatric Surgical Hospital',
    address: 'Kalyan Road, Near Shivaji Nagar Chowk, Ahilyanagar - 414001',
    contact: '+91 98220 44008',
    specialties: ['Ophthalmology', 'Cataract & Squint Surgery', 'Pediatric Surgery'],
    doctors: [
      { name: 'Dr. Rupesh Sikchi', role: 'Pediatric Surgeon & Ophthalmic Care Director', qualification: 'MS, MCh' },
      { name: 'Dr. Neha Sikchi', role: 'Consultant Ophthalmologist & Cataract Surgeon', qualification: 'MS Ophthalmology' },
    ],
    info: 'Specialized surgical center providing daycare cataract surgeries, pediatric squint and tear-duct procedures, and structured post-operative follow-up care.',
  },
  {
    name: 'Crest Eye & Orofacial Hospital (Dr. Tamboli Hospital)',
    facilityType: 'Eye & Maxillofacial Specialty Hospital',
    address: 'Sarjepura Main Road, Near Old Civil Hospital, Ahilyanagar - 414001',
    contact: '+91 98220 44009',
    specialties: ['Ophthalmology', 'Oculoplasty', 'Orbital & Orofacial Surgery'],
    doctors: [
      { name: 'Dr. Kshitij Tamboli', role: 'Ophthalmic & Oculoplastic Surgeon', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Archana Singh Tamboli', role: 'Oral & Maxillofacial Surgeon', qualification: 'MDS' },
    ],
    info: 'Specialized surgical center combining advanced micro-incision cataract and eyelid/orbital reconstruction with facial trauma and dental surgery.',
  },
  {
    name: 'Aastha Eye Care & Diagnostic Center',
    facilityType: 'Eye Clinic & Daycare Surgical Center',
    address: 'Tapovan Road, Near Nirmal Nagar, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 44010',
    specialties: ['General Ophthalmology', 'Cataract', 'Contact Lens & Low Vision Clinic'],
    doctors: [
      { name: 'Dr. Amol Jagtap', role: 'Consultant Ophthalmologist', qualification: 'DNB Ophthalmology' },
      { name: 'Dr. Kavita Jagtap', role: 'Optometrist & Contact Lens Specialist', qualification: 'BOptom' },
    ],
    info: 'Streamlined outpatient eye clinic with computerized auto-refractometry, non-contact tonometry, low-vision aids, and an in-house ophthalmic chemist.',
  },
  {
    name: 'Kapase Eye Hospital & Retina Clinic',
    facilityType: 'Eye Hospital',
    address: 'Nagar–Pune Highway, Near Ambika Bus Stop, Kedgaon, Ahilyanagar - 414005',
    contact: '+91 98220 44011',
    specialties: ['Cataract Surgery', 'Medical Retina', 'Glaucoma'],
    doctors: [
      { name: 'Dr. Santosh Kapase', role: 'Senior Ophthalmologist & Phaco Surgeon', qualification: 'MS Ophthalmology' },
    ],
    info: 'Primary eye hospital serving Kedgaon and surrounding rural belts with phacoemulsification cataract OT, retinal laser screening, and subsidized senior eye check-ups.',
  },
  {
    name: 'Bhairavnath Netralaya & Vision Center',
    facilityType: 'Eye Hospital',
    address: 'Bhingar Camp Road, Near Cantonment Board, Bhingar, Ahilyanagar - 414002',
    contact: '+91 98220 44012',
    specialties: ['General Ophthalmology', 'Cataract & Pterygium Surgery'],
    doctors: [
      { name: 'Dr. Dattatray Kale', role: 'Ophthalmic Surgeon', qualification: 'DOMS, MS Ophthalmology' },
    ],
    info: 'Clean, well-equipped community eye hospital providing complete vision diagnostics, sutureless pterygium grafting, cataract operations, and prescription spectacles.',
  },
  {
    name: 'Navnagapur Industrial Eye & Vision Hospital',
    facilityType: 'Eye Hospital',
    address: 'Nagapur MIDC Road, Near Bolhegaon Phata, Nagapur, Ahilyanagar - 414111',
    contact: '+91 98220 44013',
    specialties: ['Industrial Eye Trauma', 'Cataract Surgery', 'Cornea Care'],
    doctors: [
      { name: 'Dr. Mahendra Gawali', role: 'Ophthalmologist & Ocular Trauma Surgeon', qualification: 'MS Ophthalmology' },
      { name: 'Dr. Sunita Gawali', role: 'General Ophthalmologist', qualification: 'DOMS' },
    ],
    info: 'Dedicated eye care hospital serving MIDC industrial employees and Bolhegaon residents with 24x7 corneal foreign-body removal, chemical splash emergency care, and ESIC cashless desk.',
  },
  {
    name: 'Drishti Jyot Retina & Glaucoma Superspeciality Center',
    facilityType: 'Retina & Glaucoma Specialty Hospital',
    address: 'Pipeline Road, Near Bhutkarwadi Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 44014',
    specialties: ['Vitreo-Retina Surgery', 'Glaucoma', 'Diabetic Retinopathy', 'Uveitis'],
    doctors: [
      { name: 'Dr. Harshal Gondhale', role: 'Vitreo-Retinal Surgeon', qualification: 'MS, FVRS' },
      { name: 'Dr. Misbah Shaikh', role: 'Glaucoma Specialist', qualification: 'DNB, Fellowship in Glaucoma' },
    ],
    info: 'Tertiary posterior-segment eye center equipped with 3D digital retinal vitrectomy, Humphrey visual field perimeter, OCT angiography, and intravitreal injection suite.',
  },
  {
    name: 'Siddhivinayak Eye & Optical Hospital',
    facilityType: 'Eye Hospital',
    address: 'Nagar–Solapur Highway, Near Burhan Nagar Chowk, Burhan Nagar, Ahilyanagar - 414002',
    contact: '+91 98220 44015',
    specialties: ['Cataract Surgery', 'Pediatric Refraction', 'Squint & Dry Eye Care'],
    doctors: [
      { name: 'Dr. Pravin Shinde', role: 'Consultant Ophthalmologist & Phaco Surgeon', qualification: 'MS Ophthalmology' },
    ],
    info: 'Accessible eye care facility for Burhan Nagar and Solapur Road residents offering daycare cataract surgery, school vision screening, and computerized optical dispensing.',
  },
];

export const eyeData = RAW_EYE.map((item, idx) => {
  const area = deriveArea(item.address);
  const { lat, lng } = getAreaCoordinatesWithJitter(area, idx + 65);
  return {
    id: `eye-${idx + 1}`,
    category: 'eye',
    name: item.name,
    facilityType: item.facilityType,
    address: item.address,
    area,
    pincode: extractPincode(item.address),
    contact: item.contact,
    specialties: item.specialties,
    doctors: item.doctors,
    info: item.info,
    image: EYE_IMAGES[idx % EYE_IMAGES.length],
    lat,
    lng,
    isMajor: false,
  };
});
