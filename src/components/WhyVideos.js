import React, { useState } from 'react';
import { whyVideos } from '../data/whyVideos';
import MediaPlaceholder from './MediaPlaceholder';
import useReveal from '../hooks/useReveal';

function PhotoFrame({ media, caption }) {
  const [failed, setFailed] = useState(false);
  const showMedia = Boolean(media && media.src) && !failed;
  return (
    <div className="wv-photo-frame">
      {showMedia ? (
        media.type === 'video' ? (
          <video
            className="wv-photo"
            src={media.src}
            poster={media.poster || undefined}
            style={{ objectPosition: media.position || 'center' }}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            className="wv-photo"
            src={media.src}
            alt=""
            style={{ objectPosition: media.position || 'center' }}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )
      ) : (
        <MediaPlaceholder label="Photo à venir" caption={caption} bordered={false} />
      )}
    </div>
  );
}

function WhyCard({ step, index }) {
  const [ref, isIn] = useReveal(0.15);
  return (
    <div ref={ref} className={`wv-card carte reveal ${isIn ? 'is-in' : ''}`} style={{ transitionDelay: `${index * 0.08}s` }}>
      <PhotoFrame media={step.media} caption={step.caption} />
      <div className="wv-num">{step.num}</div>
      <h3 className="wv-card-title">{step.title}</h3>
      <p className="wv-card-withus">{step.withUs}</p>
      <p className="wv-card-question">« {step.question} »</p>
    </div>
  );
}

export default function WhyVideos() {
  return (
    <section id="pourquoi" className="section-pad wv-section">
      <div className="wv-header">
        <div className="eyebrow">Comment ça fonctionne</div>
        <h2 className="wv-title">
          <span className="wv-title-dark">Pourquoi nos vidéos </span>
          <span className="wv-title-blue">fonctionnent</span>
        </h2>
        <p className="wv-subtitle">
          Une pub se scrolle. Une histoire s'attache. Voici comment on transforme ton quotidien en contenu qui crée une communauté.
        </p>
      </div>

      <div className="wv-grid">
        {whyVideos.map((step, i) => (
          <WhyCard key={step.num} step={step} index={i} />
        ))}
      </div>

      <style>{`
        .wv-section {
          position: relative;
          background: var(--blanc);
          padding: 96px 60px;
        }
        .wv-header {
          position: relative;
          text-align: center;
          max-width: 640px;
          margin: 0 auto 56px;
        }
        .wv-title {
          margin: 12px 0 16px;
          font-family: var(--font-titre);
          font-size: clamp(40px, 4.4vw, 64px);
          line-height: 0.98;
          text-transform: uppercase;
        }
        .wv-title-dark { color: var(--encre); }
        .wv-title-blue { color: var(--bleu); }
        .wv-subtitle {
          font-family: var(--font-texte);
          font-size: 17px;
          line-height: 1.6;
          color: rgba(10,10,10,0.6);
          margin: 0;
        }

        .wv-grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-auto-rows: 1fr;
          gap: 24px;
        }
        .wv-card {
          background: var(--gris-pale);
          display: flex;
          flex-direction: column;
        }
        .wv-photo-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 20px;
        }
        .wv-photo {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .wv-num {
          font-family: var(--font-mono);
          font-size: 14px;
          font-weight: 600;
          color: var(--bleu);
          margin-bottom: 8px;
        }
        .wv-card-title {
          font-family: var(--font-titre);
          font-size: 26px;
          line-height: 1.05;
          text-transform: uppercase;
          color: var(--encre);
          margin: 0 0 12px;
        }
        .wv-card-withus {
          font-family: var(--font-texte);
          font-size: 15px;
          line-height: 1.6;
          color: rgba(10,10,10,0.65);
          margin: 0 0 20px;
        }
        .wv-card-question {
          font-family: var(--font-texte);
          font-style: italic;
          font-size: 15px;
          line-height: 1.5;
          color: var(--encre);
          border-left: 2px solid var(--bleu);
          padding-left: 14px;
          margin: auto 0 0;
        }

        @media (max-width: 768px) {
          .wv-section { padding: 56px 20px; }
          .wv-header { margin-bottom: 36px; }
          .wv-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
