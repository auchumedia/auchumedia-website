import React, { useEffect, useRef, useState } from 'react';
import { heroVideo } from '../data/hero';

function PlayGlyph() {
  return (
    <span className="hvf-play-glyph" aria-hidden="true">
      <span className="hvf-play-triangle" />
    </span>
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
          border-radius: var(--radius-cadre);
          overflow: hidden;
          background: var(--principal-fonce);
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
          background-color: var(--sombre-profond);
          background-size: cover;
          background-position: center;
        }
        .hvf-placeholder-caption {
          font-family: var(--font-texte);
          font-weight: 600;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.24em;
          color: var(--accent-clair);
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
          background: var(--creme);
          border: 1px solid var(--accent);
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
          border-left: 19px solid var(--principal);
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
          background: rgba(var(--sombre-profond-rgb), 0.92);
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
          background: var(--sombre-profond);
        }
        .hvf-dialog-close {
          position: absolute;
          top: -44px;
          right: 0;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(var(--creme-rgb), 0.12);
          color: var(--creme);
          border: none;
          cursor: pointer;
          font-size: 16px;
        }
      `}</style>
    </div>
  );
}
