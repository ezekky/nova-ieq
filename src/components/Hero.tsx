// src/components/Hero.tsx
import React, { useState } from 'react';
import {
  CHURCH_INFO,
  FOURSQUARE_SYMBOLS,
  type NextServiceStatus,
  type ScheduleItem,
} from '../data/churchData';
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  FoursquareSymbolIcon,
} from './Icons';
import { useImageParallax } from '../hooks/useMotion';

interface HeroProps {
  nextService: NextServiceStatus | null;
  onOpenVisit: () => void;
  onSelectSchedule: (item: ScheduleItem) => void;
}

export function Hero({ nextService, onOpenVisit, onSelectSchedule }: HeroProps) {
  const parallaxRef = useImageParallax<HTMLImageElement>(0.09, 1.05);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [tooltipWarm, setTooltipWarm] = useState(false);

  const handleScrollToSchedule = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('programacao');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', '#programacao');
    }
  };

  const handleSymbolEnter = (key: string) => {
    if (activeTooltip !== null) {
      setTooltipWarm(true);
    }
    setActiveTooltip(key);
  };

  const handleSymbolLeave = () => {
    setActiveTooltip(null);
    window.setTimeout(() => setTooltipWarm(false), 350);
  };

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img
          ref={parallaxRef}
          src="/images/fachada.webp"
          srcSet="/images/fachada-960.webp 960w, /images/fachada.webp 1672w"
          sizes="100vw"
          alt="Fachada iluminada da Igreja Quadrangular Campo Largo ao entardecer"
          className="hero__image"
          width={1672}
          height={941}
          decoding="async"
          {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
        />
        <div className="hero__overlay" />
        <div className="hero__ambient-glow" />
        <div className="hero__light-particles">
          <span className="hero__orb hero__orb--1" />
          <span className="hero__orb hero__orb--2" />
          <span className="hero__orb hero__orb--3" />
        </div>
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          {/* Four Foursquare Symbols with Progressive Entrance & Colored Underlines */}
          <div
            className="hero__symbols"
            role="list"
            aria-label="Os quatro símbolos do Evangelho Quadrangular"
            onMouseLeave={handleSymbolLeave}
          >
            {FOURSQUARE_SYMBOLS.map((sym, index) => {
              const isTooltipOpen = activeTooltip === sym.key;
              return (
                <div
                  key={sym.key}
                  role="listitem"
                  className="hero__symbol-item"
                  style={
                    {
                      '--symbol-color': sym.color,
                      '--stagger-delay': `${index * 55}ms`,
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    className="hero__symbol-btn"
                    aria-label={`${sym.title}: ${sym.meaning}`}
                    onMouseEnter={() => handleSymbolEnter(sym.key)}
                    onFocus={() => handleSymbolEnter(sym.key)}
                    onBlur={handleSymbolLeave}
                    onClick={() =>
                      setActiveTooltip((prev) => (prev === sym.key ? null : sym.key))
                    }
                  >
                    <FoursquareSymbolIcon symbol={sym.key} size={23} />
                    <span className="hero__symbol-bar" aria-hidden="true" />
                  </button>

                  <div
                    className={`symbol-tooltip ${isTooltipOpen ? 'symbol-tooltip--open' : ''} ${
                      tooltipWarm ? 'symbol-tooltip--instant' : ''
                    }`}
                    role="tooltip"
                  >
                    <strong className="symbol-tooltip__title" style={{ color: sym.color }}>
                      {sym.title} • {sym.pillar}
                    </strong>
                    <span className="symbol-tooltip__meaning">{sym.meaning}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <h1 id="hero-heading" className="hero__title">
            Mais que uma
            <br />
            igreja, uma
            <br />
            família para você.
          </h1>

          {/* Verbatim mission text from quadrangularcampolargo.com.br */}
          <p className="hero__subtitle">{CHURCH_INFO.heroSubtitle}</p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--gold btn--lg btn--shimmer"
              onClick={onOpenVisit}
            >
              <span>Quero conhecer a igreja</span>
              <ArrowRightIcon size={17} className="btn__icon-arrow" />
            </button>

            <a
              href="#programacao"
              className="btn btn--hero-outline btn--lg"
              onClick={handleScrollToSchedule}
            >
              <CalendarIcon size={17} />
              <span>Ver programações</span>
            </a>
          </div>

          {/* Live Next Worship Service Smart Pill */}
          <div className="hero__live-bar">
            <a
              href="#programacao"
              className="hero-next-pill"
              onClick={(event) => {
                if (!nextService || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onSelectSchedule(nextService.item);
              }}
            >
              <span className="hero-next-pill__pulse" aria-hidden="true" />
              <ClockIcon size={14} />
              <span>{nextService?.displayLabel ?? 'Horários dos cultos'}</span>
              <ArrowRightIcon size={13} className="hero-next-pill__arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
