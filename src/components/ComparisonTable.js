import React from 'react';
import useReveal from '../hooks/useReveal';

const ROWS = [
  { critere: 'Le volume', classique: '10 à 20 vidéos par mois, produites à la chaîne', auchu: '4 vidéos par mois ou plus, selon ton rythme' },
  { critere: 'Le contenu', classique: 'Contenu générique, recopié sur les tendances', auchu: 'Storytelling propre à ta marque et à ton histoire' },
  { critere: 'Le format', classique: 'Vidéos isolées, sans fil conducteur', auchu: "Séries d'épisodes qui font revenir ton audience" },
  { critere: "L'objectif", classique: 'Publier pour publier', auchu: "Chaque vidéo a un but : capter l'attention, bâtir la confiance, convertir" },
  { critere: "L'équipe", classique: 'Un junior sur ton compte, un interlocuteur qui change', auchu: 'Raphaël et Benjamin à la stratégie, une équipe dédiée au tournage et au montage' },
];

function Check() {
  return (
    <span className="ct-check">
      <svg width="11" height="9" viewBox="0 0 12 10" fill="none">
        <path d="M1 5L4.2 8.2L11 1.4" stroke="var(--creme)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Cross() {
  return <span className="ct-cross">✕</span>;
}

function AuchuLogo() {
  return <img className="ct-auchu-logo" src="/auchu-logo-dark.svg" width="135" height="22" alt="AuchuMedia" />;
}

export default function ComparisonTable() {
  const [ref, isIn] = useReveal(0.15);

  return (
    <div ref={ref} className={`ct-wrap reveal ${isIn ? 'is-in' : ''}`}>
      {/* Desktop / iPad: 3 columns, AuchuMedia in a tall overlay card */}
      <div className="ct2-table">
        <div className="ct2-card-bg cadre-double-clair" style={{ gridColumn: 3, gridRow: '1 / 7' }} />

        <div style={{ gridColumn: 1, gridRow: 1 }} />
        <div className="ct2-header-classique" style={{ gridColumn: 2, gridRow: 1 }}>Une agence classique</div>
        <div className="ct2-header-auchu" style={{ gridColumn: 3, gridRow: 1 }}>
          <AuchuLogo />
        </div>

        {ROWS.map((r, i) => {
          const isLast = i === ROWS.length - 1;
          return (
            <React.Fragment key={r.critere}>
              <div className="ct2-label" style={{ gridColumn: 1, gridRow: i + 2 }}>
                {r.critere}
              </div>
              <div
                className={`ct2-classique ${isLast ? '' : 'ct2-sep'}`}
                style={{ gridColumn: 2, gridRow: i + 2 }}
              >
                <Cross />
                <span>{r.classique}</span>
              </div>
              <div
                className={`ct2-auchu ${isLast ? 'ct2-auchu-last' : ''}`}
                style={{ gridColumn: 3, gridRow: i + 2 }}
              >
                <Check />
                <span>{r.auchu}</span>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile: stacked cards */}
      <div className="ct-mobile">
        {ROWS.map((r) => (
          <div className="ct-card cadre-double-clair" key={r.critere}>
            <div className="ct-card-title">{r.critere}</div>
            <div className="ct-card-line ct-card-classique">
              <Cross />
              <span>{r.classique}</span>
            </div>
            <div className="ct-card-sep" />
            <div className="ct-card-line ct-card-auchu">
              <Check />
              <span>{r.auchu}</span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .ct-wrap { max-width: 1100px; margin: 0 auto; padding-top: 118px; }

        /* ---- shared check / cross ---- */
        .ct-cross {
          flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          color: rgba(var(--encre-rgb), 0.6); font-size: 11px; background: rgba(var(--encre-rgb), 0.06);
        }
        .ct-check {
          flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--orange-fonce);
        }

        /* ---- desktop / iPad 3-column table ---- */
        .ct2-table {
          position: relative;
          display: grid;
          grid-template-columns: 180px 1fr 1fr;
        }
        .ct2-card-bg {
          background: var(--creme-carte);
          border-radius: var(--radius-carte);
          box-shadow: 0 24px 50px rgba(var(--orange-fonce-rgb), 0.1);
          margin: -28px 0;
          z-index: 1;
        }
        .ct2-header-classique {
          position: relative; z-index: 2;
          text-align: center;
          align-self: end;
          padding-bottom: 20px;
          font-family: var(--font-texte); font-size: 13px; font-weight: 600;
          color: rgba(var(--encre-rgb), 0.65);
        }
        .ct2-header-auchu {
          position: relative; z-index: 2;
          text-align: center;
          align-self: end;
          padding: 40px 32px 22px;
        }
        .ct-auchu-logo {
          height: 22px;
          width: auto;
        }

        .ct2-label {
          position: relative; z-index: 2;
          display: flex; align-items: center;
          padding: 22px 20px 22px 4px;
          font-family: var(--font-texte); font-weight: 600;
          font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;
          color: var(--accent-texte);
        }
        .ct2-classique {
          position: relative; z-index: 2;
          display: flex; align-items: center; gap: 12px;
          padding: 22px 24px;
        }
        .ct2-classique span {
          font-family: var(--font-texte); font-size: 14px; color: rgba(var(--encre-rgb), 0.65); line-height: 1.5;
        }
        .ct2-auchu {
          position: relative; z-index: 2;
          display: flex; align-items: center; gap: 12px;
          padding: 22px 32px;
        }
        .ct2-auchu span {
          font-family: var(--font-texte); font-size: 16px; font-weight: 600; color: var(--encre); line-height: 1.5;
        }
        .ct2-auchu-last { padding-bottom: 40px; }
        .ct2-sep { border-bottom: 1px solid rgba(var(--accent-texte-rgb), 0.35); }

        /* ---- mobile stacked cards ---- */
        .ct-mobile { display: none; }
        @media (max-width: 768px) {
          .ct-wrap { padding-top: 44px; }
          .ct2-table { display: none; }
          .ct-mobile { display: flex; flex-direction: column; gap: 12px; }
          .ct-card {
            background: var(--creme-carte);
            border-radius: var(--radius-carte);
            padding: 20px;
          }
          .ct-card-title {
            font-family: var(--font-texte); font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em;
            font-size: 12px; color: var(--accent-texte); margin-bottom: 14px;
          }
          .ct-card-line { display: flex; align-items: flex-start; gap: 12px; }
          .ct-card-sep { height: 1px; background: rgba(var(--accent-texte-rgb), 0.35); margin: 14px 0; }
          .ct-card-classique span {
            font-family: var(--font-texte); font-size: 15px; color: rgba(var(--encre-rgb), 0.65); line-height: 1.4;
            padding-top: 2px;
          }
          .ct-card-auchu span {
            font-family: var(--font-texte); font-size: 16px; font-weight: 600; color: var(--encre); line-height: 1.4;
            padding-top: 2px;
          }
        }

        /* ---- iPad: same layout, tighter sizing ---- */
        @media (min-width: 769px) and (max-width: 1024px) {
          .ct-wrap { padding-top: 108px; }
          .ct2-table { grid-template-columns: 140px 1fr 1fr; }
          .ct2-card-bg { margin: -18px 0; }
          .ct2-label { padding: 18px 14px 18px 0; font-size: 11px; }
          .ct2-classique { padding: 18px 18px; }
          .ct2-classique span { font-size: 13px; }
          .ct2-auchu { padding: 18px 22px; }
          .ct2-auchu span { font-size: 14px; }
          .ct2-auchu-last { padding-bottom: 28px; }
          .ct2-header-auchu { padding: 28px 22px 16px; }
          .ct-auchu-logo { height: 19px; }
        }
      `}</style>
    </div>
  );
}
