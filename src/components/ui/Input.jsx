import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, className = '', containerClass = '', ...rest },
  ref
) {
  return (
    <div className={`mb-4 ${containerClass}`}>
      {label && <label className="label-base">{label}</label>}
      <input
        ref={ref}
        className={`input-base ${error ? 'input-error' : ''} ${className}`}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-brand-error">{error}</p>}
    </div>
  );
});

export default Input;
