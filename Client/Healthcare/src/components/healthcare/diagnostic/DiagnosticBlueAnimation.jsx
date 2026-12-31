import {
  Activity,
  Ambulance,
  BriefcaseMedical,
  Building2,
  Cross,
  Droplet,
  FileText,
  FlaskConical,
  HeartPulse,
  Microscope,
  Plus,
  Radiation,
  Scan,
  Stethoscope,
  Syringe,
  TestTube,
  UserRound,
} from 'lucide-react';
import { useEffect } from 'react';

const FLYING_DIAGNOSTIC_ICONS = [
  { Icon: Stethoscope, anim: 'med-fly-ltr', top: '10%', left: '0', size: 40, duration: '3.6s', delay: '0s' },
  { Icon: UserRound, anim: 'med-fly-rtl', top: '22%', left: '0', size: 42, duration: '4.0s', delay: '0.15s' },
  { Icon: Building2, anim: 'med-fly-ttb', top: '0', left: '16%', size: 46, duration: '3.9s', delay: '0.1s' },
  { Icon: Plus, anim: 'med-fly-btt', top: '0', left: '80%', size: 36, duration: '3.4s', delay: '0.25s' },
  { Icon: Ambulance, anim: 'med-fly-ltr', top: '74%', left: '0', size: 50, duration: '3.5s', delay: '0.1s' },
  { Icon: Syringe, anim: 'med-fly-diag-tl', top: '0', left: '0', size: 36, duration: '3.9s', delay: '0.05s' },
  { Icon: BriefcaseMedical, anim: 'med-fly-diag-tr', top: '0', left: '0', size: 42, duration: '3.7s', delay: '0.2s' },
  { Icon: HeartPulse, anim: 'med-fly-rtl', top: '62%', left: '0', size: 48, duration: '3.6s', delay: '0.12s' },
  { Icon: Scan, anim: 'med-fly-ttb', top: '0', left: '48%', size: 44, duration: '4.1s', delay: '0.3s' },
  { Icon: Radiation, anim: 'med-fly-btt', top: '0', left: '30%', size: 40, duration: '3.8s', delay: '0.18s' },
  { Icon: Activity, anim: 'med-fly-ltr', top: '44%', left: '0', size: 42, duration: '3.3s', delay: '0.28s' },
  { Icon: Microscope, anim: 'med-fly-rtl', top: '84%', left: '0', size: 44, duration: '3.9s', delay: '0.22s' },
  { Icon: TestTube, anim: 'med-fly-diag-tl', top: '18%', left: '0', size: 36, duration: '3.6s', delay: '0.4s' },
  { Icon: FlaskConical, anim: 'med-fly-diag-tr', top: '14%', left: '0', size: 40, duration: '4.0s', delay: '0.1s' },
  { Icon: FileText, anim: 'med-fly-ttb', top: '0', left: '66%', size: 36, duration: '3.7s', delay: '0.35s' },
  { Icon: Droplet, anim: 'med-fly-btt', top: '0', left: '62%', size: 34, duration: '3.5s', delay: '0.42s' },
  { Icon: Cross, anim: 'med-fly-ltr', top: '28%', left: '0', size: 36, duration: '3.8s', delay: '0.32s' },
];

/**
 * Step 5: Full-screen bright blue (#2563EB) diagnostic payment processing animation.
 */
export default function DiagnosticBlueAnimation({ amount, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Transaction Processing"
      className="fixed inset-0 z-[120] bg-[#2563EB] overflow-hidden flex flex-col items-center justify-center select-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,255,255,0.12) 0%, rgba(29,78,216,0.65) 70%)',
        }}
      />

      {/* Flying Healthcare & Diagnostic Icons Layer (z-10, behind PAY circle) */}
      <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {FLYING_DIAGNOSTIC_ICONS.map(({ Icon, anim, top, left, size, duration, delay }, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top,
              left,
              animation: `${anim} ${duration} linear ${delay} infinite`,
            }}
            className="text-white/75 drop-shadow-sm"
          >
            <Icon style={{ width: size, height: size }} strokeWidth={1.8} />
          </div>
        ))}
      </div>

      {/* Central White PAY Logo Circle (z-30) */}
      <div className="relative z-30 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white/25 animate-pay-pulse" />
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white shadow-2xl flex flex-col items-center justify-center border-4 border-white/90">
            <span className="text-3xl sm:text-4xl font-black tracking-widest text-[#1D4ED8]">
              PAY
            </span>
            <span className="mt-1 text-xs font-bold text-[#6B7280] tracking-wide">
              PORTAL • ₹{amount.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className="mt-8 text-center space-y-3">
          <div className="flex items-center justify-center gap-2.5 text-white">
            <div className="w-5 h-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            <p className="text-lg sm:text-xl font-bold tracking-wide">
              Transaction Processing...
            </p>
          </div>
          <div className="w-56 sm:w-64 h-1.5 rounded-full bg-white/25 overflow-hidden mx-auto">
            <div className="h-full bg-white rounded-full animate-pulse w-3/4" />
          </div>
        </div>
      </div>
    </div>
  );
}
