import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { GALLERY_POSTCARDS } from '../../data/siteData';
import { WavyIcingDivider } from '../../components/illustrations/StitchIllustrations';

export function GalleryPage() {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <div>
      <section className="relative bg-surface-container pt-section pb-section-lg overflow-hidden">
        <div className="max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-script text-script-lg text-secondary">
            Snapshots of warm ovens &amp; sweet ribbons
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            Postcards from Our Winter
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Morning pastry trays under glass cloches, fairy lights over Pinewood Lane, and quiet corners waiting with a steaming mug.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <WavyIcingDivider />
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            {GALLERY_POSTCARDS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActivePhoto(photo)}
                className={`${photo.colSpan} text-left bg-surface-container-low rounded-md border border-outline-variant hover:border-secondary p-gutter-sm flex flex-col gap-gutter-xs transition-colors group`}
              >
                <div className="overflow-hidden rounded-sm w-full">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                  />
                </div>
                <div className="px-1 pt-1 flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-on-surface">{photo.caption}</span>
                  <span className="font-script text-script-md text-secondary">{photo.note}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePhoto(null)}
              className="fixed inset-0 bg-on-surface/60"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 max-w-3xl w-full bg-surface-container-low rounded-lg border border-outline-variant p-gutter-md"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo"
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant text-on-surface flex items-center justify-center shadow-sm hover:border-secondary"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full max-h-[70vh] object-cover rounded-md"
              />
              <div className="pt-gutter-md px-1 flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <h2 className="font-title text-title-lg text-on-surface">{activePhoto.caption}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant">{activePhoto.alt}</p>
                </div>
                <span className="font-script text-script-lg text-secondary">{activePhoto.note}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
