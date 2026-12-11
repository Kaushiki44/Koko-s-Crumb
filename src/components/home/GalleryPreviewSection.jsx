import React from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_POSTCARDS } from '../../data/siteData';

export function GalleryPreviewSection() {
  const previewCards = GALLERY_POSTCARDS.slice(0, 3);

  return (
    <section id="gallery" className="py-section bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-label text-label-md uppercase tracking-widest text-secondary block mb-gutter-xs">
              Inside the Bakehouse
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              Postcards from Our Winter
            </h2>
          </div>
          <Link
            to="/gallery"
            className="font-script text-script-lg text-secondary hover:text-primary transition-colors"
          >
            Snapshots of warm ovens &amp; sweet ribbons →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch">
          {previewCards.map((card) => (
            <Link
              key={card.id}
              to="/gallery"
              className={`${card.colSpan} bg-surface-container-low p-gutter-sm rounded-md border border-outline-variant hover:border-secondary transition-colors block overflow-hidden`}
            >
              <img
                src={card.src}
                alt={card.alt}
                className="w-full h-72 object-cover rounded-sm hover:scale-105 transition-transform duration-image-hover ease-image-hover"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
