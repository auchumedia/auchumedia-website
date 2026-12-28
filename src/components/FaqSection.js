import React, { useState } from 'react';
import { faq } from '../data/faq';
import useReveal from '../hooks/useReveal';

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
    <div className="faq-item carte">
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
  const [ref, isIn] = useReveal(0.1);

  const toggle = (i) => setOpenIndex((cur) => (cur === i ? null : i));

  return (
    <section id="faq" className="section-pad faq-section">
      <FaqJsonLd />
      <div ref={ref} className={`faq-inner reveal ${isIn ? 'is-in' : ''}`}>
        <div className="eyebrow">FAQ</div>
        <h2 className="faq-title">
          <span className="faq-title-dark">Questions </span>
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
          background: var(--gris-pale);
          padding: 96px 60px;
        }
        .faq-inner {
          position: relative;
          max-width: 860px;
          margin: 0 auto;
          text-align: center;
        }
        .faq-inner .eyebrow { margin-bottom: 14px; }
        .faq-title {
          font-family: var(--font-titre);
          font-size: clamp(36px, 4.4vw, 64px);
          line-height: 0.98;
          text-transform: uppercase;
          margin: 12px 0 48px;
        }
        .faq-title-dark { color: var(--encre); }
        .faq-title-blue { color: var(--bleu); }

        .faq-accordion {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .faq-item {
          background: var(--blanc);
          border: 1px solid var(--bordure);
          border-radius: 16px;
          padding: 0 24px;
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
          padding: 22px 0;
          text-align: left;
        }
        .faq-question-text {
          font-family: var(--font-texte);
          font-weight: 700;
          font-size: 16px;
          color: var(--encre);
        }
        .faq-icon {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--gris-pale);
          font-family: var(--font-texte);
          font-size: 18px;
          font-weight: 400;
          color: var(--bleu);
          display: flex;
          align-items: center;
          justify-content: center;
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
          font-family: var(--font-texte);
          font-size: 14.5px;
          line-height: 1.7;
          color: rgba(10,10,10,0.65);
          margin: 0;
          padding-bottom: 22px;
        }

        @media (max-width: 900px) {
          .faq-section { padding: 56px 20px; }
          .faq-question-text { font-size: 14.5px; }
        }
      `}</style>
    </section>
  );
}
