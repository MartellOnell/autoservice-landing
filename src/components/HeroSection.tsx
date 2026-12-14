import React from 'react';
import { BRANCHES, HERO_BG } from '../data/siteData';
import { Logo } from './Logo';

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="hero">
      <img
        src={HERO_BG}
        alt="Диагностика и ремонт автомобиля в техцентре AutoService"
        className="hero__bg"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__inner">
        <div className="container">
          <header className="desktop-header">
            <div className="desktop-header__left">
              <Logo />
              <nav className="desktop-header__nav" aria-label="Основная навигация">
                <a href="#services" className="desktop-header__link">
                  Услуги
                </a>
                <a
                  href="#tekhosmotr"
                  className="desktop-header__link desktop-header__link--accent"
                >
                  Техосмотр
                </a>
                <a href="#promos" className="desktop-header__link">
                  Акции
                </a>
                <a href="#about" className="desktop-header__link">
                  О нас
                </a>
                <a href="#reviews" className="desktop-header__link">
                  Отзывы
                </a>
                <a href="#contacts" className="desktop-header__link">
                  Контакты
                </a>
              </nav>
            </div>

            <div className="desktop-header__info">
              <div className="desktop-header__hours">Пн–Вс: 9:00–21:00</div>
              {BRANCHES.map((branch) => (
                <a
                  key={branch.id}
                  href={branch.phoneHref}
                  className="desktop-header__branch"
                >
                  {branch.address} · {branch.phone}
                </a>
              ))}
            </div>
          </header>
        </div>

        <div className="hero__content">
          <div className="hero__badge">Пн–Вс: 9:00–21:00 · 2 техцентра</div>
          <h1 className="hero__title">
            Компьютерная диагностика двигателя — от 2 500 ₽
          </h1>
          <p className="hero__desc">
            Считываем коды ошибок, проверяем электрику и системы двигателя, находим
            причину неисправности за 40–60 минут. По итогам — понятный отчёт и точный
            расчёт стоимости ремонта.
          </p>
          <div className="hero__actions">
            <a href="#tekhosmotr" className="btn-green hero__btn-primary">
              ЗАПИСАТЬСЯ НА ТЕХОСМОТР
            </a>
            <a href="#services" className="btn-outline-green hero__btn-secondary">
              ПОДРОБНЕЕ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
