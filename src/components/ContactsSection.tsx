import React, { useState } from 'react';
import { BRANCHES, BranchItem } from '../data/siteData';

export const ContactsSection: React.FC = () => {
  const [activeBranch, setActiveBranch] = useState<BranchItem['id']>('garage');
  const selected = BRANCHES.find((b) => b.id === activeBranch) ?? BRANCHES[0];

  return (
    <section id="contacts" className="contacts-section">
      <div className="container contacts-section__grid">
        <div className="contacts-section__left">
          <p className="contacts-section__label">Свяжитесь с нами</p>

          <div className="contacts-branches">
            {BRANCHES.map((branch) => {
              const isActive = branch.id === activeBranch;
              return (
                <div
                  key={branch.id}
                  className={`branch-card ${isActive ? 'branch-card--active' : ''}`}
                  onClick={() => setActiveBranch(branch.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveBranch(branch.id);
                    }
                  }}
                >
                  <h3 className="branch-card__name">{branch.name}</h3>
                  <p className="branch-card__addr">{branch.address}</p>
                  <a
                    href={branch.phoneHref}
                    className="branch-card__phone"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {branch.phone}
                  </a>
                  <p className="branch-card__hours-inline">
                    Режим работы: {branch.hours}
                  </p>
                  <div className="branch-card__hours-desktop">
                    <div className="branch-card__hours-label">Режим работы</div>
                    <div className="branch-card__hours">{branch.hours}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="contacts-map" aria-label={`Схема проезда: ${selected.address}`}>
          <div className="contacts-map__road-h" />
          <div className="contacts-map__road-v" />
          <div className="contacts-map__road-h2" />
          <div className="contacts-map__branch-tag">{selected.address}</div>
          <img
            src="/assets/icons/51-5219.svg"
            alt={`Метка филиала ${selected.address}`}
            width={28}
            height={28}
            className={`contacts-map__pin ${
              activeBranch === 'garage'
                ? 'contacts-map__pin--garage'
                : 'contacts-map__pin--masterskaya'
            }`}
          />
          <p className="contacts-map__caption">Схема проезда</p>
        </div>
      </div>
    </section>
  );
};
