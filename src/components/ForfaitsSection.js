import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { forfaits } from '../data/forfaits';

const BLUE = '#003DA5';

function RythmeToggle({ value, onChange }) {
  return (
    <div className="forfait-toggle" role="group" aria-label="Vidéos par mois">
      {['4', '8'].map((n) => (
        <button
          key={n}
          type="button"
          className={`forfait-toggle-btn ${value === n ? 'is-active' : ''}`}
          aria-pressed={value === n}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

function FicheLine({ item, rythme, onRythmeChange }) {
  return (
    <div className="fiche-line">
      <span className="fiche-label">{item.label}</span>
      {item.options ? (
        <RythmeToggle value={rythme} onChange={onRythmeChange} />
      ) : (
        <span className="fiche-valeur">{item.valeur}</span>
      )}
    </div>
  );
}

function ForfaitRow({ forfait }) {
  const [rythme, setRythme] = useState('4');
  return (
    <div className="forfait-row">
      <div className="forfait-presentation">
        <h3 className="forfait-nom">{forfait.nom}</h3>
        <p className="forfait-intro">{forfait.intro}</p>
      </div>
      <div className="forfait-fiche">
        {forfait.fiche.map((item) => (
          <FicheLine key={item.label} item={item} rythme={rythme} onRythmeChange={setRythme} />
        ))}
      </div>
    </div>
  );
}

export default function ForfaitsSection() {
  return (
    <section id="forfaits" className="section-pad forfaits-section" style={{ scrollMarginTop: '90px' }}>
      <div className="forfaits-inner">
        <div className="forfaits-label">FORFAITS</div>
        <h2 className="forfaits-title">
          <span className="forfaits-title-dark">DEUX FAÇONS DE TRAVAILLER </span>
          <span className="forfaits-title-blue">ENSEMBLE</span>
        </h2>

        <div className="forfaits-rows">
          {forfaits.map((f) => (
            <ForfaitRow key={f.key} forfait={f} />
          ))}
        </div>

        <div className="forfaits-footnote">
          <span>Le tarif dépend du forfait et du rythme. On en parle pendant l'appel découverte.</span>
          <Link to="/planifier-un-appel" className="forfaits-footnote-link">Planifier un appel →</Link>
        </div>
      </div>

      <style>{`
        .forfaits-section {
          position: relative;
          background: #ffffff;
          padding: 96px 60px;
        }
        .forfaits-inner {
          position: relative;
          max-width: 1100px;
          margin: 0 auto;
          text-align: center;
        }
        .forfaits-label {
          font-family: 'DM Sans';
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: ${BLUE};
          margin-bottom: 14px;
        }
        .forfaits-title {
          font-family: 'Bebas Neue';
          font-size: clamp(32px, 5vw, 56px);
          line-height: 1.05;
          text-transform: uppercase;
          margin: 0 0 56px;
        }
        .forfaits-title-dark { color: #0a0a0a; }
        .forfaits-title-blue { color: ${BLUE}; }

        .forfaits-rows {
          text-align: left;
          border-top: 1px solid #0a0a0a;
        }
        .forfait-row {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 56px;
          padding: 56px 0;
          border-bottom: 1px solid #0a0a0a;
        }
        .forfait-presentation {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .forfait-nom {
          font-family: 'Bebas Neue';
          font-size: clamp(44px, 6vw, 84px);
          line-height: 0.95;
          color: #0a0a0a;
          text-transform: uppercase;
          margin: 0 0 18px;
        }
        .forfait-intro {
          font-family: 'DM Sans';
          font-size: 15.5px;
          line-height: 1.7;
          color: rgba(10,10,10,0.65);
          margin: 0;
          max-width: 420px;
        }

        .forfait-fiche {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .fiche-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 16px 0;
          border-bottom: 1px solid rgba(10,10,10,0.1);
        }
        .fiche-line:last-child { border-bottom: none; }
        .fiche-label {
          font-family: 'DM Sans';
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(10,10,10,0.45);
          flex-shrink: 0;
        }
        .fiche-valeur {
          font-family: 'DM Sans';
          font-size: 15px;
          font-weight: 600;
          color: #0a0a0a;
          text-align: right;
        }

        .forfait-toggle {
          display: inline-flex;
          background: rgba(10,10,10,0.06);
          border-radius: 999px;
          padding: 3px;
          gap: 2px;
          flex-shrink: 0;
        }
        .forfait-toggle-btn {
          font-family: 'DM Sans';
          font-size: 13px;
          font-weight: 700;
          width: 34px;
          height: 30px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 999px;
          background: transparent;
          color: rgba(10,10,10,0.5);
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .forfait-toggle-btn.is-active {
          background: ${BLUE};
          color: #fff;
        }
        .forfait-toggle-btn:focus-visible {
          outline: 2px solid ${BLUE};
          outline-offset: 2px;
        }

        .forfaits-footnote {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-align: center;
          padding-top: 40px;
        }
        .forfaits-footnote span {
          font-family: 'DM Sans';
          font-size: 13px;
          color: rgba(10,10,10,0.5);
        }
        .forfaits-footnote-link {
          font-family: 'DM Sans';
          font-size: 14px;
          font-weight: 700;
          color: ${BLUE};
          transition: opacity 0.2s ease;
        }
        .forfaits-footnote-link:hover { opacity: 0.7; }

        @media (max-width: 900px) {
          .forfaits-section { padding: 56px 20px; }
          .forfaits-title { margin-bottom: 36px; }
          .forfait-row {
            grid-template-columns: 1fr;
            gap: 24px;
            padding: 36px 0;
          }
          .forfait-nom { font-size: clamp(38px, 12vw, 56px); }
          .forfait-intro { max-width: none; }
          .fiche-label { font-size: 11px; }
          .fiche-valeur { font-size: 14px; }
        }

        @media (max-width: 360px) {
          .fiche-line { flex-wrap: wrap; }
          .fiche-valeur { text-align: left; }
        }
      `}</style>
    </section>
  );
}
