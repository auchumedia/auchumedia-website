import React, { useEffect, useRef, useState } from 'react';
import { testimonials, googleNote } from '../data/testimonials';
import useReveal from '../hooks/useReveal';

const SPEED_PX_PER_MS = 40 / 1000; // ~40px/s
const RESUME_DELAY_MS = 2500;
const MIN_WIDTH_MULTIPLE = 3;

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
    <svg className="avm-google-g" width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.6H24v9h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.6z" />
      <path fill="#34A853" d="M24 46c6 0 10.9-2 14.6-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.5 2.1-5.8 0-10.6-3.9-12.4-9.1H4.3v5.7C8 41.5 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.6 28.2c-.5-1.3-.7-2.7-.7-4.2s.3-2.9.7-4.2v-5.7H4.3C2.8 17 2 20.4 2 24s.8 7 2.3 9.9l7.3-5.7z" />
      <path fill="#EA4335" d="M24 10.7c3.3 0 6.2 1.1 8.5 3.3l6.3-6.3C34.9 4.1 30 2 24 2 15.4 2 8 6.5 4.3 14.1l7.3 5.7c1.8-5.2 6.6-9.1 12.4-9.1z" />
    </svg>
  );
}

function TestimonialCard({ t, hidden, innerRef }) {
  const isGoogle = t.source === 'google';
  return (
    <article ref={innerRef} className="avm-card" aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : 0}>
      {isGoogle && (
        <div className="avm-google-badge">
          <GoogleG />
          <span className="avm-google-stars" aria-hidden="true">★★★★★</span>
        </div>
      )}
      <span className="avm-quote-mark" aria-hidden="true">“</span>
      <p className="avm-texte">{t.texte}</p>
      <div className="avm-footer">
        <span className="avm-avatar" aria-hidden="true">{initials(t.nom)}</span>
        <div>
          <div className="avm-nom">{t.nom}</div>
          <div className="avm-role">{t.titre}</div>
        </div>
      </div>
    </article>
  );
}

export default function AvisMarquee() {
  const [headerRef, headerIn] = useReveal(0.2);
  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const group0Ref = useRef(null);
  const group1Ref = useRef(null);
  const [copies, setCopies] = useState(3);

  const stateRef = useRef({
    offset: 0,
    period: 0,
    lastTime: 0,
    running: false,
    visible: false,
    interacting: false,
    resumeAt: 0,
    dragging: false,
    dragPointerId: null,
    dragStartX: 0,
    dragStartOffset: 0,
    reduced: false,
  });

  useEffect(() => {
    stateRef.current.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track || testimonials.length === 0) return undefined;
    const st = stateRef.current;

    const measure = () => {
      const g0 = group0Ref.current;
      const g1 = group1Ref.current;
      if (!g0 || !g1) return;
      const period = g1.offsetLeft - g0.offsetLeft;
      if (period <= 0) return;
      st.period = period;
      const needed = Math.max(3, Math.ceil((outer.clientWidth * MIN_WIDTH_MULTIPLE) / period) + 1);
      setCopies((c) => (c === needed ? c : needed));
      if (st.offset <= -period) st.offset = ((st.offset % period) + period) % period - period;
    };

    const raf1 = requestAnimationFrame(measure);
    const onResize = () => measure();
    window.addEventListener('resize', onResize);

    const tick = (now) => {
      if (!st.visible || document.hidden) { st.running = false; return; }
      const dt = st.lastTime ? Math.min(now - st.lastTime, 100) : 0;
      st.lastTime = now;
      const shouldAdvance = !st.reduced && !st.interacting && now >= st.resumeAt && st.period > 0;
      if (shouldAdvance) {
        st.offset -= SPEED_PX_PER_MS * dt;
        if (st.offset <= -st.period) st.offset += st.period;
        track.style.transform = `translateX(${st.offset}px)`;
      }
      requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (st.running || !st.visible || document.hidden) return;
      st.running = true;
      st.lastTime = 0;
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      st.visible = entry.isIntersecting;
      if (entry.isIntersecting) ensureRunning();
    }, { threshold: 0 });
    io.observe(outer);

    const onVisibilityChange = () => { if (!document.hidden) ensureRunning(); };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const wrapOffset = (val) => {
      if (st.period <= 0) return val;
      let v = val;
      while (v <= -st.period) v += st.period;
      while (v > 0) v -= st.period;
      return v;
    };

    const onPointerDown = (e) => {
      st.interacting = true;
      st.dragging = true;
      st.dragPointerId = e.pointerId;
      st.dragStartX = e.clientX;
      st.dragStartOffset = st.offset;
      outer.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e) => {
      if (!st.dragging || e.pointerId !== st.dragPointerId) return;
      const dx = e.clientX - st.dragStartX;
      st.offset = wrapOffset(st.dragStartOffset + dx);
      track.style.transform = `translateX(${st.offset}px)`;
    };
    const endDrag = () => {
      if (!st.dragging) return;
      st.dragging = false;
      st.interacting = false;
      st.resumeAt = performance.now() + RESUME_DELAY_MS;
    };
    outer.addEventListener('pointerdown', onPointerDown);
    outer.addEventListener('pointermove', onPointerMove);
    outer.addEventListener('pointerup', endDrag);
    outer.addEventListener('pointercancel', endDrag);

    const onMouseEnter = () => { st.interacting = true; };
    const onMouseLeave = () => {
      if (st.dragging) return;
      st.interacting = false;
      st.resumeAt = performance.now() + RESUME_DELAY_MS;
    };
    outer.addEventListener('mouseenter', onMouseEnter);
    outer.addEventListener('mouseleave', onMouseLeave);

    const onFocusIn = () => { st.interacting = true; };
    const onFocusOut = (e) => {
      if (!outer.contains(e.relatedTarget)) {
        st.interacting = false;
        st.resumeAt = performance.now() + RESUME_DELAY_MS;
      }
    };
    outer.addEventListener('focusin', onFocusIn);
    outer.addEventListener('focusout', onFocusOut);

    return () => {
      cancelAnimationFrame(raf1);
      window.removeEventListener('resize', onResize);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      outer.removeEventListener('pointerdown', onPointerDown);
      outer.removeEventListener('pointermove', onPointerMove);
      outer.removeEventListener('pointerup', endDrag);
      outer.removeEventListener('pointercancel', endDrag);
      outer.removeEventListener('mouseenter', onMouseEnter);
      outer.removeEventListener('mouseleave', onMouseLeave);
      outer.removeEventListener('focusin', onFocusIn);
      outer.removeEventListener('focusout', onFocusOut);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const groups = Array.from({ length: copies });

  return (
    <div id="avis" className="avm-wrap">
      <div ref={headerRef} className={`avm-header reveal ${headerIn ? 'is-in' : ''}`}>
        <div className="eyebrow">Avis</div>
        <h2 className="avm-title">
          <span className="avm-title-dark">Ce que nos clients </span>
          <span className="avm-title-blue">disent.</span>
        </h2>
        {HAS_GOOGLE_REVIEWS && googleNote.note && googleNote.avis && (
          <div className="avm-google-summary">
            {String(googleNote.note).replace('.', ',')} · {googleNote.avis} avis Google
          </div>
        )}
      </div>

      <div ref={outerRef} className="avm-outer">
        <div ref={trackRef} className="avm-track">
          {groups.map((_, g) => (
            <div
              key={g}
              ref={g === 0 ? group0Ref : g === 1 ? group1Ref : undefined}
              className="avm-group"
            >
              {testimonials.map((t) => (
                <TestimonialCard key={`${g}-${t.id}`} t={t} hidden={g !== 0} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .avm-wrap {
          margin-top: 96px;
          scroll-margin-top: 80px;
        }
        .avm-header {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 40px;
        }
        .avm-title {
          margin: 12px 0 0;
          font-family: var(--font-titre);
          letter-spacing: 0.01em;
          font-size: clamp(32px, 3.6vw, 48px);
          line-height: 0.98;
          text-transform: uppercase;
        }
        .avm-title-dark { color: var(--encre); }
        .avm-title-blue { color: var(--principal); }
        .avm-google-summary {
          margin-top: 14px;
          font-family: var(--font-texte);
          font-size: 14px;
          font-weight: 700;
          color: var(--encre-texte);
        }

        .avm-outer {
          overflow: hidden;
          touch-action: pan-y;
          cursor: grab;
          user-select: none;
          -webkit-user-select: none;
        }
        .avm-track {
          display: flex;
          will-change: transform;
        }
        .avm-group {
          display: flex;
          gap: 24px;
          padding-right: 24px;
          flex-shrink: 0;
        }

        .avm-card {
          flex: 0 0 380px;
          width: 380px;
          background: var(--creme-carte);
          border: 1px solid rgba(var(--accent-texte-rgb), 0.35);
          border-radius: var(--radius-carte);
          padding: 28px;
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .avm-google-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }
        .avm-google-stars {
          color: #f5b301;
          font-size: 13px;
          letter-spacing: 2px;
        }
        .avm-quote-mark {
          display: block;
          font-family: var(--font-titre);
          font-size: 26px;
          line-height: 1;
          color: rgba(var(--accent-rgb), 0.6);
          margin-bottom: 4px;
        }
        .avm-texte {
          font-family: var(--font-texte);
          font-weight: 500;
          font-size: 17px;
          color: var(--encre);
          line-height: 1.6;
          margin: 0 0 20px;
          flex: 1;
        }
        .avm-footer {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: auto;
        }
        .avm-avatar {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--principal);
          color: var(--creme);
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .avm-nom { font-family: var(--font-texte); font-weight: 700; color: var(--encre); font-size: 13px; }
        .avm-role { font-family: var(--font-texte); color: var(--accent-texte); font-size: 12px; margin-top: 2px; }

        @media (max-width: 768px) {
          .avm-wrap { margin-top: 64px; }
          .avm-card { flex: 0 0 300px; width: 300px; padding: 24px; }
        }
      `}</style>
    </div>
  );
}
