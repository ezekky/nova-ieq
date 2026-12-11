// src/components/FoursquareFaithSection.tsx
import React, { useState } from 'react';
import {
  CHURCH_INFO,
  FOURSQUARE_SYMBOLS,
  MARQUEE_ITEMS,
  type SymbolKey,
} from '../data/churchData';
import { FoursquareSymbolIcon, QuadrangularWatermark, SparkStarIcon } from './Icons';
import { useSpotlightPointer } from '../hooks/useMotion';

export function FoursquareFaithSection() {
  const onPointerMove = useSpotlightPointer();
  const [activeKey, setActiveKey] = useState<SymbolKey>('cross');

  return (
    <section
      id="nossa-fe"
      className="faith-section"
      aria-labelledby="faith-heading"
    >
      {/* Continuous Editorial Marquee Ribbon */}
      <div className="faith-marquee" aria-hidden="true">
        <div className="faith-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} className="faith-marquee__group">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item.text}`} className="faith-marquee__item">
                  <SparkStarIcon size={12} style={{ color: item.color }} />
                  <span>{item.text}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="faith-section__ambient" aria-hidden="true" />
      <div className="faith-section__watermark" aria-hidden="true">
        <QuadrangularWatermark />
      </div>

      <div className="container faith-section__inner">
        <div className="faith-header" data-reveal="up">
          <div className="eyebrow eyebrow--light">
            <span className="eyebrow__text">IDENTIDADE & DOUTRINA</span>
            <span className="eyebrow__line" aria-hidden="true" />
          </div>

          <h2 id="faith-heading" className="faith-header__title">
            O Evangelho Quadrangular
          </h2>

          <p className="faith-header__subtitle">
            Os quatro símbolos da Igreja do Evangelho Quadrangular representam a salvação, o
            batismo no Espírito Santo, a cura divina e a segunda vinda de Jesus Cristo.
          </p>
          <p className="faith-header__subtitle">
            Na tradição da igreja, os símbolos da bandeira se relacionam com os quatro Evangelhos
            e com os rostos de homem, leão, boi e águia da visão de Ezequiel. O formato quadrado
            expressa a plenitude da mensagem do evangelho.{' '}
            <a
              href="https://quadrangular.org/a-quadrangular/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Conheça a história e a doutrina da Quadrangular
            </a>.
          </p>

          <p className="faith-header__verse">{CHURCH_INFO.mottoVerse}</p>
        </div>

        <div className="faith-grid" role="list">
          {FOURSQUARE_SYMBOLS.map((sym, idx) => {
            const delays = [0, 70, 125, 170];
            const isActive = activeKey === sym.key;
            return (
              <article
                key={sym.key}
                role="listitem"
                className={`faith-card ${isActive ? 'faith-card--active' : ''}`}
                data-reveal="up"
                onPointerMove={onPointerMove}
                onMouseEnter={() => setActiveKey(sym.key)}
                onClick={() => setActiveKey(sym.key)}
                style={
                  {
                    '--pillar-color': sym.color,
                    '--reveal-delay': `${delays[idx] ?? 0}ms`,
                  } as React.CSSProperties
                }
              >
                <span className="spotlight-orb" aria-hidden="true" />
                <span className="faith-card__top-bar" aria-hidden="true" />

                <div className="faith-card__icon-ring">
                  <FoursquareSymbolIcon symbol={sym.key} size={28} />
                </div>

                <span className="faith-card__gospel">{sym.gospelFace}</span>

                <h3 className="faith-card__pillar">{sym.pillar}</h3>
                <p className="faith-card__meaning">{sym.title} — {sym.meaning}</p>

                <p className="faith-card__desc">{sym.description}</p>

                <blockquote className="faith-card__quote">
                  <p>{sym.verseQuote}</p>
                  <footer>{sym.scripture}</footer>
                </blockquote>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
