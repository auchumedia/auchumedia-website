import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Nav } from '../components/Nav';
import Footer from '../components/Footer';
import { getEtudeDeCas } from '../data/etudesDeCas';

export default function EtudeDeCasDetail() {
  const { slug } = useParams();
  const etude = getEtudeDeCas(slug);

  if (!etude) {
    return <Navigate to="/etudes-de-cas" replace />;
  }

  return (
    <div className="edcd-page">
      <Helmet>
        <title>{`${etude.client} — Étude de cas | AuchuMedia`}</title>
        <meta
          name="description"
          content={`Étude de cas ${etude.client} : ${etude.resultatPrincipal} ${etude.libelleResultat} générées avec AuchuMedia.`}
        />
      </Helmet>

      <Nav />

      <header className="edcd-header">
        <Link to="/etudes-de-cas" className="edcd-back">← Toutes les études de cas</Link>
        <div className="eyebrow eyebrow-orange">{etude.secteur}</div>
        <h1 className="edcd-title">{etude.client}</h1>
        <div className="edcd-result">
          <span className="edcd-result-number">{etude.resultatPrincipal}</span>
          <span className="edcd-result-label">{etude.libelleResultat}</span>
        </div>
      </header>

      <section className="edcd-content">
        <article className="edcd-block">
          <h2>Le défi</h2>
          {/* TODO: texte provisoire — remplacer par le vrai contexte de ce client avant publication */}
          <p>
            Avant de travailler avec AuchuMedia, {etude.client} cherchait une façon de se faire connaître
            et de bâtir sa notoriété dans son secteur ({etude.secteur.toLowerCase()}) à travers du contenu vidéo.
          </p>
        </article>
        <article className="edcd-block">
          <h2>Ce qu'on a fait</h2>
          {/* TODO: texte provisoire — remplacer par la vraie description de l'approche avant publication */}
          <p>
            On a mis en place une stratégie de contenu vidéo régulière, pensée pour capter l'attention
            et bâtir une communauté autour de {etude.client}.
          </p>
        </article>
        <article className="edcd-block">
          <h2>Les résultats</h2>
          <div className="edcd-stats">
            <div className="edcd-stat">
              <span className="edcd-stat-number">{etude.resultatPrincipal}</span>
              <span className="edcd-stat-label">{etude.libelleResultat}</span>
            </div>
            <div className="edcd-stat">
              <span className="edcd-stat-number">{etude.nombreVideos}</span>
            </div>
          </div>
        </article>
      </section>

      <section className="edcd-cta">
        <h2 className="edcd-cta-title">
          <span className="edcd-title-creme">Vous aussi, obtenez des résultats </span>
          <span className="edcd-title-accent">qui se mesurent.</span>
        </h2>
        <Link to="/planifier-un-appel" className="btn btn-primaire-sombre">
          Planifier un appel
        </Link>
      </section>

      <Footer />

      <style>{`
        .edcd-page { background: var(--creme-fond); overflow-x: clip; }

        .edcd-header {
          background: var(--brun-principal);
          padding: 148px 60px 56px;
          text-align: center;
        }
        .edcd-back {
          display: block;
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--orange);
          margin-bottom: 24px;
        }
        .edcd-back:hover { color: var(--creme); }
        .edcd-header .eyebrow { margin-bottom: 10px; }
        .edcd-title {
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(36px, 5vw, 64px);
          line-height: 0.98;
          text-transform: uppercase;
          color: var(--creme);
          margin: 0 0 20px;
        }
        .edcd-result {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 10px;
        }
        .edcd-result-number {
          font-family: var(--font-titre);
          font-size: 56px;
          line-height: 1;
          color: var(--orange);
        }
        .edcd-result-label {
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 15px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--creme);
        }

        .edcd-content {
          max-width: 760px;
          margin: 0 auto;
          padding: 72px 60px;
        }
        .edcd-block { margin-bottom: 48px; }
        .edcd-block:last-child { margin-bottom: 0; }
        .edcd-block h2 {
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: 28px;
          text-transform: uppercase;
          color: var(--encre);
          margin: 0 0 14px;
        }
        .edcd-block p {
          font-family: var(--font-texte);
          font-size: 17px;
          line-height: 1.7;
          color: var(--encre-texte);
          margin: 0;
        }
        .edcd-stats {
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
        }
        .edcd-stat {
          display: flex;
          flex-direction: column;
        }
        .edcd-stat-number {
          font-family: var(--font-titre);
          font-size: 40px;
          line-height: 1;
          color: var(--orange-fonce);
        }
        .edcd-stat-label {
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--orange-fonce);
          margin-top: 6px;
        }

        .edcd-cta {
          background: var(--brun-principal);
          padding: 80px 60px;
          text-align: center;
        }
        .edcd-title-creme { color: var(--creme); }
        .edcd-title-accent { color: var(--orange); }
        .edcd-cta-title {
          margin: 0 auto 32px;
          max-width: 640px;
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.05;
          text-transform: uppercase;
        }

        @media (max-width: 768px) {
          .edcd-header { padding: 112px 20px 40px; }
          .edcd-content { padding: 48px 20px; }
          .edcd-cta { padding: 48px 20px; }
        }
      `}</style>
    </div>
  );
}
