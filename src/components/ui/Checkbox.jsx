export default function Checkbox({ checked, onChange, children, id }) {
  const safeId = id || `cb-${Math.random().toString(36).slice(2)}`;
  return (
    <label htmlFor={safeId} className="flex items-start gap-2 text-xs text-brand-navy cursor-pointer">
      <input
        id={safeId}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="hidden"
      />
      <span
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
          checked ? 'border-brand-coral bg-brand-coral' : 'border-gray-400 bg-white'
        }`}
        aria-hidden
      >
        {checked && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      </span>
      <span>{children}</span>
    </label>
  );
}
