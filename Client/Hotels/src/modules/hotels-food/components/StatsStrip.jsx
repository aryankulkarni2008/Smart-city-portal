import React from 'react';
import { Utensils, Building2, PartyPopper, Package } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';

const STATS = [
  { id: 'restaurants', target: 420, label: 'Restaurants & Food', Icon: Utensils },
  { id: 'hotels', target: 110, label: 'Hotels & Lodges', Icon: Building2 },
  { id: 'banquets', target: 45, label: 'Banquets & Halls', Icon: PartyPopper },
  { id: 'tiffins', target: 95, label: 'Daily Tiffins & Messes', Icon: Package },
];

function StatCard({ target, label, Icon, startCount }) {
  const count = useCountUp(target, startCount, 1200);

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:shadow-md">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-pale text-brand-primary">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <div>
        <div className="text-2xl font-extrabold text-brand-primary sm:text-3xl">
          {count}+
        </div>
        <div className="text-xs font-medium text-text-muted sm:text-sm">{label}</div>
      </div>
    </div>
  );
}

export default function StatsStrip() {
  const [ref, inView] = useInView(0.15);

  return (
    <section ref={ref} className="bg-surface-veryLight px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCard
              key={stat.id}
              target={stat.target}
              label={stat.label}
              Icon={stat.Icon}
              startCount={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
