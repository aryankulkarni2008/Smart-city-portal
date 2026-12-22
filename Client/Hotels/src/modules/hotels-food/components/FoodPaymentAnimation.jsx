import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ChefHat,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  Drumstick,
  Flame,
  IceCreamCone,
  Pizza,
  Sandwich,
  ShieldCheck,
  Soup,
  UtensilsCrossed,
} from 'lucide-react';
import { formatInr } from '../data/foodOrderConfig';

function BurgerSvg({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 11h16a8 8 0 0 0-16 0Z" />
      <path d="M3 14h18" />
      <path d="M5 17h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

function DosaSvg({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 17 L19 6 L21 15 Z" />
      <path d="M3 19h18" />
    </svg>
  );
}

const FLYING_FOOD_ICONS = [
  { id: 'f1', label: 'Pizza', Icon: Pizza, motion: 'hf-fly-ltr', top: '12%', left: '0%', size: 'clamp(50px, 7vw, 82px)', duration: '3.2s', delay: '0s' },
  { id: 'f2', label: 'Burger', Icon: BurgerSvg, motion: 'hf-fly-rtl', top: '68%', left: '0%', size: 'clamp(56px, 8vw, 90px)', duration: '3.5s', delay: '0.15s' },
  { id: 'f3', label: 'Dosa', Icon: DosaSvg, motion: 'hf-fly-ttb', top: '0%', left: '20%', size: 'clamp(46px, 6.5vw, 76px)', duration: '3.1s', delay: '0.1s' },
  { id: 'f4', label: 'Coffee', Icon: Coffee, motion: 'hf-fly-btt', top: '0%', left: '74%', size: 'clamp(54px, 7.5vw, 84px)', duration: '3.4s', delay: '0.2s' },
  { id: 'f5', label: 'Ice Cream', Icon: IceCreamCone, motion: 'hf-fly-diag-tl-br', top: '0%', left: '0%', size: 'clamp(52px, 7vw, 86px)', duration: '3.6s', delay: '0.05s' },
  { id: 'f6', label: 'Biryani', Icon: Soup, motion: 'hf-fly-diag-tr-bl', top: '0%', left: '0%', size: 'clamp(58px, 8vw, 92px)', duration: '3.3s', delay: '0.25s' },
  { id: 'f7', label: 'Sandwich', Icon: Sandwich, motion: 'hf-fly-diag-bl-tr', top: '0%', left: '0%', size: 'clamp(48px, 6.5vw, 78px)', duration: '3.0s', delay: '0.12s' },
  { id: 'f8', label: 'Chicken', Icon: Drumstick, motion: 'hf-fly-diag-br-tl', top: '0%', left: '0%', size: 'clamp(54px, 7.5vw, 88px)', duration: '3.5s', delay: '0.3s' },
  { id: 'f9', label: 'Cooler', Icon: CupSoda, motion: 'hf-fly-ltr', top: '76%', left: '0%', size: 'clamp(46px, 6vw, 72px)', duration: '2.9s', delay: '0.4s' },
  { id: 'f10', label: 'Paneer & Mains', Icon: UtensilsCrossed, motion: 'hf-fly-rtl', top: '24%', left: '0%', size: 'clamp(52px, 7vw, 80px)', duration: '3.3s', delay: '0.35s' },
  { id: 'f11', label: 'Dessert', Icon: Cookie, motion: 'hf-fly-ttb', top: '0%', left: '54%', size: 'clamp(46px, 6vw, 74px)', duration: '3.2s', delay: '0.45s' },
  { id: 'f12', label: 'Bakery', Icon: Croissant, motion: 'hf-fly-btt', top: '0%', left: '34%', size: 'clamp(48px, 6.5vw, 76px)', duration: '3.4s', delay: '0.5s' },
  { id: 'f13', label: 'Chef Special', Icon: ChefHat, motion: 'hf-fly-diag-tl-br', top: '12%', left: '8%', size: 'clamp(44px, 6vw, 70px)', duration: '3.1s', delay: '0.6s' },
  { id: 'f14', label: 'Tandoor', Icon: Flame, motion: 'hf-fly-diag-tr-bl', top: '10%', left: '0%', size: 'clamp(48px, 6.5vw, 76px)', duration: '3.0s', delay: '0.55s' },
];

export default function FoodPaymentAnimation({ hotelName, amount, onComplete }) {
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timerId = window.setTimeout(() => {
      if (onCompleteRef.current) onCompleteRef.current();
    }, 3800);

    return () => {
      window.clearTimeout(timerId);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const overlay = (
    <div
      className="hf-payment-animation-overlay"
      role="status"
      aria-live="assertive"
      aria-label="Transaction Processing"
    >
      {/* Animated Food Icons Traveling Behind Central PAY Logo */}
      <div className="hf-food-icons-layer" aria-hidden="true">
        {FLYING_FOOD_ICONS.map(({ id, Icon, motion, top, left, size, duration, delay }) => (
          <span
            key={id}
            className={`hf-flying-food-badge ${motion}`}
            style={{
              width: size,
              height: size,
              top,
              left,
              animationDuration: duration,
              animationDelay: delay,
            }}
          >
            <Icon className="h-1/2 w-1/2 text-white" />
          </span>
        ))}
      </div>

      {/* Exact Center White Circular Payment Logo Area + Processing Status */}
      <div className="hf-payment-center-stage">
        <div className="hf-pay-halo" aria-hidden="true" />

        {/* Large White Circular Generic PAY Logo */}
        <div className="hf-pay-circle-logo">
          <div className="hf-pay-circle-inner">
            <span className="hf-pay-rupee-badge">₹</span>
            <span className="hf-pay-wordmark">PAY</span>
            <span className="hf-pay-sublabel">DEMO PAY</span>
          </div>
        </div>

        {/* Under-Logo Processing Status */}
        <div className="hf-processing-caption">
          <div className="hf-processing-row">
            <span className="hf-processing-spinner" aria-hidden="true" />
            <h2 className="hf-processing-heading">Transaction Processing...</h2>
          </div>

          <p className="hf-processing-meta">
            {hotelName} · {formatInr(amount)}
          </p>

          <div className="hf-progress-track" aria-hidden="true">
            <div className="hf-progress-fill" />
          </div>

          <div className="hf-demo-security-pill">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>SIMULATED DEMO PAYMENT · NO REAL MONEY TRANSFERRED</span>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
}
