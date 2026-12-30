import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

// `observeId`, quand présent, est l'élément observé par l'IntersectionObserver
// de mise en surbrillance ci-dessous (distinct de l'ancre de défilement `id`).
// "Notre approche" doit s'activer sur le haut de la section #approche
// (titre + visuel + tableau) et jamais en même temps que "Avis", qui
// s'active sur le bloc #avis plus bas dans la même section.
const NAV_LINKS = [
  { id: 'clients', label: 'Nos clients' },
  { id: 'approche', label: 'Notre approche', observeId: 'approche-top' },
  { route: '/etudes-de-cas', label: 'Études de cas' },
  { id: 'avis', label: 'Avis' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'faq', label: 'FAQ' },
];

export function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(!isHome);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sentinelRef = useRef(null);
  const overlayRef = useRef(null);
  const linkRefs = useRef([]);

  // Pleine (bleu) dès le départ hors de la page d'accueil (pas de hero bleu
  // à traverser) ; sur la page d'accueil, bascule une fois la sentinelle
  // (24px sous le haut du document) sortie de l'écran — IntersectionObserver,
  // aucun écouteur de scroll.
  useEffect(() => {
    if (!isHome) { setScrolled(true); return undefined; }
    const el = sentinelRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting);
    }, { threshold: 0 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!isHome) return undefined;
    const observedIdToNavId = new Map(
      NAV_LINKS.filter((l) => l.id).map((l) => [l.observeId || l.id, l.id])
    );
    const targets = Array.from(observedIdToNavId.keys())
      .map((observedId) => document.getElementById(observedId))
      .filter(Boolean);
    if (targets.length === 0) return undefined;

    const setActiveId = (id) => {
      linkRefs.current.forEach((el) => {
        if (el) el.classList.toggle('is-active', el.dataset.navid === id);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveId(observedIdToNavId.get(entry.target.id));
      });
    }, { root: null, rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const goToSection = (id) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const renderLink = (l, i, variant) => {
    const ref = (el) => { linkRefs.current[i + (variant === 'mobile' ? NAV_LINKS.length : 0)] = el; };

    if (l.route) {
      const isActive = location.pathname === l.route || location.pathname.startsWith(`${l.route}/`);
      return (
        <Link
          key={l.route}
          ref={ref}
          data-navid={l.route}
          className={`nav-link nav-link-${variant} ${isActive ? 'is-active' : ''}`}
          to={l.route}
          onClick={() => setMobileOpen(false)}
        >
          {l.label}
        </Link>
      );
    }

    const props = {
      ref,
      'data-navid': l.id,
      className: `nav-link nav-link-${variant}`,
    };
    if (isHome) {
      return (
        <a key={l.id} {...props} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); goToSection(l.id); }}>
          {l.label}
        </a>
      );
    }
    return (
      <Link key={l.id} {...props} to={`/#${l.id}`} onClick={() => setMobileOpen(false)}>
        {l.label}
      </Link>
    );
  };

  const onOverlayClick = (e) => {
    if (e.target === overlayRef.current) setMobileOpen(false);
  };

  return (
    <>
      {isHome && (
        <div ref={sentinelRef} aria-hidden="true" style={{ position: 'absolute', top: '24px', left: 0, width: '1px', height: '1px', pointerEvents: 'none' }} />
      )}

      <nav className={`site-nav ${scrolled ? 'is-solid' : ''}`}>
        <Link to="/" onClick={() => setMobileOpen(false)} className="nav-logo">
          <img src="/auchu-logo-white.svg" width="169" height="28" alt="AuchuMedia" />
        </Link>

        <div className="nav-center">
          {NAV_LINKS.map((l, i) => renderLink(l, i, 'desktop'))}
        </div>

        <div className="nav-right">
          <button onClick={() => navigate('/planifier-un-appel')} className="btn nav-cta">
            Planifier un appel
          </button>

          <button onClick={() => setMobileOpen((o) => !o)} className="nav-hamburger" aria-label="Menu" aria-expanded={mobileOpen}>
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        ref={overlayRef}
        className="nav-overlay"
        onClick={onOverlayClick}
        style={{
          opacity: mobileOpen ? 1 : 0,
          visibility: mobileOpen ? 'visible' : 'hidden',
        }}
      >
        <nav className="nav-overlay-links" aria-label="Menu mobile">
          {NAV_LINKS.map((l, i) => renderLink(l, i, 'mobile'))}
        </nav>
        <button onClick={() => { setMobileOpen(false); navigate('/planifier-un-appel'); }} className="btn nav-cta nav-cta-mobile">
          Planifier un appel
        </button>
      </div>

      <style>{`
        .site-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 500;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition: background-color 0.25s ease, border-color 0.25s ease;
        }
        .site-nav.is-solid {
          background: var(--brun-principal);
          border-bottom-color: rgba(var(--orange-rgb), 0.35);
        }

        .nav-logo {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
        }
        .nav-logo img {
          height: 28px;
          width: auto;
          display: block;
        }

        .nav-center {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .nav-link {
          font-family: var(--font-texte);
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--creme);
          position: relative;
          padding-bottom: 4px;
          white-space: nowrap;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          right: 100%;
          bottom: 0;
          height: 1px;
          background: var(--orange);
          transition: right 0.25s ease;
        }
        .nav-link.is-active::after { right: 0; }
        .nav-link-mobile {
          font-family: var(--font-titre);
          font-size: 34px;
          letter-spacing: 0.01em;
        }
        .nav-link-mobile::after { display: none; }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }
        .nav-cta {
          height: 40px;
          padding: 0 20px;
          font-size: 12px;
          background: var(--orange);
          color: var(--brun-principal);
          border: none;
        }
        .nav-cta:hover { background: var(--orange-clair); }
        .nav-cta-mobile { height: 52px; padding: 0 28px; font-size: 13px; }

        .nav-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
        }
        .nav-hamburger span {
          width: 22px;
          height: 2px;
          background: var(--creme);
          display: block;
        }

        .nav-overlay {
          position: fixed;
          inset: 0;
          z-index: 600;
          background: var(--brun-principal);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 40px;
          transition: opacity 0.25s ease, visibility 0.25s;
        }
        .nav-overlay-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
        }

        @media (max-width: 900px) {
          .site-nav { padding: 0 20px; }
          .nav-center { display: none; }
          .nav-cta { display: none; }
          .nav-hamburger { display: flex; }
          .nav-logo img { height: 24px; }
        }
      `}</style>
    </>
  );
}
