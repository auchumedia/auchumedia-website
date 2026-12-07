// Contenu de la section "À propos" (id="a-propos").

export const aboutIntro = {
  label: 'À propos',
  titleLines: [
    { text: 'DERRIÈRE ', blue: false },
    { text: 'AUCHUMEDIA', blue: true },
  ],
  text: "Une petite équipe, basée à Montréal, qui crée du contenu vidéo pour les entreprises qui veulent se rapprocher de leurs clients. On filme la vraie vie, on raconte des histoires, on bâtit une communauté.",
};

// src prévu: public/about/raphael.jpg, public/about/benjamin.jpg.
// Si le fichier n'existe pas (ou ne charge pas), l'encadrement "Photo à venir" s'affiche à la place.
export const aboutPhotos = [
  { src: '/about/raphael.jpg', caption: 'RAPHAËL AUCHU' },
  { src: '/about/benjamin.jpg', caption: 'BENJAMIN' },
];

export const aboutValues = [
  {
    num: '01',
    title: 'La vraie vie',
    text: 'On filme tes coulisses, ton équipe, ton quotidien. Pas de scripts froids.',
  },
  {
    num: '02',
    title: 'Des histoires',
    text: 'Séries, personnages, angles : on construit un fil conducteur que les gens veulent suivre.',
  },
  {
    num: '03',
    title: 'Une communauté',
    text: "Les gens s'attachent, reviennent à chaque vidéo… et deviennent clients.",
  },
];
