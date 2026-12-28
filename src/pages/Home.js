import React, { useState, useRef, useEffect } from 'react';
import { Nav } from '../components/Nav';
import Hero from '../components/Hero';
import FanShowcase from '../components/FanShowcase';
import StatsBlock from '../components/StatsBlock';
import ComparisonTable from '../components/ComparisonTable';
import WhyVideos from '../components/WhyVideos';
import Testimonials from '../components/Testimonials';
import AboutSection from '../components/AboutSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';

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
      <Testimonials />
      <AboutSection />
      <FaqSection />
      <Footer />

      <style>{`
        @media (max-width: 768px) {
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

        @media (max-width: 900px) {
          .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
        }
      `}</style>
    </div>
  );
}
