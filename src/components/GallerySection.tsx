import React from 'react';
import { GALLERY_IMAGES } from '../data/siteData';

interface GallerySectionProps {
  onOpenImage: (index: number) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenImage }) => {
  return (
    <section className="gallery" aria-label="Фотогалерея техцентра">
      <div className="gallery__grid">
        {GALLERY_IMAGES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="gallery__item"
            onClick={() => onOpenImage(idx)}
            aria-label={`Открыть фото: ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} className="gallery__img" />
          </button>
        ))}
      </div>
    </section>
  );
};
