import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const BLUE = '#003DA5';

const NAV_LINKS = [
  { id: 'clients', label: 'Nos clients' },
  { id: 'approche', label: 'Notre approche' },
  { id: 'forfaits', label: 'Forfaits' },
  { id: 'avis', label: 'Avis' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'faq', label: 'FAQ' },
];

export function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const overlayRef = useRef(null);
  const linkRefs = useRef([]);

  useEffect(() => {
    let raf = null;
    const check = () => {
      raf = null;
      setScrolled(window.scrollY > 20);
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Close on Escape while the mobile panel is open.
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  // Discreet active-link highlight: one IntersectionObserver over the 5
  // anchored sections, toggling a class directly via refs — no scroll
  // listener, no setState per scroll frame.
  useEffect(() => {
    if (!isHome) return undefined;
    const targets = NAV_LINKS
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (targets.length === 0) return undefined;

    const setActiveId = (id) => {
      linkRefs.current.forEach((el) => {
        if (el) el.classList.toggle('is-active', el.dataset.navid === id);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveId(entry.target.id);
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
    const props = {
      key: l.id,
      ref: (el) => { linkRefs.current[i + (variant === 'mobile' ? NAV_LINKS.length : 0)] = el; },
      'data-navid': l.id,
      className: `nav-link nav-link-${variant}`,
    };
    if (isHome) {
      return (
        <a {...props} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); goToSection(l.id); }}>
          {l.label}
        </a>
      );
    }
    return (
      <Link {...props} to={`/#${l.id}`} onClick={() => setMobileOpen(false)}>
        {l.label}
      </Link>
    );
  };

  const onOverlayClick = (e) => {
    if (e.target === overlayRef.current) setMobileOpen(false);
  };

  return (
    <>
      <nav className="pill-nav" style={{
        position: 'fixed', top: '14px', left: '50%', transform: 'translateX(-50%)',
        width: 'calc(100% - 32px)', maxWidth: '1100px', zIndex: 500,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: '#0a0a0a', color: '#fff',
        border: '1px solid rgba(255,255,255,0.12)', borderRadius: '999px',
        backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
        boxShadow: '0 14px 36px rgba(0,0,0,0.2)',
        padding: scrolled ? '7px 8px 7px 20px' : '12px 10px 12px 26px',
        transition: 'padding 0.3s ease',
      }}>
        <Link to="/" onClick={() => setMobileOpen(false)} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <img src="/Copie de AUCHU.png.png" alt="AuchuMedia" style={{ height: '20px', width: 'auto' }} />
        </Link>

        <div className="pill-nav-center" style={{
          position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', alignItems: 'center', gap: '26px',
        }}>
          {NAV_LINKS.map((l, i) => renderLink(l, i, 'desktop'))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button onClick={() => navigate('/planifier-un-appel')} className="pill-nav-cta arrow-btn" style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            fontFamily: "'DM Sans'", fontSize: '11px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
            color: '#fff', background: BLUE, border: 'none', borderRadius: '999px', padding: '5px 5px 5px 18px',
            cursor: 'pointer', whiteSpace: 'nowrap',
          }}>
            <span className="arrow-btn-label">Planifier un appel</span>
            <span className="arrow-btn-square" style={{
              width: '26px', height: '26px', flexShrink: 0, borderRadius: '7px', background: '#0a0a0a',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span className="arrow-btn-arrow" style={{ color: '#fff', fontSize: '13px', display: 'inline-block' }}>→</span>
            </span>
          </button>

          <button onClick={() => setMobileOpen((o) => !o)} className="pill-hamburger" aria-label="Menu" aria-expanded={mobileOpen} style={{
            display: 'none', flexDirection: 'column', gap: '5px', background: 'none', border: 'none',
            cursor: 'pointer', padding: '10px', flexShrink: 0,
          }}>
            <span style={{ width: '20px', height: '1.5px', background: '#fff', display: 'block', transition: 'all 0.25s', transform: mobileOpen ? 'translateY(3.5px) rotate(45deg)' : 'none' }} />
            <span style={{ width: '20px', height: '1.5px', background: '#fff', display: 'block', transition: 'all 0.25s', transform: mobileOpen ? 'translateY(-3.5px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </nav>

      <div
        ref={overlayRef}
        className="pill-nav-overlay"
        onClick={onOverlayClick}
        style={{
          position: 'fixed', inset: 0, zIndex: 600, background: '#0a0a0a',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '30px',
          opacity: mobileOpen ? 1 : 0, visibility: mobileOpen ? 'visible' : 'hidden',
          transform: mobileOpen ? 'none' : 'translateY(-16px)',
          transition: 'opacity 0.3s ease, transform 0.3s ease, visibility 0.3s',
        }}
      >
        {NAV_LINKS.map((l, i) => renderLink(l, i, 'mobile'))}
        <button onClick={() => { setMobileOpen(false); navigate('/planifier-un-appel'); }} style={{
          marginTop: '14px', fontFamily: "'DM Sans'", fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: '#fff', background: BLUE, border: 'none', padding: '16px 30px', borderRadius: '999px', cursor: 'pointer',
        }}>
          Planifier un appel →
        </button>
      </div>

      <style>{`
        .nav-link {
          font-family: 'DM Sans';
          font-weight: 700;
          text-transform: uppercase;
          color: rgba(255,255,255,0.7);
          transition: color 0.2s;
        }
        .nav-link:hover { color: #fff; }
        .nav-link.is-active { color: #fff; }
        .nav-link-desktop {
          font-size: 12px;
          letter-spacing: 0.08em;
          white-space: nowrap;
        }
        .nav-link-mobile {
          font-family: 'Bebas Neue';
          font-size: 36px;
          letter-spacing: 0.02em;
        }

        /* 5 links need more room than the pill nav has before the centered
           block (absolutely positioned, independent of the logo/CTA's flex
           flow) starts overlapping the "Planifier un appel" button — verified
           empirically, overlap begins under ~865px. 900px matches this
           project's other desktop/mobile breakpoints. */
        @media (max-width: 900px) {
          .pill-nav-center { display: none !important; }
          .pill-hamburger { display: flex !important; }
        }
        @media (max-width: 480px) {
          .pill-nav-cta .arrow-btn-label { display: none !important; }
          .pill-nav-cta { padding: 5px !important; }
        }
      `}</style>
    </>
  );
}
