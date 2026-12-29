import React from 'react';
import { approcheVisuel } from '../data/approche';
import useReveal from '../hooks/useReveal';

const SMALL_TILE_COUNT = 20;

export default function ApprocheVisuel() {
  const [ref, isIn] = useReveal(0.2);

  return (
    <div ref={ref} className={`av-wrap ${isIn ? 'is-in' : ''}`}>
      <div className="av-col">
        <div className="eyebrow av-label-classique">{approcheVisuel.classique.label}</div>
        <div className="av-grid-small">
          {Array.from({ length: SMALL_TILE_COUNT }).map((_, i) => (
            <div key={i} className="av-tile-small" style={{ transitionDelay: `${i * 0.04}s` }} />
          ))}
        </div>
        <p className="av-legende av-legende-classique">{approcheVisuel.classique.legende}</p>
      </div>

      <div className="av-divider" aria-hidden="true" />

      <div className="av-col">
        <div className="eyebrow">{approcheVisuel.auchu.label}</div>
        <div className="av-grid-big">
          {approcheVisuel.auchu.episodes.map((num, i) => (
            <div key={num} className="av-tile-big" style={{ transitionDelay: `${i * 0.04}s` }}>
              <span className="av-tile-big-label">Épisode</span>
              <span className="av-tile-big-num">{num}</span>
            </div>
          ))}
        </div>
        <p className="av-legende av-legende-auchu">{approcheVisuel.auchu.legende}</p>
      </div>

      <style>{`
        .av-wrap {
          --av-tile-w: 24px;
          --av-gap: 8px;
          display: flex;
          align-items: stretch;
          gap: 32px;
          max-width: 1100px;
          margin: 56px auto 0;
        }
        .av-col {
          flex: 1;
          min-width: 0;
        }
        .av-divider {
          flex: 0 0 1px;
          align-self: stretch;
          background: rgba(var(--accent-texte-rgb), 0.35);
        }
        .av-label-classique { color: #7B8699; }

        .av-grid-small {
          display: grid;
          grid-template-columns: repeat(10, var(--av-tile-w));
          gap: var(--av-gap);
          margin-top: 16px;
        }
        .av-tile-small {
          width: var(--av-tile-w);
          aspect-ratio: 9 / 16;
          border-radius: 4px;
          background: #CFC4AE;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 500ms ease, transform 500ms ease;
        }
        .av-wrap.is-in .av-tile-small { opacity: 0.8; transform: none; }

        .av-grid-big {
          display: flex;
          gap: var(--av-gap);
          margin-top: 16px;
        }
        .av-tile-big {
          height: calc(2 * (var(--av-tile-w) * 16 / 9) + var(--av-gap));
          aspect-ratio: 9 / 16;
          border-radius: 8px;
          background: var(--principal);
          box-shadow: 0 8px 20px rgba(var(--sombre-profond-rgb), 0.25);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 500ms ease, transform 500ms ease;
        }
        .av-wrap.is-in .av-tile-big { opacity: 1; transform: none; }
        .av-tile-big-label {
          font-family: var(--font-texte);
          font-weight: 600;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--creme);
        }
        .av-tile-big-num {
          font-family: var(--font-titre);
          font-size: 40px;
          line-height: 1;
          color: var(--creme);
        }

        .av-legende {
          font-family: var(--font-texte);
          font-size: 16px;
          line-height: 1.5;
          margin: 16px 0 0;
        }
        .av-legende-classique { color: #7B8699; }
        .av-legende-auchu { color: var(--encre); }

        @media (prefers-reduced-motion: reduce) {
          .av-tile-small, .av-tile-big { transition: none !important; opacity: 0.8 !important; transform: none !important; }
          .av-tile-big { opacity: 1 !important; }
        }

        @media (max-width: 767px) {
          .av-wrap { --av-tile-w: 18px; flex-direction: column; gap: 32px; margin-top: 40px; }
          .av-divider { display: none; }
        }
      `}</style>
    </div>
  );
}
