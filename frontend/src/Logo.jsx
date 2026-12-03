export default function Logo({ size = 40 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="1.25" y="1.25" width="61.5" height="61.5" rx="18" stroke="currentColor" strokeWidth="1.25" />
      <path d="M16 44c8-18 12-22 16-22s8 8 16 8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <circle cx="16" cy="44" r="2.1" fill="currentColor" />
      <circle cx="48" cy="30" r="2.1" fill="currentColor" />
    </svg>
  );
}
