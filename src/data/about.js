// Contenu de la section "À propos" (id="a-propos").

export const aboutIntro = {
  label: 'À propos',
  titleLines: [
    { text: 'DERRIÈRE ', blue: false },
    { text: 'AUCHUMEDIA', blue: true },
  ],
};

export const paragraphs = [
  "Je m'appelle Raphaël, et avec mon partenaire Benjamin, on a fondé AuchuMedia à Montréal avec une conviction : les gens ne suivent pas des publicités, ils suivent des gens.",
  "Notre expertise, c'est de raconter l'histoire d'une entreprise en vidéo pour qu'on s'y attache. On a travaillé avec des équipes immobilières, des entreprises de construction et des restaurants, et on a appris ce qui fait vraiment réagir : du vrai, des visages et une histoire.",
  "On est derrière chaque projet. Selon le forfait, on tourne nous-mêmes sur le terrain ou notre équipe le fait pour nous, mais c'est toujours nous qui menons la stratégie et qui gardons un oeil sur chaque vidéo.",
];

// src prévu: public/about/raphael.jpg, public/about/benjamin.jpg.
// Si le fichier n'existe pas (ou ne charge pas), l'encadrement "Photo à venir" s'affiche à la place.
export const aboutPhotos = [
  { src: '/about/raphael.jpg', caption: 'RAPHAËL AUCHU' },
  { src: '/about/benjamin.jpg', caption: 'BENJAMIN' },
];
