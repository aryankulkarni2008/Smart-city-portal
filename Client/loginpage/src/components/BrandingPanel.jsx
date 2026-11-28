import { motion } from 'framer-motion';
import { Layers, Bus, ShieldCheck } from 'lucide-react';
import DomeLogo from './DomeLogo.jsx';

const features = [
  { icon: Layers, label: 'Unified Citizen Services' },
  { icon: Bus, label: 'Smart Mobility & Transit' },
  { icon: ShieldCheck, label: 'Verified Civic Identity' },
];

export default function BrandingPanel() {
  return (
    <aside className="relative flex flex-col justify-between gap-8 overflow-hidden bg-blush p-6 sm:p-8 lg:p-10">
      {/* decorative elements */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/5" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full border-[18px] border-brand/5" />
      <DomeLogo className="pointer-events-none absolute -bottom-6 -right-6 h-48 w-48 text-brand/5" />

      <div className="relative">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.2 }}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-brand shadow-sm transition-shadow duration-300 hover:shadow-md sm:h-20 sm:w-20"
          >
            <DomeLogo className="h-11 w-11 sm:h-14 sm:w-14" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold leading-tight text-ink sm:text-3xl">Ahilyanagar City</h2>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Smart Governance</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {['AMC', 'ASDCL'].map((o) => (
            <span key={o} className="rounded-full border border-brand/30 bg-white px-3 py-1 text-xs font-bold tracking-widest text-brand">{o}</span>
          ))}
        </div>

        <p className="mt-6 text-xl font-semibold leading-snug text-ink sm:mt-8 sm:text-2xl">
          Your City, Your Services, <span className="text-brand">One Platform.</span>
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 rounded-xl bg-white/80 p-3 shadow-sm transition-shadow duration-300 hover:shadow-md">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blush text-brand">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-ink">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative border-t border-brand/20 pt-4 text-sm font-medium text-ink">
        Official Portal of the Ahilyanagar Municipal Corporation
      </p>
    </aside>
  );
}
