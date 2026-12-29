import React, { useState, useRef, useEffect } from 'react';
import { Nav } from '../components/Nav';
import Hero from '../components/Hero';
import Ornament from '../components/Ornament';
import FanShowcase from '../components/FanShowcase';
import StatsBlock from '../components/StatsBlock';
import ComparisonTable from '../components/ComparisonTable';
import ApprocheVisuel from '../components/ApprocheVisuel';
import AvisMarquee from '../components/AvisMarquee';
import WhyVideos from '../components/WhyVideos';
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
      style={{ position: 'relative', paddingTop: '210px', paddingBottom: '48px', paddingLeft: '60px', paddingRight: '60px', background: 'var(--sable)' }}
    >
      <div>
        {/* Titre + visuel + tableau : cible distincte de #avis pour le lien
            actif du menu (voir Nav.js), afin que "Notre approche" et "Avis"
            ne soient jamais actifs en même temps. */}
        <div id="approche-top">
          <FadeIn>
            <h2 style={{ fontFamily: 'var(--font-titre)', letterSpacing: '0.01em', textAlign: 'center', fontSize: 'clamp(36px, 5.5vw, 64px)', lineHeight: 0.98, margin: '0 auto 20px', textTransform: 'uppercase', maxWidth: '760px', color: 'var(--encre)' }}>
              Pas du contenu de masse.<br />
              <span style={{ color: 'var(--principal)' }}>Du contenu qui marque.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.04}>
            <Ornament />
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="approche-intro" style={{ fontFamily: 'var(--font-texte)', textAlign: 'center', fontSize: '16px', color: 'var(--encre-texte)', margin: 0, lineHeight: 1.8 }}>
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

          <ApprocheVisuel />

          <ComparisonTable />
        </div>

        <AvisMarquee />
      </div>
    </section>
  );
}

/* ---------- Home ---------- */

// Depuis une autre page, les liens du menu/pied de page pointent vers
// "/#ancre" (ex: /#faq). Ce hook fait défiler jusqu'à cette ancre une fois
// la page d'accueil montée (les sections existent alors dans le DOM).
//
// Toujours en "auto" (jamais "smooth") pour ce saut initial : tant que les
// images/polices de toutes les sections au-dessus de la cible n'ont pas fini
// de charger, leur hauteur peut encore bouger pendant l'animation d'un
// scroll "smooth", qui vise une position fixe calculée au départ — ce qui
// fait atterrir le scroll au mauvais endroit une fois l'animation terminée.
// Un saut instantané, refait après document.fonts.ready puis après l'événement
// "load", corrige toute dérive (le swap de Bebas Neue/DM Sans change assez la
// hauteur des titres pour décaler les ancres plus basses sur la page) sans
// jamais avoir à "rattraper" une cible qui bouge pendant une animation.
function useScrollToHashOnMount() {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return undefined;
    const id = hash.slice(1);
    let cancelled = false;

    const jump = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    };

    jump();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (!cancelled) jump(); });
    }
    if (document.readyState === 'complete') return undefined;
    window.addEventListener('load', jump);
    return () => { cancelled = true; window.removeEventListener('load', jump); };
  }, []);
}

export default function Home() {
  useScrollToHashOnMount();
  return (
    <div style={{ background: 'var(--creme-fond)', overflowX: 'clip', overflowY: 'visible' }}>
      <Nav />
      <Hero />
      <FanShowcase />
      <StatsBlock />
      <NotreApproche />
      <WhyVideos />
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

        @media (max-width: 900px) {
          .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
        }
      `}</style>
    </div>
  );
}
