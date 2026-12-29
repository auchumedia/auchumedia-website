import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroVideoFrame from './HeroVideoFrame';

function Reveal({ children, delay = 0, className }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setShow(true); return undefined; }
    const t = setTimeout(() => setShow(true), 20);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      className={className ? `hero-reveal ${className}` : 'hero-reveal'}
      style={{ opacity: show ? 1 : 0, transform: show ? 'none' : 'translateY(12px)', transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function scrollToApproche() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.getElementById('approche');
  if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section id="top" className="hero-section">
      <div className="hero-inner">
        <div className="hero-text-top">
          <Reveal>
            <span className="eyebrow eyebrow-orange">AGENCE DE CONTENU VIDÉO · MONTRÉAL</span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="hero-title" aria-label="L'attention se mérite. On sait comment l'obtenir.">
              <span aria-hidden="true">
                <span className="hero-title-line">L'ATTENTION SE</span>
                <span className="hero-title-line">MÉRITE. <span className="hero-accent">ON SAIT</span></span>
                <span className="hero-title-line hero-accent">COMMENT L'OBTENIR.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="hero-subtitle">
              <span className="desktop-line">On produit du contenu vidéo stratégique pour les entreprises B2C qui veulent capter l'attention, bâtir leur autorité et convertir.</span>
              <span className="subtitle-mobile-only">
                <span className="mobile-line">On produit du contenu vidéo stratégique</span>
                <span className="mobile-line">pour les entreprises B2C qui veulent capter</span>
                <span className="mobile-line">l'attention, bâtir leur autorité et convertir.</span>
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="hero-video-col">
          <HeroVideoFrame />
        </Reveal>

        <Reveal delay={0.24} className="hero-actions">
          <button type="button" className="btn btn-primaire-sombre" onClick={() => navigate('/planifier-un-appel')}>
            Planifier un appel
          </button>
          <button type="button" className="lien-secondaire lien-secondaire-sombre" onClick={scrollToApproche}>
            Voir comment →
          </button>
        </Reveal>
      </div>

      <style>{`
        .hero-reveal {
          transition: opacity 500ms ease, transform 500ms ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-reveal { transition: none !important; }
        }

        .hero-section {
          position: relative;
          background: var(--brun-principal);
          min-height: min(100svh, 880px);
          padding: 120px 40px 56px;
          display: flex;
          align-items: center;
        }
        @supports not (height: 1svh) {
          .hero-section { min-height: min(100vh, 880px); }
        }

        .hero-inner {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          grid-template-areas:
            "text"
            "video"
            "actions";
          row-gap: 36px;
          align-items: center;
        }

        .hero-text-top {
          grid-area: text;
          container-type: inline-size;
        }
        .hero-title {
          font-family: var(--font-titre);
          color: var(--creme);
          font-size: clamp(32px, 14cqw, 96px);
          line-height: 0.95;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          margin: 20px 0 0;
        }
        .hero-title-line {
          display: block;
          white-space: nowrap;
        }
        .hero-accent { color: var(--orange); }
        .hero-subtitle {
          font-family: var(--font-texte);
          font-size: 18px;
          line-height: 1.65;
          color: var(--creme);
          max-width: 520px;
          margin: 28px 0 0;
        }
        .hero-actions {
          grid-area: actions;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 28px;
        }

        .hero-video-col { grid-area: video; width: 100%; }

        @media (min-width: 1024px) {
          .hero-inner {
            grid-template-columns: 1fr 1fr;
            grid-template-areas:
              "text video"
              "actions video";
            column-gap: 72px;
            row-gap: 36px;
          }
        }

        @media (min-width: 769px) {
          .subtitle-mobile-only { display: none; }
          .desktop-line { display: inline; }
        }
        @media (max-width: 768px) {
          .hero-section { padding: 96px 20px 40px; }
          .desktop-line { display: none; }
          .subtitle-mobile-only { display: block; font-size: min(4.1vw, 17.5px); }
          .mobile-line { display: block; white-space: nowrap; }
          .hero-subtitle { max-width: none; }
        }
      `}</style>
    </section>
  );
}
