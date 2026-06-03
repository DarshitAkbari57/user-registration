export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const cls = variant === 'outline' ? 'btn-outline' : 'btn-primary';
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${cls} ${className}`}
      {...rest}
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
            <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" className="opacity-75" />
          </svg>
          <span>Please wait...</span>
        </span>
      ) : children}
    </button>
  );
}
