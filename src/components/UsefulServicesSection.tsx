import React from 'react';
import { PROMOS } from '../data/siteData';

interface UsefulServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export const UsefulServicesSection: React.FC<UsefulServicesSectionProps> = ({
  onBookService,
}) => {
  return (
    <section id="promos" className="useful-section">
      <div className="ambient-glow ambient-glow--useful" aria-hidden="true" />
      <div className="container">
        <h2 className="useful-section__title">Полезные услуги</h2>
        <p className="useful-section__sub">
          Дополнительные сервисы для вашего автомобиля
        </p>

        <div className="useful-grid">
          {PROMOS.map((promo) => (
            <button
              key={promo.id}
              type="button"
              className="useful-tile"
              onClick={() => onBookService(promo.serviceName)}
            >
              <img
                src={promo.image}
                alt={promo.title}
                className="useful-tile__img"
              />
              <span className="useful-tile__overlay" aria-hidden="true" />
              <span className="useful-tile__title">{promo.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
