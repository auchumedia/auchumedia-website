import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Remet le défilement en haut à chaque changement de route (le routeur ne
// le fait pas lui-même). Les ancres internes à la page d'accueil gèrent
// leur propre défilement séparément (voir useScrollToHashOnMount).
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
