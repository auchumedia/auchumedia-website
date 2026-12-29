import React, { useRef } from 'react';
import { fan } from '../data/showcase';
import FanCoverflow from './FanCoverflow';
import Ornament from './Ornament';

export default function FanShowcase() {
  const sectionRef = useRef(null);
  return (
    <section ref={sectionRef} id="clients" className="fan-section" aria-label="Nos clients actuels">
      <h2 className="fan-title">Nos clients actuels</h2>
      <Ornament />

      <FanCoverflow fan={fan} sectionRef={sectionRef} />

      <style>{`
        .fan-section {
          position: relative;
          background: var(--creme-fond);
          padding: 64px 0 0;
          overflow: clip;
        }
        .fan-title {
          font-family: var(--font-titre);
          color: var(--principal);
          font-size: clamp(36px, 4.6vw, 64px);
          line-height: 0.98;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 0.01em;
          margin: 0 0 20px;
          padding: 0 40px;
        }
        .fan-card {
          position: relative;
          width: 100%;
          aspect-ratio: 9 / 14;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(var(--accent-rgb), 0.55);
          box-shadow: 0 20px 44px rgba(var(--sombre-profond-rgb), 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .fan-card::after {
          content: '';
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(var(--creme-rgb), 0.35);
          border-radius: 18px;
          pointer-events: none;
          z-index: 3;
        }
        .fan-card-placeholder-name {
          position: relative;
          z-index: 1;
          font-family: var(--font-titre);
          font-size: 24px;
          letter-spacing: 0.01em;
          color: rgba(var(--creme-rgb), 0.45);
          text-align: center;
          padding: 0 14px;
        }
        .fan-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(var(--sombre-profond-rgb), 0.7) 0%, rgba(var(--sombre-profond-rgb), 0) 44%);
        }
        .fan-card-text {
          position: absolute;
          top: 16px;
          left: 16px;
          right: 16px;
          z-index: 2;
        }
        .fan-card-name {
          font-family: var(--font-titre);
          font-size: 24px;
          letter-spacing: 0.01em;
          color: var(--creme);
          text-shadow: 0 2px 8px rgba(var(--sombre-profond-rgb), 0.5);
          margin-bottom: 6px;
        }
        .fan-card-views {
          display: flex;
          align-items: baseline;
          gap: 6px;
          text-shadow: 0 2px 8px rgba(var(--sombre-profond-rgb), 0.4);
        }
        .fan-card-views-number {
          font-family: var(--font-titre);
          font-size: 36px;
          line-height: 1;
          color: var(--creme);
          font-variant-numeric: lining-nums;
        }
        .fan-card-views-suffix {
          font-family: var(--font-texte);
          font-weight: 400;
          font-size: 11px;
          letter-spacing: 0.18em;
          color: var(--accent-clair);
        }
        .fan-card-videos {
          font-family: var(--font-texte);
          font-size: 12px;
          color: var(--creme);
          opacity: 0.8;
          margin-top: 3px;
        }

        @media (max-width: 768px) {
          .fan-title { font-size: clamp(32px, 9vw, 48px); margin: 0 0 16px; padding: 0 20px; }
          .fan-card-text { top: 10px; left: 10px; right: 10px; }
          .fan-card-name { font-size: 19px; }
          .fan-card-views-number { font-size: 28px; }
          .fan-card-views-suffix { font-size: 10px; }
          .fan-card-videos { font-size: 11px; }
          .fan-card-placeholder-name { font-size: 16px; }
        }
      `}</style>
    </section>
  );
}
