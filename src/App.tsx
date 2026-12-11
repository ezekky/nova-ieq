// src/App.tsx
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BelongSection } from './components/BelongSection';
import { FoursquareFaithSection } from './components/FoursquareFaithSection';
import { WalkTogetherSection } from './components/WalkTogetherSection';
import { ScheduleSection } from './components/ScheduleSection';
import { FirstVisitBanner } from './components/FirstVisitBanner';
import { PrayerSection } from './components/PrayerSection';
import { GivingSection } from './components/GivingSection';
import { Footer } from './components/Footer';
import { BioPage } from './components/BioPage';
import {
  GivingPixModal,
  PrayerModal,
  PrivacyModal,
  ScheduleDetailModal,
  VisitModal,
} from './components/Modals';
import {
  useActiveSection,
  useScrollRevealObserver,
  type NavSectionId,
} from './hooks/useMotion';
import { CHURCH_INFO, type ScheduleItem } from './data/churchData';
import { ArrowUpIcon, CheckIcon, WhatsAppIcon } from './components/Icons';

const SECTION_IDS: NavSectionId[] = [
  'inicio',
  'quem-somos',
  'nossa-fe',
  'programacao',
  'oferta',
  'contato',
];

function isBioRoute(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  return clean === '/bio';
}

export function App() {
  const [isBio, setIsBio] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isBioRoute(window.location.pathname) : false
  );

  useScrollRevealObserver(isBio ? 'bio' : 'home');
  const activeSection = useActiveSection(SECTION_IDS);

  const [visitOpen, setVisitOpen] = useState(false);
  const [visitInitialService, setVisitInitialService] = useState<string | undefined>(undefined);
  const [prayerOpen, setPrayerOpen] = useState(false);
  const [prayerPrefillName, setPrayerPrefillName] = useState<string | undefined>(undefined);
  const [pixOpen, setPixOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduleItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showFloatingActions, setShowFloatingActions] = useState(false);

  const notify = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setIsBio(isBioRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = useCallback(() => {
    window.history.pushState(null, '', '/');
    setIsBio(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (isBio) return;
    const onScroll = () => {
      setShowFloatingActions(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isBio]);

  // Preserve URL hash compatibility from existing website (#oferta, #quem-somos, #programacao, #contato, etc.)
  useEffect(() => {
    const handleHashRoute = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#pix' || hash === '#dizimos') {
        setPixOpen(true);
      } else if (hash === '#privacidade' || hash === '#lgpd') {
        setPrivacyOpen(true);
      } else if (hash === '#planeje-sua-visita') {
        setVisitOpen(true);
      } else if (hash === '#pedido-de-oracao') {
        setPrayerOpen(true);
      } else if (!isBio && hash.length > 1) {
        const id = hash.slice(1);
        const target = document.getElementById(id);
        if (target) {
          window.setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        }
      }
    };

    handleHashRoute();
    window.addEventListener('hashchange', handleHashRoute);
    return () => window.removeEventListener('hashchange', handleHashRoute);
  }, [isBio]);

  const handleOpenVisit = useCallback((serviceTitle?: string) => {
    setVisitInitialService(serviceTitle);
    setVisitOpen(true);
  }, []);

  const handleOpenPrayer = useCallback((prefillName?: string) => {
    setPrayerPrefillName(prefillName);
    setPrayerOpen(true);
  }, []);

  const handleOpenPix = useCallback(() => {
    setPixOpen(true);
  }, []);

  const toastClassName = useMemo(
    () => `toast-banner ${toastMessage ? 'toast-banner--visible' : ''}`,
    [toastMessage]
  );

  return (
    <div className="site-wrapper">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      {isBio ? (
        <BioPage
          onNavigateHome={navigateHome}
          onOpenVisit={(serviceTitle) => handleOpenVisit(serviceTitle)}
          onOpenPrayer={() => handleOpenPrayer()}
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onNotify={notify}
        />
      ) : (
        <>
          <Header
            activeSection={activeSection}
            onOpenVisit={() => handleOpenVisit()}
            onOpenPix={handleOpenPix}
          />

          <main id="main-content">
            <Hero
              onOpenVisit={() => handleOpenVisit()}
              onSelectSchedule={(item) => setSelectedSchedule(item)}
            />
            <BelongSection />
            <FoursquareFaithSection />
            <WalkTogetherSection onOpenVisit={() => handleOpenVisit()} />
            <ScheduleSection onSelectSchedule={(item) => setSelectedSchedule(item)} />
            <FirstVisitBanner onOpenVisit={() => handleOpenVisit()} />
            <PrayerSection onOpenPrayer={handleOpenPrayer} />
            <GivingSection onNotify={notify} />
          </main>

          <Footer
            onOpenVisit={() => handleOpenVisit()}
            onOpenPrayer={() => handleOpenPrayer()}
            onOpenPrivacy={() => setPrivacyOpen(true)}
            onSelectSchedule={(item) => setSelectedSchedule(item)}
          />

          {/* Floating Quick-Access Dock (WhatsApp & Back-to-Top) */}
          <div
            className={`floating-dock ${showFloatingActions ? 'floating-dock--visible' : ''}`}
            aria-label="Atalhos rápidos"
          >
            <a
              href={CHURCH_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="floating-dock__whatsapp"
              aria-label="Falar com a igreja no WhatsApp"
            >
              <WhatsAppIcon size={19} />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              className="floating-dock__top"
              aria-label="Voltar ao topo da página"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUpIcon size={18} />
            </button>
          </div>
        </>
      )}

      {/* Shared Functional Modals (Work seamlessly on both Landing Page and /bio) */}
      <VisitModal
        isOpen={visitOpen}
        initialService={visitInitialService}
        onClose={() => setVisitOpen(false)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onNotify={notify}
      />

      <PrayerModal
        isOpen={prayerOpen}
        initialName={prayerPrefillName}
        onClose={() => setPrayerOpen(false)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onNotify={notify}
      />

      <ScheduleDetailModal
        item={selectedSchedule}
        onClose={() => setSelectedSchedule(null)}
        onPlanVisitForService={(serviceTitle) => handleOpenVisit(serviceTitle)}
        onNotify={notify}
      />

      <GivingPixModal
        isOpen={pixOpen}
        onClose={() => setPixOpen(false)}
        onNotify={notify}
      />

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      {/* Non-intrusive Feedback Toast */}
      <div className={toastClassName} role="status" aria-live="polite">
        <CheckIcon size={16} />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
