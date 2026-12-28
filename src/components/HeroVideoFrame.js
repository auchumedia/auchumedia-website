import React, { useEffect, useRef, useState } from 'react';
import { heroVideo } from '../data/hero';
import { fan } from '../data/showcase';

const maher = fan.find((c) => c.img === '/clients/maher.jpg');
const lemireFillion = fan.find((c) => c.img === '/clients/lemire-fillion.jpg');

function PlayGlyph() {
  return (
    <span className="hvf-play-glyph" aria-hidden="true">
      <span className="hvf-play-triangle" />
    </span>
  );
}

function TiltedCard({ client, className }) {
  if (!client) return null;
  return (
    <div className={`hvf-tilted-card ${className}`}>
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
        <TiltedCard client={lemireFillion} className="hvf-tilted-card-left" />
        <TiltedCard client={maher} className="hvf-tilted-card-right" />
      </div>

      <div className="hvf-frame" style={{ aspectRatio: ratio }}>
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
          position: relative;
          width: 100%;
          border-radius: 24px;
          overflow: hidden;
          background: var(--bleu-fonce);
          border: 1px solid rgba(255,255,255,0.15);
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
          background-color: #050b1f;
          background-size: cover;
          background-position: center;
        }
        .hvf-placeholder-caption {
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent);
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
          background: #fff;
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
          border-left: 19px solid var(--bleu);
        }

        .hvf-tilted-cards { display: none; }
        @media (min-width: 1024px) {
          .hvf-tilted-cards { display: block; }
          .hvf-tilted-card {
            position: absolute;
            width: 128px;
            aspect-ratio: 3 / 4;
            border-radius: 16px;
            overflow: hidden;
            border: 4px solid #fff;
            box-shadow: 0 16px 32px rgba(0,10,40,0.35);
            z-index: 2;
          }
          .hvf-tilted-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .hvf-tilted-card-left {
            top: -28px;
            left: -36px;
            transform: rotate(-6deg);
          }
          .hvf-tilted-card-right {
            bottom: -28px;
            right: -36px;
            transform: rotate(6deg);
          }
          .hvf-tilted-pill {
            position: absolute;
            left: 8px;
            bottom: 8px;
            font-family: var(--font-titre);
            font-size: 13px;
            color: #fff;
            background: rgba(0,10,40,0.55);
            padding: 2px 8px;
            border-radius: 999px;
          }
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
          background: rgba(5,8,20,0.92);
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
          background: #000;
        }
        .hvf-dialog-close {
          position: absolute;
          top: -44px;
          right: 0;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
          color: #fff;
          border: none;
          cursor: pointer;
          font-size: 16px;
        }
      `}</style>
    </div>
  );
}
