import React from "react";
import { Link } from "react-router-dom";
import {
  Ambulance,
  ArrowUpRight,
  Droplets,
  Flame,
  HeartPulse,
  MapPin,
  Phone,
  Shield,
  ShieldAlert,
} from "lucide-react";

const HELPLINES = [
  { label: "National Emergency", number: "112", icon: ShieldAlert },
  { label: "Police Control Room", number: "100", icon: Shield },
  { label: "Ambulance / Medical", number: "108", icon: Ambulance },
  { label: "Fire Brigade", number: "101", icon: Flame },
  { label: "Women Helpline", number: "1091", icon: Phone },
  { label: "Disaster Management", number: "1077", icon: HeartPulse },
];

export default function EmergencyFooter({ routePrefix = "" }) {
  const route = (path) => `${routePrefix}${path}`;

  return (
    <footer className="mt-10 w-full border-t border-[#E5E7EB]">
      <div className="bg-[#DC2626] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-white/15 p-2.5">
              <ShieldAlert className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold">24×7 Immediate Emergency Assistance — Ahilyanagar District</h2>
              <p className="text-sm text-white/90">Get immediate help from the National Emergency number.</p>
            </div>
          </div>
          <a
            href="tel:112"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[#B91C1C] font-extrabold shadow-sm hover:bg-[#FEF2F2] transition-colors shrink-0"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call 112 Now
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="bg-[#1F2937] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <section>
              <h2 className="text-lg font-bold">Ahilyanagar Smart City</h2>
              <p className="mt-1 text-sm font-semibold text-white/80">Emergency &amp; Public Safety Module</p>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Centralized 24×7 directory for emergency hotlines, hospitals, blood banks, fire stations, and police stations across Savedi, Tarakpur, Kedgaon, Station Road, and Maliwada.
              </p>
              <p className="mt-3 flex items-start gap-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                Ahilyanagar District
              </p>
            </section>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">Critical Helplines (24×7)</h3>
              <ul className="mt-4 space-y-3">
                {HELPLINES.map(({ label, number, icon: Icon }) => (
                  <li key={number}>
                    <a href={`tel:${number}`} className="group flex items-center justify-between gap-3 text-sm text-white/80 hover:text-white">
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                        {label}
                      </span>
                      <span className="font-bold underline-offset-4 group-hover:underline">{number}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link to={route("/#near-me-heading")} className="flex items-center gap-2 text-white/75 hover:text-white">
                    <HeartPulse className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                    24×7 Hospitals
                  </Link>
                </li>
                <li>
                  <Link to={route("/blood-banks")} className="flex items-center gap-2 text-white/75 hover:text-white">
                    <Droplets className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                    Blood Banks
                  </Link>
                </li>
                <li>
                  <a href="tel:101" className="flex items-center gap-2 text-white/75 hover:text-white">
                    <Flame className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                    Fire Stations
                  </a>
                </li>
                <li>
                  <Link to={route("/police-stations")} className="flex items-center gap-2 text-white/75 hover:text-white">
                    <Shield className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                    Police Stations
                  </Link>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">Emergency Guidance</h3>
              <p className="mt-4 text-sm leading-6 text-white/75">
                In life-threatening emergencies, always dial <strong className="text-white">112</strong> or visit the nearest hospital.
              </p>
              <a href="tel:112" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#FCA5A5]">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Dial 112
              </a>
            </section>
          </div>

          <div className="mt-8 border-t border-white/15 pt-5 text-xs text-white/60">
            © 2026 Ahilyanagar Smart City Portal. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
