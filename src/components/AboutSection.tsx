import React from 'react';
import { ABOUT_IMAGE } from '../data/siteData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="about__heading">О компании</h2>
        <div className="about__grid">
          <div className="about__text-col">
            <p className="about__paragraph">
              AutoService — техцентр полного цикла. Обслуживание, ремонт и диагностика
              легковых автомобилей, установка дополнительного оборудования — в одном месте
              и точно в срок.
            </p>
            <p className="about__paragraph">
              Работаем на профессиональном оборудовании с оригинальными расходными
              материалами. Обслуживаем Audi, BMW, Ford, Hyundai, Kia, Mazda,
              Mercedes-Benz, Nissan, Skoda, Toyota, Volkswagen, Volvo и другие марки.
            </p>
          </div>
          <img
            src={ABOUT_IMAGE}
            alt="Мастер AutoService"
            className="about__img"
          />
        </div>
      </div>
    </section>
  );
};
