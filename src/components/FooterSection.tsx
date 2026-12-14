import React from 'react';
import { BRANCHES } from '../data/siteData';
import { Logo } from './Logo';

interface FooterSectionProps {
  onOpenVacancies: () => void;
  onOpenReview: () => void;
  onBookService: (serviceName: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenVacancies,
  onOpenReview,
  onBookService,
}) => {
  return (
    <footer className="footer">
      <div className="container">
        <h2 className="footer__title">Комплекс услуг</h2>
        <p className="footer__pay">
          Принимаем оплату наличными и банковскими картами
        </p>
        <p className="footer__disclaimer">
          Информация на сайте носит справочный характер и не является публичной
          офертой. Цены могут быть изменены — точную стоимость работ уточняйте у
          администратора.
        </p>

        <div className="footer__cols">
          <div>
            <h3 className="footer__col-heading">Сервис</h3>
            <ul className="footer__list">
              <li>
                <a href="#tekhosmotr" className="footer__link">
                  Техосмотр (ЕАИСТО)
                </a>
              </li>
              <li>
                <a href="#services" className="footer__link">
                  Техническое обслуживание
                </a>
              </li>
              <li>
                <a href="#services" className="footer__link">
                  Диагностика
                </a>
              </li>
              <li>
                <a href="#promos" className="footer__link">
                  Доп. оборудование
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() => onBookService('Мойка автомобиля')}
                >
                  Мойка
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() => onBookService('Шиномонтаж')}
                >
                  Шиномонтаж
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() => onBookService('Вызов эвакуатора')}
                >
                  Эвакуатор
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() => onBookService('Обслуживание корпоративных клиентов')}
                >
                  Корпоративным клиентам
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__col-heading">О нас</h3>
            <ul className="footer__list">
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={onOpenVacancies}
                >
                  Работа у нас
                </button>
              </li>
              <li>
                <a href="#promos" className="footer__link">
                  Бонусная программа
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link"
                  onClick={onOpenReview}
                >
                  Отзывы
                </button>
              </li>
              <li>
                <a href="#about" className="footer__link">
                  Гарантия
                </a>
              </li>
              <li>
                <a href="#contacts" className="footer__link">
                  Платёжные системы
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col--addresses">
            <h3 className="footer__col-heading">Адреса техцентров</h3>
            <div className="footer__addresses">
              {BRANCHES.map((branch) => (
                <div key={branch.id}>
                  <div className="footer__addr-street">{branch.address}</div>
                  <a href={branch.phoneHref} className="footer__addr-phone">
                    {branch.phone} · 9:00–21:00
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <Logo />
          <p className="footer__copy">
            © 2026 AutoService — профессиональный автосервис
          </p>
        </div>
      </div>
    </footer>
  );
};
