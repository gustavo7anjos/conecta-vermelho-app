export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand">
      <svg viewBox="0 0 48 48" aria-hidden="true" className="brand-mark">
        <path
          d="M14 9C17 2 31 2 34 9C38 18 25 30 16 43L7 36C16 24 31 12 29 9C27 6 20 6 19 10C18 16 30 27 41 36L32 43C21 30 10 19 14 9Z"
          fill="currentColor"
        />
        <circle cx="37" cy="9" r="4" fill="currentColor" />
      </svg>
      {!compact && (
        <span className="brand-words" aria-label="Conecta Saúde — Dezembro Vermelho">
          conecta
          <span>
            saúde<span className="brand-dot">.</span>
          </span>
        </span>
      )}
    </span>
  );
}
