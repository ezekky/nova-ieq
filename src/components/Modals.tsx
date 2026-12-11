// src/components/Modals.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  buildIcsContent,
  CHURCH_INFO,
  FIRST_VISIT_FAQ,
  WEEKLY_SCHEDULE,
  type ScheduleItem,
} from '../data/churchData';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  FoursquareSymbolIcon,
  MailIcon,
  MapPinIcon,
  PixDiamondIcon,
  PrayingHandsIcon,
  ShieldLockIcon,
  WhatsAppIcon,
} from './Icons';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  maxWidth?: 'md' | 'lg';
  children: React.ReactNode;
}

function ModalShell({
  isOpen,
  onClose,
  titleId,
  maxWidth = 'lg',
  children,
}: ModalShellProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      panelRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" role="presentation">
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className={`modal-panel modal-panel--${maxWidth}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Fechar janela"
          onClick={onClose}
        >
          <CloseIcon size={19} />
        </button>
        {children}
      </div>
    </div>
  );
}

function formatPhoneMask(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function sanitizeText(input: string): string {
  return input.replace(/[<>]/g, '').trim();
}

function downloadIcsFile(item: ScheduleItem, eveningSlot = false) {
  const ics = buildIcsContent(item, eveningSlot);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${item.id}${eveningSlot ? '-noite' : ''}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ============================================================================
   1. PLANEJE SUA VISITA MODAL
============================================================================ */
interface VisitModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
  onOpenPrivacy: () => void;
  onNotify: (msg: string) => void;
}

const SERVICE_OPTIONS = [
  'Domingo — Culto de Celebração (09h30)',
  'Domingo — Culto de Celebração (19h00)',
  'Terça-feira — Tarde da Benção (14h30)',
  'Quarta-feira — Fé em Ação (20h00)',
  'Sábado — Jovens (19h30)',
];

export function VisitModal({
  isOpen,
  initialService,
  onClose,
  onOpenPrivacy,
  onNotify,
}: VisitModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[1]);
  const [companions, setCompanions] = useState('Vou sozinho(a)');
  const [lgpdAccepted, setLgpdAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      const found = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(initialService.toLowerCase())
      );
      if (found) setSelectedService(found);
    }
  }, [initialService]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    const cleanName = sanitizeText(name);
    if (cleanName.length < 2) {
      nextErrors.name = 'Por favor, informe seu nome para que nossa equipe possa acolher você.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length > 0 && (phoneDigits.length < 10 || phoneDigits.length > 11)) {
      nextErrors.phone = 'Informe um WhatsApp/telefone válido com DDD, ex: (41) 99990-2824.';
    }
    if (!lgpdAccepted) {
      nextErrors.lgpd = 'Confirme a ciência da Política de Privacidade (LGPD) para continuar.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Anti-bot guard
    if (!validate()) return;
    setSubmitted(true);
    onNotify('Visita planejada com sucesso! Estamos felizes em receber você.');
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  const buildWhatsAppVisitLink = () => {
    const cleanName = sanitizeText(name);
    const msg = [
      `Olá! Meu nome é ${cleanName}.`,
      `Estou planejando visitar a Igreja Quadrangular Campo Largo:`,
      `• Programação: ${selectedService}`,
      `• Companhia: ${companions}`,
      phone ? `• Meu contato: ${phone}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${CHURCH_INFO.contact.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <ModalShell isOpen={isOpen} onClose={resetAndClose} titleId="visit-modal-title" maxWidth="lg">
      <div className="modal-header">
        <span className="modal-eyebrow">SEJA MUITO BEM-VINDO(A)</span>
        <h2 id="visit-modal-title" className="modal-title">
          Planeje sua visita
        </h2>
        <p className="modal-subtitle">
          Será uma alegria receber você e sua família na Quadrangular Campo Largo. Confira nossa
          localização, horários e o que esperar ao chegar.
        </p>
      </div>

      <div className="visit-modal-grid">
        {/* Left column: Location, Map & What to expect */}
        <div className="visit-modal-info">
          <div className="visit-location-box">
            <div className="visit-location-box__row">
              <MapPinIcon size={20} className="text-gold" />
              <div>
                <strong>Endereço Oficial</strong>
                <p>{CHURCH_INFO.address.fullDisplay}</p>
                <span className="visit-location-box__cep">CEP {CHURCH_INFO.address.postalCode}</span>
              </div>
            </div>

            <div className="visit-map-preview">
              <iframe
                title="Localização da Igreja Quadrangular Campo Largo"
                src={CHURCH_INFO.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="visit-directions-btns">
              <a
                href={CHURCH_INFO.maps.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark btn--sm"
              >
                <MapPinIcon size={15} />
                <span>Google Maps</span>
              </a>
              <a
                href={CHURCH_INFO.maps.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark btn--sm"
              >
                <ArrowRightIcon size={15} />
                <span>Abrir no Waze</span>
              </a>
            </div>
          </div>

          <div className="visit-faq-list" aria-label="O que esperar na sua primeira visita">
            <h3 className="visit-faq-list__heading">O que esperar ao chegar</h3>
            {FIRST_VISIT_FAQ.map((faq) => (
              <details key={faq.question} className="visit-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Right column: Interactive Reception Notice Form */}
        <div className="visit-modal-form-card">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <h3 className="form-card-title">Avise nossa equipe de acolhimento</h3>
              <p className="form-card-desc">
                Se desejar, preencha abaixo para que nossa recepção esteja preparada para dar as
                boas-vindas a você.
              </p>

              {/* Honeypot anti-spam */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="visit-hp">Não preencha este campo</label>
                <input
                  id="visit-hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="visit-name">Seu nome *</label>
                <input
                  id="visit-name"
                  type="text"
                  placeholder="Como podemos chamar você?"
                  value={name}
                  maxLength={80}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'visit-name-err' : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                />
                {errors.name && (
                  <span id="visit-name-err" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="visit-phone">WhatsApp (opcional)</label>
                <input
                  id="visit-phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="(41) 99990-2824"
                  value={phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'visit-phone-err' : undefined}
                  onChange={(e) => {
                    setPhone(formatPhoneMask(e.target.value));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                />
                {errors.phone && (
                  <span id="visit-phone-err" className="field-error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="visit-service">Qual programação deseja visitar?</label>
                <select
                  id="visit-service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="visit-companions">Quem vem com você?</label>
                <select
                  id="visit-companions"
                  value={companions}
                  onChange={(e) => setCompanions(e.target.value)}
                >
                  <option value="Vou sozinho(a)">Vou sozinho(a)</option>
                  <option value="Vou com meu cônjuge / família">
                    Vou com meu cônjuge / família
                  </option>
                  <option value="Vou com crianças">Vou com crianças</option>
                  <option value="Vou com amigos">Vou com amigos</option>
                </select>
              </div>

              <div className="form-consent">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={lgpdAccepted}
                    onChange={(e) => {
                      setLgpdAccepted(e.target.checked);
                      if (errors.lgpd) setErrors((prev) => ({ ...prev, lgpd: '' }));
                    }}
                  />
                  <span>
                    Concordo com o uso destas informações apenas para recepção da minha visita, nos
                    termos da{' '}
                    <button
                      type="button"
                      className="inline-link-btn"
                      onClick={onOpenPrivacy}
                    >
                      Política de Privacidade (LGPD)
                    </button>
                    .
                  </span>
                </label>
                {errors.lgpd && (
                  <span className="field-error" role="alert">
                    {errors.lgpd}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn--gold btn--full">
                <span>Confirmar planejamento de visita</span>
                <ArrowRightIcon size={16} className="btn__icon-arrow" />
              </button>
            </form>
          ) : (
            <div className="submission-success" role="status" aria-live="polite">
              <div className="submission-success__badge">
                <CheckIcon size={24} />
              </div>
              <h3>Esperamos por você, {sanitizeText(name)}!</h3>
              <p>
                Seu planejamento para <strong>{selectedService}</strong> está pronto. Se desejar,
                envie um &ldquo;oi&rdquo; direto para nossa recepção pelo WhatsApp ou e-mail:
              </p>

              <div className="submission-success__actions">
                <a
                  href={buildWhatsAppVisitLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--gold btn--full"
                >
                  <WhatsAppIcon size={17} />
                  <span>Avisar recepção via WhatsApp</span>
                </a>

                <a
                  href={`mailto:${CHURCH_INFO.contact.email}?subject=${encodeURIComponent(
                    `Planejamento de Visita — ${sanitizeText(name)}`
                  )}&body=${encodeURIComponent(
                    `Olá! Meu nome é ${sanitizeText(
                      name
                    )}. Planejo visitar a igreja na programação: ${selectedService} (${companions}).`
                  )}`}
                  className="btn btn--outline-dark btn--full"
                >
                  <MailIcon size={16} />
                  <span>Enviar por E-mail</span>
                </a>

                <button
                  type="button"
                  className="btn-text-subtle"
                  onClick={() => setSubmitted(false)}
                >
                  Editar informações
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
}

/* ============================================================================
   2. PEDIDO DE ORAÇÃO CONFIDENCIAL MODAL (LGPD COMPLIANT)
============================================================================ */
interface PrayerModalProps {
  isOpen: boolean;
  initialName?: string;
  onClose: () => void;
  onOpenPrivacy: () => void;
  onNotify: (msg: string) => void;
}

const PRAYER_TOPICS = [
  'Família e Relacionamentos',
  'Saúde e Cura',
  'Vida Espiritual e Fortalecimento',
  'Trabalho e Provisão',
  'Consolo e Paz Emocional',
  'Agradecimento e Testemunho',
  'Outro motivo especial',
];

export function PrayerModal({
  isOpen,
  initialName,
  onClose,
  onOpenPrivacy,
  onNotify,
}: PrayerModalProps) {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    if (initialName) {
      setIsAnonymous(false);
      setName(initialName);
    }
  }, [initialName]);
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState(PRAYER_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [pastoralFollowUp, setPastoralFollowUp] = useState(false);
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [protocolCode, setProtocolCode] = useState<string | null>(null);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!isAnonymous && sanitizeText(name).length < 2) {
      nextErrors.name = 'Informe seu nome ou marque a opção "Enviar de forma anônima".';
    }

    const cleanContact = sanitizeText(contact);
    if (pastoralFollowUp && cleanContact.length < 6) {
      nextErrors.contact =
        'Informe um WhatsApp ou e-mail válido para que a equipe pastoral possa retornar.';
    } else if (cleanContact.length > 0) {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
      const digits = cleanContact.replace(/\D/g, '');
      const isPhone = digits.length >= 10 && digits.length <= 13;
      if (!isEmail && !isPhone) {
        nextErrors.contact = 'Informe um e-mail válido ou telefone com DDD.';
      }
    }

    const cleanMsg = sanitizeText(message);
    if (cleanMsg.length < 10) {
      nextErrors.message = 'Escreva seu pedido de oração com pelo menos 10 caracteres.';
    } else if (cleanMsg.length > 1200) {
      nextErrors.message = 'O pedido deve ter no máximo 1200 caracteres.';
    }

    if (!lgpdConsent) {
      nextErrors.lgpd =
        'É necessário autorizar o tratamento confidencial do seu pedido conforme a LGPD.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!validate()) return;

    setIsSubmitting(true);

    const endpoint = import.meta.env.VITE_PRAYER_ENDPOINT as string | undefined;
    const payload = {
      sender: isAnonymous ? 'Anônimo (Confidencial)' : sanitizeText(name),
      contact: isAnonymous ? '' : sanitizeText(contact),
      topic,
      message: sanitizeText(message),
      pastoralFollowUp: !isAnonymous && pastoralFollowUp,
      timestamp: new Date().toISOString(),
    };

    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Fallback smoothly to confidential pastoral dispatch options
      }
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setProtocolCode(`IEQ-${randomNum}`);
    setIsSubmitting(false);
    onNotify('Pedido de oração preparado com sigilo pastoral.');
  };

  const clearAndClose = () => {
    // Wipe sensitive pastoral content from component state upon closing (LGPD security hygiene)
    if (protocolCode) {
      setName('');
      setContact('');
      setMessage('');
      setLgpdConsent(false);
      setPastoralFollowUp(false);
      setProtocolCode(null);
    }
    setErrors({});
    onClose();
  };

  const senderLabel = isAnonymous ? 'Irmão(ã) (Pedido Anônimo)' : sanitizeText(name);
  const formattedBody = [
    `PEDIDO DE ORAÇÃO CONFIDENCIAL (${protocolCode ?? 'IEQ'})`,
    `Nome: ${senderLabel}`,
    !isAnonymous && contact ? `Contato: ${sanitizeText(contact)}` : '',
    `Motivo: ${topic}`,
    `Deseja acompanhamento pastoral: ${!isAnonymous && pastoralFollowUp ? 'Sim' : 'Não'}`,
    '',
    'Pedido:',
    sanitizeText(message),
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={clearAndClose}
      titleId="prayer-modal-title"
      maxWidth="md"
    >
      <div className="modal-header">
        <div className="modal-confidential-pill">
          <ShieldLockIcon size={15} />
          <span>SIGILO PASTORAL & PROTEÇÃO LGPD</span>
        </div>
        <h2 id="prayer-modal-title" className="modal-title">
          Pedido de Oração
        </h2>
        <p className="modal-subtitle">
          Conte conosco em oração. Seu pedido é tratado com absoluto respeito, fé e
          confidencialidade pela equipe de intercessão pastoral.
        </p>
      </div>

      {!protocolCode ? (
        <form onSubmit={handleSubmit} noValidate className="prayer-form">
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="prayer-hp">Deixe em branco</label>
            <input
              id="prayer-hp"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="prayer-anon-toggle">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => {
                  setIsAnonymous(e.target.checked);
                  if (e.target.checked) {
                    setPastoralFollowUp(false);
                    setErrors((prev) => ({ ...prev, name: '', contact: '' }));
                  }
                }}
              />
              <span>Desejo enviar meu pedido de forma anônima</span>
            </label>
          </div>

          {!isAnonymous && (
            <div className="prayer-form__row">
              <div className="form-field">
                <label htmlFor="prayer-name">Seu nome *</label>
                <input
                  id="prayer-name"
                  type="text"
                  placeholder="Seu nome ou primeiro nome"
                  maxLength={80}
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'prayer-name-err' : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                />
                {errors.name && (
                  <span id="prayer-name-err" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="prayer-contact">WhatsApp ou E-mail (opcional)</label>
                <input
                  id="prayer-contact"
                  type="text"
                  placeholder="(41) 99990-2824 ou e-mail"
                  maxLength={100}
                  value={contact}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? 'prayer-contact-err' : undefined}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact) setErrors((prev) => ({ ...prev, contact: '' }));
                  }}
                />
                {errors.contact && (
                  <span id="prayer-contact-err" className="field-error" role="alert">
                    {errors.contact}
                  </span>
                )}
              </div>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="prayer-topic">Área ou motivo de oração</label>
            <select
              id="prayer-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {PRAYER_TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <div className="form-field__label-row">
              <label htmlFor="prayer-message">Seu pedido de oração *</label>
              <span className="char-counter">{message.length}/1200</span>
            </div>
            <textarea
              id="prayer-message"
              rows={4}
              maxLength={1200}
              placeholder="Compartilhe seu motivo de oração. Deus conhece cada detalhe do seu coração..."
              value={message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'prayer-msg-err' : undefined}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
              }}
            />
            {errors.message && (
              <span id="prayer-msg-err" className="field-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          {!isAnonymous && (
            <div className="form-consent">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={pastoralFollowUp}
                  onChange={(e) => setPastoralFollowUp(e.target.checked)}
                />
                <span>Gostaria de receber uma palavra ou contato da equipe pastoral</span>
              </label>
            </div>
          )}

          <div className="form-consent">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={lgpdConsent}
                onChange={(e) => {
                  setLgpdConsent(e.target.checked);
                  if (errors.lgpd) setErrors((prev) => ({ ...prev, lgpd: '' }));
                }}
              />
              <span>
                Autorizo o envio confidencial deste pedido exclusivamente para intercessão pastoral
                da Igreja Quadrangular Campo Largo, conforme a{' '}
                <button
                  type="button"
                  className="inline-link-btn"
                  onClick={onOpenPrivacy}
                >
                  Política de Privacidade (LGPD)
                </button>
                .
              </span>
            </label>
            {errors.lgpd && (
              <span className="field-error" role="alert">
                {errors.lgpd}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="btn btn--charcoal btn--full"
            disabled={isSubmitting}
          >
            <PrayingHandsIcon size={18} />
            <span>{isSubmitting ? 'Preparando envio seguro...' : 'Enviar pedido de oração'}</span>
            <ArrowRightIcon size={16} className="btn__icon-arrow" />
          </button>
        </form>
      ) : (
        <div className="submission-success" role="status" aria-live="polite">
          <div className="submission-success__badge">
            <PrayingHandsIcon size={24} />
          </div>
          <h3>Estaremos orando por você!</h3>
          <p>
            Seu pedido confidencial (protocolo <strong>{protocolCode}</strong>) está pronto. Para
            concluir a entrega direta ao canal pastoral de sua preferência sem intermediários
            externos, escolha abaixo:
          </p>

          <div className="submission-success__actions">
            <a
              href={`mailto:${CHURCH_INFO.contact.email}?subject=${encodeURIComponent(
                `Pedido de Oração Confidencial (${protocolCode}) — ${topic}`
              )}&body=${encodeURIComponent(formattedBody)}`}
              className="btn btn--charcoal btn--full"
            >
              <MailIcon size={17} />
              <span>Entregar ao E-mail Pastoral ({CHURCH_INFO.contact.email})</span>
            </a>

            <a
              href={`https://wa.me/${CHURCH_INFO.contact.phoneRaw}?text=${encodeURIComponent(
                formattedBody
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--gold btn--full"
            >
              <WhatsAppIcon size={17} />
              <span>Entregar via WhatsApp da Igreja</span>
            </a>

            <button
              type="button"
              className="btn-text-subtle"
              onClick={clearAndClose}
            >
              Concluir e limpar dados desta tela
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* ============================================================================
   3. DETALHES DA PROGRAMAÇÃO & LEMBRETE (.ICS) MODAL
============================================================================ */
interface ScheduleDetailModalProps {
  item: ScheduleItem | null;
  onClose: () => void;
  onPlanVisitForService: (serviceTitle: string) => void;
  onNotify: (msg: string) => void;
}

export function ScheduleDetailModal({
  item,
  onClose,
  onPlanVisitForService,
  onNotify,
}: ScheduleDetailModalProps) {
  if (!item) return null;

  return (
    <ModalShell
      isOpen={Boolean(item)}
      onClose={onClose}
      titleId="schedule-detail-title"
      maxWidth="md"
    >
      <div
        className="schedule-detail"
        style={{ '--card-accent': item.accentColor } as React.CSSProperties}
      >
        <div className="schedule-detail__badge">
          <FoursquareSymbolIcon symbol={item.symbolKey} size={20} />
          <span>{item.audience}</span>
        </div>

        <h2 id="schedule-detail-title" className="modal-title">
          {item.title}
        </h2>

        <div className="schedule-detail__meta">
          <span>
            <CalendarIcon size={16} />
            {item.day}
          </span>
          <span>
            <ClockIcon size={16} />
            {item.time}
          </span>
        </div>

        <p className="schedule-detail__desc">{item.description}</p>

        <div className="schedule-detail__address">
          <MapPinIcon size={17} />
          <span>{CHURCH_INFO.address.fullDisplay}</span>
        </div>

        <div className="schedule-detail__actions">
          <button
            type="button"
            className="btn btn--gold btn--full"
            onClick={() => {
              const title = `${item.day} — ${item.title}`;
              onClose();
              onPlanVisitForService(title);
            }}
          >
            <span>Planejar visita neste culto</span>
            <ArrowRightIcon size={16} className="btn__icon-arrow" />
          </button>

          <div className="schedule-detail__ics-row">
            <button
              type="button"
              className="btn btn--outline-dark btn--sm"
              onClick={() => {
                downloadIcsFile(item, false);
                onNotify(`Lembrete (${item.startHour}) salvo na sua agenda.`);
              }}
            >
              <CalendarIcon size={15} />
              <span>
                {item.secondaryTime
                  ? `Salvar na Agenda (${item.startHour})`
                  : 'Adicionar à minha Agenda (.ics)'}
              </span>
            </button>

            {item.secondaryTime && (
              <button
                type="button"
                className="btn btn--outline-dark btn--sm"
                onClick={() => {
                  downloadIcsFile(item, true);
                  onNotify(`Lembrete (${item.secondaryTime?.startHour}) salvo na sua agenda.`);
                }}
              >
                <CalendarIcon size={15} />
                <span>Salvar na Agenda ({item.secondaryTime.startHour})</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* ============================================================================
   4. DÍZIMOS E OFERTAS (PIX) MODAL — PRESERVED FROM CURRENT SITE (#oferta)
============================================================================ */
interface GivingPixModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function GivingPixModal({ isOpen, onClose, onNotify }: GivingPixModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(value);
      onNotify(`Chave PIX de ${label} copiada!`);
      window.setTimeout(() => setCopiedKey(null), 2400);
    } catch {
      onNotify(`Chave: ${value}`);
    }
  };

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} titleId="giving-modal-title" maxWidth="md">
      <div className="modal-header">
        <span className="modal-eyebrow">CONTRIBUIÇÃO OFICIAL</span>
        <h2 id="giving-modal-title" className="modal-title">
          Dízimos e Ofertas via PIX
        </h2>
        <p className="modal-subtitle">
          Utilize exclusivamente as chaves PIX oficiais da Igreja do Evangelho Quadrangular Campo
          Largo. Confira sempre o CNPJ titular antes de confirmar no aplicativo do seu banco.
        </p>
      </div>

      <div className="pix-cards">
        <div className="pix-card">
          <div className="pix-card__info">
            <span className="pix-card__tag">OFERTAS</span>
            <code className="pix-card__key">{CHURCH_INFO.giving.ofertasPix}</code>
          </div>
          <button
            type="button"
            className="btn btn--gold btn--sm"
            onClick={() => handleCopy('Ofertas', CHURCH_INFO.giving.ofertasPix)}
          >
            {copiedKey === CHURCH_INFO.giving.ofertasPix ? (
              <>
                <CheckIcon size={15} />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <CopyIcon size={15} />
                <span>Copiar chave</span>
              </>
            )}
          </button>
        </div>

        <div className="pix-card">
          <div className="pix-card__info">
            <span className="pix-card__tag">DÍZIMOS</span>
            <code className="pix-card__key">{CHURCH_INFO.giving.dizimosPix}</code>
          </div>
          <button
            type="button"
            className="btn btn--gold btn--sm"
            onClick={() => handleCopy('Dízimos', CHURCH_INFO.giving.dizimosPix)}
          >
            {copiedKey === CHURCH_INFO.giving.dizimosPix ? (
              <>
                <CheckIcon size={15} />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <CopyIcon size={15} />
                <span>Copiar chave</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="pix-cnpj-box">
        <PixDiamondIcon size={18} />
        <div>
          <span>Titularidade Oficial — Cruzada Nacional de Evangelização (IEQ)</span>
          <strong>CNPJ: {CHURCH_INFO.giving.cnpj}</strong>
        </div>
      </div>
    </ModalShell>
  );
}

/* ============================================================================
   5. POLÍTICA DE PRIVACIDADE E PROTEÇÃO DE DADOS (LGPD) MODAL
============================================================================ */
interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  return (
    <ModalShell isOpen={isOpen} onClose={onClose} titleId="privacy-modal-title" maxWidth="lg">
      <div className="modal-header">
        <div className="modal-confidential-pill">
          <ShieldLockIcon size={15} />
          <span>LEI GERAL DE PROTEÇÃO DE DADOS — LEI Nº 13.709/2018</span>
        </div>
        <h2 id="privacy-modal-title" className="modal-title">
          Política de Privacidade
        </h2>
        <p className="modal-subtitle">
          Transparência, segurança e respeito aos seus dados pessoais na{' '}
          {CHURCH_INFO.name} (CNPJ {CHURCH_INFO.cnpj}).
        </p>
      </div>

      <div className="privacy-content">
        <section>
          <h3>1. Compromisso com a Privacidade e Sigilo Pastoral</h3>
          <p>
            A Igreja do Evangelho Quadrangular Campo Largo respeita profundamente a privacidade, a
            intimidade e a liberdade religiosa de todos os membros e visitantes. Todas as
            informações compartilhadas voluntariamente neste site — especialmente pedidos de oração
            e agendamentos de visita — são tratadas sob rigoroso sigilo pastoral e em conformidade
            com a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).
          </p>
        </section>

        <section>
          <h3>2. Quais Dados Coletamos e Finalidade</h3>
          <ul>
            <li>
              <strong>Pedido de Oração:</strong> você pode enviar pedidos de forma totalmente
              anônima. Caso opte por informar seu nome e contato, esses dados serão utilizados
              exclusivamente para intercessão e eventual retorno pastoral solicitado por você
              (consentimento específico — Art. 7º, I e Art. 11, I da LGPD).
            </li>
            <li>
              <strong>Planeje sua Visita:</strong> nome, contato opcional e culto escolhido são
              utilizados unicamente para acolhimento pela equipe de recepção local.
            </li>
            <li>
              <strong>Cookies e Rastreamento:</strong> este site não utiliza cookies publicitários,
              rastreadores invasivos ou venda/compartilhamento comercial de dados com terceiros.
            </li>
          </ul>
        </section>

        <section>
          <h3>3. Seus Direitos como Titular (Art. 18 da LGPD)</h3>
          <p>
            A qualquer momento, você pode solicitar a confirmação, acesso, correção, anonimização
            ou exclusão definitiva de qualquer informação enviada, bem como revogar seu
            consentimento, entrando em contato diretamente pelo canal oficial:{' '}
            <a href={`mailto:${CHURCH_INFO.contact.email}`}>{CHURCH_INFO.contact.email}</a>.
          </p>
        </section>

        <section>
          <h3>4. Controlador e Contato Institucional</h3>
          <p>
            <strong>{CHURCH_INFO.name}</strong> • CNPJ {CHURCH_INFO.cnpj}
            <br />
            Endereço: {CHURCH_INFO.address.fullDisplay} — CEP {CHURCH_INFO.address.postalCode}
            <br />
            E-mail oficial: {CHURCH_INFO.contact.email}
          </p>
        </section>
      </div>

      <div className="privacy-footer">
        <button type="button" className="btn btn--charcoal" onClick={onClose}>
          <span>Entendi e fechar</span>
        </button>
      </div>
    </ModalShell>
  );
}

export { WEEKLY_SCHEDULE };
