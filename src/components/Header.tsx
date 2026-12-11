// src/components/Header.tsx
import React, { useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
  PixDiamondIcon,
  QuadrangularLogo,
  WhatsAppIcon,
} from './Icons';
import { useScrollProgressBar, type NavSectionId } from '../hooks/useMotion';
import { CHURCH_INFO } from '../data/churchData';

interface HeaderProps {
  activeSection: NavSectionId;
  onOpenVisit: () => void;
  onOpenPix: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'quem-somos', label: 'Sobre nós', href: '#quem-somos' },
  { id: 'nossa-fe', label: 'Nossa Fé', href: '#nossa-fe' },
  { id: 'programacao', label: 'Programações', href: '#programacao' },
  { id: 'oferta', label: 'Contribua', href: '#oferta' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export function Header({ activeSection, onOpenVisit, onOpenPix }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useScrollProgressBar();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: NavSectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <>
      <header
        className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}
        role="banner"
      >
        {/* GPU-composited reading progress indicator */}
        <div className="scroll-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="scroll-progress-bar" />
        </div>

        <div className="container site-header__inner">
          <a
            href="#inicio"
            className="site-header__brand"
            aria-label="Igreja Quadrangular Campo Largo — Ir para o início"
            onClick={(e) => handleNavClick(e, 'inicio')}
          >
            <QuadrangularLogo />
          </a>

          <nav className="site-nav" aria-label="Navegação principal">
            <ul className="site-nav__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="site-nav__item">
                    <a
                      href={item.href}
                      className={`site-nav__link ${isActive ? 'site-nav__link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleNavClick(e, item.id)}
                    >
                      {item.label}
                      <span className="site-nav__indicator" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="btn btn--gold btn--header btn--shimmer"
              onClick={onOpenVisit}
            >
              <span>Planeje sua visita</span>
              <ArrowRightIcon size={15} className="btn__icon-arrow" />
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="mobile-drawer__backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
        <div
          className="mobile-drawer__sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação móvel"
        >
          <div className="mobile-drawer__header">
            <QuadrangularLogo compact />
            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Fechar menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <nav aria-label="Menu móvel">
            <ul className="mobile-drawer__nav">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`mobile-drawer__link ${
                        isActive ? 'mobile-drawer__link--active' : ''
                      }`}
                      onClick={(e) => handleNavClick(e, item.id)}
                    >
                      <span>{item.label}</span>
                      <ArrowRightIcon size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-drawer__meta">
            <p className="mobile-drawer__address">{CHURCH_INFO.address.fullDisplay}</p>
            <div className="mobile-drawer__quick-actions">
              <button
                type="button"
                className="btn btn--gold btn--full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenVisit();
                }}
              >
                <span>Planeje sua visita</span>
                <ArrowRightIcon size={16} className="btn__icon-arrow" />
              </button>

              <div className="mobile-drawer__secondary-row">
                <a
                  href={CHURCH_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-light btn--sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="btn btn--outline-light btn--sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPix();
                  }}
                >
                  <PixDiamondIcon size={15} />
                  <span>Chaves PIX</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
