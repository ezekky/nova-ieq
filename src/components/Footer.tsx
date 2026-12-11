// src/components/Footer.tsx
import React from 'react';
import { CHURCH_INFO, WEEKLY_SCHEDULE, type ScheduleItem } from '../data/churchData';
import { SITE_PAGES } from '../data/sitePages';
import {
  ArrowRightIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PixDiamondIcon,
  QuadrangularLogo,
  QuadrangularWatermark,
  WhatsAppIcon,
  YoutubeIcon,
} from './Icons';

interface FooterProps {
  currentYear?: number;
  onOpenVisit: () => void;
  onOpenPrayer: () => void;
  onOpenPrivacy: () => void;
  onSelectSchedule: (item: ScheduleItem) => void;
}

export function Footer({
  currentYear,
  onOpenVisit,
  onOpenPrayer,
  onOpenPrivacy,
  onSelectSchedule,
}: FooterProps) {
  const handleSmoothNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <footer id="contato" className="site-footer" role="contentinfo">
      {/* Decorative angled architectural watermark matching prototype footer */}
      <div className="site-footer__watermark-panel" aria-hidden="true">
        <QuadrangularWatermark className="site-footer__watermark" />
      </div>

      <div className="container site-footer__container">
        {/* Top Identity Strip (Exact visual match to prototype footer bar) */}
        <div className="site-footer__top-bar">
          <a
            href="#inicio"
            className="site-footer__logo-link"
            aria-label="Igreja Quadrangular Campo Largo — Voltar ao topo"
            onClick={(e) => handleSmoothNav(e, 'inicio')}
          >
            <QuadrangularLogo />
          </a>

          <span className="site-footer__top-divider" aria-hidden="true" />

          <a
            href={CHURCH_INFO.maps.googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__address-pill"
          >
            <MapPinIcon size={18} className="site-footer__pin-icon" />
            <span>{CHURCH_INFO.address.fullDisplay}</span>
          </a>
        </div>

        {/* Main 4-Column Editorial Footer */}
        <div className="site-footer__grid">
          {/* Column 1: About, Contact & Social */}
          <div className="footer-col">
            <h3 className="footer-col__heading">Fale Conosco</h3>
            <p className="footer-col__about">
              Um lugar onde Jesus transforma vidas. Venha caminhar conosco e fazer parte da nossa
              família em Campo Largo.
            </p>

            <ul className="footer-contact-list">
              <li>
                <a
                  href={CHURCH_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                >
                  <WhatsAppIcon size={17} />
                  <span>WhatsApp: {CHURCH_INFO.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CHURCH_INFO.contact.email}`}
                  className="footer-contact-link"
                >
                  <MailIcon size={17} />
                  <span>{CHURCH_INFO.contact.email}</span>
                </a>
              </li>
            </ul>

            <div className="footer-socials" aria-label="Redes sociais">
              <a
                href={CHURCH_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-socials__btn"
                aria-label="Instagram da Igreja Quadrangular Campo Largo"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={CHURCH_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-socials__btn"
                aria-label="Facebook da Igreja Quadrangular Campo Largo"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href={CHURCH_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-socials__btn"
                aria-label="YouTube da Igreja Quadrangular Campo Largo"
              >
                <YoutubeIcon size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Horários dos Cultos */}
          <div className="footer-col">
            <h3 className="footer-col__heading">Horários dos Cultos</h3>
            <ul className="footer-schedule-list">
              {WEEKLY_SCHEDULE.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="footer-schedule-item"
                    onClick={() => onSelectSchedule(item)}
                  >
                    <span
                      className="footer-schedule-item__dot"
                      style={{ backgroundColor: item.accentColor }}
                      aria-hidden="true"
                    />
                    <span className="footer-schedule-item__info">
                      <strong>
                        {item.day} — {item.title}
                      </strong>
                      <span className="footer-schedule-item__time">
                        <ClockIcon size={13} />
                        {item.time}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Links Rápidos & Funcionalidades Preservadas */}
          <div className="footer-col">
            <h3 className="footer-col__heading">Links Rápidos</h3>
            <ul className="footer-links-list">
              <li>
                <a href="#inicio" onClick={(e) => handleSmoothNav(e, 'inicio')}>
                  Início
                </a>
              </li>
              <li>
                <a href="#quem-somos" onClick={(e) => handleSmoothNav(e, 'quem-somos')}>
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="#nossa-fe" onClick={(e) => handleSmoothNav(e, 'nossa-fe')}>
                  O Evangelho Quadrangular
                </a>
              </li>
              <li>
                <a href="#caminhar-junto" onClick={(e) => handleSmoothNav(e, 'caminhar-junto')}>
                  Caminhar junto
                </a>
              </li>
              <li>
                <a href="#programacao" onClick={(e) => handleSmoothNav(e, 'programacao')}>
                  Programações
                </a>
              </li>
              <li>
                <a href={SITE_PAGES.bio.path}>Links e contato da igreja</a>
              </li>
              <li>
                <button type="button" className="footer-text-btn" onClick={onOpenVisit}>
                  Planeje sua visita
                </button>
              </li>
              <li>
                <button type="button" className="footer-text-btn" onClick={onOpenPrayer}>
                  Pedido de oração
                </button>
              </li>
              <li>
                <a
                  href="#oferta"
                  className="footer-text-btn footer-text-btn--gold"
                  onClick={(e) => {
                    handleSmoothNav(e, 'oferta');
                  }}
                >
                  <PixDiamondIcon size={14} />
                  <span>Dízimos e Ofertas (PIX)</span>
                </a>
              </li>
              <li>
                <button type="button" className="footer-text-btn" onClick={onOpenPrivacy}>
                  Política de Privacidade (LGPD)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Localização no Google Maps */}
          <div className="footer-col">
            <h3 className="footer-col__heading">Localização</h3>
            <div className="footer-map-card">
              <iframe
                title="Mapa de localização da Igreja Quadrangular Campo Largo"
                src={CHURCH_INFO.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="footer-map-card__iframe"
              />
              <div className="footer-map-card__actions">
                <a
                  href={CHURCH_INFO.maps.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-card__link"
                >
                  <span>Google Maps</span>
                  <ArrowRightIcon size={13} />
                </a>
                <a
                  href={CHURCH_INFO.maps.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-card__link"
                >
                  <span>Abrir no Waze</span>
                  <ArrowRightIcon size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {currentYear ? `${currentYear} ` : ''}
            {CHURCH_INFO.name} • CNPJ {CHURCH_INFO.cnpj}. Todos os direitos reservados.
          </p>
          <div className="site-footer__legal-links">
            <button type="button" className="footer-legal-btn" onClick={onOpenPrivacy}>
              Política de Privacidade e LGPD
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
