import { clinicsData } from './clinics';
import { dentalData } from './dental';
import { eyeData } from './eye';
import { hospitalsData } from './hospitals';

const DOCTOR_PORTRAITS = [
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&w=400&q=80',
];

const SLOT_SCHEDULES = [
  [
    '09:00 AM – 09:30 AM',
    '09:30 AM – 10:00 AM',
    '10:00 AM – 10:30 AM',
    '11:00 AM – 11:30 AM',
    '12:00 PM – 12:30 PM',
    '04:00 PM – 04:30 PM',
    '05:00 PM – 05:30 PM',
  ],
  [
    '09:30 AM – 10:00 AM',
    '10:30 AM – 11:00 AM',
    '11:30 AM – 12:00 PM',
    '04:30 PM – 05:00 PM',
    '05:30 PM – 06:00 PM',
    '06:30 PM – 07:00 PM',
  ],
  [
    '10:00 AM – 10:30 AM',
    '10:30 AM – 11:00 AM',
    '11:30 AM – 12:00 PM',
    '12:30 PM – 01:00 PM',
    '05:00 PM – 05:30 PM',
    '06:00 PM – 06:30 PM',
  ],
  [
    '08:30 AM – 09:00 AM',
    '09:30 AM – 10:00 AM',
    '11:00 AM – 11:30 AM',
    '03:30 PM – 04:00 PM',
    '04:30 PM – 05:00 PM',
    '05:30 PM – 06:00 PM',
  ],
  [
    '09:00 AM – 09:30 AM',
    '10:00 AM – 10:30 AM',
    '12:00 PM – 12:30 PM',
    '04:00 PM – 04:30 PM',
    '05:00 PM – 05:30 PM',
    '07:00 PM – 07:30 PM',
  ],
];

const DAY_SCHEDULES = [
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  ['Mon', 'Wed', 'Fri', 'Sat'],
  ['Tue', 'Thu', 'Sat'],
  ['Mon', 'Tue', 'Thu', 'Fri', 'Sat'],
  ['Mon', 'Tue', 'Wed', 'Fri', 'Sat', 'Sun'],
];

const DENTAL_TREATMENTS_POOL = [
  'General Dental Consultation',
  'Teeth Cleaning',
  'Tooth Extraction',
  'Root Canal Treatment',
  'Dental Implants',
  'Braces Consultation',
  'Teeth Whitening',
  'Dental Checkup',
];

const EYE_SERVICES_POOL = [
  'General Eye Checkup',
  'Cataract Consultation',
  'Retina Examination',
  'Glaucoma Screening',
  'Vision Testing',
  'Contact Lens Consultation',
  'LASIK Consultation',
  'Pediatric Eye Examination',
];

const EXTRA_DOCTORS_BY_CATEGORY = {
  clinics: [
    { name: 'Dr. Aniruddha Kulkarni', role: 'General Physician', qualification: 'MBBS, MD Medicine' },
    { name: 'Dr. Sneha Deshpande', role: 'Family Medicine Consultant', qualification: 'MBBS, DNB Family Medicine' },
    { name: 'Dr. Vivek Joshi', role: 'Preventive Care Physician', qualification: 'MBBS, Dip. Diabetology' },
  ],
  dental: [
    { name: 'Dr. Pranali Deshmukh', role: 'Cosmetic & Restorative Dentist', qualification: 'BDS, MDS Conservative Dentistry' },
    { name: 'Dr. Omkar Shinde', role: 'Oral & Periodontal Specialist', qualification: 'BDS, MDS Periodontics' },
    { name: 'Dr. Rutuja Patwardhan', role: 'Orthodontic & Aligner Specialist', qualification: 'BDS, MDS Orthodontics' },
  ],
  eye: [
    { name: 'Dr. Siddharth Kale', role: 'Cataract & Anterior Segment Surgeon', qualification: 'MBBS, MS Ophthalmology' },
    { name: 'Dr. Meenal Kulkarni', role: 'Retina & Glaucoma Consultant', qualification: 'MBBS, DNB Ophthalmology' },
    { name: 'Dr. Aditya Bhosale', role: 'Pediatric Ophthalmologist & Squint Specialist', qualification: 'MBBS, DOMS' },
  ],
};

function slugify(str = '') {
  return str
    .toLowerCase()
    .replace(/^dr\.\s*/i, '')
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 28);
}

const FEE_BASE_MAP = {
  hospitals: [500, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 550, 1100],
  clinics: [300, 350, 400, 450, 500, 550, 600, 380, 420, 480],
  dental: [350, 400, 450, 500, 550, 600, 650, 700, 750, 480],
  eye: [400, 450, 500, 550, 600, 650, 700, 750, 800, 850],
};

let globalDoctorCounter = 0;

function buildCategoryData(rawFacilities, category) {
  const facilities = [];
  const doctors = [];

  rawFacilities.forEach((facility, fIdx) => {
    const baseDoctors = Array.isArray(facility.doctors) ? [...facility.doctors] : [];

    // Ensure at least 2 doctors per hospital/clinic
    if (baseDoctors.length < 2) {
      const pool = EXTRA_DOCTORS_BY_CATEGORY[category] || EXTRA_DOCTORS_BY_CATEGORY.clinics;
      const candidate = pool[fIdx % pool.length];
      if (!baseDoctors.some((d) => d.name === candidate.name)) {
        baseDoctors.push(candidate);
      } else {
        baseDoctors.push(pool[(fIdx + 1) % pool.length]);
      }
    }

    const facilityEmail = `desk.${slugify(facility.name)}.${fIdx + 1}@ahilyanagar-demo.in`;
    const facilityPhone = `+91 90000 ${String(10000 + fIdx * 10 + (category === 'hospitals' ? 100 : category === 'clinics' ? 200 : category === 'dental' ? 300 : 400)).slice(-5)}`;

    const facilityDoctors = baseDoctors.map((doc, dIdx) => {
      globalDoctorCounter += 1;
      const seq = globalDoctorCounter;
      const fees = FEE_BASE_MAP[category] || FEE_BASE_MAP.hospitals;
      // Ensure every doctor within a facility and across the directory has a distinct fee
      const fee = fees[(fIdx + dIdx * 3) % fees.length] + (dIdx * 30);
      const experienceYears = 6 + ((seq * 3 + dIdx * 4) % 19);
      const docPhone = `+91 90${String(10000000 + seq * 137).slice(0, 8)}`;
      const docEmail = `dr.${slugify(doc.name)}.${seq}@ahilyanagar-demo.in`;
      const availableDays = DAY_SCHEDULES[(seq + dIdx) % DAY_SCHEDULES.length];
      const timeSlots = SLOT_SCHEDULES[(seq + dIdx) % SLOT_SCHEDULES.length];

      const doctorRecord = {
        id: `DOC-${category.toUpperCase().slice(0, 4)}-${String(seq).padStart(3, '0')}`,
        name: doc.name,
        image: DOCTOR_PORTRAITS[(seq - 1) % DOCTOR_PORTRAITS.length],
        specialization: doc.role || (facility.specialties && facility.specialties[0]) || 'Specialist',
        qualification: doc.qualification || 'MBBS, MD',
        experience: `${experienceYears} Years`,
        hospitalId: facility.id,
        hospitalName: facility.name,
        hospitalAddress: facility.address,
        hospitalContact: facilityPhone,
        hospitalEmail: facilityEmail,
        category,
        consultationFee: fee,
        phone: docPhone,
        email: docEmail,
        availableDays,
        timeSlots,
        isDemo: true,
      };

      doctors.push(doctorRecord);
      return doctorRecord;
    });

    const minFee = Math.min(...facilityDoctors.map((d) => d.consultationFee));
    const maxFee = Math.max(...facilityDoctors.map((d) => d.consultationFee));

    let servicesList = facility.specialties || [];
    if (category === 'dental') {
      servicesList = Array.from(
        new Set([...(facility.specialties || []), ...DENTAL_TREATMENTS_POOL.slice(0, 6)])
      );
    } else if (category === 'eye') {
      servicesList = Array.from(
        new Set([...(facility.specialties || []), ...EYE_SERVICES_POOL.slice(0, 6)])
      );
    }

    facilities.push({
      ...facility,
      contact: facilityPhone,
      email: facilityEmail,
      openingHours:
        category === 'hospitals'
          ? 'Open 24x7 (OPD: 9:00 AM – 8:00 PM)'
          : 'Mon–Sat: 9:00 AM – 1:30 PM & 4:30 PM – 8:30 PM',
      services: servicesList,
      consultationFeeRange: minFee === maxFee ? `₹${minFee}` : `₹${minFee} – ₹${maxFee}`,
      doctorsList: facilityDoctors,
      isDemo: true,
    });
  });

  return { facilities, doctors };
}

const hospitalsBuilt = buildCategoryData(hospitalsData, 'hospitals');
const clinicsBuilt = buildCategoryData(clinicsData, 'clinics');
const dentalBuilt = buildCategoryData(dentalData, 'dental');
const eyeBuilt = buildCategoryData(eyeData, 'eye');

export const APPOINTMENT_FACILITIES_BY_CATEGORY = {
  hospitals: hospitalsBuilt.facilities,
  clinics: clinicsBuilt.facilities,
  dental: dentalBuilt.facilities,
  eye: eyeBuilt.facilities,
};

export const APPOINTMENT_DOCTORS_BY_CATEGORY = {
  hospitals: hospitalsBuilt.doctors,
  clinics: clinicsBuilt.doctors,
  dental: dentalBuilt.doctors,
  eye: eyeBuilt.doctors,
};

export const ALL_APPOINTMENT_DOCTORS = [
  ...hospitalsBuilt.doctors,
  ...clinicsBuilt.doctors,
  ...dentalBuilt.doctors,
  ...eyeBuilt.doctors,
];
