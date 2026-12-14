import React from 'react';

interface VacanciesBannerProps {
  onOpenVacancies: () => void;
}

export const VacanciesBanner: React.FC<VacanciesBannerProps> = ({
  onOpenVacancies,
}) => {
  return (
    <section className="vacancies" aria-label="Вакансии">
      <div className="container vacancies__inner">
        <p className="vacancies__text">ИЩЕМ АВТОМЕХАНИКОВ В КОМАНДУ</p>
        <button
          type="button"
          className="btn-green vacancies__btn"
          onClick={onOpenVacancies}
        >
          СМОТРЕТЬ ВАКАНСИИ
        </button>
      </div>
    </section>
  );
};
