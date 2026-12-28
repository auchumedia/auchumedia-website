// Contenu de la section "Forfaits" (id="forfaits").

export const forfaits = [
  {
    key: 'signature',
    nom: 'SIGNATURE',
    intro: "Raphaël et Benjamin viennent tourner chez toi, avec l'équipement professionnel. C'est le plus haut niveau de proximité : on est sur place, on connaît ton équipe, on raconte ton histoire de l'intérieur.",
    fiche: [
      { label: 'Qui tourne', valeur: 'Raphaël et Benjamin, sur le terrain' },
      { label: 'Équipement', valeur: 'Caméra, son et éclairage professionnels' },
      { label: 'Vidéos par mois', valeur: '4' },
      { label: 'Stratégie', valeur: 'Raphaël et Benjamin' },
      { label: 'Montage', valeur: 'Notre équipe de montage' },
    ],
  },
  {
    key: 'createur',
    nom: 'CRÉATEUR',
    intro: "Notre équipe de créateurs tourne au cellulaire, avec un résultat qui reste professionnel. On garde la main sur la stratégie et la direction de chaque vidéo, sans être toujours sur le terrain. Tu peux aussi choisir un rythme plus soutenu.",
    fiche: [
      { label: 'Qui tourne', valeur: 'Notre équipe de créateurs' },
      { label: 'Équipement', valeur: 'Cellulaire, avec cadrage, son et lumière soignés' },
      { label: 'Vidéos par mois', options: ['4', '8'] },
      { label: 'Stratégie', valeur: 'Raphaël et Benjamin' },
      { label: 'Montage', valeur: 'Nos monteurs' },
    ],
  },
];
