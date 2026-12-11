// src/components/BelongSection.tsx
import React, { useState } from 'react';
import { CHURCH_INFO, FOURSQUARE_SYMBOLS, type SymbolKey } from '../data/churchData';
import {
  CompassIcon,
  FoursquareSymbolIcon,
  HeartIcon,
  QuadrangularWatermark,
  UsersIcon,
} from './Icons';
import { useImageParallax, useSpotlightPointer } from '../hooks/useMotion';

export function BelongSection() {
  const photoParallaxRef = useImageParallax<HTMLImageElement>(0.06, 1.05);
  const onPointerMove = useSpotlightPointer();
  const [selectedSymbol, setSelectedSymbol] = useState<SymbolKey | null>(null);

  const activeSymbolData = FOURSQUARE_SYMBOLS.find((s) => s.key === selectedSymbol) ?? null;

  const pillarIcons = [
    <HeartIcon key="heart" size={22} />,
    <UsersIcon key="users" size={22} />,
    <CompassIcon key="compass" size={22} />,
  ];

  return (
    <section
      id="quem-somos"
      className="belong-section"
      aria-labelledby="belong-heading"
    >
      {/* Preserved anchor alias for #sobre-nos */}
      <span id="sobre-nos" className="anchor-alias" aria-hidden="true" />

      {/* Responsive SVG ClipPath replicating the exact organic stepped-tab silhouette from the prototype */}
      <svg width="0" height="0" className="sr-svg-defs" aria-hidden="true">
        <defs>
          <clipPath id="belong-organic-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.048,0.065 L 0.505,0.065 C 0.535,0.065 0.55,0.0 0.585,0.0 L 0.952,0.0 Q 1.0,0.0 0.992,0.082 L 0.922,0.918 Q 0.912,1.0 0.862,1.0 L 0.048,1.0 Q 0.0,1.0 0.0,0.918 L 0.0,0.148 Q 0.0,0.065 0.048,0.065 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle decorative watermark matching the right side of the prototype */}
      <div className="belong-section__watermark" aria-hidden="true">
        <QuadrangularWatermark />
      </div>

      <div className="container">
        <div className="belong-section__grid">
          {/* Left Column: Organic Clipped Worship Photography */}
          <div className="belong-media" data-reveal="clip">
            <div className="belong-media__frame">
              <img
                ref={photoParallaxRef}
                src="/images/adoracao.webp"
                srcSet="/images/adoracao-960.webp 960w, /images/adoracao.webp 1672w"
                sizes="(max-width: 900px) 92vw, 50vw"
                alt="Pessoas adorando com alegria durante o culto na Igreja Quadrangular Campo Largo"
                className="belong-media__img"
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
              />
              <div className="belong-media__sheen" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column: Editorial Copy & Foursquare Symbols */}
          <div
            className="belong-content"
            data-reveal="right"
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
          >
            <div className="eyebrow">
              <span className="eyebrow__text">QUADRANGULAR CAMPO LARGO</span>
              <span className="eyebrow__line" aria-hidden="true" />
            </div>

            <h2 id="belong-heading" className="belong-content__title">
              Um lugar para
              <br />
              pertencer.
            </h2>

            <p className="belong-content__description">
              Aqui você é acolhido, valorizado e faz parte de uma família que caminha junto com
              você.
            </p>

            {/* Four Foursquare Symbols with Subtle Vertical Dividers */}
            <div
              className="belong-symbols"
              role="group"
              aria-label="Símbolos da Igreja do Evangelho Quadrangular — clique para conhecer o significado"
            >
              {FOURSQUARE_SYMBOLS.map((sym, idx) => {
                const isSelected = selectedSymbol === sym.key;
                return (
                  <React.Fragment key={sym.key}>
                    {idx > 0 && <span className="belong-symbols__divider" aria-hidden="true" />}
                    <button
                      type="button"
                      className={`belong-symbols__btn ${
                        isSelected ? 'belong-symbols__btn--active' : ''
                      }`}
                      style={{ '--symbol-color': sym.color } as React.CSSProperties}
                      aria-pressed={isSelected}
                      aria-label={`${sym.title}: ${sym.meaning}`}
                      title={`${sym.title} — ${sym.meaning}`}
                      onClick={() =>
                        setSelectedSymbol((prev) => (prev === sym.key ? null : sym.key))
                      }
                    >
                      <FoursquareSymbolIcon symbol={sym.key} size={24} />
                    </button>
                  </React.Fragment>
                );
              })}
            </div>

            {/* Interactive Symbol Meaning Card when clicked */}
            {activeSymbolData && (
              <div
                className="belong-symbol-card"
                style={{ '--symbol-color': activeSymbolData.color } as React.CSSProperties}
                role="region"
                aria-live="polite"
              >
                <div className="belong-symbol-card__header">
                  <strong style={{ color: activeSymbolData.color }}>
                    {activeSymbolData.title} — {activeSymbolData.meaning}
                  </strong>
                  <span className="belong-symbol-card__ref">{activeSymbolData.scripture}</span>
                </div>
                <p className="belong-symbol-card__desc">{activeSymbolData.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Full "Sobre Nós — Nossa Essência" Editorial Block from quadrangularcampolargo.com.br */}
        <div className="about-showcase" data-reveal="up">
          <div className="about-showcase__intro">
            <div className="eyebrow">
              <span className="eyebrow__text">SOBRE NÓS</span>
              <span className="eyebrow__line" aria-hidden="true" />
            </div>
            <h3 className="about-showcase__heading">
              Comunhão cristã que edifica vidas e famílias em Campo Largo.
            </h3>
            <p className="about-showcase__lead">{CHURCH_INFO.institutional.aboutLead}</p>
          </div>

          <div className="about-pillars-grid" role="list">
            {CHURCH_INFO.institutional.pillars.map((pillar, idx) => {
              const delays = [0, 75, 135];
              return (
                <article
                  key={pillar.title}
                  role="listitem"
                  className="about-pillar-card"
                  data-reveal="up"
                  onPointerMove={onPointerMove}
                  style={{ '--reveal-delay': `${delays[idx] ?? 0}ms` } as React.CSSProperties}
                >
                  <span className="spotlight-orb spotlight-orb--warm" aria-hidden="true" />
                  <div className="about-pillar-card__top">
                    <span className="about-pillar-card__icon">{pillarIcons[idx]}</span>
                    <span className="about-pillar-card__badge">{pillar.badge}</span>
                  </div>
                  <h4 className="about-pillar-card__title">{pillar.title}</h4>
                  <p className="about-pillar-card__text">{pillar.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
