import React, { useEffect, useId, useRef } from "react";

/**
 * Full-screen simulated payment processing overlay featuring:
 * - Clean white/light background with #DC2626 crimson theme
 * - Pulsing concentric rings (#FEE2E2 and #DC2626)
 * - Centred large outlined blood drop filling smoothly from bottom to top with gentle waves
 * - Continuous left-to-right red ECG heartbeat line animation
 * - "Verifying Transaction..." status and animated progress bar (~4.1s)
 */
export default function BloodDropPaymentAnimation({ amount, bloodGroup, onComplete }) {
  const clipId = useId();
  const completedRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 4100);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Verifying Transaction"
      className="fixed inset-0 z-[120] bg-white flex flex-col items-center justify-center px-6 py-8 select-none overflow-hidden"
    >
      {/* Subtle light healthcare radial tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(254, 226, 226, 0.52) 0%, rgba(255, 255, 255, 0.96) 62%, #FFFFFF 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full">
        {/* Central Blood Drop + Concentric Expanding Rings */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          {/* Expanding Concentric Rings (#FEE2E2 & #DC2626) */}
          <div
            aria-hidden="true"
            className="absolute w-44 h-44 rounded-full bg-[#FEE2E2]/80 border-2 border-[#DC2626]/35 animate-blood-ring-1"
          />
          <div
            aria-hidden="true"
            className="absolute w-44 h-44 rounded-full bg-[#FEE2E2]/60 border-2 border-[#DC2626]/25 animate-blood-ring-2"
          />
          <div
            aria-hidden="true"
            className="absolute w-44 h-44 rounded-full bg-[#FEE2E2]/45 border border-[#DC2626]/20 animate-blood-ring-3"
          />

          {/* Soft static halo behind drop */}
          <div
            aria-hidden="true"
            className="absolute w-44 h-44 rounded-full bg-[#FEE2E2]/70 border border-[#DC2626]/20 shadow-sm"
          />

          {/* Large Outlined Blood Drop with Animated Rising Liquid + Waves */}
          <svg
            viewBox="0 0 140 175"
            className="relative z-10 w-36 h-44 sm:w-40 sm:h-48 drop-shadow-sm"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={clipId}>
                <path d="M70 10 C70 10 18 76 18 114 C18 143 41 165 70 165 C99 165 122 143 122 114 C122 76 70 10 70 10 Z" />
              </clipPath>
            </defs>

            {/* Drop interior base */}
            <path
              d="M70 10 C70 10 18 76 18 114 C18 143 41 165 70 165 C99 165 122 143 122 114 C122 76 70 10 70 10 Z"
              fill="#FFFFFF"
            />

            {/* Clipped animated crimson liquid rising bottom -> top */}
            <g clipPath={`url(#${clipId})`}>
              <g className="animate-blood-fill-rise">
                {/* Back wave layer */}
                <path
                  className="animate-blood-wave-back"
                  d="M0 14 Q 35 2, 70 14 T 140 14 T 210 14 T 280 14 L 280 190 L 0 190 Z"
                  fill="#B91C1C"
                  opacity="0.72"
                />
                {/* Front primary #DC2626 wave layer */}
                <path
                  className="animate-blood-wave"
                  d="M0 14 Q 35 26, 70 14 T 140 14 T 210 14 T 280 14 L 280 190 L 0 190 Z"
                  fill="#DC2626"
                />
              </g>
            </g>

            {/* Specular highlight arc for medical glass look */}
            <path
              d="M44 88 C36 104 36 122 44 134"
              fill="none"
              stroke="#FEE2E2"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* Crisp outer blood drop outline */}
            <path
              d="M70 10 C70 10 18 76 18 114 C18 143 41 165 70 165 C99 165 122 143 122 114 C122 76 70 10 70 10 Z"
              fill="none"
              stroke="#DC2626"
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Continuous Left-to-Right Red ECG Heartbeat Line */}
        <div className="w-full max-w-sm mt-2 mb-4" aria-hidden="true">
          <svg viewBox="0 0 420 56" className="w-full h-12 overflow-visible">
            {/* Soft baseline guide */}
            <path
              d="M0 32 L110 32 L126 32 L138 22 L150 44 L165 8 L180 48 L192 26 L204 32 L265 32 L278 24 L290 42 L304 10 L318 46 L330 28 L342 32 L420 32"
              fill="none"
              stroke="#FEE2E2"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Animated drawing ECG trace */}
            <path
              d="M0 32 L110 32 L126 32 L138 22 L150 44 L165 8 L180 48 L192 26 L204 32 L265 32 L278 24 L290 42 L304 10 L318 46 L330 28 L342 32 L420 32"
              fill="none"
              stroke="#DC2626"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-ecg-sweep"
            />
          </svg>
        </div>

        {/* Processing Status + Progress Indicator */}
        <div className="text-center space-y-3 w-full">
          <div className="inline-flex items-center justify-center gap-2.5 text-[#1F2937]">
            <span className="w-4 h-4 rounded-full border-2 border-[#FEE2E2] border-t-[#DC2626] animate-spin" />
            <p className="text-lg sm:text-xl font-extrabold tracking-tight text-[#1F2937]">
              Verifying Transaction...
            </p>
          </div>

          <p className="text-xs font-semibold text-[#DC2626]">
            Demo Payment • ₹{amount} {bloodGroup ? `• Blood Group ${bloodGroup}` : ""}
          </p>

          <div className="w-64 h-2 rounded-full bg-[#FEE2E2] overflow-hidden mx-auto border border-[#DC2626]/20">
            <div className="h-full bg-[#DC2626] rounded-full animate-blood-progress" />
          </div>

          <p className="text-[11px] text-[#6B7280] leading-relaxed max-w-xs mx-auto pt-1">
            Simulated demo verification only. Actual blood availability and medical approval must be confirmed by the selected blood bank.
          </p>
        </div>
      </div>
    </div>
  );
}
