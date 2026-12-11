// src/components/BioPage.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  buildIcsContent,
  CHURCH_INFO,
  getNextServiceStatus,
  WEEKLY_SCHEDULE,
  type ScheduleItem,
} from '../data/churchData';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CopyIcon,
  FacebookIcon,
  GlobeIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PixDiamondIcon,
  PrayingHandsIcon,
  QuadrangularLogo,
  ShareIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from './Icons';
import { useSpotlightPointer } from '../hooks/useMotion';

interface BioPageProps {
  onNavigateHome: () => void;
  onOpenVisit: (serviceTitle?: string) => void;
  onOpenPrayer: () => void;
  onOpenPrivacy: () => void;
  onNotify: (msg: string) => void;
}

function downloadBioIcs(item: ScheduleItem) {
  const ics = buildIcsContent(item, false);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${item.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function BioPage({
  onNavigateHome,
  onOpenVisit,
  onOpenPrayer,
  onOpenPrivacy,
  onNotify,
}: BioPageProps) {
  const onPointerMove = useSpotlightPointer();
  const nextService = useMemo(() => getNextServiceStatus(), []);

  const [scheduleExpanded, setScheduleExpanded] = useState(false);
  const [pixExpanded, setPixExpanded] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Links Oficiais — Igreja Quadrangular Campo Largo';
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Igreja Quadrangular Campo Largo',
          text: 'Mais que uma igreja, uma família para você. Confira nossos horários, localização e contatos:',
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled native share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      onNotify('Link da página copiado para compartilhar!');
    } catch {
      onNotify(shareUrl);
    }
  };

  const handleCopyPix = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(value);
      onNotify(`${label} copiado!`);
      window.setTimeout(() => setCopiedKey(null), 2400);
    } catch {
      onNotify(`${label}: ${value}`);
    }
  };

  return (
    <div className="bio-page">
      {/* Four-color Quadrangular top hairline */}
      <div className="bio-page__rainbow-bar" aria-hidden="true" />

      {/* Atmospheric Twilight Backdrop */}
      <div className="bio-page__backdrop" aria-hidden="true">
        <img
          src="/images/fachada-960.webp"
          alt=""
          className="bio-page__backdrop-img"
          decoding="async"
        />
        <div className="bio-page__backdrop-overlay" />
        <div className="bio-page__ambient-orb" />
      </div>

      <main className="bio-shell" id="main-content">
        {/* Top Utility Row */}
        <div className="bio-topbar">
          <a
            href="/"
            className="bio-topbar__btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
          >
            <GlobeIcon size={15} />
            <span>Site completo</span>
          </a>

          <button
            type="button"
            className="bio-topbar__btn"
            onClick={handleShare}
            aria-label="Compartilhar links da igreja"
          >
            <ShareIcon size={15} />
            <span>Compartilhar</span>
          </button>
        </div>

        {/* Official Profile Identity */}
        <header className="bio-profile">
          <div className="bio-profile__avatar-ring">
            <img
              src="/images/logo-circular-branca.webp"
              alt="Logo circular oficial da Igreja Quadrangular Campo Largo"
              width={160}
              height={160}
              className="bio-profile__avatar"
            />
          </div>

          <img
            src="/images/logo-quatro-simbolos.webp"
            alt="Os quatro símbolos da Igreja do Evangelho Quadrangular"
            width={168}
            height={40}
            className="bio-profile__symbols-strip"
          />

          <h1 className="bio-profile__title">Quadrangular Campo Largo</h1>
          <p className="bio-profile__tagline">{CHURCH_INFO.tagline}</p>

          {/* Live Next Worship Indicator */}
          <button
            type="button"
            className="bio-live-pill"
            onClick={() => setScheduleExpanded(true)}
          >
            <span className="bio-live-pill__dot" aria-hidden="true" />
            <ClockIcon size={14} />
            <span>{nextService.displayLabel}</span>
          </button>
        </header>

        {/* Staggered Action Links Stack */}
        <section className="bio-links" aria-label="Links principais da igreja">
          {/* 1. Primary Gold CTA: Planeje sua Visita */}
          <button
            type="button"
            className="bio-card bio-card--gold btn--shimmer"
            style={{ '--bio-delay': '40ms' } as React.CSSProperties}
            onClick={() => onOpenVisit()}
          >
            <div className="bio-card__icon bio-card__icon--dark">
              <CalendarIcon size={20} />
            </div>
            <div className="bio-card__text">
              <strong>Planeje sua Primeira Visita</strong>
              <span>Saiba o que esperar e avise nossa equipe de recepção</span>
            </div>
            <ArrowRightIcon size={18} className="bio-card__arrow" />
          </button>

          {/* 2. Direct WhatsApp */}
          <a
            href={CHURCH_INFO.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bio-card"
            onPointerMove={onPointerMove}
            style={{ '--bio-delay': '95ms' } as React.CSSProperties}
          >
            <span className="spotlight-orb" aria-hidden="true" />
            <div className="bio-card__icon bio-card__icon--whatsapp">
              <WhatsAppIcon size={20} />
            </div>
            <div className="bio-card__text">
              <strong>Falar no WhatsApp</strong>
              <span>Atendimento e dúvidas • {CHURCH_INFO.contact.phoneDisplay}</span>
            </div>
            <ArrowRightIcon size={18} className="bio-card__arrow" />
          </a>

          {/* 3. Expandable Weekly Schedule */}
          <div
            className={`bio-accordion ${scheduleExpanded ? 'bio-accordion--open' : ''}`}
            onPointerMove={onPointerMove}
            style={{ '--bio-delay': '145ms' } as React.CSSProperties}
          >
            <span className="spotlight-orb" aria-hidden="true" />
            <button
              type="button"
              className="bio-accordion__header"
              aria-expanded={scheduleExpanded}
              onClick={() => setScheduleExpanded((prev) => !prev)}
            >
              <div className="bio-card__icon">
                <ClockIcon size={20} />
              </div>
              <div className="bio-card__text">
                <strong>Horários dos Cultos</strong>
                <span>Domingo (09h30 e 19h), Terça, Quarta e Sábado</span>
              </div>
              <ChevronDownIcon size={19} className="bio-accordion__chevron" />
            </button>

            {scheduleExpanded && (
              <div className="bio-accordion__panel">
                <ul className="bio-schedule-list">
                  {WEEKLY_SCHEDULE.map((item) => (
                    <li
                      key={item.id}
                      className="bio-schedule-row"
                      style={{ '--item-color': item.accentColor } as React.CSSProperties}
                    >
                      <div className="bio-schedule-row__info">
                        <span className="bio-schedule-row__bar" aria-hidden="true" />
                        <div>
                          <strong>
                            {item.day} — {item.title}
                          </strong>
                          <span>às {item.time}</span>
                        </div>
                      </div>
                      <div className="bio-schedule-row__btns">
                        <button
                          type="button"
                          className="bio-mini-btn"
                          onClick={() => {
                            downloadBioIcs(item);
                            onNotify(`Lembrete de ${item.title} salvo!`);
                          }}
                        >
                          Salvar
                        </button>
                        <button
                          type="button"
                          className="bio-mini-btn bio-mini-btn--gold"
                          onClick={() => onOpenVisit(`${item.day} — ${item.title}`)}
                        >
                          Visitar
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 4. Location & Directions (Google Maps + Waze) */}
          <div
            className="bio-location-card"
            onPointerMove={onPointerMove}
            style={{ '--bio-delay': '190ms' } as React.CSSProperties}
          >
            <span className="spotlight-orb" aria-hidden="true" />
            <div className="bio-location-card__top">
              <div className="bio-card__icon">
                <MapPinIcon size={20} />
              </div>
              <div className="bio-card__text">
                <strong>Como Chegar à Igreja</strong>
                <span>{CHURCH_INFO.address.fullDisplay}</span>
              </div>
            </div>
            <div className="bio-location-card__routes">
              <a
                href={CHURCH_INFO.maps.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bio-route-btn"
              >
                <MapPinIcon size={15} />
                <span>Abrir Google Maps</span>
              </a>
              <a
                href={CHURCH_INFO.maps.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bio-route-btn"
              >
                <ArrowRightIcon size={15} />
                <span>Navegar pelo Waze</span>
              </a>
            </div>
          </div>

          {/* 5. Confidential Prayer Request */}
          <button
            type="button"
            className="bio-card"
            onPointerMove={onPointerMove}
            style={{ '--bio-delay': '230ms' } as React.CSSProperties}
            onClick={onOpenPrayer}
          >
            <span className="spotlight-orb" aria-hidden="true" />
            <div className="bio-card__icon">
              <PrayingHandsIcon size={20} />
            </div>
            <div className="bio-card__text">
              <strong>Pedido de Oração</strong>
              <span>Conte conosco em intercessão confidencial (LGPD)</span>
            </div>
            <ArrowRightIcon size={18} className="bio-card__arrow" />
          </button>

          {/* 6. Expandable PIX Offerings & Tithes */}
          <div
            className={`bio-accordion ${pixExpanded ? 'bio-accordion--open' : ''}`}
            onPointerMove={onPointerMove}
            style={{ '--bio-delay': '265ms' } as React.CSSProperties}
          >
            <span className="spotlight-orb" aria-hidden="true" />
            <button
              type="button"
              className="bio-accordion__header"
              aria-expanded={pixExpanded}
              onClick={() => setPixExpanded((prev) => !prev)}
            >
              <div className="bio-card__icon">
                <PixDiamondIcon size={19} />
              </div>
              <div className="bio-card__text">
                <strong>Dízimos e Ofertas via PIX</strong>
                <span>Chaves oficiais da IEQ Campo Largo</span>
              </div>
              <ChevronDownIcon size={19} className="bio-accordion__chevron" />
            </button>

            {pixExpanded && (
              <div className="bio-accordion__panel">
                <div className="bio-pix-list">
                  <div className="bio-pix-item">
                    <div>
                      <span className="bio-pix-item__tag">OFERTAS</span>
                      <code>{CHURCH_INFO.giving.ofertasPix}</code>
                    </div>
                    <button
                      type="button"
                      className="bio-mini-btn bio-mini-btn--gold"
                      onClick={() =>
                        handleCopyPix('Chave PIX de Ofertas', CHURCH_INFO.giving.ofertasPix)
                      }
                    >
                      {copiedKey === CHURCH_INFO.giving.ofertasPix ? (
                        <>
                          <CheckIcon size={13} /> Copiado
                        </>
                      ) : (
                        <>
                          <CopyIcon size={13} /> Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="bio-pix-item">
                    <div>
                      <span className="bio-pix-item__tag">DÍZIMOS</span>
                      <code>{CHURCH_INFO.giving.dizimosPix}</code>
                    </div>
                    <button
                      type="button"
                      className="bio-mini-btn bio-mini-btn--gold"
                      onClick={() =>
                        handleCopyPix('Chave PIX de Dízimos', CHURCH_INFO.giving.dizimosPix)
                      }
                    >
                      {copiedKey === CHURCH_INFO.giving.dizimosPix ? (
                        <>
                          <CheckIcon size={13} /> Copiado
                        </>
                      ) : (
                        <>
                          <CopyIcon size={13} /> Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <p className="bio-pix-cnpj">
                    Titular: {CHURCH_INFO.legalEntity} • CNPJ {CHURCH_INFO.giving.cnpj}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 7. Visit Official Full Website */}
          <a
            href="/"
            className="bio-card"
            onPointerMove={onPointerMove}
            style={{ '--bio-delay': '295ms' } as React.CSSProperties}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
          >
            <span className="spotlight-orb" aria-hidden="true" />
            <div className="bio-card__icon">
              <GlobeIcon size={20} />
            </div>
            <div className="bio-card__text">
              <strong>Acessar Site Oficial Completo</strong>
              <span>Conheça nossa história, visão e o Evangelho Quadrangular</span>
            </div>
            <ArrowRightIcon size={18} className="bio-card__arrow" />
          </a>
        </section>

        {/* Socials & Official Signature Footer */}
        <footer className="bio-footer">
          <div className="bio-socials" aria-label="Redes sociais e e-mail">
            <a
              href={CHURCH_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="bio-socials__btn"
            >
              <InstagramIcon size={19} />
            </a>
            <a
              href={CHURCH_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="bio-socials__btn"
            >
              <FacebookIcon size={19} />
            </a>
            <a
              href={CHURCH_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="bio-socials__btn"
            >
              <YoutubeIcon size={19} />
            </a>
            <a
              href={`mailto:${CHURCH_INFO.contact.email}`}
              aria-label="Enviar E-mail"
              className="bio-socials__btn"
            >
              <MailIcon size={19} />
            </a>
          </div>

          <div className="bio-footer__brand">
            <QuadrangularLogo compact />
          </div>

          <p className="bio-footer__legal">
            CNPJ {CHURCH_INFO.cnpj} •{' '}
            <button type="button" onClick={onOpenPrivacy}>
              Política de Privacidade (LGPD)
            </button>
          </p>
        </footer>
      </main>
    </div>
  );
}
