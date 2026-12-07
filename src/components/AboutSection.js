import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { aboutIntro, aboutPhotos, aboutValues } from '../data/about';
import ArrowButton from './ArrowButton';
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
  const navigate = useNavigate();

  return (
    <section id="a-propos" className="section-pad about-section" style={{ scrollMarginTop: '90px' }}>
      <div className="about-inner">
        <div className="about-label">{aboutIntro.label}</div>
        <h2 className="about-title">
          {aboutIntro.titleLines.map((line, i) => (
            <span key={i} className={line.blue ? 'about-title-blue' : 'about-title-white'}>{line.text}</span>
          ))}
        </h2>
        <p className="about-text">{aboutIntro.text}</p>

        <div className="about-grid">
          <div className="about-photos">
            {aboutPhotos.map((p) => (
              <AboutPhoto key={p.caption} src={p.src} caption={p.caption} />
            ))}
          </div>

          <div className="about-values">
            {aboutValues.map((v) => (
              <div className="about-value" key={v.num}>
                <div className="about-value-head">
                  <span className="about-value-num">{v.num}</span>
                  <h3 className="about-value-title">{v.title}</h3>
                </div>
                <p className="about-value-text">{v.text}</p>
              </div>
            ))}
            <ArrowButton onClick={() => navigate('/planifier-un-appel')} className="about-cta">
              Planifier un appel
            </ArrowButton>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
          background: #ffffff;
          padding: 110px 60px;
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
        .about-title {
          font-family: 'Bebas Neue';
          font-size: clamp(36px, 5.5vw, 64px);
          line-height: 1.05;
          text-transform: uppercase;
          margin: 0 0 24px;
        }
        .about-title-white { color: #0a0a0a; }
        .about-title-blue { color: ${BLUE}; }
        .about-text {
          font-family: 'DM Sans';
          font-size: 16px;
          line-height: 1.75;
          color: rgba(10,10,10,0.6);
          max-width: 640px;
          margin: 0 0 56px;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 56px;
          align-items: start;
        }

        .about-photos {
          display: flex;
          gap: 16px;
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

        .about-values {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .about-value-head {
          display: flex;
          align-items: baseline;
          gap: 14px;
          margin-bottom: 8px;
        }
        .about-value-num {
          font-family: 'Bebas Neue';
          font-size: 32px;
          line-height: 1;
          color: ${BLUE};
        }
        .about-value-title {
          font-family: 'DM Sans';
          font-weight: 700;
          font-size: 18px;
          color: #0a0a0a;
          margin: 0;
        }
        .about-value-text {
          font-family: 'DM Sans';
          font-size: 14.5px;
          line-height: 1.65;
          color: rgba(10,10,10,0.6);
          margin: 0;
        }
        .about-cta { align-self: flex-start; margin-top: 8px; }

        @media (max-width: 900px) {
          .about-section { padding: 64px 20px; }
          .about-grid { grid-template-columns: 1fr; gap: 36px; }
          .about-text { margin-bottom: 36px; }
          .about-value-num { font-size: 28px; }
        }
      `}</style>
    </section>
  );
}
