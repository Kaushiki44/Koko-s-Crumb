import React from 'react';

export function Badge({ variant = 'cranberry', className = '', children }) {
  const styles = {
    cranberry: 'bg-secondary text-on-secondary',
    sage: 'bg-tertiary text-on-tertiary',
    blush: 'bg-surface-container text-on-surface',
    outline: 'bg-surface-container-low border border-outline-variant text-on-surface',
    soldout: 'bg-surface-container-high text-on-surface',
  };

  return (
    <span
      className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm uppercase tracking-wider ${
        styles[variant] || styles.cranberry
      } ${className}`}
    >
      {children}
    </span>
  );
}
