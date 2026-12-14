import React, { useState } from 'react';
import { CALLBACK_BG } from '../data/siteData';

export const CallbackFormSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setStatus({
        type: 'error',
        text: 'Пожалуйста, укажите ваше имя и номер телефона.',
      });
      return;
    }
    setStatus({
      type: 'success',
      text: `Спасибо, ${name.trim()}! Заявка отправлена — перезвоним на ${phone.trim()} в течение 15 минут.`,
    });
    setName('');
    setPhone('');
  };

  return (
    <section id="callback" className="callback-section">
      <img
        src={CALLBACK_BG}
        alt=""
        aria-hidden="true"
        className="callback-section__bg"
      />
      <div className="callback-section__overlay" aria-hidden="true" />

      <div className="container">
        <div className="callback-section__content">
          <h2 className="callback-section__title">Остались вопросы?</h2>
          <p className="callback-section__sub">
            Оставьте заявку — перезвоним в течение 15 минут
          </p>

          <form className="callback-section__form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              className="callback-section__input"
              placeholder="Ваше имя"
              aria-label="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="tel"
              className="callback-section__input"
              placeholder="Телефон"
              aria-label="Телефон"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            {status && (
              <div
                role="status"
                className={`form-status ${
                  status.type === 'success' ? 'form-status--success' : 'form-status--error'
                }`}
              >
                {status.text}
              </div>
            )}

            <button type="submit" className="btn-green callback-section__btn">
              Отправить заявку
            </button>
            <p className="callback-section__caption">
              Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
