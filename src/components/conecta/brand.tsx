import { useId } from "react";

export function Brand({ compact = false }: { compact?: boolean }) {
  const gradientId = useId();
  return (
    <span className="brand">
      <svg viewBox="0 0 48 48" aria-hidden="true" className="brand-mark">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="90%" x2="100%" y2="10%">
            <stop offset="0%" stopColor="#500516" />
            <stop offset="40%" stopColor="#b20925" />
            <stop offset="72%" stopColor="#e82b40" />
            <stop offset="100%" stopColor="#79091f" />
          </linearGradient>
        </defs>
        <path
          d="M14 9C17 2 31 2 34 9C38 18 25 30 16 43L7 36C16 24 31 12 29 9C27 6 20 6 19 10C18 16 30 27 41 36L32 43C21 30 10 19 14 9Z"
          fill={`url(#${gradientId})`}
        />
        <circle cx="37" cy="9" r="4" fill={`url(#${gradientId})`} />
      </svg>
      {!compact && (
        <span className="brand-words" aria-label="Conecta Vermelho">
          conecta
          <span>
            vermelho<span className="brand-dot">.</span>
          </span>
        </span>
      )}
    </span>
  );
}
