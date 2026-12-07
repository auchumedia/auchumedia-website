import React, { useState } from 'react';
import { faq } from '../data/faq';

function FaqJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function FaqItem({ item, index, isOpen, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  return (
    <div className="faq-item">
      <button
        type="button"
        id={buttonId}
        className="faq-question"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => onToggle(index)}
      >
        <span className="faq-question-text">{item.q}</span>
        <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      <div className={`faq-panel-wrap ${isOpen ? 'is-open' : ''}`}>
        <div
          id={panelId}
          className="faq-panel-inner"
          role="region"
          aria-labelledby={buttonId}
        >
          <p className="faq-answer">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex((cur) => (cur === i ? null : i));

  return (
    <section id="faq" className="section-pad faq-section" style={{ scrollMarginTop: '90px' }}>
      <FaqJsonLd />
      <div className="faq-inner">
        <div className="faq-label">FAQ</div>
        <h2 className="faq-title">
          <span className="faq-title-white">Questions </span>
          <span className="faq-title-blue">fréquentes</span>
        </h2>

        <div className="faq-accordion">
          {faq.map((item, i) => (
            <FaqItem key={item.q} item={item} index={i} isOpen={openIndex === i} onToggle={toggle} />
          ))}
        </div>
      </div>

      <style>{`
        .faq-section {
          position: relative;
          background: #0a0a0a;
          /* Bottom padding is larger than the top by exactly the label's own
             height + margin (measured ~30px), so the space below the last
             accordion item matches the space above the title — not just
             above the label — per spec. */
          padding: 110px 60px 140px;
        }
        .faq-inner {
          position: relative;
          z-index: 2;
          max-width: 860px;
          margin: 0 auto;
          text-align: center;
        }
        .faq-label {
          font-family: 'DM Sans';
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #8fb4ff;
          margin-bottom: 14px;
        }
        .faq-title {
          font-family: 'Bebas Neue';
          font-size: clamp(36px, 5.5vw, 64px);
          line-height: 1.05;
          text-transform: uppercase;
          margin: 0 0 48px;
        }
        .faq-title-white { color: #fff; }
        .faq-title-blue { color: #6fa0ff; }

        .faq-accordion {
          text-align: left;
        }
        .faq-item {
          border-bottom: 1px solid rgba(255,255,255,0.12);
        }
        .faq-item:first-child {
          border-top: 1px solid rgba(255,255,255,0.12);
        }
        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 24px 0;
          text-align: left;
        }
        .faq-question-text {
          font-family: 'DM Sans';
          font-weight: 700;
          font-size: 16px;
          color: #fff;
        }
        .faq-icon {
          flex-shrink: 0;
          font-family: 'DM Sans';
          font-size: 20px;
          font-weight: 400;
          color: #6fa0ff;
          width: 24px;
          text-align: center;
        }
        .faq-panel-wrap {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.35s ease;
        }
        .faq-panel-wrap.is-open {
          grid-template-rows: 1fr;
        }
        .faq-panel-inner {
          overflow: hidden;
          min-height: 0;
        }
        .faq-answer {
          font-family: 'DM Sans';
          font-size: 14.5px;
          line-height: 1.7;
          color: rgba(255,255,255,0.65);
          margin: 0;
          padding-bottom: 24px;
          max-width: 760px;
        }

        @media (max-width: 900px) {
          .faq-section { padding: 64px 20px 94px; }
          .faq-question-text { font-size: 14.5px; }
        }
      `}</style>
    </section>
  );
}
