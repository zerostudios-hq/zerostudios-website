/** Logo-Zeichen von Zero Studios: eine Null mit Schrägstrich. Für helle Flächen. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="9" y="5" width="14" height="22" rx="7" stroke="#2b2d42" strokeWidth="3.6" />
      <path d="M12.8 19.2 19.2 12.8" stroke="#ff5d8f" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}
