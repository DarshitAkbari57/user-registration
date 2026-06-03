export default function RegistrationCard({ title, subtitle, children, className = '', maxWidth = 'max-w-md' }) {
  return (
    <div className={`card-shell ${maxWidth} ${className}`}>
      {title && (
        <h1 className="text-center text-2xl font-bold text-brand-navy">{title}</h1>
      )}
      {subtitle && (
        <p className="mt-2 text-center text-sm text-gray-500">{subtitle}</p>
      )}
      <div className={title || subtitle ? 'mt-6' : ''}>{children}</div>
    </div>
  );
}
