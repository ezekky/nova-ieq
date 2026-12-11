// src/components/PrayerSection.tsx
import React, { useState } from 'react';
import { ArrowRightIcon, PrayingHandsIcon } from './Icons';

interface PrayerSectionProps {
  onOpenPrayer: (prefillName?: string) => void;
}

export function PrayerSection({ onOpenPrayer }: PrayerSectionProps) {
  const [quickName, setQuickName] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenPrayer(quickName.trim() || undefined);
    setQuickName('');
  };

  return (
    <section
      id="oracao"
      className="prayer-section"
      aria-labelledby="prayer-heading"
    >
      <div className="container">
        <div className="prayer-banner" data-reveal="up">
          <div className="prayer-banner__media" aria-hidden="true">
            <img
              src="/images/oracao.webp"
              srcSet="/images/oracao-960.webp 960w, /images/oracao.webp 1672w"
              sizes="(max-width: 768px) 92vw, 340px"
              alt="Mãos unidas em momento de oração"
              className="prayer-banner__img"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
            />
          </div>

          <span className="prayer-banner__divider" aria-hidden="true" />

          <div className="prayer-banner__copy">
            <h2 id="prayer-heading" className="prayer-banner__title">
              Pedido de Oração
            </h2>
            <p className="prayer-banner__desc">
              Conte conosco em oração. Envie seu pedido e estaremos orando por você.
            </p>

            {/* Quick inline prayer prompt preserved from quadrangularcampolargo.com.br */}
            <form className="prayer-quick-bar" onSubmit={handleQuickSubmit}>
              <label htmlFor="quick-prayer-name" className="sr-only">
                Deixe-nos orarmos pela sua vida — digite seu nome
              </label>
              <input
                id="quick-prayer-name"
                type="text"
                maxLength={70}
                placeholder="Deixe-nos orar por você: digite seu nome..."
                value={quickName}
                onChange={(e) => setQuickName(e.target.value)}
              />
              <button type="submit" className="prayer-quick-bar__btn">
                Continuar
              </button>
            </form>
          </div>

          <div className="prayer-banner__cta">
            <button
              type="button"
              className="btn btn--charcoal"
              onClick={() => onOpenPrayer(quickName.trim() || undefined)}
            >
              <PrayingHandsIcon size={18} />
              <span>Enviar pedido de oração</span>
              <ArrowRightIcon size={16} className="btn__icon-arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
