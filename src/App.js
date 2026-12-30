import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PlanifierAppel from './pages/PlanifierAppel';
import EtudesDeCas from './pages/EtudesDeCas';
import EtudeDeCasDetail from './pages/EtudeDeCasDetail';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planifier-un-appel" element={<PlanifierAppel />} />
        <Route path="/etudes-de-cas" element={<EtudesDeCas />} />
        <Route path="/etudes-de-cas/:slug" element={<EtudeDeCasDetail />} />
      </Routes>
    </>
  );
}

export default App;
