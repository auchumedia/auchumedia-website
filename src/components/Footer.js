import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const FOOTER_NAV = [
  { id: 'clients', label: 'Nos clients' },
  { id: 'approche', label: 'Notre approche' },
  { route: '/etudes-de-cas', label: 'Études de cas' },
  { id: 'avis', label: 'Avis' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'faq', label: 'FAQ' },
];

// Compte Instagram personnel de Raphaël.
const INSTAGRAM_URL = 'https://www.instagram.com/raphauch8/';

function InstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const goToSection = (id) => {
    if (isHome) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-row">
          <Link to="/" className="footer-logo">
            <img src="/auchu-logo-white.svg" width="135" height="22" alt="AuchuMedia" />
          </Link>

          <nav className="footer-nav" aria-label="Pied de page">
            {FOOTER_NAV.map((l) => {
              if (l.route) {
                const isActive = location.pathname === l.route || location.pathname.startsWith(`${l.route}/`);
                return (
                  <Link key={l.route} to={l.route} className={`footer-link ${isActive ? 'is-active' : ''}`}>
                    {l.label}
                  </Link>
                );
              }
              return isHome ? (
                <a key={l.id} href={`#${l.id}`} className="footer-link" onClick={(e) => { e.preventDefault(); goToSection(l.id); }}>
                  {l.label}
                </a>
              ) : (
                <Link key={l.id} to={`/#${l.id}`} className="footer-link">
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="footer-contact">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-instagram"
              aria-label="Instagram de Raphaël, @raphauch8"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 AuchuMedia. Tous droits réservés.</span>
          <span>Montréal, Québec</span>
        </div>
      </div>

      <style>{`
        .site-footer {
          position: relative;
          background: var(--brun-profond);
          border-top: 1px solid rgba(var(--orange-rgb), 0.35);
          padding: 48px 60px 32px;
        }
        .footer-inner {
          max-width: 1240px;
          margin: 0 auto;
        }
        .footer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding-bottom: 32px;
        }
        .footer-logo {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
        }
        .footer-logo img {
          height: 22px;
          width: auto;
          display: block;
        }

        .footer-nav {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .footer-contact {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-shrink: 0;
        }
        .footer-link {
          font-family: var(--font-texte);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--creme);
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s;
        }
        .footer-link:hover { color: var(--orange); }
        .footer-link.is-active { color: var(--orange); }
        .footer-instagram {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          margin: -10px;
        }

        .footer-bottom {
          border-top: 1px solid rgba(var(--orange-rgb), 0.2);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-family: var(--font-texte);
          font-size: 12px;
          color: rgba(var(--creme-rgb), 0.7);
        }

        @media (max-width: 900px) {
          .site-footer { padding: 40px 20px 24px; }
          .footer-row {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 28px;
          }
          .footer-nav {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 160px));
            gap: 14px 28px;
            justify-items: center;
          }
          .footer-contact { flex-direction: column; gap: 14px; }
          .footer-bottom { flex-direction: column; align-items: center; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
