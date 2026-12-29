import React from 'react';

// Remplissage "photo à venir" : un simple aplat marine avec l'étiquette
// centrée. Le cadre (bordure, double filet laiton) est fourni par le parent
// via .cadre-double — ce composant ne dessine plus sa propre bordure.
export default function MediaPlaceholder({ label, caption }) {
  return (
    <div className="media-placeholder">
      <span className="media-placeholder-label">{label}</span>
      {caption && <span className="media-placeholder-caption">{caption}</span>}
      <style>{`
        .media-placeholder {
          position: relative;
          width: 100%;
          height: 100%;
          background: var(--marine-clair);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-align: center;
          padding: 16px;
        }
        .media-placeholder-label {
          font-family: var(--font-texte);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: var(--laiton-clair);
        }
        .media-placeholder-caption {
          font-family: var(--font-texte);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(var(--laiton-clair-rgb), 0.6);
        }
      `}</style>
    </div>
  );
}
