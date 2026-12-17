// Public sources; snapshot retrieved on 17/12/2026. No personal data is collected.
export const scienceSources = {
  global: "https://www.unaids.org/sites/default/files/2026-11/20261124_Global_HIV_Factsheet.pdf",
  statistics: "https://unaids.org.br/estatisticas/",
  dataset: "https://aidsinfo.unaids.org/dataset",
  brazil: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/boletins/epidemiologicos/especiais/2026/boletim-epidemiologico-hiv-aids-2026.pdf/view",
  brazilNews: "https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/pela-primeira-vez-em-40-anos-brasil-registra-queda-em-infeccoes-pelo-hiv-casos-de-aids-e-mortalidade",
} as const;

export const scienceComparisons = {
  treatment: { label: "Acesso ao tratamento", title: "Mais pessoas recebendo tratamento", unit: "milhões de pessoas", values: [7.6, 32.1], ranges: ["6,7–7,9 milhões", "28,2–33,4 milhões"], summary: "A ampliação do acesso à terapia antirretroviral é uma conquista da resposta global ao HIV." },
  prevention: { label: "Prevenção", title: "Novas infecções por HIV", unit: "milhões de pessoas", values: [2.1, 1.2], ranges: ["1,6–2,9 milhões", "0,95–1,7 milhão"], summary: "As estimativas globais indicam queda nas novas infecções entre 2010 e 2025. Ampliar o acesso à prevenção continua essencial." },
} as const;

export const unaidsResources = [
  { title: "Viver Positivo", type: "Campanha • 2026", description: "Histórias de mulheres vivendo com HIV, autonomia e enfrentamento do estigma.", url: "https://unaids.org.br/2026/12/unaids-mcnp-e-onu-mulheres-lancam-campanha-viver-positivo/" },
  { title: "Publicações e relatórios", type: "Acervo • Português", description: "Pesquisas, guias e materiais informativos organizados por ano.", url: "https://unaids.org.br/relatorios-e-publicacoes/" },
  { title: "Atue em sua comunidade", type: "Materiais para download", description: "Cartazes, folders e recursos de campanhas sobre PrEP e PEP.", url: "https://unaids.org.br/atue-em-sua-comunidade/" },
  { title: "Campanhas mundiais contra a aids", type: "Acervo • Internacional", description: "Campanhas anuais de conscientização, prevenção, equidade e direitos humanos.", url: "https://www.unaids.org/en/World_AIDS_Day" },
  { title: "AIDSinfo", type: "Dados para pesquisa", description: "Conjuntos de dados epidemiológicos do UNAIDS para consulta e download.", url: scienceSources.dataset },
  { title: "Campanha Zero Discriminação", type: "Campanha • Direitos humanos", description: "Materiais e mensagens sobre respeito e igualdade.", url: "https://unaids.org.br/2020/02/dia-mundial-de-zero-discriminacao-2020-foca-em-mulheres-e-meninas/" },
] as const;
