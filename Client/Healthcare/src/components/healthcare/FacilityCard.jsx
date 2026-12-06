import { MapPin, Navigation, Phone, Stethoscope, UserCheck } from 'lucide-react';
import { useState } from 'react';

/**
 * Individual healthcare facility card inside CategoryDetailModal.
 */
export default function FacilityCard({ facility, isHighlighted, onShowOnMap }) {
  const [imgError, setImgError] = useState(false);

  const specialtiesList =
    facility.specialties || facility.vaccines || facility.organsHandled || [];
  const peopleList = facility.doctors || facility.coordinators || [];
  const telHref = `tel:${facility.contact.replace(/[^+\d]/g, '')}`;

  return (
    <article
      data-facility-id={facility.id}
      className={`rounded-2xl bg-white border overflow-hidden flex flex-col sm:flex-row transition-all ${
        isHighlighted
          ? 'border-[#DC2626] ring-2 ring-[#DC2626]/30 shadow-md'
          : 'border-[#E5E7EB] shadow-xs hover:shadow-sm'
      }`}
    >
      {/* Left Image */}
      <div className="sm:w-52 h-44 sm:h-auto shrink-0 bg-gradient-to-br from-[#FEF2F2] to-white relative">
        {!imgError && facility.image ? (
          <img
            src={facility.image}
            alt={facility.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#FEF2F2] via-white to-[#FEF2F2] text-[#DC2626]">
            <Stethoscope className="w-10 h-10 mb-1.5" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-center text-[#6B7280]">
              {facility.facilityType}
            </span>
          </div>
        )}
        {facility.isMajor && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#DC2626] text-white shadow-xs">
            Major Hospital
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h4 className="text-base sm:text-lg font-bold text-[#1F2937] leading-snug">
              {facility.name}
            </h4>
            <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20">
              {facility.facilityType}
            </span>
          </div>

          <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap gap-y-1.5 gap-x-4 text-xs text-[#6B7280]">
            <p className="inline-flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{facility.address}</span>
            </p>
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#DC2626] hover:text-[#B91C1C] focus:outline-none focus:underline"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{facility.contact}</span>
            </a>
          </div>

          {/* Specialties / Vaccines / Organs chips */}
          {specialtiesList.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {specialtiesList.map((spec) => (
                <span
                  key={spec}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white text-[#DC2626] border border-[#DC2626]/40"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}

          {/* Doctors / Coordinators */}
          {peopleList.length > 0 && (
            <div className="mt-3 bg-[#FEF2F2]/60 border border-[#E5E7EB] rounded-xl p-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-1.5 flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                <span>
                  {facility.category === 'organ'
                    ? 'Coordinators & Specialists'
                    : 'Doctors & Specialists'}
                </span>
              </p>
              <ul className="space-y-1 text-xs text-[#1F2937]">
                {peopleList.map((person, index) => (
                  <li key={`${person.name}-${index}`}>
                    <span className="font-semibold">{person.name}</span>
                    {person.role ? ` — ${person.role}` : ''}
                    {person.qualification ? ` (${person.qualification})` : ''}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Info paragraph */}
          {facility.info && (
            <p className="mt-2.5 text-xs text-[#6B7280] leading-relaxed">
              {facility.info}
            </p>
          )}
        </div>

        {/* Bottom bar */}
        {typeof facility.lat === 'number' && typeof facility.lng === 'number' && (
          <div className="pt-2 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#6B7280]">
              Zone: <strong className="text-[#1F2937]">{facility.area}</strong>
            </span>
            <button
              type="button"
              onClick={() => onShowOnMap(facility)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] hover:bg-[#DC2626] hover:text-white border border-[#DC2626]/30 transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Show on map</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
