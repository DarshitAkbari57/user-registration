export default function OTPInput({ digits, setRef, onChange, onKeyDown, onPaste, disabled = false }) {
  return (
    <div className="flex justify-center gap-2 sm:gap-3" onPaste={onPaste}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={setRef(i)}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          value={d}
          onChange={(e) => onChange(i, e.target.value)}
          onKeyDown={(e) => onKeyDown(i, e)}
          disabled={disabled}
          className="h-12 w-10 sm:h-14 sm:w-12 text-center text-lg font-semibold rounded-md border border-brand-input-border focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/10"
        />
      ))}
    </div>
  );
}
