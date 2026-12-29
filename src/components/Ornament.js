import React from 'react';

// Filet laiton de 56px avec un losange de 6px au centre, affiché sous les
// titres centrés (voir tokens.css: .ornement).
export default function Ornament() {
  return (
    <div className="ornement" aria-hidden="true">
      <span className="ornement-line" />
      <span className="ornement-diamond" />
      <span className="ornement-line" />
    </div>
  );
}
