import React from 'react';
import { FourPointStar } from '../illustrations/StitchIllustrations';

export function AnnouncementBar() {
  return (
    <div className="bg-secondary text-on-secondary border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-sm flex items-center justify-center gap-gutter-sm text-center">
        <FourPointStar className="w-3.5 h-3.5 text-strawberry-milk shrink-0" />
        <p className="font-label text-label-md uppercase tracking-widest">
          The Christmas collection has arrived!
        </p>
        <FourPointStar className="w-3.5 h-3.5 text-strawberry-milk shrink-0" />
      </div>
    </div>
  );
}
