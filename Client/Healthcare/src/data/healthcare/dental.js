import {
  deriveArea,
  extractPincode,
  getAreaCoordinatesWithJitter,
} from '../../utils/healthcareHelpers';

const DENTAL_IMAGES = [
  'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80',
];

const RAW_DENTAL = [
  {
    name: 'Align Dental & Orthodontic Clinic',
    facilityType: 'Orthodontic & Multispeciality Dental Clinic',
    address: 'Plot No. 1, Kala Nagar Chowk, Gulmohar Road, Near Bank of Baroda, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 33001',
    specialties: ['Orthodontics', 'Clear Aligners', 'Dental Implants', 'Smile Designing'],
    doctors: [
      { name: 'Dr. Aishwarya Mestry', role: 'Orthodontist & Dentofacial Orthopedist', qualification: 'BDS, MDS' },
      { name: 'Dr. Hrishikesh Deshmukh', role: 'Implantologist & Endodontist', qualification: 'MDS' },
    ],
    info: 'Modern family dental and orthodontic studio offering invisible clear aligners, ceramic braces, painless rotary root canals, and digital smile design.',
  },
  {
    name: 'Health Dental & Implant Center',
    facilityType: 'Multispeciality Dental Clinic',
    address: 'Shop No. 1-1 & 1-2, Renuka Chamber, Manmad Road, Opposite Chandukaka Saraf, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 33002',
    specialties: ['Dental Implants', 'Periodontics', 'Cosmetic Dentistry'],
    doctors: [
      { name: 'Dr. Rajesh Kulkarni', role: 'Chief Implantologist & Restorative Dentist', qualification: 'BDS, MDS' },
      { name: 'Dr. Snehal Kulkarni', role: 'Periodontist & Gum Care Specialist', qualification: 'MDS' },
    ],
    info: 'Full-service oral healthcare clinic featuring precision titanium dental implants, laser gum therapy, overnight aligners, and ultrasonic teeth whitening.',
  },
  {
    name: "Smile Maker's Dental Care & Implant Center",
    facilityType: 'Dental & Implant Clinic',
    address: 'Savedi Road, Near Premdan Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 33003',
    specialties: ['Dental Implants', 'Prosthodontics', 'Endodontics'],
    doctors: [
      { name: 'Dr. Kunal Kolhe', role: 'Senior Implantologist & Prosthodontist', qualification: 'BDS, MDS' },
      { name: 'Dr. Pooja Kolhe', role: 'Endodontist & Conservative Dentist', qualification: 'MDS' },
    ],
    info: 'Multi-chair dental center specializing in immediate-loading dental implants, zirconia crowns and bridges, full-mouth rehabilitation, and RVG digital imaging.',
  },
  {
    name: 'Dr. Hoshing Dental & Maxillofacial Implant Center',
    facilityType: 'Dental & Maxillofacial Clinic',
    address: 'Juna Mangalwar Bazar Road, Near Station Road, Ahilyanagar - 414001',
    contact: '+91 98220 33004',
    specialties: ['Oral & Maxillofacial Surgery', 'Dental Implants', 'Wisdom Tooth Surgery'],
    doctors: [
      { name: 'Dr. Abhijit Hoshing', role: 'Oral & Maxillofacial Surgeon', qualification: 'BDS, MDS' },
      { name: 'Dr. Prachi Hoshing', role: 'Restorative & Cosmetic Dentist', qualification: 'BDS' },
    ],
    info: 'Dedicated surgical dental hospital equipped for painless surgical wisdom tooth disimpaction, zygomatic implants, jaw cyst removal, and sedation dentistry.',
  },
  {
    name: 'Suyash Dental Clinic & Facial Trauma Centre',
    facilityType: 'Facial Trauma & Dental Clinic',
    address: 'Pipeline Road, Near Bhistabag Chowk, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 33005',
    specialties: ['Maxillofacial Trauma', 'Endodontics', 'Prosthodontics'],
    doctors: [
      { name: 'Dr. Mahesh Lagad', role: 'Maxillofacial Trauma Surgeon', qualification: 'MDS' },
      { name: 'Dr. Swati Lagad', role: 'Root Canal & Crown Specialist', qualification: 'BDS' },
    ],
    info: 'Emergency facial injury and dental care center handling jaw fracture plating, TMJ joint disorders, single-sitting root canals, and sterile Class-B autoclave protocols.',
  },
  {
    name: 'Dr. Ashish Raurale Pediatric Dental Clinic',
    facilityType: 'Exclusive Kids Dental Clinic',
    address: 'Tapovan Road, Near Nirmal Nagar, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 33006',
    specialties: ['Pediatric & Preventive Dentistry (Pedodontics)'],
    doctors: [
      { name: 'Dr. Ashish Raurale', role: 'Pediatric Dentist', qualification: 'BDS, MDS Pedodontics' },
    ],
    info: 'Child-themed specialized dental clinic offering painless milk-tooth pulpectomy, fluoride varnish, pit-and-fissure sealants, habit-breaking appliances, and nitrous oxide sedation.',
  },
  {
    name: 'Dental Corner & Implant Center',
    facilityType: 'Multispeciality Dental Clinic',
    address: 'DSP Chowk, Tarakpur Road, Tarakpur, Ahilyanagar - 414001',
    contact: '+91 98220 33007',
    specialties: ['Implantology', 'Orthodontics', 'Cosmetic Dentistry'],
    doctors: [
      { name: 'Dr. Tejas Patil', role: 'Senior Dental Surgeon & Implantologist', qualification: 'MDS' },
      { name: 'Dr. Neha Patil', role: 'Orthodontist', qualification: 'MDS' },
    ],
    info: 'Centrally located dental clinic providing digital intraoral scanning, metal-free E-max veneers, teeth whitening, and fixed denture prostheses.',
  },
  {
    name: 'Sanjivan Superspeciality Dental Care',
    facilityType: 'Superspeciality Dental Clinic',
    address: 'Near Noble Hospital, Nagar–Manmad Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 33008',
    specialties: ['Endodontics', 'Oral Surgery', 'Periodontics'],
    doctors: [
      { name: 'Dr. Sachin Sale', role: 'Endodontist & Micro-Dentistry Specialist', qualification: 'MDS' },
      { name: 'Dr. Manisha Sale', role: 'Oral Pathologist & Periodontist', qualification: 'MDS' },
    ],
    info: 'Advanced dental care studio focusing on acute dental infection management, microscopic root canal retreatment, flap surgery, and bone grafting.',
  },
  {
    name: 'Saicare Dental & Implant Clinic',
    facilityType: 'Multispeciality Dental Clinic',
    address: 'Anand Rishiji Marg, Near Maliwada Ves, Ahilyanagar - 414001',
    contact: '+91 98220 33009',
    specialties: ['General Dentistry', 'Prosthodontics', 'Dental Implants'],
    doctors: [
      { name: 'Dr. Sanjay Asnani', role: 'Senior Dental Surgeon & Prosthodontist', qualification: 'BDS, MDS' },
    ],
    info: 'Established dental practice offering flexible dentures, ceramic bridges, composite tooth-colored fillings, and geriatric oral rehabilitation.',
  },
  {
    name: 'Yashada Multispeciality Dental Clinic',
    facilityType: 'Family Dental Clinic',
    address: 'Surya Nagar, Pipeline Road, Savedi, Ahilyanagar - 414003',
    contact: '+91 98220 33010',
    specialties: ['Endodontics', 'Orthodontics', 'Pediatric Dentistry'],
    doctors: [
      { name: 'Dr. Durgaprasad Hiwale', role: 'Conservative Dentist & Endodontist', qualification: 'MDS' },
      { name: 'Dr. Kavita Hiwale', role: 'General & Pediatric Dentist', qualification: 'BDS' },
    ],
    info: 'Neighborhood family dental clinic providing rotary endodontics, ceramic braces, ultrasonic scaling and polishing, and preventive dental check-ups.',
  },
  {
    name: "Jadhav's Dental Specialties & Implant Center",
    facilityType: 'Industrial & Family Dental Clinic',
    address: 'Nagapur MIDC Road, Near Bolhegaon Phata, Nagapur, Ahilyanagar - 414111',
    contact: '+91 98220 33011',
    specialties: ['Dental Implants', 'Oral Surgery', 'General Dentistry'],
    doctors: [
      { name: 'Dr. Pravin Jadhav', role: 'Dental Surgeon & Implantologist', qualification: 'BDS, Fellow in Implantology' },
    ],
    info: 'Evening and morning dental clinic serving Nagapur MIDC and Bolhegaon residents with root canal therapy, fixed crowns, wisdom tooth extractions, and dentures.',
  },
  {
    name: 'Crown Multispeciality Dental Clinic',
    facilityType: 'Cosmetic & Restorative Dental Clinic',
    address: 'Nagar–Pune Highway, Near Ambika Bus Stop, Kedgaon, Ahilyanagar - 414005',
    contact: '+91 98220 33012',
    specialties: ['Prosthodontics', 'Cosmetic Dentistry', 'Endodontics'],
    doctors: [
      { name: 'Dr. Saurabh Lalge', role: 'Prosthodontist & Crown-Bridge Specialist', qualification: 'MDS' },
    ],
    info: 'Modern dental clinic in Kedgaon specializing in CAD/CAM zirconia crowns, laser teeth whitening, painless extractions, and orthodontic alignment.',
  },
  {
    name: 'Dr. Walhekar Dental & Root Canal Clinic',
    facilityType: 'Outpatient Dental Clinic',
    address: 'Balikashram Road, Near Delhi Gate, Ahilyanagar - 414001',
    contact: '+91 98220 33013',
    specialties: ['Endodontics', 'General Dentistry'],
    doctors: [
      { name: 'Dr. Sandip Walhekar', role: 'Dental Surgeon & Root Canal Specialist', qualification: 'BDS' },
    ],
    info: 'High-hygiene dental clinic offering apex-locator assisted root canals, post-and-core tooth buildup, gum scaling, and complete dentures.',
  },
  {
    name: 'Dr. Rai Dental Clinic & Orthodontics Care',
    facilityType: 'Orthodontic & Dental Clinic',
    address: 'Vadgaon Gupta Road, Near MIDC Gate, Ahilyanagar - 414111',
    contact: '+91 98220 33014',
    specialties: ['Orthodontics', 'General Dentistry'],
    doctors: [
      { name: 'Dr. Rajlaxmi Rai', role: 'Orthodontist & Dental Surgeon', qualification: 'BDS, MDS Orthodontics' },
    ],
    info: 'Dedicated smile correction and dental care center offering self-ligating Damon braces, clear aligners, retainers, and routine restorative treatments.',
  },
  {
    name: 'YCMMF Dental College & Hospital OPD',
    facilityType: 'Dental Teaching Hospital & Multispeciality OPD',
    address: 'Survey No. 166/1, Wadgaon Gupta, Opposite MIDC, Ahilyanagar - 414003',
    contact: '+91 98220 33015',
    specialties: [
      'All 9 Dental Specialties (Oral Surgery, Prosthodontics, Orthodontics, Endodontics, Periodontics, Pedodontics, Oral Medicine & Radiology)',
    ],
    doctors: [
      { name: 'Dr. Nilima Rajhans', role: 'Dean & Senior Periodontist', qualification: 'MDS' },
      { name: 'Dr. Shripad Rajhans', role: 'Oral & Maxillofacial Surgeon', qualification: 'MDS' },
      { name: 'Dr. Aniket Kurhade', role: 'Conservative Dentist & Endodontist', qualification: 'MDS' },
    ],
    info: 'Full-fledged dental hospital equipped with 3D CBCT diagnostic imaging, 100+ dental chairs across 9 specialty departments, and subsidized community dental treatments.',
  },
];

export const dentalData = RAW_DENTAL.map((item, idx) => {
  const area = deriveArea(item.address);
  const { lat, lng } = getAreaCoordinatesWithJitter(area, idx + 50);
  return {
    id: `dental-${idx + 1}`,
    category: 'dental',
    name: item.name,
    facilityType: item.facilityType,
    address: item.address,
    area,
    pincode: extractPincode(item.address),
    contact: item.contact,
    specialties: item.specialties,
    doctors: item.doctors,
    info: item.info,
    image: DENTAL_IMAGES[idx % DENTAL_IMAGES.length],
    lat,
    lng,
    isMajor: false,
  };
});
