// src/components/GivingSection.tsx
import { useState } from 'react';
import { CHURCH_INFO } from '../data/churchData';
import { CheckIcon, CopyIcon, PixDiamondIcon, ShieldLockIcon } from './Icons';
import { useSpotlightPointer } from '../hooks/useMotion';

interface GivingSectionProps {
  onNotify: (msg: string) => void;
}

export function GivingSection({ onNotify }: GivingSectionProps) {
  const onPointerMove = useSpotlightPointer();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(value);
      onNotify(`${label} copiado para a área de transferência!`);
      window.setTimeout(() => setCopiedField(null), 2600);
    } catch {
      onNotify(`${label}: ${value}`);
    }
  };

  return (
    <section
      id="oferta"
      className="giving-section"
      aria-labelledby="giving-heading"
    >
      <div className="container">
        <div className="giving-box" data-reveal="scale">
          <div className="giving-box__header">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow__text">CONTRIBUIÇÃO & SEMEADURA</span>
              <span className="eyebrow__line" aria-hidden="true" />
            </div>

            <h2 id="giving-heading" className="giving-box__title">
              Faça a sua <span>oferta por PIX</span>
            </h2>

            <p className="giving-box__verse">{CHURCH_INFO.giving.verse}</p>
          </div>

          <div className="giving-grid">
            {/* Card 1: Ofertas */}
            <div
              className="giving-card"
              onPointerMove={onPointerMove}
            >
              <span className="spotlight-orb" aria-hidden="true" />
              <div className="giving-card__top">
                <span className="giving-card__badge">
                  <PixDiamondIcon size={14} />
                  <span>OFERTAS</span>
                </span>
                <span className="giving-card__type">Chave E-mail</span>
              </div>

              <code className="giving-card__key">{CHURCH_INFO.giving.ofertasPix}</code>

              <p className="giving-card__hint">
                Destinado à obra missionária, projetos sociais e manutenção da casa de Deus.
              </p>

              <button
                type="button"
                className="btn btn--gold btn--full"
                onClick={() => handleCopy('Chave PIX de Ofertas', CHURCH_INFO.giving.ofertasPix)}
              >
                {copiedField === CHURCH_INFO.giving.ofertasPix ? (
                  <>
                    <CheckIcon size={16} />
                    <span>Chave PIX copiada!</span>
                  </>
                ) : (
                  <>
                    <CopyIcon size={16} />
                    <span>Copiar chave de Ofertas</span>
                  </>
                )}
              </button>
            </div>

            {/* Card 2: Dízimos */}
            <div
              className="giving-card"
              onPointerMove={onPointerMove}
            >
              <span className="spotlight-orb" aria-hidden="true" />
              <div className="giving-card__top">
                <span className="giving-card__badge">
                  <PixDiamondIcon size={14} />
                  <span>DÍZIMOS</span>
                </span>
                <span className="giving-card__type">Chave E-mail</span>
              </div>

              <code className="giving-card__key">{CHURCH_INFO.giving.dizimosPix}</code>

              <p className="giving-card__hint">
                Fidelidade e gratidão ao Senhor na edificação contínua da igreja local em Campo
                Largo.
              </p>

              <button
                type="button"
                className="btn btn--gold btn--full"
                onClick={() => handleCopy('Chave PIX de Dízimos', CHURCH_INFO.giving.dizimosPix)}
              >
                {copiedField === CHURCH_INFO.giving.dizimosPix ? (
                  <>
                    <CheckIcon size={16} />
                    <span>Chave PIX copiada!</span>
                  </>
                ) : (
                  <>
                    <CopyIcon size={16} />
                    <span>Copiar chave de Dízimos</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Official CNPJ Verification Strip */}
          <div className="giving-cnpj-bar">
            <div className="giving-cnpj-bar__info">
              <ShieldLockIcon size={19} className="giving-cnpj-bar__icon" />
              <div>
                <span>Confira sempre o titular antes de confirmar no seu banco:</span>
                <strong>
                  {CHURCH_INFO.legalEntity} • CNPJ {CHURCH_INFO.giving.cnpj}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--outline-light btn--sm"
              onClick={() => handleCopy('CNPJ oficial', CHURCH_INFO.giving.cnpj)}
            >
              {copiedField === CHURCH_INFO.giving.cnpj ? (
                <>
                  <CheckIcon size={14} />
                  <span>CNPJ copiado</span>
                </>
              ) : (
                <>
                  <CopyIcon size={14} />
                  <span>Copiar CNPJ</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
