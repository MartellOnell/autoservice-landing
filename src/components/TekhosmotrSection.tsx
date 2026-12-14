import React, { useState } from 'react';

const TIME_SLOTS = [
  'Сегодня, ближайшее время',
  'Завтра · 10:00',
  'Завтра · 13:00',
  'Завтра · 16:00',
  'Завтра · 19:00',
];

export const TekhosmotrSection: React.FC = () => {
  const [carModel, setCarModel] = useState('');
  const [plateYear, setPlateYear] = useState('');
  const [branch, setBranch] = useState('ул. Гаражная, 7');
  const [dateTime, setDateTime] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!carModel.trim() || !phone.trim()) {
      setStatus({
        type: 'error',
        text: 'Укажите марку автомобиля и контактный телефон для подтверждения записи.',
      });
      return;
    }

    setStatus({
      type: 'success',
      text: `Заявка на техосмотр (${carModel.trim()}, ${branch}) принята! Перезвоним на ${phone.trim()} в течение 10 минут.`,
    });
    setCarModel('');
    setPlateYear('');
    setDateTime('');
    setPhone('');
  };

  return (
    <section id="tekhosmotr" className="tekhosmotr">
      <div className="ambient-glow ambient-glow--to-tr" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--to-bl" aria-hidden="true" />

      <div className="container tekhosmotr__grid">
        <div className="tekhosmotr__info">
          <div className="tekhosmotr__badge">ОФИЦИАЛЬНЫЙ ПУНКТ ТО · ЕАИСТО</div>
          <h2 className="tekhosmotr__title">Запись на техосмотр онлайн</h2>
          <p className="tekhosmotr__desc">
            Пройдите государственный техосмотр без очередей за 30 минут. Официальная
            диагностическая карта сразу вносится в базу ЕАИСТО ГИБДД.
          </p>
          <ul className="tekhosmotr__bullets">
            <li className="tekhosmotr__bullet">
              <span className="tekhosmotr__check" aria-hidden="true">
                ✓
              </span>
              <span>Категории M1 (легковые) и N1 (коммерческие авто)</span>
            </li>
            <li className="tekhosmotr__bullet">
              <span className="tekhosmotr__check" aria-hidden="true">
                ✓
              </span>
              <span>Проверка тормозов, света, рулевого и выхлопа на стенде</span>
            </li>
            <li className="tekhosmotr__bullet">
              <span className="tekhosmotr__check" aria-hidden="true">
                ✓
              </span>
              <span>Стоимость — от 1 200 ₽ · оплата после прохождения</span>
            </li>
          </ul>
        </div>

        <div className="tekhosmotr__card">
          <h3 className="tekhosmotr__card-title">Забронировать время прохождения ТО</h3>
          <form className="tekhosmotr__form" onSubmit={handleSubmit} noValidate>
            <div className="tekhosmotr__row">
              <input
                type="text"
                className="tekhosmotr__input"
                placeholder="Марка и модель авто"
                aria-label="Марка и модель авто"
                value={carModel}
                onChange={(e) => setCarModel(e.target.value)}
              />
              <input
                type="text"
                className="tekhosmotr__input"
                placeholder="Госномер / год выпуска"
                aria-label="Госномер / год выпуска"
                value={plateYear}
                onChange={(e) => setPlateYear(e.target.value)}
              />
            </div>

            <div className="tekhosmotr__row">
              <select
                className="tekhosmotr__input tekhosmotr__select"
                aria-label="Выберите филиал"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              >
                <option value="ул. Гаражная, 7">Филиал: ул. Гаражная, 7</option>
                <option value="ул. Мастерская, 12">Филиал: ул. Мастерская, 12</option>
              </select>

              <select
                className="tekhosmotr__input tekhosmotr__select"
                aria-label="Дата и время"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
              >
                <option value="">Дата и время</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="tel"
              className="tekhosmotr__input"
              placeholder="Телефон: +7 (___) ___-__-__"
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

            <button type="submit" className="btn-green tekhosmotr__submit">
              ЗАПИСАТЬСЯ НА ТЕХОСМОТР
            </button>
          </form>
          <p className="tekhosmotr__caption">
            Подтвердим запись по телефону в течение 10 минут
          </p>
        </div>
      </div>
    </section>
  );
};
