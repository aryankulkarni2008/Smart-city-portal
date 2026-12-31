import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  CalendarPlus,
  Clock,
  Eye,
  Mail,
  MapPin,
  Phone,
  Search,
  Smile,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  APPOINTMENT_DOCTORS_BY_CATEGORY,
  APPOINTMENT_FACILITIES_BY_CATEGORY,
} from '../../../data/healthcare/appointmentDoctors';
import { BOOKING_CATEGORY_LABELS } from '../../../utils/appointmentBookingHelpers';
import { AHILYANAGAR_AREAS } from '../../../utils/healthcareHelpers';

const CATEGORY_SUBTITLES = {
  hospitals:
    'Browse specialist doctors across Ahilyanagar hospitals. Select any doctor to book an online appointment.',
  clinics:
    'Explore neighborhood polyclinics, specialty outpatient clinics, and municipal dispensaries with multi-doctor booking.',
  dental:
    'Find dental & implant clinics offering root canal, braces, whitening, and oral surgery consultations.',
  eye: 'Discover superspeciality eye hospitals for cataract, retina, glaucoma, LASIK, and pediatric eye care.',
};

function SafeImage({ src, alt, fallbackIcon: FallbackIcon, className }) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#FEF2F2] via-white to-[#FEF2F2] text-[#DC2626] ${className}`}
      >
        <FallbackIcon className="w-10 h-10" aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setErr(true)}
      className={className}
    />
  );
}

/**
 * Dedicated listing view for the first 4 Healthcare service categories:
 * 1. Doctor Directory (hospitals)
 * 2. Clinics & Dispensaries (clinics)
 * 3. Dental Clinics (dental)
 * 4. Eye Hospital (eye)
 */
export default function CategoryListingView({
  category,
  initialSearch = '',
  initialArea = 'all',
  onBack,
  onTakeAppointment,
}) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [areaFilter, setAreaFilter] = useState(initialArea);
  const [specializationFilter, setSpecializationFilter] = useState('all');
  const [hospitalViewMode, setHospitalViewMode] = useState('doctors');

  const doctors = useMemo(
    () => APPOINTMENT_DOCTORS_BY_CATEGORY[category] || [],
    [category]
  );
  const facilities = useMemo(
    () => APPOINTMENT_FACILITIES_BY_CATEGORY[category] || [],
    [category]
  );

  const filterOptions = useMemo(() => {
    const set = new Set();
    if (category === 'hospitals') {
      doctors.forEach((d) => set.add(d.specialization));
    } else {
      facilities.forEach((f) => (f.services || []).forEach((s) => set.add(s)));
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [category, doctors, facilities]);

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return doctors.filter((doc) => {
      if (
        specializationFilter !== 'all' &&
        doc.specialization !== specializationFilter
      ) {
        return false;
      }
      if (areaFilter !== 'all' && !doc.hospitalAddress.toLowerCase().includes(areaFilter.toLowerCase())) {
        return false;
      }
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.specialization.toLowerCase().includes(q) ||
        doc.hospitalName.toLowerCase().includes(q) ||
        doc.qualification.toLowerCase().includes(q)
      );
    });
  }, [doctors, searchQuery, areaFilter, specializationFilter]);

  const filteredFacilities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return facilities.filter((fac) => {
      if (areaFilter !== 'all' && fac.area !== areaFilter) return false;
      if (
        specializationFilter !== 'all' &&
        !(fac.services || []).includes(specializationFilter)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        fac.name.toLowerCase().includes(q) ||
        fac.address.toLowerCase().includes(q) ||
        (fac.services || []).some((s) => s.toLowerCase().includes(q)) ||
        (fac.doctorsList || []).some((d) => d.name.toLowerCase().includes(q))
      );
    });
  }, [facilities, searchQuery, areaFilter, specializationFilter]);

  const FallbackIcon =
    category === 'dental' ? Smile : category === 'eye' ? Eye : category === 'clinics' ? Stethoscope : Building2;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Top Breadcrumb & Demo Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
        >
          <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
          <span>Back to All Healthcare Services</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20">
          Ahilyanagar Healthcare Directory • Online Appointment Portal
        </span>
      </div>

      {/* Category Heading */}
      <div className="bg-gradient-to-r from-[#FFFFFF] to-[#FEF2F2] rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
              {BOOKING_CATEGORY_LABELS[category]}
            </h1>
            <div className="mt-1.5 h-1 w-14 rounded-full bg-[#DC2626]" />
            <p className="mt-2.5 text-sm text-[#6B7280] max-w-3xl">
              {CATEGORY_SUBTITLES[category]}
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white border border-[#E5E7EB] text-right shadow-xs">
            <p className="text-xs text-[#6B7280]">Available Listings</p>
            <p className="text-xl font-extrabold text-[#DC2626]">
              {category === 'hospitals' && hospitalViewMode === 'doctors'
                ? filteredDoctors.length
                : filteredFacilities.length}
            </p>
          </div>
        </div>

        {category === 'hospitals' && (
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Hospital directory view mode">
            <button
              type="button"
              onClick={() => setHospitalViewMode('doctors')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                hospitalViewMode === 'doctors'
                  ? 'bg-[#DC2626] text-white border-[#DC2626]'
                  : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]'
              }`}
            >
              Doctors Directory ({filteredDoctors.length})
            </button>
            <button
              type="button"
              onClick={() => setHospitalViewMode('hospitals')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                hospitalViewMode === 'hospitals'
                  ? 'bg-[#DC2626] text-white border-[#DC2626]'
                  : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]'
              }`}
            >
              Hospitals List ({filteredFacilities.length})
            </button>
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-5 relative">
            <Search
              className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="listing-search-input" className="sr-only">
              Search {BOOKING_CATEGORY_LABELS[category]}
            </label>
            <input
              id="listing-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                category === 'hospitals'
                  ? 'Search doctor name, specialization, or hospital...'
                  : 'Search clinic/hospital name, doctor, or service...'
              }
              className="w-full pl-10 pr-3 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="listing-area-filter" className="sr-only">
              Filter by Area
            </label>
            <select
              id="listing-area-filter"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <option value="all">All Areas / Zones</option>
              {AHILYANAGAR_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="listing-spec-filter" className="sr-only">
              Filter by Specialization or Service
            </label>
            <select
              id="listing-spec-filter"
              value={specializationFilter}
              onChange={(e) => setSpecializationFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <option value="all">
                {category === 'hospitals' ? 'All Specializations' : 'All Services & Treatments'}
              </option>
              {filterOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* POSTER 1: DOCTOR DIRECTORY */}
      {category === 'hospitals' && hospitalViewMode === 'doctors' && (
        <>
          {filteredDoctors.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-12 text-center text-sm text-[#6B7280]">
              No doctors match your current filter. Try clearing the search or specialization filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDoctors.map((doc) => {
                const parentFacility = facilities.find((f) => f.id === doc.hospitalId);
                return (
                  <article
                    key={doc.id}
                    className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                  >
                    <div className="p-5 space-y-3.5">
                      {/* Profile Header */}
                      <div className="flex items-start gap-3.5">
                        <SafeImage
                          src={doc.image}
                          alt={doc.name}
                          fallbackIcon={Stethoscope}
                          className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-[#E5E7EB]"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20 mb-1">
                            {doc.specialization}
                          </span>
                          <h2 className="text-base font-extrabold text-[#1F2937] leading-snug">
                            {doc.name}
                          </h2>
                          <p className="text-xs text-[#6B7280] mt-0.5">{doc.qualification}</p>
                        </div>
                      </div>

                      {/* Experience & Fee Highlight */}
                      <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#FEF2F2]/70 border border-[#E5E7EB] p-3 text-xs">
                        <div>
                          <span className="text-[#6B7280] block">Experience</span>
                          <span className="font-bold text-[#1F2937] inline-flex items-center gap-1 mt-0.5">
                            <Award className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                            {doc.experience}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[#6B7280] block">Consultation Fee</span>
                          <span className="text-base font-extrabold text-[#DC2626]">
                            ₹{doc.consultationFee}
                          </span>
                        </div>
                      </div>

                      {/* Hospital & Schedule */}
                      <div className="space-y-1.5 text-xs text-[#1F2937]">
                        <p className="flex items-start gap-2">
                          <Building2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="font-semibold">{doc.hospitalName}</span>
                        </p>
                        <p className="flex items-start gap-2 text-[#6B7280]">
                          <Calendar className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>Available: {doc.availableDays.join(', ')}</span>
                        </p>
                        <p className="flex items-start gap-2 text-[#6B7280]">
                          <Clock className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            Timings: {doc.timeSlots[0]?.split(' – ')[0]} –{' '}
                            {doc.timeSlots[doc.timeSlots.length - 1]?.split(' – ')[1]}
                          </span>
                        </p>
                      </div>

                      {/* Demo Contact Info */}
                      <div className="pt-2.5 border-t border-[#E5E7EB] space-y-1 text-xs text-[#6B7280]">
                        <a
                          href={`tel:${doc.phone.replace(/[^+\d]/g, '')}`}
                          className="flex items-center gap-2 hover:text-[#DC2626] font-medium"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                          <span>{doc.phone}</span>
                        </a>
                        <a
                          href={`mailto:${doc.email}`}
                          className="flex items-center gap-2 hover:text-[#DC2626] truncate"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
                          <span className="truncate">{doc.email}</span>
                        </a>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        onClick={() =>
                          onTakeAppointment({
                            category,
                            facility: parentFacility || {
                              id: doc.hospitalId,
                              name: doc.hospitalName,
                              address: doc.hospitalAddress,
                              contact: doc.hospitalContact,
                              email: doc.hospitalEmail,
                              doctorsList: [doc],
                            },
                            doctor: doc,
                          })
                        }
                        className="w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
                      >
                        <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                        <span>Take Appointment</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* POSTERS 1 (Hospitals view), 2, 3, 4: HOSPITALS, CLINICS, DENTAL CLINICS, EYE HOSPITALS */}
      {(category !== 'hospitals' || hospitalViewMode === 'hospitals') && (
        <>
          {filteredFacilities.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-12 text-center text-sm text-[#6B7280]">
              No facilities match your current filter. Try clearing the search or filter dropdowns.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFacilities.map((fac) => (
                <article
                  key={fac.id}
                  className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-col sm:flex-row">
                      <div className="sm:w-48 h-44 sm:h-auto shrink-0 relative bg-[#FEF2F2]">
                        <SafeImage
                          src={fac.image}
                          alt={fac.name}
                          fallbackIcon={FallbackIcon}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-[#DC2626] border border-[#E5E7EB]">
                          {fac.facilityType}
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="text-lg font-extrabold text-[#1F2937] leading-snug">
                            {fac.name}
                          </h2>
                          <span className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-extrabold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20">
                            {fac.consultationFeeRange}
                          </span>
                        </div>

                        <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
                          <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{fac.address}</span>
                        </p>

                        {category === 'clinics' && (
                          <p className="text-xs text-[#1F2937] flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
                            <span>
                              <strong>Hours:</strong> {fac.openingHours}
                            </span>
                          </p>
                        )}

                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#6B7280]">
                          <a
                            href={`tel:${fac.contact.replace(/[^+\d]/g, '')}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#DC2626] hover:underline"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{fac.contact}</span>
                          </a>
                          <a
                            href={`mailto:${fac.email}`}
                            className="inline-flex items-center gap-1 hover:text-[#DC2626] truncate"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                            <span className="truncate">{fac.email}</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Services / Treatments */}
                    <div className="px-4 sm:px-5 pt-2 pb-3 border-t border-[#E5E7EB]">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                        {category === 'dental'
                          ? 'Available Dental Treatments'
                          : category === 'eye'
                            ? 'Available Eye Care Services'
                            : 'Available Medical Services'}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(fac.services || []).map((srv) => (
                          <span
                            key={srv}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white text-[#DC2626] border border-[#DC2626]/35"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Available Doctors (>= 2 per clinic/hospital) */}
                    <div className="px-4 sm:px-5 pb-4">
                      <div className="rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-2 flex items-center gap-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                          <span>
                            {category === 'dental'
                              ? 'Available Dentists'
                              : category === 'eye'
                                ? 'Available Ophthalmologists'
                                : 'Available Doctors'}
                          </span>
                        </p>
                        <div className="space-y-2">
                          {(fac.doctorsList || []).map((doc) => (
                            <div
                              key={doc.id}
                              className="flex flex-wrap items-center justify-between gap-2 text-xs bg-white rounded-lg px-3 py-2 border border-[#E5E7EB]"
                            >
                              <div>
                                <p className="font-bold text-[#1F2937]">{doc.name}</p>
                                <p className="text-[#6B7280]">
                                  {doc.specialization} • {doc.qualification} • {doc.experience}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-[#DC2626]">
                                  ₹{doc.consultationFee}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onTakeAppointment({
                                      category,
                                      facility: fac,
                                      doctor: doc,
                                    })
                                  }
                                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#FEF2F2] text-[#DC2626] hover:bg-[#DC2626] hover:text-white border border-[#DC2626]/30 transition-colors"
                                >
                                  Select
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Primary Take Appointment Button */}
                  <div className="px-4 sm:px-5 pb-4">
                    <button
                      type="button"
                      onClick={() =>
                        onTakeAppointment({
                          category,
                          facility: fac,
                          doctor: fac.doctorsList?.[0] || null,
                        })
                      }
                      className="w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
                    >
                      <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                      <span>Take Appointment</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
