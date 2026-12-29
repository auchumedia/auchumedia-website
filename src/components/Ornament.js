import React from 'react';

// Simple trait laiton de 40px, affiché sous les titres centrés (voir
// tokens.css: .ornement).
export default function Ornament() {
  return (
    <div className="ornement" aria-hidden="true">
      <span className="ornement-line" />
    </div>
  );
}
