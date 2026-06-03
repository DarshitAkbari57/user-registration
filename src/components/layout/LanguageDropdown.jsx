export default function LanguageDropdown() {
  return (
    <div className="flex items-center gap-2 text-xs text-brand-navy">
      <span>Language</span>
      <span className="inline-flex items-center gap-1 rounded px-2 py-1">
        <span aria-hidden>🇺🇸</span>
        <span>En</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 4l3 3 3-3" stroke="#1B3D5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}
