// Données de la page "Études de cas" (/etudes-de-cas — cartes seulement,
// pas de page détail pour l'instant : /etudes-de-cas/:slug redirige vers
// la liste, voir App.js).
// Les chiffres (resultatPrincipal, libelleResultat, nombreVideos, image) sont
// repris tels quels de src/data/showcase.js — pas de nombre inventé.
//
// secteur : catégorisation indicative basée sur le type d'entreprise à
// confirmer avec chaque client avant publication.
// accroche : phrase d'accroche provisoire — TODO: à remplacer par un texte
// validé avec chaque client (pas un témoignage, juste une accroche courte).
// bientot : réservé aux futurs clients sans étude complète (carte non cliquable).
// slug : conservé pour une future page détail ; pas utilisé pour l'instant.

import { fan } from './showcase';

function findClient(name) {
  const client = fan.find((c) => c.name === name);
  if (!client) throw new Error(`Client "${name}" introuvable dans showcase.js`);
  return client;
}

// "+7M vues" -> { resultatPrincipal: '+7M', libelleResultat: 'vues' }
function parseViews(views) {
  const parts = views.trim().split(' ');
  const libelle = parts.pop();
  return { resultatPrincipal: parts.join(' '), libelleResultat: libelle };
}

const CASES = [
  {
    slug: 'nor-can',
    name: 'Nor-Can',
    secteur: 'Construction',
    accroche: 'Un contenu vidéo pensé pour capter l’attention et bâtir une communauté.', // TODO: accroche à valider avec le client
  },
  {
    slug: 'equipe-maher',
    name: 'Équipe Maher',
    secteur: 'Immobilier',
    accroche: 'Une série vidéo pour bâtir l’autorité d’une équipe sur son marché.', // TODO: accroche à valider avec le client
  },
  {
    slug: 'equipe-lemire-fillion',
    name: 'Équipe Lemire Fillion',
    secteur: 'Immobilier',
    accroche: 'Du contenu régulier pour rester top of mind auprès de sa clientèle.', // TODO: accroche à valider avec le client
  },
  {
    slug: 'baton-rouge',
    name: 'Bâton Rouge',
    secteur: 'Restauration',
    accroche: 'Une présence vidéo pensée pour une marque de restauration connue.', // TODO: accroche à valider avec le client
  },
  {
    slug: 'cardinal-asphalte',
    name: 'Cardinal Asphalte',
    secteur: 'Construction',
    accroche: 'Du contenu qui donne un visage humain à une entreprise de construction.', // TODO: accroche à valider avec le client
  },
];

export const etudesDeCas = CASES.map(({ slug, name, secteur, accroche, bientot }) => {
  const client = findClient(name);
  const { resultatPrincipal, libelleResultat } = parseViews(client.views);
  return {
    slug,
    client: name,
    secteur,
    resultatPrincipal,
    libelleResultat,
    nombreVideos: client.videos,
    image: client.img,
    gradient: client.gradient,
    accroche,
    bientot: Boolean(bientot),
  };
});
