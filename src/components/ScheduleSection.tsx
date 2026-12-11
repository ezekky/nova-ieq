// src/components/ScheduleSection.tsx
import React, { useMemo } from 'react';
import {
  getNextServiceStatus,
  WEEKLY_SCHEDULE,
  type ScheduleItem,
} from '../data/churchData';
import { ArrowRightIcon, CalendarIcon, ClockIcon, FoursquareSymbolIcon } from './Icons';
import { useSpotlightPointer } from '../hooks/useMotion';

interface ScheduleSectionProps {
  onSelectSchedule: (item: ScheduleItem) => void;
}

export function ScheduleSection({ onSelectSchedule }: ScheduleSectionProps) {
  const onPointerMove = useSpotlightPointer();
  const nextService = useMemo(() => getNextServiceStatus(), []);

  return (
    <section
      id="programacao"
      className="schedule-section"
      aria-labelledby="schedule-heading"
    >
      <span id="programacoes" className="anchor-alias" aria-hidden="true" />

      <div className="container">
        <div className="schedule-header" data-reveal="up">
          <div className="schedule-header__left">
            <h2 id="schedule-heading" className="schedule-header__title">
              Agenda da Semana
            </h2>
            <span className="schedule-header__line" aria-hidden="true" />
          </div>
          <p className="schedule-header__eyebrow">NOSSAS PROGRAMAÇÕES</p>
        </div>

        <div className="schedule-grid" role="list">
          {WEEKLY_SCHEDULE.map((item, idx) => {
            const delays = [0, 65, 115, 155];
            const isNext = nextService.item.id === item.id;
            return (
              <article
                key={item.id}
                role="listitem"
                className={`schedule-card schedule-card--${item.symbolKey} ${
                  isNext ? 'schedule-card--next' : ''
                }`}
                data-reveal="up"
                onPointerMove={onPointerMove}
                style={
                  {
                    '--card-accent': item.accentColor,
                    '--reveal-delay': `${delays[idx] ?? 0}ms`,
                  } as React.CSSProperties
                }
              >
                <button
                  type="button"
                  className="schedule-card__trigger"
                  onClick={() => onSelectSchedule(item)}
                  aria-label={`${item.day}: ${item.title} às ${item.time}. Clique para ver detalhes e adicionar à agenda.`}
                >
                  <div className="schedule-card__media" aria-hidden="true">
                    <img
                      src={item.image}
                      alt=""
                      className="schedule-card__img"
                      width={720}
                      height={720}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="schedule-card__atmosphere" />
                    <div className="schedule-card__gradient" />
                  </div>

                  <span className="spotlight-orb" aria-hidden="true" />

                  {isNext && (
                    <span className="schedule-card__live-tag">
                      <span className="schedule-card__live-dot" aria-hidden="true" />
                      <span>{nextService.isToday ? 'HOJE' : 'PRÓXIMO'}</span>
                    </span>
                  )}

                  {/* Subtle Foursquare Symbol Crest in top-right on hover */}
                  <span className="schedule-card__crest" aria-hidden="true">
                    <FoursquareSymbolIcon symbol={item.symbolKey} size={18} />
                  </span>

                  <div className="schedule-card__body">
                    <div className="schedule-card__day">
                      <CalendarIcon size={15} />
                      <span>{item.day}</span>
                    </div>

                    <h3 className="schedule-card__title">{item.title}</h3>

                    <div className="schedule-card__footer-row">
                      <div className="schedule-card__time">
                        <ClockIcon size={15} />
                        <span>{item.time}</span>
                      </div>

                      <span className="schedule-card__more" aria-hidden="true">
                        <span>Detalhes</span>
                        <ArrowRightIcon size={13} />
                      </span>
                    </div>
                  </div>

                  {/* Signature Foursquare Colored Bottom Bar */}
                  <span className="schedule-card__accent-bar" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
