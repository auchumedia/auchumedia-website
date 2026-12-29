import React, { useState } from 'react';
import { aboutIntro, paragraphs, aboutPhotos } from '../data/about';
import MediaPlaceholder from './MediaPlaceholder';
import useReveal from '../hooks/useReveal';

function AboutPhoto({ src, caption }) {
  const [failed, setFailed] = useState(false);
  const showImg = Boolean(src) && !failed;
  return (
    <div className="about-photo-frame cadre-double">
      {showImg ? (
        <img
          className="about-photo-img"
          src={src}
          alt={caption}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <MediaPlaceholder label="Photo à venir" caption={caption} />
      )}
    </div>
  );
}

export default function AboutSection() {
  const [ref, isIn] = useReveal(0.15);
  return (
    <section id="a-propos" className="section-pad about-section">
      <div ref={ref} className={`about-inner reveal ${isIn ? 'is-in' : ''}`}>
        <div className="eyebrow eyebrow-orange">{aboutIntro.label}</div>

        <div className="about-grid">
          <div className="about-text">
            <h2 className="about-title">
              {aboutIntro.titleLines.map((line, i) => (
                <span key={i} className={line.blue ? 'about-title-blue' : 'about-title-dark'}>{line.text}</span>
              ))}
            </h2>
            {paragraphs.map((p, i) => (
              <p className="about-paragraph" key={i}>{p}</p>
            ))}
          </div>

          <div className="about-photos-row">
            {aboutPhotos.map((p) => (
              <AboutPhoto key={p.caption} src={p.src} caption={p.caption} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
          background: var(--brun-principal);
          padding: 56px 60px 96px;
        }
        .about-inner {
          position: relative;
          max-width: 1100px;
          margin: 0 auto;
        }
        .about-inner .eyebrow { margin-bottom: 14px; }

        .about-grid {
          display: block;
        }
        .about-text {
          max-width: 620px;
        }
        .about-title {
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(32px, 5vw, 56px);
          line-height: 0.98;
          text-transform: uppercase;
          margin: 12px 0 20px;
        }
        .about-title-dark { color: var(--creme); }
        .about-title-blue { color: var(--orange); }
        .about-paragraph {
          font-family: var(--font-texte);
          font-size: 18px;
          line-height: 1.65;
          color: var(--creme);
          margin: 0 0 18px;
        }
        .about-paragraph:last-child { margin-bottom: 0; }

        .about-photos-row {
          display: flex;
          gap: 16px;
          margin-top: 28px;
        }
        .about-photo-frame {
          flex: 1 1 50%;
          aspect-ratio: 4 / 5;
          border-radius: var(--radius-cadre);
          overflow: hidden;
        }
        .about-photo-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .about-photo-frame .media-placeholder-label,
        .about-photo-frame .media-placeholder-caption {
          color: var(--creme);
        }

        @media (min-width: 1024px) {
          .about-grid {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 64px;
            align-items: start;
          }
          .about-photos-row {
            margin-top: 0;
          }
          .about-photo-frame {
            flex: 0 0 220px;
            width: 220px;
          }
        }

        @media (max-width: 900px) {
          .about-section { padding: 32px 20px 48px; }
        }
      `}</style>
    </section>
  );
}
