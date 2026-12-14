import React, { useEffect, useState } from 'react';
import {
  ArticleItem,
  BRANCHES,
  GALLERY_IMAGES,
  ServiceItem,
  VACANCIES,
} from '../data/siteData';

export type ActiveModal =
  | { type: 'service'; service: ServiceItem }
  | { type: 'booking'; serviceName: string }
  | { type: 'vacancies' }
  | { type: 'article'; article: ArticleItem }
  | { type: 'review' }
  | { type: 'gallery'; index: number }
  | null;

interface ModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onSwitchToBooking: (serviceName: string) => void;
  onChangeGalleryIndex: (index: number) => void;
}

export const Modals: React.FC<ModalsProps> = ({
  modal,
  onClose,
  onSwitchToBooking,
  onChangeGalleryIndex,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState(BRANCHES[0].address);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    setSubmittedText(null);
    setErrorText(null);
    setComment('');
  }, [modal?.type]);

  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (modal.type === 'gallery') {
        if (e.key === 'ArrowRight') {
          onChangeGalleryIndex((modal.index + 1) % GALLERY_IMAGES.length);
        } else if (e.key === 'ArrowLeft') {
          onChangeGalleryIndex(
            (modal.index - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal, onClose, onChangeGalleryIndex]);

  if (!modal) return null;

  const handleBookingSubmit = (e: React.FormEvent, serviceName: string) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorText('Введите имя и контактный телефон.');
      return;
    }
    setErrorText(null);
    setSubmittedText(
      `Заявка на «${serviceName}» (${branch}) оформлена! Свяжемся по номеру ${phone.trim()} в течение 10 минут.`
    );
    setName('');
    setPhone('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setErrorText('Укажите ваше имя и текст отзыва.');
      return;
    }
    setErrorText(null);
    setSubmittedText(
      `Спасибо за отзыв и оценку ${rating} из 5, ${name.trim()}! Ваше мнение помогает нам становиться лучше.`
    );
    setName('');
    setComment('');
  };

  if (modal.type === 'gallery') {
    const current = GALLERY_IMAGES[modal.index];
    return (
      <div
        className="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label={current.alt}
        onClick={onClose}
      >
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="modal-close"
            aria-label="Закрыть фото"
            onClick={onClose}
          >
            ×
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-nav--prev"
            aria-label="Предыдущее фото"
            onClick={() =>
              onChangeGalleryIndex(
                (modal.index - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
              )
            }
          >
            ‹
          </button>
          <img src={current.src} alt={current.alt} className="lightbox-img" />
          <button
            type="button"
            className="lightbox-nav lightbox-nav--next"
            aria-label="Следующее фото"
            onClick={() =>
              onChangeGalleryIndex((modal.index + 1) % GALLERY_IMAGES.length)
            }
          >
            ›
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`modal-card ${
          modal.type === 'article' || modal.type === 'vacancies'
            ? 'modal-card--wide'
            : ''
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Закрыть окно"
          onClick={onClose}
        >
          ×
        </button>

        {modal.type === 'service' && (
          <>
            <img
              src={modal.service.image}
              alt={modal.service.title}
              className="modal-hero-img"
            />
            <span className="modal-price">
              {modal.service.price} · {modal.service.duration}
            </span>
            <h3 className="modal-title">{modal.service.title}</h3>
            <p className="modal-body-text">{modal.service.summary}</p>
            <ul className="modal-list">
              {modal.service.includes.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn-green modal-submit"
              onClick={() => onSwitchToBooking(modal.service.title)}
            >
              Записаться на услугу
            </button>
          </>
        )}

        {modal.type === 'booking' && (
          <>
            <h3 className="modal-title">Запись в техцентр</h3>
            <p className="modal-subtitle">Услуга: {modal.serviceName}</p>
            <form
              className="modal-form"
              onSubmit={(e) => handleBookingSubmit(e, modal.serviceName)}
              noValidate
            >
              <select
                className="modal-input"
                aria-label="Филиал"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              >
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.address}>
                    Филиал: {b.address}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="modal-input"
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="tel"
                className="modal-input"
                placeholder="Телефон: +7 (___) ___-__-__"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              {errorText && <div className="form-status form-status--error">{errorText}</div>}
              {submittedText && (
                <div className="form-status form-status--success">{submittedText}</div>
              )}
              <button type="submit" className="btn-green modal-submit">
                Подтвердить запись
              </button>
            </form>
          </>
        )}

        {modal.type === 'vacancies' && (
          <>
            <h3 className="modal-title">Вакансии AutoService</h3>
            <p className="modal-subtitle">
              Официальное трудоустройство, тёплые боксы, инструмент и стабильный поток
              клиентов.
            </p>
            <div className="vacancy-list">
              {VACANCIES.map((vac) => (
                <div key={vac.id} className="vacancy-item">
                  <div className="vacancy-item__head">
                    <span className="vacancy-item__title">{vac.title}</span>
                    <span className="vacancy-item__salary">{vac.salary}</span>
                  </div>
                  <div className="vacancy-item__meta">Филиал: {vac.branch}</div>
                  <p className="vacancy-item__desc">{vac.description}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-green modal-submit"
              onClick={() => onSwitchToBooking('Отклик на вакансию')}
            >
              Откликнуться на вакансию
            </button>
          </>
        )}

        {modal.type === 'article' && (
          <>
            <img
              src={modal.article.image}
              alt={modal.article.title}
              className="modal-hero-img"
            />
            <p className="modal-subtitle">{modal.article.date}</p>
            <h3 className="modal-title">{modal.article.title}</h3>
            {modal.article.paragraphs.map((p, i) => (
              <p key={i} className="modal-body-text">
                {p}
              </p>
            ))}
          </>
        )}

        {modal.type === 'review' && (
          <>
            <h3 className="modal-title">Оставить отзыв</h3>
            <p className="modal-subtitle">
              Поделитесь впечатлениями о посещении техцентра AutoService
            </p>
            <form className="modal-form" onSubmit={handleReviewSubmit} noValidate>
              <div className="star-rating" role="radiogroup" aria-label="Оценка">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${star <= rating ? 'star-btn--active' : ''}`}
                    aria-label={`Оценка ${star}`}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </button>
                ))}
              </div>
              <input
                type="text"
                className="modal-input"
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <textarea
                className="modal-textarea"
                placeholder="Ваш отзыв о работе мастеров"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              {errorText && <div className="form-status form-status--error">{errorText}</div>}
              {submittedText && (
                <div className="form-status form-status--success">{submittedText}</div>
              )}
              <button type="submit" className="btn-green modal-submit">
                Отправить отзыв
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
