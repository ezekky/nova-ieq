// src/components/FirstVisitBanner.tsx
import React, { useState } from 'react';
import { CHURCH_INFO, FIRST_VISIT_FAQ, WEEKLY_SCHEDULE } from '../data/churchData';
import { ArrowRightIcon, ChevronDownIcon, MapPinIcon } from './Icons';
import { useImageParallax } from '../hooks/useMotion';

interface FirstVisitBannerProps {
  onOpenVisit: () => void;
}

const sundayService = WEEKLY_SCHEDULE.find((service) => service.dayOfWeekIndex === 0);

export function FirstVisitBanner({ onOpenVisit }: FirstVisitBannerProps) {
  const bannerParallaxRef = useImageParallax<HTMLImageElement>(0.06, 1.05);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="visita"
      className="first-visit-section"
      aria-labelledby="first-visit-heading"
    >
      <div className="container">
        <div className="first-visit-banner" data-reveal="scale">
          <div className="first-visit-banner__media" aria-hidden="true">
            <img
              ref={bannerParallaxRef}
              src="/images/visitante.webp"
              srcSet="/images/visitante-960.webp 960w, /images/visitante.webp 1672w"
              sizes="(max-width: 1280px) 94vw, 1200px"
              alt="Visitante chegando diante da fachada da Igreja Quadrangular Campo Largo"
              className="first-visit-banner__img"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
            />
            <div className="first-visit-banner__overlay" />
          </div>

          <div className="first-visit-banner__content">
            <h2 id="first-visit-heading" className="first-visit-banner__title">
              Visite a Igreja Quadrangular em Campo Largo
            </h2>
            <p className="first-visit-banner__desc">
              Estamos na {CHURCH_INFO.address.fullDisplay}, CEP {CHURCH_INFO.address.postalCode}.{' '}
              {sundayService && <>Os cultos de domingo são às {sundayService.time}. </>}
              Confira os <a href="#programacao">horários dos cultos durante a semana</a>.
            </p>
            <div className="first-visit-banner__actions">
              <button
                type="button"
                className="btn btn--gold btn--shimmer"
                onClick={onOpenVisit}
              >
                <span>Planeje sua visita</span>
                <ArrowRightIcon size={16} className="btn__icon-arrow" />
              </button>
              <a
                href={CHURCH_INFO.maps.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--hero-outline"
              >
                <MapPinIcon size={16} />
                Como chegar
              </a>
            </div>
          </div>
        </div>

        {/* Interactive First-Time Visitor FAQ Grid */}
        <div className="visitor-faq-block" data-reveal="up">
          <div className="visitor-faq-block__header">
            <span className="visitor-faq-block__eyebrow">SAIBA O QUE ESPERAR</span>
            <h3 className="visitor-faq-block__title">Dúvidas frequentes de quem nos visita</h3>
          </div>

          <div className="visitor-faq-grid">
            {FIRST_VISIT_FAQ.map((item, idx) => {
              const isOpen = openIndex === idx;
              const delays = [0, 60, 110, 150];
              return (
                <div
                  key={item.question}
                  className={`visitor-faq-card ${isOpen ? 'visitor-faq-card--open' : ''}`}
                  data-reveal="up"
                  style={{ '--reveal-delay': `${delays[idx] ?? 0}ms` } as React.CSSProperties}
                >
                  <button
                    type="button"
                    className="visitor-faq-card__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  >
                    <span>{item.question}</span>
                    <ChevronDownIcon size={18} className="visitor-faq-card__chevron" />
                  </button>
                  <div className="visitor-faq-card__body" hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
