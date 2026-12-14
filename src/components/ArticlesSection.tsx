import React from 'react';
import { ARTICLES, ArticleItem } from '../data/siteData';

interface ArticlesSectionProps {
  onSelectArticle: (article: ArticleItem) => void;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  onSelectArticle,
}) => {
  return (
    <section id="articles" className="articles-section">
      <div className="container">
        <h2 className="articles-section__title">Полезные статьи</h2>

        <div className="articles-grid">
          {ARTICLES.map((article) => (
            <article key={article.id} className="article-card">
              <img
                src={article.image}
                alt={article.title}
                className="article-card__img"
              />
              <div className="article-card__body">
                <h3 className="article-card__title">{article.title}</h3>
                <time className="article-card__date">{article.date}</time>
                <button
                  type="button"
                  className="article-card__link"
                  onClick={() => onSelectArticle(article)}
                >
                  Читать →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
