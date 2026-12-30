import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import PlanifierAppel from './pages/PlanifierAppel';
import EtudesDeCas from './pages/EtudesDeCas';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planifier-un-appel" element={<PlanifierAppel />} />
        <Route path="/etudes-de-cas" element={<EtudesDeCas />} />
        {/* Pas de page détail pour l'instant : tout slug redirige vers la liste. */}
        <Route path="/etudes-de-cas/:slug" element={<Navigate to="/etudes-de-cas" replace />} />
      </Routes>
    </>
  );
}

export default App;
