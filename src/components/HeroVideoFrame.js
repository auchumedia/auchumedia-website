import React, { useEffect, useRef, useState } from 'react';
import { heroVideo } from '../data/hero';
import { fan } from '../data/showcase';

const lemireFillion = fan.find((c) => c.name === 'Équipe Lemire Fillion');
const maher = fan.find((c) => c.name === 'Équipe Maher');
const norcan = fan.find((c) => c.name === 'Nor-Can');
const cardinal = fan.find((c) => c.name === 'Cardinal Asphalte');

function PlayGlyph() {
  return (
    <span className="hvf-play-glyph" aria-hidden="true">
      <span className="hvf-play-triangle" />
    </span>
  );
}

// Apparition douce au chargement (pas au scroll : le hero est déjà visible),
// décalée de 80ms par carte. Respecte prefers-reduced-motion (affichage
// immédiat, sans transition).
function TiltedCard({ client, className, delayMs }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setShow(true); return undefined; }
    const t = setTimeout(() => setShow(true), 20 + delayMs);
    return () => clearTimeout(t);
  }, [delayMs]);

  if (!client) return null;
  return (
    <div className={`hvf-tilted-card ${className} ${show ? 'is-in' : ''}`}>
      <img src={client.img} alt="" loading="lazy" decoding="async" />
      {client.views && <span className="hvf-tilted-pill">{client.views}</span>}
    </div>
  );
}

export default function HeroVideoFrame() {
  const { src, poster, ratio } = heroVideo;
  const hasSrc = Boolean(src);
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [open, setOpen] = useState(false);

  const openPlayer = () => {
    if (!hasSrc) return;
    setOpen(true);
    dialogRef.current?.showModal();
  };

  const closePlayer = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const onClose = () => {
      setOpen(false);
      if (videoRef.current) videoRef.current.pause();
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) closePlayer();
  };

  return (
    <div className="hvf-wrap">
      <div className="hvf-tilted-cards" aria-hidden="true">
        <TiltedCard client={lemireFillion} className="hvf-tilted-card-tl" delayMs={0} />
        <TiltedCard client={norcan} className="hvf-tilted-card-tr" delayMs={80} />
        <TiltedCard client={cardinal} className="hvf-tilted-card-bl" delayMs={160} />
        <TiltedCard client={maher} className="hvf-tilted-card-br" delayMs={240} />
      </div>

      <div className="hvf-frame cadre-double" style={{ aspectRatio: ratio }}>
        {hasSrc ? (
          <button
            type="button"
            className="hvf-poster-btn"
            style={poster ? { backgroundImage: `url(${poster})` } : undefined}
            onClick={openPlayer}
            aria-label="Regarder la vidéo de présentation"
          >
            <PlayGlyph />
          </button>
        ) : (
          <div className="hvf-placeholder">
            <button type="button" className="hvf-play-btn" aria-disabled="true" tabIndex={-1}>
              <PlayGlyph />
            </button>
            <span className="hvf-placeholder-caption">Vidéo de présentation · Bientôt</span>
          </div>
        )}
      </div>

      {hasSrc && (
        <dialog ref={dialogRef} className="hvf-dialog" onClick={onDialogClick}>
          <div className="hvf-dialog-inner">
            <button type="button" className="hvf-dialog-close" onClick={closePlayer} aria-label="Fermer">✕</button>
            {open && (
              <video
                ref={videoRef}
                className="hvf-dialog-video"
                src={src}
                poster={poster || undefined}
                controls
                autoPlay
                playsInline
              />
            )}
          </div>
        </dialog>
      )}

      <style>{`
        .hvf-wrap {
          position: relative;
          width: 100%;
        }
        .hvf-frame {
          width: 100%;
          border-radius: var(--rayon-cadre);
          overflow: hidden;
          background: var(--marine-clair);
        }
        .hvf-placeholder, .hvf-poster-btn {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 18px;
        }
        .hvf-poster-btn {
          border: none;
          padding: 0;
          cursor: pointer;
          background-color: var(--marine-profond);
          background-size: cover;
          background-position: center;
        }
        .hvf-placeholder-caption {
          font-family: var(--font-texte);
          font-weight: 600;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.24em;
          color: var(--laiton-clair);
        }
        .hvf-play-btn {
          background: none;
          border: none;
          padding: 0;
          cursor: default;
        }
        .hvf-play-glyph {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--ivoire);
          border: 1px solid var(--laiton);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .hvf-play-triangle {
          width: 0;
          height: 0;
          margin-left: 4px;
          border-top: 12px solid transparent;
          border-bottom: 12px solid transparent;
          border-left: 19px solid var(--marine);
        }

        .hvf-tilted-cards { display: none; }
        .hvf-tilted-card {
          position: absolute;
          opacity: 0;
          transform: translateY(12px) rotate(var(--rot, 0deg));
          transition: opacity 500ms ease, transform 500ms ease;
          border-radius: var(--rayon-cadre);
          overflow: hidden;
          border: 3px solid var(--ivoire);
          box-shadow: 0 24px 48px rgba(var(--marine-profond-rgb), 0.45);
          z-index: 2;
        }
        .hvf-tilted-card.is-in {
          opacity: 1;
          transform: rotate(var(--rot, 0deg));
        }
        .hvf-tilted-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .hvf-tilted-pill {
          position: absolute;
          left: 10px;
          bottom: 10px;
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 16px;
          letter-spacing: 0.02em;
          color: var(--ivoire);
          background: rgba(var(--marine-profond-rgb), 0.75);
          padding: 4px 12px;
          border-radius: 999px;
          font-variant-numeric: lining-nums;
        }
        @media (prefers-reduced-motion: reduce) {
          .hvf-tilted-card { transition: none; }
        }

        /* Tablette : seulement Maher et Nor-Can, plus petites. */
        @media (min-width: 768px) and (max-width: 1023px) {
          .hvf-tilted-cards { display: block; }
          .hvf-tilted-card { width: 108px; aspect-ratio: 3 / 4; }
          .hvf-tilted-card-tl, .hvf-tilted-card-bl { display: none; }
          .hvf-tilted-card-tr { top: -18px; right: -22px; --rot: 6deg; }
          .hvf-tilted-card-br { bottom: -18px; right: -22px; --rot: -7deg; }
        }

        /* Desktop : les 4 coins, cartes agrandies (~+30%). Décalage vertical
           volontairement généreux (-130px) : avec un cadre 16/9 assez bas,
           ancrer les cartes près du bord (comme avant, -28px) les faisait
           plonger jusqu'au centre du cadre et se chevaucher entre elles —
           les pousser plus loin dans la marge au-dessus/en dessous du cadre
           (le hero centre la colonne vidéo verticalement, cette marge existe
           déjà) les garde distinctes et dégagées du bouton de lecture. */
        @media (min-width: 1024px) {
          .hvf-tilted-cards { display: block; }
          .hvf-tilted-card { width: 166px; aspect-ratio: 3 / 4; }
          .hvf-tilted-card-tl { top: -130px; left: -36px; --rot: -7deg; }
          .hvf-tilted-card-tr { top: -130px; right: -36px; --rot: 6deg; }
          .hvf-tilted-card-bl { bottom: -180px; left: -36px; --rot: 4deg; }
          .hvf-tilted-card-br { bottom: -180px; right: -36px; --rot: -8deg; }
        }

        .hvf-dialog {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          max-width: none;
          max-height: none;
          margin: 0;
          padding: 0;
          border: none;
          background: rgba(var(--marine-profond-rgb), 0.92);
        }
        .hvf-dialog::backdrop { background: transparent; }
        .hvf-dialog-inner {
          position: relative;
          width: min(1100px, 92vw);
          aspect-ratio: 16 / 9;
          margin: auto;
          top: 50%;
          transform: translateY(-50%);
        }
        .hvf-dialog-video {
          width: 100%;
          height: 100%;
          background: var(--marine-profond);
        }
        .hvf-dialog-close {
          position: absolute;
          top: -44px;
          right: 0;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(var(--ivoire-rgb), 0.12);
          color: var(--ivoire);
          border: none;
          cursor: pointer;
          font-size: 16px;
        }
      `}</style>
    </div>
  );
}
