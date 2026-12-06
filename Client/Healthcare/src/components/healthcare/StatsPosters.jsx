import { Building2, Droplets, HeartHandshake, Stethoscope } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const STATS_CARDS = [
  {
    id: 'stat-hospitals',
    target: 185,
    suffix: '+',
    label: 'Empaneled Hospitals',
    icon: Building2,
  },
  {
    id: 'stat-specialties',
    target: 640,
    suffix: '+',
    label: 'Medical Specialities',
    icon: Stethoscope,
  },
  {
    id: 'stat-blood-banks',
    target: 50,
    suffix: '+',
    label: 'Licensed Blood Banks',
    icon: Droplets,
  },
  {
    id: 'stat-pmjay',
    target: 100,
    suffix: '%',
    label: 'PM-JAY Help Desk',
    icon: HeartHandshake,
  },
];

function AnimatedStatCard({ target, suffix, label, icon: Icon, shouldAnimate }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return undefined;
    let rafId;
    const durationMs = 1100;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldAnimate, target]);

  return (
    <div className="group rounded-2xl bg-gradient-to-br from-[#FFFFFF] to-[#FEF2F2] border border-[#E5E7EB] p-5 sm:p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-3xl sm:text-4xl font-extrabold text-[#DC2626] tracking-tight">
            {shouldAnimate ? count : target}
            {suffix}
          </p>
          <p className="mt-1.5 text-sm font-semibold text-[#1F2937]">{label}</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#B91C1C] transition-colors">
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/**
 * 4 animated civic healthcare stat posters triggered once on scroll.
 */
export default function StatsPosters() {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {STATS_CARDS.map((card) => (
          <AnimatedStatCard key={card.id} {...card} shouldAnimate={hasEntered} />
        ))}
      </div>
    </section>
  );
}
