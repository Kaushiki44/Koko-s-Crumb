import React from 'react';

export function InputField({
  label,
  id,
  hint,
  error,
  icon: Icon,
  className = '',
  inputClassName = '',
  ...props
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <label htmlFor={id} className={`flex flex-col gap-gutter-xs w-full ${className}`}>
      {label && (
        <span className="font-label text-label-md text-on-surface">{label}</span>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="w-4 h-4 absolute left-gutter-md text-on-surface-variant pointer-events-none"
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          aria-describedby={errorId || hintId}
          className={`w-full ${Icon ? 'pl-10' : 'px-gutter-md'} pr-gutter-md py-gutter-sm rounded-xs bg-surface border ${
            error ? 'border-error focus:border-error focus:ring-error' : 'border-outline-variant focus:border-accent focus:ring-accent'
          } text-on-surface placeholder:text-on-surface-variant focus:ring-1 focus:outline-none transition-colors duration-state-change ${inputClassName}`}
          {...props}
        />
      </div>
      {error && (
        <span id={errorId} className="font-body text-body-sm text-error">
          {error}
        </span>
      )}
      {!error && hint && (
        <span id={hintId} className="font-body text-body-sm text-on-surface-variant">
          {hint}
        </span>
      )}
    </label>
  );
}
