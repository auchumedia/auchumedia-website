import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const FOOTER_NAV = [
  { id: 'clients', label: 'Nos clients' },
  { id: 'approche', label: 'Notre approche' },
  { id: 'forfaits', label: 'Forfaits' },
  { id: 'avis', label: 'Avis' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'faq', label: 'FAQ' },
];

// Lien Instagram réellement existant pour AuchuMedia (voir Nav/ancien pied de
// page). Aucun autre réseau trouvé ailleurs dans le projet.
const INSTAGRAM_URL = 'https://instagram.com/auchumedia';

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
            <span className="footer-logo-bold">AUCHU</span><span className="footer-logo-light">MEDIA</span>
          </Link>

          <nav className="footer-nav" aria-label="Pied de page">
            {FOOTER_NAV.map((l) => (
              isHome ? (
                <a key={l.id} href={`#${l.id}`} className="footer-link" onClick={(e) => { e.preventDefault(); goToSection(l.id); }}>
                  {l.label}
                </a>
              ) : (
                <Link key={l.id} to={`/#${l.id}`} className="footer-link">
                  {l.label}
                </Link>
              )
            ))}
          </nav>

          <div className="footer-contact">
            <a href="mailto:raphael@auchumedia.com" className="footer-link">raphael@auchumedia.com</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="footer-link">Instagram</a>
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
          background: #0a0a0a;
          border-top: 1px solid rgba(255,255,255,0.1);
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
          font-family: 'Bebas Neue';
          font-size: 20px;
          line-height: 1;
          text-transform: uppercase;
          flex-shrink: 0;
        }
        .footer-logo-bold { color: #ffffff; }
        .footer-logo-light { color: rgba(255,255,255,0.5); }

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
          font-family: 'DM Sans';
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.65);
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s;
        }
        .footer-link:hover { color: #fff; }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-family: 'DM Sans';
          font-size: 12px;
          color: rgba(255,255,255,0.4);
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
