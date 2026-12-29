import React, { useEffect, useRef, useState } from 'react';
import { testimonials, googleNote } from '../data/testimonials';
import useReveal from '../hooks/useReveal';

const FLICK_THRESHOLD = 0.35; // px/ms
const HAS_GOOGLE_REVIEWS = testimonials.some((t) => t.source === 'google');

function initials(nom) {
  return nom
    .split(' ')
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function GoogleG() {
  return (
    <svg className="testi-google-g" width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.6H24v9h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.6z" />
      <path fill="#34A853" d="M24 46c6 0 10.9-2 14.6-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.5 2.1-5.8 0-10.6-3.9-12.4-9.1H4.3v5.7C8 41.5 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.6 28.2c-.5-1.3-.7-2.7-.7-4.2s.3-2.9.7-4.2v-5.7H4.3C2.8 17 2 20.4 2 24s.8 7 2.3 9.9l7.3-5.7z" />
      <path fill="#EA4335" d="M24 10.7c3.3 0 6.2 1.1 8.5 3.3l6.3-6.3C34.9 4.1 30 2 24 2 15.4 2 8 6.5 4.3 14.1l7.3 5.7c1.8-5.2 6.6-9.1 12.4-9.1z" />
    </svg>
  );
}

function TestimonialCard({ t, index, reveal, reduced, isPlaying, onPlay }) {
  const [revealed, setRevealed] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!reveal) return undefined;
    if (reduced) { setRevealed(true); return undefined; }
    const t1 = setTimeout(() => setRevealed(true), index * 100);
    return () => clearTimeout(t1);
  }, [reveal, reduced, index]);

  useEffect(() => {
    if (!isPlaying && videoRef.current) videoRef.current.pause();
  }, [isPlaying]);

  const hasVideo = Boolean(t.video);
  const isGoogle = t.source === 'google';

  return (
    <article className={`testi-card carte reveal ${revealed ? 'is-in' : ''}`}>
      {hasVideo && (
        <div className="testi-video-wrap">
          {isPlaying ? (
            <video
              ref={videoRef}
              className="testi-video"
              src={t.video}
              poster={t.poster || undefined}
              controls
              autoPlay
              crossOrigin="anonymous"
              preload="none"
            />
          ) : (
            <button
              type="button"
              className="testi-video-poster"
              style={t.poster ? { backgroundImage: `url(${t.poster})` } : undefined}
              onClick={onPlay}
              aria-label={`Voir le témoignage vidéo de ${t.nom}`}
            >
              <span className="testi-play-btn">▶</span>
            </button>
          )}
        </div>
      )}
      {isGoogle && (
        <div className="testi-google-badge">
          <GoogleG />
          <span className="testi-google-stars" aria-hidden="true">★★★★★</span>
        </div>
      )}
      <span className="testi-quote-mark" aria-hidden="true">“</span>
      <p className="testi-texte">{t.texte}</p>
      <div className="testi-footer">
        <span className="testi-avatar" aria-hidden="true">{initials(t.nom)}</span>
        <div>
          <div className="testi-nom">{t.nom}</div>
          <div className="testi-role">{t.titre}</div>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [headerRef, headerIn] = useReveal(0.2);
  const trackRef = useRef(null);
  const dragRef = useRef({
    dragging: false, moved: false, suppressClick: false,
    startX: 0, startScrollLeft: 0, lastX: 0, lastT: 0, velocity: 0,
  });

  const [cardsIn, setCardsIn] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (headerIn) setCardsIn(true);
  }, [headerIn]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const center = el.scrollLeft + el.clientWidth / 2;
        let closest = 0;
        let closestDist = Infinity;
        Array.from(el.children).forEach((child, i) => {
          const childCenter = child.offsetLeft + child.offsetWidth / 2;
          const dist = Math.abs(childCenter - center);
          if (dist < closestDist) { closestDist = dist; closest = i; }
        });
        setActiveIndex(closest);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const nearestIndex = () => {
    const el = trackRef.current;
    if (!el) return 0;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let closestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < closestDist) { closestDist = dist; closest = i; }
    });
    return closest;
  };

  const scrollToIndex = (i) => {
    const el = trackRef.current;
    const clamped = Math.max(0, Math.min(testimonials.length - 1, i));
    const child = el?.children[clamped];
    if (!el || !child) return;
    el.scrollTo({
      left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  // Mouse-only drag. Touch is left entirely to native scroll-snap scrolling.
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = trackRef.current;
    if (!el) return;
    e.preventDefault();
    dragRef.current = {
      dragging: true, moved: false, suppressClick: false,
      startX: e.clientX, startScrollLeft: el.scrollLeft,
      lastX: e.clientX, lastT: performance.now(), velocity: 0,
    };
    el.setPointerCapture?.(e.pointerId);
    el.classList.add('is-dragging', 'no-snap');
  };

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const st = dragRef.current;
    const el = trackRef.current;
    if (!st.dragging || !el) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 5) st.moved = true;
    el.scrollLeft = st.startScrollLeft - dx;
    const now = performance.now();
    const dt = now - st.lastT;
    if (dt > 0) st.velocity = (e.clientX - st.lastX) / dt;
    st.lastX = e.clientX;
    st.lastT = now;
  };

  const endDrag = (e) => {
    if (e && e.pointerType && e.pointerType !== 'mouse') return;
    const st = dragRef.current;
    const el = trackRef.current;
    if (!st.dragging) return;
    st.dragging = false;
    st.suppressClick = st.moved;
    el?.classList.remove('is-dragging', 'no-snap');
    if (!el) return;

    let target = nearestIndex();
    const count = testimonials.length;
    if (Math.abs(st.velocity) > FLICK_THRESHOLD) {
      if (st.velocity < 0 && target < count - 1) target += 1;
      else if (st.velocity > 0 && target > 0) target -= 1;
    }
    scrollToIndex(target);
  };

  const onDragStart = (e) => e.preventDefault();

  const onClickCapture = (e) => {
    if (dragRef.current.suppressClick) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handlePlay = (id) => {
    if (dragRef.current.suppressClick) return;
    setPlayingId(id);
  };

  const atStart = activeIndex <= 0;
  const atEnd = activeIndex >= testimonials.length - 1;

  return (
    <section id="avis" className="section-pad testi-section">
      <div className="testi-inner">
        <div ref={headerRef} className={`testi-header reveal ${headerIn ? 'is-in' : ''}`}>
          <div className="testi-header-text">
            <div className="eyebrow">Avis</div>
            <h2 className="testi-title">
              <span className="testi-title-dark">Ce que nos clients </span>
              <span className="testi-title-blue">disent.</span>
            </h2>
            {HAS_GOOGLE_REVIEWS && googleNote.note && googleNote.avis && (
              <div className="testi-google-summary">
                {String(googleNote.note).replace('.', ',')} · {googleNote.avis} avis Google
              </div>
            )}
          </div>
          <div className="testi-arrows">
            <button type="button" className="testi-arrow" onClick={() => scrollToIndex(activeIndex - 1)} disabled={atStart} aria-label="Témoignage précédent">←</button>
            <button type="button" className="testi-arrow" onClick={() => scrollToIndex(activeIndex + 1)} disabled={atEnd} aria-label="Témoignage suivant">→</button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="testi-track"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
          onDragStart={onDragStart}
          onClickCapture={onClickCapture}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.id}
              t={t}
              index={i}
              reveal={cardsIn}
              reduced={reduced}
              isPlaying={playingId === t.id}
              onPlay={() => handlePlay(t.id)}
            />
          ))}
        </div>
      </div>

      <style>{`
        .testi-section {
          position: relative;
          background: var(--ivoire);
          padding: 96px 60px;
        }
        .testi-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        .testi-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 40px;
        }
        .testi-title {
          margin: 12px 0 0;
          font-family: var(--font-serif);
          font-weight: 600;
          letter-spacing: 0.05em;
          font-size: clamp(36px, 4.4vw, 56px);
          line-height: 1.05;
          text-transform: uppercase;
        }
        .testi-title-dark { color: var(--encre); }
        .testi-title-blue { color: var(--marine); }
        .testi-google-summary {
          margin-top: 14px;
          font-family: var(--font-texte);
          font-size: 14px;
          font-weight: 700;
          color: var(--encre-texte);
        }
        .testi-arrows {
          display: flex;
          gap: 10px;
          flex-shrink: 0;
          padding-bottom: 6px;
        }
        .testi-arrow {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          background: transparent;
          border: 1px solid var(--laiton);
          color: var(--laiton-texte);
          cursor: pointer;
          font-size: 16px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .testi-arrow:hover:not(:disabled) { background: var(--marine); color: var(--ivoire); border-color: var(--marine); }
        .testi-arrow:disabled { opacity: 0.35; cursor: default; }

        .testi-track {
          --card-w: 340px;
          display: flex;
          gap: 20px;
          overflow-x: auto;
          overscroll-behavior-x: contain;
          scroll-snap-type: x mandatory;
          scroll-behavior: auto;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-x pan-y;
          padding: 4px 4px 4px;
          cursor: grab;
          user-select: none;
          -webkit-user-select: none;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .testi-track::-webkit-scrollbar { display: none; }
        .testi-track.is-dragging { cursor: grabbing; }
        .testi-track.no-snap { scroll-snap-type: none; }

        .testi-card {
          flex: 0 0 var(--card-w);
          width: var(--card-w);
          scroll-snap-align: start;
          background: var(--ivoire-carte);
          border: 1px solid rgba(var(--laiton-rgb), 0.35);
          border-radius: var(--rayon-carte);
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .testi-video-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 9 / 16;
          border-radius: var(--rayon-cadre);
          overflow: hidden;
          margin-bottom: 16px;
          background: var(--marine-profond);
        }
        .testi-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .testi-video-poster {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: none;
          padding: 0;
          cursor: pointer;
          background-color: var(--marine-profond);
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .testi-play-btn {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--marine);
          color: var(--ivoire);
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .testi-google-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 14px;
        }
        .testi-google-stars {
          color: #f5b301;
          font-size: 13px;
          letter-spacing: 2px;
        }
        .testi-quote-mark {
          display: block;
          font-family: var(--font-serif);
          font-size: 48px;
          line-height: 1;
          color: var(--laiton);
          margin-bottom: -6px;
        }
        .testi-texte {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 22px;
          color: var(--encre);
          line-height: 1.45;
          margin: 0 0 22px;
          flex: 1;
        }
        .testi-footer {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: auto;
        }
        .testi-avatar {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--marine);
          color: var(--ivoire);
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .testi-nom { font-family: var(--font-texte); font-weight: 600; color: var(--encre); font-size: 13px; }
        .testi-role { font-family: var(--font-texte); color: var(--laiton-texte); font-size: 12px; margin-top: 2px; }

        @media (min-width: 1100px) {
          .testi-track { --card-w: calc((100% - 40px) / 3); }
        }
        @media (min-width: 769px) and (max-width: 1099px) {
          .testi-track { --card-w: 300px; }
        }
        @media (max-width: 900px) {
          .testi-section { padding-left: 20px; padding-right: 20px; }
        }
        @media (max-width: 768px) {
          .testi-section { padding-top: 56px; padding-bottom: 64px; }
          .testi-header { flex-direction: column; align-items: flex-start; gap: 16px; }
          .testi-track { --card-w: 78vw; gap: 14px; }
        }
      `}</style>
    </section>
  );
}
