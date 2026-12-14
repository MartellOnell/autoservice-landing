import React from 'react';

interface SearchSectionProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearchSubmit: () => void;
}

export const SearchSection: React.FC<SearchSectionProps> = ({
  query,
  onQueryChange,
  onSearchSubmit,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="search-section" aria-label="Поиск по услугам">
      <div className="container">
        <form className="search-section__form" onSubmit={handleSubmit}>
          <div className="search-section__input-wrap">
            <img
              src="/assets/icons/49-4974.svg"
              alt=""
              width={18}
              height={18}
              className="search-section__icon"
            />
            <input
              type="text"
              className="search-section__input"
              placeholder="Поиск по услугам и ценам"
              aria-label="Поиск по услугам и ценам"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-section__clear"
                aria-label="Очистить поиск"
                onClick={() => onQueryChange('')}
              >
                ×
              </button>
            )}
          </div>
          <button type="submit" className="btn-green search-section__btn">
            Поиск
          </button>
        </form>
      </div>
    </section>
  );
};
