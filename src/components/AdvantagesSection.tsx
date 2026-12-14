import React from 'react';
import { ADVANTAGES, ADVANTAGES_BG } from '../data/siteData';

export const AdvantagesSection: React.FC = () => {
  return (
    <section className="advantages-section">
      <img
        src={ADVANTAGES_BG}
        alt=""
        aria-hidden="true"
        className="advantages-section__bg"
      />
      <div className="advantages-section__overlay" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--adv" aria-hidden="true" />

      <div className="container">
        <h2 className="advantages-section__title">Наши преимущества</h2>

        <div className="advantages-grid">
          {ADVANTAGES.map((item) => (
            <div key={item.id} className="adv-item">
              <div className="adv-item__header">
                <span className="adv-item__icon-box">
                  <img
                    src={item.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="adv-item__icon"
                  />
                </span>
                <h3 className="adv-item__title">{item.title}</h3>
              </div>
              <p className="adv-item__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
