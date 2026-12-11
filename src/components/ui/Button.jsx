import React from 'react';

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-gutter-xs rounded-full font-label transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary';

  const variants = {
    primary: disabled
      ? 'bg-surface-container-high text-on-surface-variant border border-outline-variant opacity-60 cursor-not-allowed'
      : 'bg-primary text-on-primary border border-primary hover:bg-secondary hover:border-secondary active:opacity-90',
    secondary:
      'bg-surface-container-low text-on-surface border border-secondary hover:bg-surface-container-high active:opacity-90',
    outline:
      'bg-surface-container-low text-on-surface border border-outline-variant hover:border-secondary hover:bg-surface-container',
    ghost: 'bg-transparent text-secondary hover:bg-surface-container',
  };

  const sizes = {
    sm: 'px-gutter-md py-gutter-xs text-label-md',
    md: 'px-gutter-lg py-gutter-sm text-label-lg',
    lg: 'px-gutter-lg py-gutter-md text-label-lg',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
