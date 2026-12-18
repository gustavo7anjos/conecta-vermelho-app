import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles, seo } from "@/data/content";
import { PageHeading, SourceNote, ReadMeta } from "@/components/conecta/common";
export const Route = createFileRoute("/conteudo/$slug")({
  loader: ({ params }) => {
    const a = articles.find((a) => a.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) =>
    seo(loaderData?.title ?? "Conteúdo", loaderData?.summary ?? "Educação em saúde"),
  component: Page,
});
const illustrations: Record<string, string[]> = {pep:["pep","pep-72h"],prep:["prep","prep-pep"],indetectavel:["indetectavel"]};
function ArticleArt({name,title}:{name:string;title:string}) {
 const [failed,setFailed]=useState(false);
 return failed?null:<figure className="my-6"><img src={name === "preservativo-interno" ? "/feed/- preservativo-interno.webp" : "/feed/"+name+".webp"} alt={"Material educativo: "+title} className="mx-auto block h-auto w-full max-w-md rounded-xl" loading="lazy" onError={()=>setFailed(true)}/><figcaption className="mt-2 text-center text-sm text-muted-foreground">Ilustração educativa — Conecta Vermelho</figcaption></figure>;
}
function ExternalGuide({ source }: { source: string }) {
  const [failed, setFailed] = useState(false);
  const imageUrl = "/feed/guia-preservativo-externo.png";
  return (
    <section aria-labelledby="guia-externo" className="my-6 rounded-2xl border bg-card p-4 sm:p-6">
      <h2 id="guia-externo" className="mb-4 text-2xl font-bold">Guia visual</h2>
      <figure className="mx-auto max-w-[719px]">
        {failed ? (
          <div className="flex min-h-32 items-center justify-center rounded-lg border border-dashed bg-muted/30 p-4 text-center text-sm text-muted-foreground">
            Guia visual em preparação.
          </div>
        ) : (
          <a
            href={imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ampliar imagem do guia visual (abre em nova aba)"
            className="block"
          >
            <img
              src={imageUrl}
              alt="Guia visual de utilização do preservativo externo."
              width={719}
              height={313}
              className="block h-auto w-full rounded-lg"
              onError={() => setFailed(true)}
            />
          </a>
        )}
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
          {!failed && (
            <a className="text-link" href={imageUrl} target="_blank" rel="noopener noreferrer">
              Ampliar imagem
            </a>
          )}
          <a className="text-link" href={source} target="_blank" rel="noopener noreferrer">
            Consultar guia oficial do Ministério da Saúde
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
const articleReferences: Record<string, [string, string][]> = {
  "testagem": [
    [
      "Diagnóstico e testagem do HIV",
      "https://www.gov.br/aids/pt-br/assuntos/hiv-aids/diagnostico"
    ],
    [
      "Testes para HIV, sífilis e hepatites",
      "https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/diagnosticar-e-tratar-as-pessoas-com-ist-e-hv"
    ]
  ],
  "transmissao-vertical": [
    [
      "Prevenção da transmissão vertical",
      "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/aids-hiv/prevencao-a-transmissao-vertical"
    ],
    [
      "Cuidados antes, durante e após o parto",
      "https://www.gov.br/aids/pt-br/assuntos/transmissao-vertical"
    ]
  ],
  "direitos": [
    [
      "Direitos das pessoas vivendo com HIV",
      "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/aids-hiv/direitos-das-pessoas-que-vivem-com-hiv-aids/direitos-das-pessoas-que-vivem-com-hiv-aids"
    ],
    [
      "Lei de combate à discriminação (Lei nº 12.984/2014)",
      "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12984.htm"
    ],
    [
      "Tratamento como prevenção (I = I)",
      "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/aids-hiv/tratamento-como-prevencao"
    ]
  ],
  "consentimento": [
    [
      "Direitos das pessoas usuárias do SUS",
      "https://www.gov.br/saude/pt-br/sus/sus"
    ],
    [
      "Lei de proteção do sigilo (Lei nº 14.289/2022)",
      "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14289.htm"
    ],
    [
      "Canais de atendimento e Ouvidoria do SUS",
      "https://www.gov.br/saude/pt-br/canais-de-atendimento"
    ],
    [
      "Contracepção e saúde reprodutiva",
      "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-mulher/saude-sexual-e-reprodutiva/contracepcao/contracepcao/"
    ]
  ]
};
function Page() {
  const a = Route.useLoaderData();
  return (
    <article className="page-container">
      <Link to="/prevencao" className="text-link">
        Explorar prevenção
      </Link>
      <PageHeading
        eyebrow={a.category}
        title={a.title}
        description={a.slug === "preservativo-interno" ? undefined : a.summary}
      />
      {(a.slug === "preservativo-interno" || a.slug === "preservativo-externo") && <ArticleArt key={a.slug} name={a.slug} title={a.title} />}
      {a.slug === "testagem" && (
        <section className="my-6 space-y-4 rounded-2xl border bg-card p-5">
          <img src="/atendimento/testagem.jpg" alt="Fotografia ilustrativa de testagem em saúde" className="w-full max-h-[420px] rounded-xl object-contain bg-muted" />
          <h2 className="text-2xl font-bold">Uma gotinha de sangue, poucos minutos</h2>
          <p>O teste rápido é gratuito no SUS, sigiloso e geralmente causa apenas um pequeno desconforto. O resultado costuma ficar disponível em até 30 minutos, dependendo do teste.</p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Acolhimento e orientação pela equipe de saúde.</li>
            <li>Higienização e coleta de uma pequena amostra de sangue com material descartável, quando esse for o tipo de teste indicado.</li>
            <li>Processamento do teste e espera pelo resultado.</li>
            <li>Orientação sobre o resultado, confirmação quando necessária e janela diagnóstica.</li>
          </ol>
          <p>Não espere sintomas para conversar com a equipe sobre testagem regular.</p>
        </section>
      )}
      {(a.slug === "preservativo-interno" || a.slug === "preservativo-externo") && (
        <section className="my-6 rounded-2xl border bg-card p-5">
          <h2 className="text-xl font-bold">Cuidados para uma proteção eficaz</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Confira a validade e a integridade da embalagem.</li>
            <li>Conserve em local fresco, longe do calor e de objetos cortantes.</li>
            <li>Utilize um preservativo novo a cada relação e siga as instruções da embalagem.</li>
            <li>Use lubrificante compatível com o material do preservativo.</li>
            <li>Não utilize preservativo interno e externo simultaneamente.</li>
            <li>Se houver rompimento ou deslocamento, procure orientação de saúde sem demora.</li>
          </ul>
          <p className="mt-3">Preservativos são disponibilizados gratuitamente pelo SUS.</p>
        </section>
      )}
      {(a.slug === "prep" || a.slug === "pep" || a.slug === "indetectavel") && (
        <figure className="mx-auto my-6 w-full max-w-[1040px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#790a19] via-[#bd172a] to-[#700916] p-1.5 shadow-lg sm:p-2">
          <a
            href={`/feed/${a.slug}-capa.webp`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ampliar capa educativa (abre em nova aba)"
            className="block rounded-xl"
          >
            <img
              src={`/feed/${a.slug}-capa.webp`}
              alt={
                a.slug === "prep"
                  ? "PrEP: prevenção do HIV antes da exposição, com testagem e acompanhamento. Disponível no SUS."
                  : a.slug === "pep"
                    ? "PEP: procure atendimento imediatamente. Deve ser iniciada em até 72 horas após a exposição; para HIV, são 28 dias de tratamento quando indicada. Disponível no SUS."
                    : "Indetectável = intransmissível. Com tratamento e carga viral indetectável mantida, não há transmissão sexual do HIV. Tratamento contínuo, carga viral indetectável, respeito e cuidado."
              }
              width={1774}
              height={887}
              className="block h-auto w-full rounded-xl"
              fetchPriority="high"
            />
          </a>
        </figure>
      )}
      {a.slug === "preservativo-interno" && (
        <section aria-labelledby="guia-interno" className="my-6 rounded-2xl border bg-card p-4 sm:p-6">
          <h2 id="guia-interno" className="mb-4 text-2xl font-bold">Guia visual</h2>
          <figure className="mx-auto max-w-[719px]">
            <a
              href="/feed/guia-preservativo-interno.png"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ampliar imagem do guia visual (abre em nova aba)"
              className="block"
            >
              <img
                src="/feed/guia-preservativo-interno.png"
                alt="Guia de utilização do preservativo interno em quatro etapas, com ilustrações ocultadas."
                width={719}
                height={313}
                className="block h-auto w-full rounded-lg"
              />
            </a>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
              <a className="text-link" href="/feed/guia-preservativo-interno.png" target="_blank" rel="noopener noreferrer">
                Ampliar imagem
              </a>
              <a className="text-link" href={a.source} target="_blank" rel="noopener noreferrer">
                Consultar guia oficial do Ministério da Saúde
              </a>
            </figcaption>
          </figure>
        </section>
      )}
      {a.slug === "preservativo-externo" && <ExternalGuide source={a.source} />}
      {a.slug === "testagem" && (
        <section className="my-6 rounded-2xl border border-primary/20 bg-card p-5 sm:p-6" aria-labelledby="buscar-testagem">
          <h2 id="buscar-testagem" className="text-2xl font-bold">Onde fazer a testagem?</h2>
          <p className="mt-2 leading-relaxed">Encontre unidades do SUS e Centros de Testagem e Aconselhamento na área de atendimento do Conecta Vermelho.</p>
          <Link
            to="/atendimento"
            className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Buscar atendimento para testagem
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Possível exposição recente ao HIV? Procure um serviço de saúde imediatamente.
            {" "}<Link to="/conteudo/$slug" params={{ slug: "pep" }} className="text-link">Saiba mais sobre a PEP.</Link>
          </p>
        </section>
      )}
      <div className="my-5 flex items-center justify-between">
        <ReadMeta />
        
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
        <div className="min-w-0 space-y-6">
          {a.slug !== "prep" && a.slug !== "pep" && a.slug !== "indetectavel" && illustrations[a.slug]?.slice(0,1).map(name=><ArticleArt key={name} name={name} title={a.title}/>)}
          {a.sections.map((s, i) => (
            <section
              id={"secao-" + i}
              key={s.title}
              className="scroll-mt-24 border-b pb-6"
            >
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="mt-3 leading-relaxed">{s.text}</p>
            </section>
          ))}
          {illustrations[a.slug]?.slice(1).map(name=><ArticleArt key={name} name={name} title={a.title}/>)}
        </div>
        <nav aria-label="Neste artigo" className="self-start border-l pl-5">
          <h2 className="font-bold">Neste artigo</h2>
          {a.sections.map((s, i) => (
            <a key={s.title} className="my-3 block text-sm text-primary" href={"#secao-" + i}>
              {s.title}
            </a>
          ))}
        </nav>
      </div>
      {a.slug === "vacinacao" && (
        <section className="my-6 rounded-2xl border bg-card p-5">
          <h2 className="text-xl font-bold">Fontes oficiais sobre vacinação</h2>
          <ul className="mt-3 space-y-3">
            <li>
              <a className="text-link" href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/h/hpv" target="_blank" rel="noopener noreferrer">HPV: prevenção e vacinação</a>
            </li>
            <li>
              <a className="text-link" href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/h/hepatites-virais/hepatite-b/hepatite-b" target="_blank" rel="noopener noreferrer">Hepatite B: prevenção e vacinação</a>
            </li>
            <li>
              <a className="text-link" href="https://www.gov.br/saude/pt-br/vacinacao/calendario" target="_blank" rel="noopener noreferrer">Calendário Nacional de Vacinação</a>
            </li>
          </ul>
        </section>
      )}
      {articleReferences[a.slug] && (
        <section className="my-6 rounded-2xl border bg-card p-5">
          <h2 className="text-xl font-bold">Fontes oficiais para consulta</h2>
          <ul className="mt-3 space-y-3">
            {articleReferences[a.slug].map(([label, href]) => (
              <li key={href}>
                <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <SourceNote source={a.source} />
    </article>
  );
}
