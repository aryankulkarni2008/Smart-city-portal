import { MapPin, Phone, ShieldPlus } from 'lucide-react';
import { AHILYANAGAR_AREAS } from '../../utils/healthcareHelpers';

const HELPLINES = [
  { label: 'Ambulance Emergency', number: '108' },
  { label: 'NOTTO Organ Helpline', number: '1800-11-4770' },
  { label: 'CMRF Relief Fund', number: '1800-123-2211' },
  { label: 'MJPJAY / PM-JAY', number: '1800-233-2200' },
];

const NAV_LINKS = [
  { label: 'Hospitals', href: '#hospitals' },
  { label: 'Clinics & Dispensaries', href: '#clinics' },
  { label: 'Dental Clinics', href: '#dental' },
  { label: 'Eye Hospitals', href: '#eye' },
  { label: 'Diagnostic Centers', href: '#diagnostics' },
  { label: 'Pathology Labs', href: '#pathology' },
  { label: 'Vaccination Centers', href: '#vaccination' },
  { label: 'Organ Donation', href: '#organ-donation' },
  { label: 'Upcoming Civic Health Camps', href: '#camps' },
];

/**
 * Charcoal (#1F2937) civic healthcare footer with helplines, anchors, and zone chips.
 */
export default function HealthcareFooter({ onSelectZone }) {
  const zones = AHILYANAGAR_AREAS.filter((a) => a !== 'Other');

  return (
    <footer className="bg-[#1F2937] text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand & Civic Health Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#DC2626] flex items-center justify-center text-white">
                <ShieldPlus className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Ahilyanagar Smart City Healthcare Portal
                </h3>
                <p className="text-xs text-white/70">
                  Integrated Smart City Management System (AMC / ASDCL)
                </p>
              </div>
            </div>

            <p className="text-xs text-white/80 leading-relaxed">
              Your unified civic health gateway for Ahilyanagar — featuring 17+ medical specialties, free civic health camps, Sunday visiting superspecialists, immunization units, and 24x7 emergency helplines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {HELPLINES.map((h) => (
                <a
                  key={h.number}
                  href={`tel:${h.number.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-[#DC2626] border border-white/10 transition-colors text-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DC2626] group-hover:text-white shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block text-[10px] text-white/70">{h.label}</span>
                    <strong className="text-white">{h.number}</strong>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Healthcare & Camps Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90 mb-3 pb-1 border-b border-[#DC2626]/60 inline-block">
              Healthcare & Camps
            </h4>
            <ul className="space-y-1.5 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Zones Covered */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90 mb-3 pb-1 border-b border-[#DC2626]/60 inline-block">
              Key Zones Covered
            </h4>
            <p className="text-xs text-white/70 mb-3">
              Click a zone to filter healthcare services and jump to the directory:
            </p>
            <div className="flex flex-wrap gap-2">
              {zones.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => onSelectZone(zone)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-white hover:bg-[#DC2626] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                >
                  <MapPin className="w-3 h-3 text-[#DC2626]" aria-hidden="true" />
                  <span>{zone}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer & Legal Strip */}
        <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/70">
          <p>
            The facility directory shown is sample data for demonstration. Citizens should verify camp schedules and scheme eligibility directly with the organizers before visiting.
          </p>
          <p className="shrink-0 font-semibold text-white/80">
            © 2026 Ahilyanagar Smart City (AMC / ASDCL)
          </p>
        </div>
      </div>
    </footer>
  );
}
