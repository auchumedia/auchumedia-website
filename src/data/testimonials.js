// TODO: les témoignages ci-dessous sont des exemples de démonstration — à
// remplacer par de vrais avis clients avant de promouvoir le site.
//
// video (optionnel): URL .mp4 (ex. Cloudinary) — si vide, la carte reste texte seulement.
// poster (optionnel): image de vignette 9:16 affichée avant la lecture de la vidéo.
// source (optionnel): 'google' affiche les 5 étoiles et le logo Google dans la
//   carte ; sinon (vide), la carte affiche seulement le nom, la fonction et
//   l'entreprise, sans étoiles.
export const testimonials = [
  {
    id: 'cardinal',
    texte: "AuchuMedia a complètement transformé notre présence sur les réseaux. En 3 mois, on a vu une augmentation significative de nos demandes de soumission.",
    nom: 'Jean-Philippe Tremblay',
    titre: 'Directeur général, Cardinal Asphalte',
    video: '',
    poster: '',
    source: '',
  },
  {
    id: 'norcan',
    texte: "Ce qui nous a le plus impressionné, c'est leur compréhension de notre industrie. Le contenu qu'ils créent résonne vraiment avec notre clientèle.",
    nom: 'Marie-Pier Gagnon',
    titre: 'Directrice marketing, Nor-Can',
    video: '',
    poster: '',
    source: '',
  },
  {
    id: 'remax',
    texte: "On cherchait une équipe qui comprend les réseaux sociaux et le monde immobilier. AuchuMedia dépasse largement nos attentes.",
    nom: 'Steve Maher',
    titre: 'Courtier immobilier, RE/MAX',
    video: '',
    poster: '',
    source: '',
  },
];

// Affichée au-dessus des cartes seulement si au moins un témoignage a
// source: 'google' (aucun pour l'instant). À renseigner avec la vraie note
// et le vrai nombre d'avis une fois le profil Google Business connecté.
export const googleNote = { note: null, avis: null };
