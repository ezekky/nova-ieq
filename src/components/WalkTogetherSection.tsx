// src/components/WalkTogetherSection.tsx
import React from 'react';
import { CHURCH_INFO } from '../data/churchData';
import { ArrowRightIcon, WhatsAppIcon } from './Icons';
import { useSpotlightPointer } from '../hooks/useMotion';

interface WalkTogetherSectionProps {
  onOpenVisit: () => void;
}

export function WalkTogetherSection({ onOpenVisit }: WalkTogetherSectionProps) {
  const onPointerMove = useSpotlightPointer();
  const { walkTogether, welcomeManifesto } = CHURCH_INFO.institutional;

  return (
    <section
      id="caminhar-junto"
      className="walk-section"
      aria-labelledby="walk-heading"
    >
      <div className="container">
        <div className="walk-section__layout">
          {/* Left Column: Verbatim "Um lugar para caminhar junto" from live site */}
          <div className="walk-copy" data-reveal="left">
            <div className="eyebrow">
              <span className="eyebrow__text">COMUNHÃO & DISCIPULADO</span>
              <span className="eyebrow__line" aria-hidden="true" />
            </div>

            <h2 id="walk-heading" className="walk-copy__title">
              {walkTogether.title}.
            </h2>

            <p className="walk-copy__lead">{walkTogether.subtitle}</p>

            <p className="walk-copy__body">{walkTogether.description}</p>

            <blockquote className="walk-manifesto">
              <p>{welcomeManifesto}</p>
            </blockquote>

            <div className="walk-copy__actions">
              <button
                type="button"
                className="btn btn--charcoal btn--lg"
                onClick={onOpenVisit}
              >
                <span>Quero caminhar com vocês</span>
                <ArrowRightIcon size={16} className="btn__icon-arrow" />
              </button>

              <a
                href={CHURCH_INFO.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark btn--lg"
              >
                <WhatsAppIcon size={17} />
                <span>Falar com a igreja</span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Emblem Seal & 3-Step Journey Timeline */}
          <div className="walk-journey" data-reveal="right" style={{ '--reveal-delay': '90ms' } as React.CSSProperties}>
            <div className="walk-emblem-banner">
              <div className="walk-emblem-banner__seal">
                <img
                  src="/images/logo-emblema.webp"
                  alt="Emblema oficial da Igreja do Evangelho Quadrangular Campo Largo"
                  width={76}
                  height={76}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="walk-emblem-banner__text">
                <strong>Igreja de Portas e Braços Abertos</strong>
                <span>{CHURCH_INFO.address.fullDisplay}</span>
              </div>
            </div>

            <div className="walk-steps" role="list">
              {walkTogether.steps.map((step, idx) => {
                const delays = [60, 130, 185];
                return (
                  <div
                    key={step.number}
                    role="listitem"
                    className="walk-step-card"
                    data-reveal="up"
                    onPointerMove={onPointerMove}
                    style={{ '--reveal-delay': `${delays[idx] ?? 0}ms` } as React.CSSProperties}
                  >
                    <span className="spotlight-orb spotlight-orb--warm" aria-hidden="true" />
                    <span className="walk-step-card__num">{step.number}</span>
                    <div className="walk-step-card__content">
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
