export function PreventionVisual() {
  return (
    <figure className="my-5 rounded-2xl border bg-card p-4">
      <svg viewBox="0 0 360 180" role="img" aria-labelledby="prevention-title" className="mx-auto w-full max-w-xl">
        <title id="prevention-title">Prevenção combinada: proteção, testagem, vacinação e cuidado</title>
        <rect width="360" height="180" rx="16" fill="#fff1f2"/>
        <g fill="white" stroke="#be123c" strokeWidth="2">
          <rect x="15" y="15" width="155" height="68" rx="12"/>
          <rect x="190" y="15" width="155" height="68" rx="12"/>
          <rect x="15" y="97" width="155" height="68" rx="12"/>
          <rect x="190" y="97" width="155" height="68" rx="12"/>
          <path d="M92 24l15 6v10q0 12-15 18-15-6-15-18V30z"/>
          <rect x="253" y="25" width="30" height="28" rx="4"/>
          <path d="M260 39l5 5 10-12M80 125h24m-12-12v24M267 137c-30-18-8-36 0-21 8-15 30 3 0 21z" fill="none" strokeLinecap="round"/>
        </g>
        <g fill="#881337" fontSize="12" fontWeight="600" textAnchor="middle">
          <text x="92" y="73">Proteção</text><text x="267" y="73">Testagem</text>
          <text x="92" y="155">Vacinação</text><text x="267" y="155">Cuidado</text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-muted-foreground">Ilustração original do Conecta Saúde. Conceitos educativos: <a className="text-link" href="https://www.gov.br/aids/pt-br" target="_blank" rel="noopener noreferrer">Ministério da Saúde</a>.</figcaption>
    </figure>
  );
}
