import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Nav } from '../components/Nav';
import ArrowButton from '../components/ArrowButton';
import VideoWall from '../components/VideoWall';
import PresentationVideo from '../components/PresentationVideo';
import FanShowcase from '../components/FanShowcase';
import StatsBlock from '../components/StatsBlock';
import ComparisonTable from '../components/ComparisonTable';
import WhyVideos from '../components/WhyVideos';
import ForfaitsSection from '../components/ForfaitsSection';
import Testimonials from '../components/Testimonials';
import AboutSection from '../components/AboutSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';

const BLACK = '#0a0a0a';

/* ---------- Shared hooks / helpers ---------- */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, direction = 'up' }) {
  const [ref, inView] = useInView();
  const t = { up: 'translateY(32px)', left: 'translateX(-32px)', right: 'translateX(32px)', none: 'none' };
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'none' : t[direction],
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

/* ---------- Hero ---------- */

function Reveal({ children, delay = 0, style = {} }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 20);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      opacity: show ? 1 : 0,
      transform: show ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.8s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.8s cubic-bezier(.22,1,.36,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function Hero() {
  const navigate = useNavigate();
  return (
    <section id="top" className="section-pad hero" style={{
      position: 'relative', minHeight: '100vh', background: '#ffffff', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '140px 60px 64px', textAlign: 'center',
    }}>
      <VideoWall />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <Reveal delay={0}>
          <h1 className="hero-title" style={{ fontFamily: "'Bebas Neue'", fontSize: 'clamp(64px, 7vw, 110px)', lineHeight: 0.92, color: BLACK, textAlign: 'center', textTransform: 'uppercase', margin: 0, maxWidth: '1200px' }}>
            <span className="desktop-line">L'ATTENTION SE MÉRITE.</span>
            <span className="desktop-line hero-gradient-line"><br />ON SAIT COMMENT L'OBTENIR.</span>
            <span className="mobile-only">
              <span className="mobile-line">L'ATTENTION</span>
              <span className="mobile-line">SE MÉRITE. <span className="hero-gradient-line">ON SAIT</span></span>
              <span className="mobile-line hero-gradient-line">COMMENT L'OBTENIR.</span>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.12} style={{ marginTop: '36px' }}>
          <p className="hero-subtitle" style={{ fontFamily: "'DM Sans'", fontSize: '18px', color: 'rgba(10,10,10,0.55)', maxWidth: '560px', lineHeight: 1.8, margin: 0 }}>
            <span className="desktop-line">On produit du contenu vidéo stratégique pour les entreprises B2C qui veulent capter l'attention, bâtir leur autorité et convertir.</span>
            <span className="subtitle-mobile-only">
              <span className="mobile-line">On produit du contenu vidéo stratégique</span>
              <span className="mobile-line">pour les entreprises B2C qui veulent capter</span>
              <span className="mobile-line">l'attention, bâtir leur autorité et convertir.</span>
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.24} style={{ marginTop: '48px', width: '100%' }}>
          <PresentationVideo />
        </Reveal>

        <Reveal delay={0.36} style={{ marginTop: '40px' }}>
          <ArrowButton lift onClick={() => navigate('/planifier-un-appel')} className="hero-cta" style={{ fontSize: '13px', padding: '8px 8px 8px 28px' }}>
            Réserver mon appel découverte
          </ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Notre approche ---------- */

function NotreApproche() {
  return (
    <section
      id="approche"
      className="section-pad notre-approche"
      style={{ position: 'relative', overflow: 'clip', paddingTop: '210px', paddingBottom: '48px', paddingLeft: '60px', paddingRight: '60px', background: '#0a0a0a', scrollMarginTop: '90px' }}
    >
      <div className="approche-halo" aria-hidden="true" />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <FadeIn>
          <h2 style={{ fontFamily: "'Bebas Neue'", textAlign: 'center', fontSize: 'clamp(36px, 5.5vw, 64px)', lineHeight: 1.05, margin: '0 auto 24px', textTransform: 'uppercase', maxWidth: '760px' }}>
            <span style={{ color: '#fff' }}>Pas du contenu de masse.</span><br />
            <span className="approche-gradient-line">Du contenu qui marque.</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.08}>
          <p className="approche-intro" style={{ fontFamily: "'DM Sans'", textAlign: 'center', fontSize: '16px', color: 'rgba(255,255,255,0.65)', margin: 0, lineHeight: 1.8 }}>
            <span className="approche-desktop-lines">
              <span className="approche-line">Beaucoup d'agences misent sur le volume : 10 à 20 vidéos par mois,</span>
              <span className="approche-line">mais peu d'impact. Nous, on choisit moins de vidéos,</span>
              <span className="approche-line">mais chacune a une histoire, un rôle et un objectif.</span>
            </span>
            <span className="approche-mobile-lines">
              <span className="approche-line">Beaucoup d'agences misent sur le volume :</span>
              <span className="approche-line">10 à 20 vidéos par mois, mais peu d'impact.</span>
              <span className="approche-line">Nous, on choisit moins de vidéos, mais</span>
              <span className="approche-line">chacune a une histoire, un rôle et un objectif.</span>
            </span>
          </p>
        </FadeIn>

        <ComparisonTable />
      </div>
    </section>
  );
}

/* ---------- Home ---------- */

// Depuis une autre page, les liens du menu/pied de page pointent vers
// "/#ancre" (ex: /#faq). Ce hook fait défiler jusqu'à cette ancre une fois
// la page d'accueil montée (les sections existent alors dans le DOM).
function useScrollToHashOnMount() {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);
}

export default function Home() {
  useScrollToHashOnMount();
  return (
    <div style={{ background: '#ffffff', overflowX: 'clip', overflowY: 'visible' }}>
      <Nav />
      <Hero />
      <FanShowcase />
      <StatsBlock />
      <NotreApproche />
      <WhyVideos />
      <ForfaitsSection />
      <Testimonials />
      <AboutSection />
      <FaqSection />
      <Footer />

      <style>{`
        @keyframes wordFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none; }
          .subtitle-mobile-only { display: none; }
          .desktop-line { display: inline; }
        }
        @media (max-width: 768px) {
          .desktop-line { display: none; }
          .mobile-only { display: block; font-size: min(12.5vw, 64px); }
          .subtitle-mobile-only { display: block; font-size: min(4.1vw, 17.5px); }
          .mobile-line { display: block; white-space: nowrap; }
          .notre-approche { padding-top: 130px !important; padding-bottom: 32px !important; }
        }

        .approche-line { display: block; white-space: nowrap; }
        .approche-mobile-lines { display: none; }
        @media (min-width: 769px) and (max-width: 900px) {
          .approche-intro { font-size: 14.5px !important; }
        }
        @media (max-width: 768px) {
          .approche-desktop-lines { display: none; }
          .approche-mobile-lines { display: block; }
          .approche-intro { font-size: 14.5px !important; }
        }
        @media (max-width: 400px) {
          .hero-cta { font-size: 11px !important; }
        }

        .hero-gradient-line {
          background: linear-gradient(100deg, #003DA5 0%, #2f6fe0 50%, #003DA5 100%);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: heroReflet 6s ease-in-out infinite;
        }
        @keyframes heroReflet {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .approche-halo {
          position: absolute;
          top: 0;
          left: 50%;
          width: 70vw;
          max-width: 900px;
          height: 900px;
          transform: translate(-50%, 0);
          background: radial-gradient(circle, rgba(0,61,165,0.25), transparent 70%);
          filter: blur(40px);
          pointer-events: none;
          z-index: 0;
          animation: testiHaloDrift 22s ease-in-out infinite;
        }
        .approche-gradient-line {
          background: linear-gradient(100deg, #6fa0ff 0%, #3f78e8 50%, #6fa0ff 100%);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: approcheReflet 6s ease-in-out infinite;
        }
        @keyframes approcheReflet {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes testiHaloDrift {
          0%, 100% { transform: translate(-54%, -2%) scale(1); opacity: 0.9; }
          50% { transform: translate(-46%, 4%) scale(1.08); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .approche-halo, .approche-gradient-line { animation: none !important; }
        }

        .testimonial-card { animation: wordFadeIn 0.5s ease; }

        @media (max-width: 900px) {
          .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
          .hero { padding-top: 104px !important; padding-bottom: 48px !important; }
        }
      `}</style>
    </div>
  );
}
