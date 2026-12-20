import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ShieldCheck } from "lucide-react";

const ANIMATED_CIRCLES = [
  { id: "c1", size: "clamp(70px, 11vw, 145px)", color: "rgba(250, 204, 21, 0.55)", motion: "tourism-circle-ltr", top: "14%", left: "0%", duration: "3.6s", delay: "0s" },
  { id: "c2", size: "clamp(95px, 15vw, 200px)", color: "rgba(56, 189, 248, 0.45)", motion: "tourism-circle-rtl", top: "62%", left: "0%", duration: "3.8s", delay: "0.15s" },
  { id: "c3", size: "clamp(60px, 9vw, 120px)", color: "rgba(244, 114, 182, 0.52)", motion: "tourism-circle-ttb", top: "0%", left: "22%", duration: "3.5s", delay: "0.1s" },
  { id: "c4", size: "clamp(85px, 13vw, 175px)", color: "rgba(168, 85, 247, 0.45)", motion: "tourism-circle-btt", top: "0%", left: "72%", duration: "3.7s", delay: "0.2s" },
  { id: "c5", size: "clamp(110px, 17vw, 220px)", color: "rgba(255, 255, 255, 0.24)", motion: "tourism-circle-diag-tl-br", top: "0%", left: "0%", duration: "3.9s", delay: "0s" },
  { id: "c6", size: "clamp(75px, 12vw, 160px)", color: "rgba(251, 146, 60, 0.52)", motion: "tourism-circle-diag-tr-bl", top: "0%", left: "0%", duration: "3.5s", delay: "0.25s" },
  { id: "c7", size: "clamp(54px, 8vw, 110px)", color: "rgba(190, 242, 100, 0.55)", motion: "tourism-circle-diag-bl-tr", top: "0%", left: "0%", duration: "3.4s", delay: "0.1s" },
  { id: "c8", size: "clamp(90px, 14vw, 185px)", color: "rgba(45, 212, 191, 0.48)", motion: "tourism-circle-diag-br-tl", top: "0%", left: "0%", duration: "3.7s", delay: "0.3s" },
  { id: "c9", size: "clamp(48px, 7vw, 95px)", color: "rgba(255, 255, 255, 0.34)", motion: "tourism-circle-ltr", top: "78%", left: "0%", duration: "3.2s", delay: "0.4s" },
  { id: "c10", size: "clamp(64px, 10vw, 130px)", color: "rgba(250, 204, 21, 0.48)", motion: "tourism-circle-rtl", top: "28%", left: "0%", duration: "3.4s", delay: "0.35s" },
  { id: "c11", size: "clamp(72px, 11vw, 150px)", color: "rgba(56, 189, 248, 0.42)", motion: "tourism-circle-ttb", top: "0%", left: "54%", duration: "3.6s", delay: "0.45s" },
  { id: "c12", size: "clamp(58px, 9vw, 115px)", color: "rgba(244, 114, 182, 0.46)", motion: "tourism-circle-btt", top: "0%", left: "36%", duration: "3.5s", delay: "0.5s" },
];

export default function DemoPaymentAnimation({ templeName, amountText, onComplete }) {
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timerId = window.setTimeout(() => {
      if (onCompleteRef.current) onCompleteRef.current();
    }, 3800);

    return () => {
      window.clearTimeout(timerId);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const content = (
    <div
      className="tourism-payment-animation-overlay"
      role="status"
      aria-live="assertive"
      aria-label="Simulated demo transaction processing"
    >
      {/* Colourful animated circles behind central logo */}
      <div className="tourism-circles-layer" aria-hidden="true">
        {ANIMATED_CIRCLES.map((circle) => (
          <span
            key={circle.id}
            className={`tourism-anim-circle ${circle.motion}`}
            style={{
              width: circle.size,
              height: circle.size,
              backgroundColor: circle.color,
              top: circle.top,
              left: circle.left,
              animationDuration: circle.duration,
              animationDelay: circle.delay,
            }}
          />
        ))}
      </div>

      {/* Centered Logo & Processing Message */}
      <div className="tourism-payment-center-stage">
        <div className="tourism-pay-halo" aria-hidden="true" />

        <div className="tourism-pay-logo-card">
          <div className="tourism-pay-emblem">
            <span className="tourism-pay-rupee">₹</span>
            <span className="tourism-pay-wordmark">PAY</span>
          </div>
          <span className="tourism-pay-demo-tag">SIMULATED DEMO PAYMENT</span>
        </div>

        <div className="tourism-processing-block">
          <div className="tourism-processing-spinner-row">
            <span className="tourism-processing-spinner" aria-hidden="true" />
            <h2 className="tourism-processing-title">Transaction Processing...</h2>
          </div>

          <p className="tourism-processing-sub">
            {templeName} • {amountText}
          </p>

          <div className="tourism-processing-progress-track" aria-hidden="true">
            <div className="tourism-processing-progress-fill" />
          </div>

          <div className="tourism-processing-demo-pill">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>DEMO SIMULATION ONLY • NO REAL MONEY TRANSFERRED</span>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
