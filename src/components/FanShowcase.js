import React, { useRef } from 'react';
import { fan } from '../data/showcase';
import FanCoverflow from './FanCoverflow';

export default function FanShowcase() {
  const sectionRef = useRef(null);
  return (
    <section ref={sectionRef} id="clients" className="fan-section" aria-label="Nos clients actuels">
      <h2 className="fan-title">Nos clients actuels</h2>
      {/* Ornement de 56px au total (deux traits de 25px + un losange de
          6px) : "trait fin de 56px... avec un petit losange de 6px au
          milieu". */}
      <div className="fan-ornament" aria-hidden="true">
        <span className="fan-ornament-line" />
        <span className="fan-ornament-diamond" />
        <span className="fan-ornament-line" />
      </div>

      <FanCoverflow fan={fan} sectionRef={sectionRef} />

      <style>{`
        .fan-section {
          position: relative;
          background: var(--ivoire);
          padding: 64px 0 0;
          overflow: clip;
        }
        .fan-title {
          font-family: var(--font-serif);
          font-weight: 600;
          color: var(--marine);
          font-size: clamp(36px, 4.6vw, 64px);
          line-height: 1.05;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin: 0 0 20px;
          padding: 0 40px;
        }
        .fan-ornament {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 0 40px;
        }
        .fan-ornament-line {
          width: 25px;
          height: 1px;
          background: var(--laiton);
          flex-shrink: 0;
        }
        .fan-ornament-diamond {
          width: 6px;
          height: 6px;
          background: var(--laiton);
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        .fan-card {
          position: relative;
          width: 100%;
          aspect-ratio: 9 / 14;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(168,130,63,0.55);
          box-shadow: 0 20px 44px rgba(0,0,0,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .fan-card::after {
          content: '';
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(245,239,227,0.35);
          border-radius: 18px;
          pointer-events: none;
          z-index: 3;
        }
        .fan-card-placeholder-name {
          position: relative;
          z-index: 1;
          font-family: 'Bebas Neue';
          font-size: 22px;
          letter-spacing: 0.03em;
          color: rgba(255,255,255,0.45);
          text-transform: uppercase;
          text-align: center;
          padding: 0 14px;
        }
        .fan-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 44%);
        }
        .fan-card-text {
          position: absolute;
          top: 16px;
          left: 16px;
          right: 16px;
          z-index: 2;
        }
        .fan-card-name {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 600;
          font-size: 22px;
          color: var(--ivoire);
          text-shadow: 0 2px 8px rgba(0,0,0,0.5);
          margin-bottom: 6px;
        }
        .fan-card-views {
          display: flex;
          align-items: baseline;
          gap: 6px;
          text-shadow: 0 2px 8px rgba(0,0,0,0.4);
        }
        .fan-card-views-number {
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 34px;
          line-height: 1;
          color: var(--ivoire);
          font-variant-numeric: lining-nums;
        }
        .fan-card-views-suffix {
          font-family: var(--font-texte);
          font-weight: 400;
          font-size: 11px;
          letter-spacing: 0.18em;
          color: var(--laiton-clair);
        }
        .fan-card-videos {
          font-family: var(--font-texte);
          font-size: 12px;
          color: var(--ivoire);
          opacity: 0.8;
          margin-top: 3px;
        }

        @media (max-width: 768px) {
          .fan-title { font-size: clamp(32px, 9vw, 48px); margin: 0 0 16px; padding: 0 20px; }
          .fan-card-text { top: 10px; left: 10px; right: 10px; }
          .fan-card-name { font-size: 18px; }
          .fan-card-views-number { font-size: 26px; }
          .fan-card-views-suffix { font-size: 10px; }
          .fan-card-videos { font-size: 11px; }
          .fan-card-placeholder-name { font-size: 16px; }
        }
      `}</style>
    </section>
  );
}
