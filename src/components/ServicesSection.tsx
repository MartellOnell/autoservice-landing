import React from 'react';
import { ServiceItem } from '../data/siteData';

interface ServicesSectionProps {
  services: ServiceItem[];
  searchQuery: string;
  onResetSearch: () => void;
  onSelectService: (service: ServiceItem) => void;
  onBookService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  searchQuery,
  onResetSearch,
  onSelectService,
  onBookService,
}) => {
  return (
    <section id="services" className="services-section">
      <div className="ambient-glow ambient-glow--services-left" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--services-right" aria-hidden="true" />

      <div className="container">
        <h2 className="services-section__mobile-title">Наши услуги</h2>

        {searchQuery.trim() !== '' && (
          <div className="services-section__search-meta">
            <span>
              Найдено услуг: <strong>{services.length}</strong> по запросу «{searchQuery}»
            </span>
            <button
              type="button"
              className="services-section__reset-link"
              onClick={onResetSearch}
            >
              Сбросить поиск
            </button>
          </div>
        )}

        {services.length > 0 ? (
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.id} className="service-card">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card__img"
                />
                <div className="service-card__body">
                  <h3 className="service-card__title">{service.title}</h3>
                  <div className="service-card__actions">
                    <button
                      type="button"
                      className="service-card__btn"
                      onClick={() => onSelectService(service)}
                    >
                      ПОДРОБНЕЕ
                    </button>
                    <button
                      type="button"
                      className="service-card__book"
                      onClick={() => onBookService(service.title)}
                    >
                      Записаться →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="services-empty">
            <p>По вашему запросу «{searchQuery}» услуги не найдены.</p>
            <button
              type="button"
              className="btn-green services-empty__btn"
              onClick={onResetSearch}
            >
              Сбросить поиск
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
