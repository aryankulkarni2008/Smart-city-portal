import { campsData } from './camps';
import { clinicsData } from './clinics';
import { dentalData } from './dental';
import { diagnosticsData } from './diagnostics';
import { eyeData } from './eye';
import { hospitalsData } from './hospitals';
import { organDonationData } from './organDonation';
import { pathologyData } from './pathology';
import { vaccinationData } from './vaccination';

export const CATEGORY_META = [
  {
    key: 'hospitals',
    id: 'hospitals',
    title: 'Doctor Directory / Hospitals',
    description: 'Cardiology, Neurology, Pediatrics and 14 more specialties',
    coverImage:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'clinics',
    id: 'clinics',
    title: 'Clinics & Dispensaries',
    description: 'Polyclinics, outpatient specialists & AMC urban dispensaries',
    coverImage:
      'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'dental',
    id: 'dental',
    title: 'Dental Clinics',
    description: 'Implants, orthodontics, root canal & pediatric dental care',
    coverImage:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'eye',
    id: 'eye',
    title: 'Eye Hospitals',
    description: 'Cataract phaco, LASIK laser, retina & glaucoma centers',
    coverImage:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'diagnostics',
    id: 'diagnostics',
    title: 'Diagnostic Centers',
    description: '1.5T MRI, 64-slice CT scan, 4D sonography & digital X-ray',
    coverImage:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'pathology',
    id: 'pathology',
    title: 'Pathology Labs',
    description: 'NABL-accredited blood testing, microbiology & home collection',
    coverImage:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'vaccination',
    id: 'vaccination',
    title: 'Vaccination Centers',
    description: 'UIP childhood immunization, anti-rabies & travel vaccines',
    coverImage:
      'https://images.unsplash.com/photo-1615631648086-325025c9e51e?auto=format&fit=crop&w=900&q=80',
  },
  {
    key: 'organ',
    id: 'organ',
    title: 'Organ Donation',
    description: 'ZTCC Pune retrieval units, eye & skin banks & pledge desks',
    coverImage:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80',
  },
];

export const INITIAL_HEALTHCARE_DATA = {
  hospitals: hospitalsData,
  clinics: clinicsData,
  dental: dentalData,
  eye: eyeData,
  diagnostics: diagnosticsData,
  pathology: pathologyData,
  vaccination: vaccinationData,
  organ: organDonationData,
};

export {
  campsData,
  clinicsData,
  dentalData,
  diagnosticsData,
  eyeData,
  hospitalsData,
  organDonationData,
  pathologyData,
  vaccinationData,
};
