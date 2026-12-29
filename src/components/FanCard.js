import React from 'react';

// `views` est formatée en amont (showcase.js) comme "+150K vues" : on sépare
// le nombre du mot "vues" pour les styler différemment (chiffre en gros,
// "VUES" en petites capitales).
function splitViews(views) {
  const parts = views.trim().split(' ');
  const suffix = parts.pop();
  return { number: parts.join(' '), suffix: suffix.toUpperCase() };
}

export default function FanCard({ item }) {
  const views = item.views ? splitViews(item.views) : null;
  return (
    <div
      className="fan-card"
      style={item.img ? {
        backgroundImage: `url(${item.img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 35%',
        backgroundRepeat: 'no-repeat',
      } : {
        background: item.gradient || 'linear-gradient(135deg, var(--principal), var(--sombre-profond))',
      }}
    >
      {!item.img && <span className="fan-card-placeholder-name">{item.name}</span>}
      <div className="fan-card-overlay" />
      <div className="fan-card-text">
        <div className="fan-card-name">{item.name}</div>
        {views && (
          <>
            <div className="fan-card-views">
              <span className="fan-card-views-number">{views.number}</span>
              <span className="fan-card-views-suffix">{views.suffix}</span>
            </div>
            {item.videos && <div className="fan-card-videos">{item.videos}</div>}
          </>
        )}
      </div>
    </div>
  );
}
