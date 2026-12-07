import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import ArrowButton from './ArrowButton';

const BLUE = '#003DA5';

const FOOTER_NAV = [
  { id: 'clients', label: 'Nos clients' },
  { id: 'approche', label: 'Notre approche' },
  { id: 'avis', label: 'Avis' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'faq', label: 'FAQ' },
];

// Liens réellement existants pour AuchuMedia au moment d'écrire ceci —
// pas de LinkedIn/YouTube trouvés ailleurs dans le projet, donc non ajoutés.
const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/auchumedia',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke={BLUE} strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke={BLUE} strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1" fill={BLUE} />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com/@auchumedia',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const goToSection = (id) => {
    if (isHome) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-wordmark">
          <span className="footer-wordmark-bold">AUCHU</span><span className="footer-wordmark-light">MEDIA</span>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-col-title">Navigation</div>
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
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Contact</div>
            <a href="mailto:raphael@auchumedia.com" className="footer-link">raphael@auchumedia.com</a>
            <span className="footer-link footer-link-static">Montréal, Québec</span>
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Suivre</div>
            <div className="footer-socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-cta-col">
            <ArrowButton onClick={() => navigate('/planifier-un-appel')}>
              Planifier un appel
            </ArrowButton>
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
          padding: 56px 60px 32px;
        }
        .footer-inner {
          max-width: 1240px;
          margin: 0 auto;
        }
        .footer-wordmark {
          font-family: 'Bebas Neue';
          font-size: clamp(40px, 9vw, 120px);
          line-height: 1;
          text-transform: uppercase;
          margin-bottom: 48px;
        }
        .footer-wordmark-bold { color: #ffffff; }
        .footer-wordmark-light { color: rgba(255,255,255,0.5); }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr) auto;
          gap: 32px;
          align-items: start;
          padding-bottom: 40px;
        }
        .footer-col-title {
          font-family: 'DM Sans';
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 16px;
        }
        .footer-link {
          display: block;
          font-family: 'DM Sans';
          font-size: 13px;
          color: rgba(255,255,255,0.65);
          margin-bottom: 10px;
          cursor: pointer;
          text-decoration: none;
          background: none;
          border: none;
          padding: 0;
          text-align: left;
        }
        .footer-link-static { cursor: default; }
        .footer-socials { display: flex; gap: 12px; }
        .footer-cta-col { display: flex; align-items: flex-start; justify-content: flex-end; }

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
          .footer-grid { grid-template-columns: 1fr; gap: 28px; }
          .footer-cta-col { justify-content: flex-start; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </footer>
  );
}
