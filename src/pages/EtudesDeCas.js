import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Nav } from '../components/Nav';
import Footer from '../components/Footer';
import { etudesDeCas } from '../data/etudesDeCas';

function CaseImage({ client, image, gradient }) {
  const [failed, setFailed] = useState(false);
  const showImg = Boolean(image) && !failed;
  return (
    <div className="edc-card-image">
      {showImg ? (
        <img
          src={image}
          alt={`Capture d'un projet vidéo réalisé pour ${client}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="edc-card-image-placeholder" style={{ background: gradient || 'linear-gradient(135deg, var(--brun-carte), var(--brun-profond))' }}>
          <span>{client}</span>
        </div>
      )}
    </div>
  );
}

function CaseCard({ etude }) {
  return (
    <Link to={`/etudes-de-cas/${etude.slug}`} className="edc-card" aria-label={`Voir l'étude de cas ${etude.client}`}>
      <CaseImage client={etude.client} image={etude.image} gradient={etude.gradient} />
      <div className="edc-card-body">
        <div className="edc-card-result">
          <span className="edc-card-result-number">{etude.resultatPrincipal}</span>
          <span className="edc-card-result-label">{etude.libelleResultat}</span>
        </div>
        <h3 className="edc-card-client">{etude.client}</h3>
        <div className="edc-card-secteur">{etude.secteur}</div>
        <p className="edc-card-accroche">{etude.accroche}</p>
        <span className="edc-card-link">Voir l'étude →</span>
      </div>
    </Link>
  );
}

function ComingSoonCard() {
  return (
    <Link to="/planifier-un-appel" className="edc-card edc-card-soon" aria-label="Planifier un appel — votre entreprise pourrait être la prochaine étude de cas">
      <div className="edc-card-soon-inner">
        <span className="edc-card-soon-label">Bientôt</span>
        <p className="edc-card-soon-text">Votre entreprise pourrait être la prochaine.</p>
        <span className="edc-card-link">Planifier un appel →</span>
      </div>
    </Link>
  );
}

export default function EtudesDeCas() {
  return (
    <div className="edc-page">
      <Helmet>
        <title>Études de cas | AuchuMedia</title>
        <meta name="description" content="Des résultats mesurables : découvre comment AuchuMedia aide ses clients à capter l'attention, bâtir leur autorité et convertir avec du contenu vidéo." />
      </Helmet>

      <Nav />

      <header className="edc-header">
        <div className="eyebrow eyebrow-orange">Études de cas</div>
        <h1 className="edc-title">
          <span className="edc-title-creme">Des résultats qu'on peut </span>
          <span className="edc-title-accent">mesurer.</span>
        </h1>
        <p className="edc-subtitle">
          Voici ce qui arrive quand le contenu vidéo est pensé pour être regardé, partagé et suivi.
        </p>
      </header>

      <section className="edc-grid-section" aria-label="Liste des études de cas">
        <div className="edc-grid">
          {etudesDeCas.map((etude) => (
            <CaseCard key={etude.slug} etude={etude} />
          ))}
          <ComingSoonCard />
        </div>
      </section>

      <section className="edc-cta">
        <h2 className="edc-cta-title">
          <span className="edc-title-creme">On parle de votre prochain </span>
          <span className="edc-title-accent">résultat ?</span>
        </h2>
        <p className="edc-cta-text">
          Parlons de ton entreprise et de tes objectifs pour voir ce qu'un contenu vidéo stratégique peut faire pour toi.
        </p>
        <Link to="/planifier-un-appel" className="btn btn-primaire-sombre">
          Planifier un appel
        </Link>
      </section>

      <Footer />

      <style>{`
        .edc-page { background: var(--creme-fond); overflow-x: clip; }

        .edc-header {
          position: relative;
          background: var(--brun-principal);
          padding: 148px 60px 72px;
          text-align: center;
        }
        .edc-header .eyebrow { margin-bottom: 14px; }
        .edc-title {
          margin: 0 auto;
          max-width: 760px;
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(36px, 5vw, 64px);
          line-height: 0.98;
          text-transform: uppercase;
        }
        .edc-title-creme { color: var(--creme); }
        .edc-title-accent { color: var(--orange); }
        .edc-subtitle {
          margin: 20px auto 0;
          max-width: 560px;
          font-family: var(--font-texte);
          font-size: 17px;
          line-height: 1.65;
          color: var(--creme);
        }

        .edc-grid-section {
          padding: 72px 60px;
        }
        .edc-grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        @media (min-width: 900px) {
          .edc-grid { grid-template-columns: 1fr 1fr; }
        }

        .edc-card {
          display: flex;
          flex-direction: column;
          background: var(--creme-carte);
          border: 1px solid rgba(var(--encre-rgb), 0.1);
          border-radius: var(--radius-carte);
          overflow: hidden;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .edc-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(var(--encre-rgb), 0.12);
        }
        .edc-card:focus-visible {
          outline: 2px solid var(--orange-fonce);
          outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .edc-card { transition: none; }
          .edc-card:hover { transform: none; }
        }

        .edc-card-image {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
        }
        .edc-card-image img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .edc-card-image-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          text-align: center;
        }
        .edc-card-image-placeholder span {
          font-family: var(--font-titre);
          font-size: 24px;
          letter-spacing: 0.01em;
          color: rgba(var(--creme-rgb), 0.7);
        }

        .edc-card-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
        }
        .edc-card-result {
          display: flex;
          align-items: baseline;
          gap: 8px;
          margin-bottom: 10px;
        }
        .edc-card-result-number {
          font-family: var(--font-titre);
          font-size: 40px;
          line-height: 1;
          color: var(--orange-fonce);
        }
        .edc-card-result-label {
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--orange-fonce);
        }
        .edc-card-client {
          margin: 0 0 4px;
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: 24px;
          color: var(--encre);
        }
        .edc-card-secteur {
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-texte);
          margin-bottom: 14px;
        }
        .edc-card-accroche {
          font-family: var(--font-texte);
          font-size: 15px;
          line-height: 1.6;
          color: var(--encre-texte);
          margin: 0 0 18px;
        }
        .edc-card-link {
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--orange-fonce);
          margin-top: auto;
        }

        .edc-card-soon {
          background: transparent;
          border: 1px dashed rgba(var(--encre-rgb), 0.3);
          align-items: center;
          justify-content: center;
          min-height: 220px;
        }
        .edc-card-soon:hover { box-shadow: none; }
        .edc-card-soon-inner {
          padding: 32px 24px;
          text-align: center;
        }
        .edc-card-soon-label {
          display: inline-block;
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent-texte);
          margin-bottom: 12px;
        }
        .edc-card-soon-text {
          font-family: var(--font-texte);
          font-size: 16px;
          color: var(--encre);
          margin: 0 0 16px;
        }

        .edc-cta {
          background: var(--brun-principal);
          padding: 96px 60px;
          text-align: center;
        }
        .edc-cta-title {
          margin: 0 auto;
          max-width: 680px;
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(32px, 4.4vw, 56px);
          line-height: 0.98;
          text-transform: uppercase;
        }
        .edc-cta-text {
          margin: 20px auto 32px;
          max-width: 480px;
          font-family: var(--font-texte);
          font-size: 17px;
          line-height: 1.65;
          color: var(--creme);
        }

        @media (max-width: 768px) {
          .edc-header { padding: 112px 20px 48px; }
          .edc-grid-section { padding: 48px 20px; }
          .edc-cta { padding: 56px 20px; }
        }
      `}</style>
    </div>
  );
}
