import React, { useState } from 'react';
import { BRANCHES } from '../data/siteData';
import { Logo } from './Logo';

export const MobileHeader: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="mobile-header">
      <div className="mobile-header__bar">
        <Logo />
        <div className="mobile-header__actions">
          <a
            href={BRANCHES[0].phoneHref}
            className="mobile-header__phone-btn"
            aria-label="Позвонить в техцентр"
          >
            <img
              src="/assets/icons/85-37.svg"
              alt=""
              width={18}
              height={18}
            />
          </a>
          <button
            type="button"
            className="mobile-header__burger-btn"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <img
              src="/assets/icons/85-40.svg"
              alt=""
              width={20}
              height={20}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="navigation" aria-label="Мобильное меню">
          <nav className="mobile-drawer__nav">
            <a href="#services" className="mobile-drawer__link" onClick={handleLinkClick}>
              Услуги
            </a>
            <a
              href="#tekhosmotr"
              className="mobile-drawer__link mobile-drawer__link--accent"
              onClick={handleLinkClick}
            >
              Техосмотр
            </a>
            <a href="#promos" className="mobile-drawer__link" onClick={handleLinkClick}>
              Акции
            </a>
            <a href="#about" className="mobile-drawer__link" onClick={handleLinkClick}>
              О нас
            </a>
            <a href="#reviews" className="mobile-drawer__link" onClick={handleLinkClick}>
              Отзывы
            </a>
            <a href="#contacts" className="mobile-drawer__link" onClick={handleLinkClick}>
              Контакты
            </a>
          </nav>

          <div className="mobile-drawer__contacts">
            <div>Пн–Вс: 9:00–21:00</div>
            {BRANCHES.map((branch) => (
              <div key={branch.id}>
                {branch.address} ·{' '}
                <a href={branch.phoneHref} onClick={handleLinkClick}>
                  {branch.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
