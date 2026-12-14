import React from 'react';

interface ReviewBannerProps {
  onOpenReview: () => void;
}

export const ReviewBanner: React.FC<ReviewBannerProps> = ({ onOpenReview }) => {
  return (
    <section id="reviews" className="review-banner">
      <div className="container review-banner__inner">
        <p className="review-banner__text">
          Понравилась работа техцентра? Оставьте отзыв
        </p>
        <button
          type="button"
          className="btn-green review-banner__btn"
          onClick={onOpenReview}
        >
          Оставить отзыв
        </button>
      </div>
    </section>
  );
};
