import React, { useState } from 'react';
import { aboutIntro, paragraphs, aboutPhotos } from '../data/about';
import MediaPlaceholder from './MediaPlaceholder';

const BLUE = '#003DA5';

function AboutPhoto({ src, caption }) {
  const [failed, setFailed] = useState(false);
  const showImg = Boolean(src) && !failed;
  return (
    <div className="about-photo-frame">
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
  return (
    <section id="a-propos" className="section-pad about-section" style={{ scrollMarginTop: '90px' }}>
      <div className="about-inner">
        <div className="about-label">{aboutIntro.label}</div>

        <div className="about-grid">
          <div className="about-text">
            <h2 className="about-title">
              {aboutIntro.titleLines.map((line, i) => (
                <span key={i} className={line.blue ? 'about-title-blue' : 'about-title-white'}>{line.text}</span>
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
          background: #ffffff;
          padding: 72px 60px;
        }
        .about-inner {
          position: relative;
          max-width: 1100px;
          margin: 0 auto;
        }
        .about-label {
          font-family: 'DM Sans';
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: ${BLUE};
          margin-bottom: 14px;
        }

        .about-grid {
          display: block;
        }
        .about-text {
          max-width: 620px;
        }
        .about-title {
          font-family: 'Bebas Neue';
          font-size: clamp(32px, 5vw, 56px);
          line-height: 1.05;
          text-transform: uppercase;
          margin: 0 0 20px;
        }
        .about-title-white { color: #0a0a0a; }
        .about-title-blue { color: ${BLUE}; }
        .about-paragraph {
          font-family: 'DM Sans';
          font-size: 18px;
          line-height: 1.7;
          color: rgba(10,10,10,0.65);
          margin: 0 0 18px;
        }
        .about-paragraph:last-child { margin-bottom: 0; }

        .about-photos-row {
          display: flex;
          gap: 16px;
          margin-top: 28px;
        }
        .about-photo-frame {
          position: relative;
          flex: 1 1 50%;
          aspect-ratio: 4 / 5;
          border-radius: 16px;
          overflow: hidden;
        }
        .about-photo-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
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
          .about-section { padding: 48px 20px; }
        }
      `}</style>
    </section>
  );
}
