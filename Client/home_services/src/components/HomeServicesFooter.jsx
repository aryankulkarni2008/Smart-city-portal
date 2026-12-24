import React from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Brush,
  Clock3,
  Headset,
  Home,
  Paintbrush,
  Phone,
  Plug,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";

const POPULAR_SERVICES = [
  { label: "Plumbing & Water Supply", icon: Wrench },
  { label: "Electrical Repairs & Wiring", icon: Plug },
  { label: "AC, Fridge & Appliance Repair", icon: BriefcaseBusiness },
  { label: "Home Deep Cleaning & Pest Control", icon: Brush },
  { label: "Carpentry & Painting", icon: Paintbrush },
  { label: "Packers & Movers", icon: Truck },
];

const QUICK_LINKS = [
  { label: "All Home Services", target: "all-services", icon: Home },
  { label: "Verified Service Providers", target: "providers", icon: ShieldCheck },
  { label: "Rate Card & Pricing", target: "pricing", icon: BriefcaseBusiness },
  { label: "Book a Technician", target: "booking", icon: Wrench },
  { label: "Support & Feedback", target: "feedback", icon: Headset },
];

export default function HomeServicesFooter({ onNavigate }) {
  return (
    <footer className="mt-10 w-full border-t border-[#E5E7EB]">
      <div className="bg-[#DC2626] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-white/15 p-2.5">
              <Headset className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold">Reliable Home Services Across Ahilyanagar — Book Verified Local Professionals</h2>
              <p className="mt-1 text-sm text-white/90">Local support for service enquiries and bookings.</p>
            </div>
          </div>
          <a
            href="tel:+919822099000"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[#B91C1C] font-extrabold shadow-sm hover:bg-[#FEF2F2] transition-colors shrink-0"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call Support: +91 98220 99000
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="bg-[#1F2937] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <section>
              <h2 className="text-lg font-bold">Ahilyanagar Smart City</h2>
              <p className="mt-1 text-sm font-semibold text-white/80">Home Services &amp; Daily Utilities Module</p>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Your trusted local directory for verified plumbers, electricians, carpenters, AC repair, appliance servicing, pest control, and home cleaning professionals across Savedi, Tarakpur, Kedgaon, Station Road, and Maliwada.
              </p>
            </section>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">Popular Services</h3>
              <ul className="mt-4 space-y-3">
                {POPULAR_SERVICES.map(({ label, icon: Icon }) => (
                  <li key={label} className="flex items-start gap-2 text-sm text-white/75">
                    <Icon className="w-4 h-4 mt-0.5 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </section>

            <nav aria-label="Home services footer links">
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
              <ul className="mt-4 space-y-3">
                {QUICK_LINKS.map(({ label, target, icon: Icon }) => (
                  <li key={target}>
                    <button
                      type="button"
                      onClick={() => onNavigate(target)}
                      className="flex items-center gap-2 text-left text-sm text-white/75 hover:text-white transition-colors"
                    >
                      <Icon className="w-4 h-4 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">Service Hours</h3>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-white/85">
                <Clock3 className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                Monday – Sunday: 8:00 AM – 9:00 PM
              </p>
              <p className="mt-3 rounded-xl border border-white/15 bg-white/5 p-3 text-sm leading-5 text-white/75">
                (24×7 support for urgent electrical &amp; plumbing issues)
              </p>
              <a href="tel:+919822099000" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#FCA5A5]">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call +91 98220 99000
              </a>
            </section>
          </div>

          <div className="mt-8 border-t border-white/15 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/60">
            <span>© 2026 Ahilyanagar Smart City Portal. All rights reserved.</span>
            <span>Connecting residents with trusted local professionals across Ahilyanagar.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
