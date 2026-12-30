import React, { useState } from 'react';
import { whyVideos } from '../data/whyVideos';
import MediaPlaceholder from './MediaPlaceholder';
import Ornament from './Ornament';

function PhotoFrame({ media, caption }) {
  const [failed, setFailed] = useState(false);
  const showMedia = Boolean(media && media.src) && !failed;
  return (
    <div className="wv-photo-frame cadre-double">
      {showMedia ? (
        media.type === 'video' ? (
          <video
            className="wv-photo"
            src={media.src}
            poster={media.poster || undefined}
            style={{ objectPosition: media.position || 'center' }}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            className="wv-photo"
            src={media.src}
            alt=""
            style={{ objectPosition: media.position || 'center' }}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )
      ) : (
        <MediaPlaceholder label="Photo à venir" caption={caption} />
      )}
    </div>
  );
}

function WhyCard({ step, index }) {
  const stepNumber = index + 1;
  const roleKeyword = step.label && step.label.includes('·')
    ? step.label.split('·')[1].trim()
    : null;

  return (
    <li className="wv-stack-item" style={{ '--i': index }}>
      <article className="wv-card">
        <div className="wv-card-media">
          <PhotoFrame media={step.media} caption={step.caption} />
        </div>
        <div className="wv-card-body">
          <div className="wv-card-meta">
            <span className="wv-card-circle">{stepNumber}</span>
            <span className="wv-card-step">Étape {stepNumber}</span>
            {roleKeyword && <span className="wv-card-role">{roleKeyword}</span>}
          </div>
          <div className="wv-card-sep" />
          <h3 className="wv-card-title">{step.title}</h3>
          <p className="wv-card-withus">{step.withUs}</p>
          <p className="wv-card-question">« {step.question} »</p>
        </div>
      </article>
    </li>
  );
}

export default function WhyVideos() {
  return (
    <section id="pourquoi" className="section-pad wv-section">
      <div className="wv-header">
        <div className="eyebrow eyebrow-sombre">Comment ça fonctionne</div>
        <h2 className="wv-title">
          <span className="wv-title-creme">Pourquoi nos vidéos </span>
          <span className="wv-title-accent">fonctionnent</span>
        </h2>
        <Ornament />
        <p className="wv-subtitle">
          Une pub se scrolle. Une histoire s'attache. Voici comment on transforme ton quotidien en contenu qui crée une communauté.
        </p>
      </div>

      <ol className="wv-stack">
        {whyVideos.map((step, i) => (
          <WhyCard key={step.num} step={step} index={i} />
        ))}
      </ol>

      <style>{`
        .wv-section {
          position: relative;
          background: var(--brun-principal);
          padding: 96px 60px;
        }
        .wv-header {
          position: relative;
          text-align: center;
          max-width: 640px;
          margin: 0 auto 16px;
        }
        .wv-title {
          margin: 12px 0 0;
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(38px, 4.6vw, 64px);
          line-height: 0.98;
          text-transform: uppercase;
        }
        .wv-title-creme { color: var(--creme); }
        .wv-title-accent { color: var(--orange); }
        .wv-subtitle {
          font-family: var(--font-texte);
          font-size: 17px;
          line-height: 1.65;
          color: var(--creme);
          margin: 0;
        }

        /* ---- Pile de cartes ---- */
        .wv-stack {
          list-style: none;
          margin: 0 auto;
          padding: 40px 0 0;
          max-width: 1100px;
        }
        .wv-stack-item {
          position: relative;
          margin-bottom: 16px;
        }

        .wv-card {
          display: flex;
          flex-direction: column;
          gap: 20px;
          background: var(--brun-carte);
          border: 1px solid rgba(var(--creme-rgb), 0.08);
          border-radius: 20px;
          padding: 24px;
        }

        .wv-card-media { width: 100%; }
        .wv-photo-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          max-height: 60vh;
          border-radius: 14px;
          overflow: hidden;
        }
        .wv-photo {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .wv-card-body { display: flex; flex-direction: column; }
        .wv-card-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }
        .wv-card-circle {
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--creme);
          color: var(--brun-principal);
          font-family: var(--font-titre);
          font-size: 20px;
          line-height: 1;
        }
        .wv-card-step {
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 12px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--orange);
        }
        .wv-card-role {
          font-family: var(--font-texte);
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(var(--creme-rgb), 0.45);
        }
        .wv-card-sep {
          height: 1px;
          background: rgba(var(--creme-rgb), 0.15);
          margin-bottom: 20px;
        }
        .wv-card-title {
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(28px, 3.4vw, 48px);
          line-height: 1.02;
          color: var(--creme);
          margin: 0 0 16px;
        }
        .wv-card-withus {
          font-family: var(--font-texte);
          font-size: 17px;
          line-height: 1.65;
          color: rgba(var(--creme-rgb), 0.75);
          margin: 0 0 16px;
        }
        .wv-card-question {
          font-family: var(--font-texte);
          font-weight: 500;
          font-size: 15px;
          line-height: 1.5;
          color: var(--creme);
          border-left: 1px solid var(--orange);
          padding-left: 14px;
          margin: 0;
        }

        @media (min-width: 764px) {
          /* --wv-card-h posée sur .wv-stack-item (l'ancêtre) : hérite dans
             .wv-card ET sert au calcul de hauteur du <li> lui-même plus bas.
             Une hauteur EXPLICITE (pas juste max-height) donne aux 4 cartes
             la même hauteur, plafonnée sous l'écran — et un parent dont la
             hauteur reste "auto" (étendue seulement via padding/margin)
             n'offre pas de vraie zone de butée à une carte sticky qu'il
             contient : testé, le sticky ne s'accroche jamais sans hauteur
             explicite résolue sur ce parent. */
          .wv-stack-item { --wv-card-h: clamp(420px, 70vh, 620px); }
          .wv-card {
            flex-direction: row;
            align-items: stretch;
            gap: 32px;
            height: var(--wv-card-h);
            overflow: hidden;
            padding: 28px;
          }
          .wv-card-media { flex: 0 0 36%; max-width: 36%; }
          .wv-photo-frame { max-height: none; height: 100%; }
          .wv-card-body { flex: 1 1 auto; justify-content: center; min-width: 0; }
        }

        /* Empilement au scroll : uniquement position:sticky (pas de JS lié
           au scroll), désactivé si prefers-reduced-motion (cartes alors
           simplement les unes sous les autres, comme sur mobile).
           Seuil à 764px (pas 768px) : avec scrollbar-gutter: stable, Safari
           réduit la largeur CSS utilisable de ~4px sous window.innerWidth,
           donc un viewport de 768px n'y déclenchait jamais "min-width: 768px".

           Le sticky est posé sur .wv-card (la carte elle-même), pas sur
           .wv-stack-item (le <li>) : un élément sticky qui porte sa PROPRE
           marge/padding pour créer l'espace de défilement se décolle de
           façon incohérente (constaté : les cartes se décollaient toutes en
           même temps, bien avant que la suivante ait eu le temps de
           recouvrir la précédente). Testé aussi : donner au <li> une hauteur
           "auto" étendue seulement par padding/margin ne marche pas non
           plus — il lui faut une hauteur EXPLICITE résolue (d'où le calc()
           ci-dessous, à partir de --wv-card-h) pour que la carte sticky
           qu'il contient trouve une vraie zone de butée. Cette hauteur
           s'applique aussi à la dernière carte : elle reste ainsi collée
           jusqu'à la fin de son propre <li>, et l'espace de défilement
           supplémentaire se trouve à l'intérieur du conteneur plutôt
           qu'après (pas de vide visible avant la section suivante). */
        @media (min-width: 764px) and (prefers-reduced-motion: no-preference) {
          .wv-stack-item {
            height: calc(var(--wv-card-h) + 50vh);
          }
          .wv-card {
            position: sticky;
            top: calc(var(--hauteur-header) + 24px + (var(--i) * 16px));
            z-index: calc(var(--i) + 1);
            box-shadow: 0 -18px 36px rgba(var(--brun-profond-rgb), 0.35);
          }
        }

        @media (max-width: 768px) {
          .wv-section { padding: 56px 20px; }
          .wv-header { margin-bottom: 8px; }
        }
      `}</style>
    </section>
  );
}
