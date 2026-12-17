import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { unaidsResources } from "@/data/science";
import { PageHeading, OfficialLink } from "@/components/conecta/common";
import { articles, infections, seo, sources } from "@/data/content";
import { useEffect, useState } from "react";
const KEY = "conecta-biblioteca-offline-v1";
type Item = (typeof infections)[number];
type Saved = { item: Item; savedAt: string };
export const Route = createFileRoute("/biblioteca")({
  head: () => seo("Biblioteca educativa", "Conecta Saúde — Dezembro Vermelho"),
  component: Page,
});
function Page() {
  const [saved, setSaved] = useState<Saved[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(raw))
        setSaved(
          infections.flatMap((item) => {
            const entry = raw.find(
              (x: Saved) => x?.item?.slug === item.slug && typeof x.savedAt === "string",
            );
            return entry ? [{ item, savedAt: entry.savedAt }] : [];
          }),
        );
    } catch {
      setMessage("Não foi possível ler a biblioteca local.");
    }
    setReady(true);
  }, []);
  function persist(next: Saved[]) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setSaved(next);
      setMessage("Biblioteca local atualizada.");
    } catch {
      setMessage("Não foi possível salvar. Verifique o espaço e as permissões do navegador.");
    }
  }
  function save() {
    const next = new Map(saved.map((x) => [x.item.slug, x]));
    for (const item of infections.filter((i) => selected.includes(i.slug)))
      next.set(item.slug, { item, savedAt: new Date().toISOString() });
    persist([...next.values()]);
  }
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="CONECTA SAÚDE • DEZEMBRO VERMELHO"
        title="Biblioteca educativa"
        description="Informações e referências para consultar e salvar."
      />
      <section id="acervo-unaids" className="my-6 scroll-mt-28 rounded-2xl border bg-card p-5 md:p-7">
        <h2 className="text-2xl font-bold">Acervo UNAIDS</h2>
        <p className="mb-4 mt-2">Explore materiais institucionais, campanhas, relatórios e dados sobre HIV e direitos humanos. Os links levam às páginas originais, com as condições de uso de cada material.</p>
        <div className="grid gap-3 md:grid-cols-2">
          {unaidsResources.map((item) => (
            <article key={item.url} className="rounded-xl border bg-background p-4">
              <span className="text-xs font-semibold text-primary">{item.type}</span>
              <h3 className="my-2 font-bold">{item.title}</h3>
              <p className="mb-3 text-sm">{item.description}</p>
              <OfficialLink href={item.url}>Consultar material original</OfficialLink>
            </article>
          ))}
        </div>
        <Link to="/ciencia" className="text-link mt-5">Conheça Ciência que transforma <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
      <section className="my-5 rounded-xl border bg-card p-4">
        <h2 className="text-xl font-bold">Minha biblioteca offline</h2>
        <p className="my-2">
          Salve resumos educativos neste navegador. O acesso à interface sem internet depende do
          cache da aplicação. Não são armazenados exames ou dados clínicos pessoais.
        </p>
        <fieldset disabled={!ready}>
          <legend className="font-semibold">Escolha os temas</legend>
          <div className="my-3 flex flex-wrap gap-3">
            <button
              type="button"
              className="text-link"
              onClick={() => setSelected(infections.map((i) => i.slug))}
            >
              Selecionar todos
            </button>
            <button type="button" className="text-link" onClick={() => setSelected([])}>
              Desmarcar todos
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {infections.map((i) => (
              <label
                key={i.slug}
                className="flex min-h-11 items-center gap-3 rounded-lg border p-2"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(i.slug)}
                  onChange={(e) =>
                    setSelected((v) =>
                      e.target.checked ? [...v, i.slug] : v.filter((s) => s !== i.slug),
                    )
                  }
                />
                {i.name}
              </label>
            ))}
          </div>
          <button
            type="button"
            disabled={!selected.length}
            className="my-3 rounded-lg bg-primary px-4 py-3 text-primary-foreground disabled:opacity-50"
            onClick={save}
          >
            Salvar {selected.length} temas no dispositivo
          </button>
        </fieldset>
        <p role="status">{message}</p>
        <p className="my-3 text-sm">
          {saved.length} temas salvos •{" "}
          {Math.ceil(new TextEncoder().encode(JSON.stringify(saved)).length / 1024)} KB de texto
          (estimativa)
        </p>
        {saved.map(({ item, savedAt }) => (
          <article key={item.slug} className="my-3 rounded-lg border p-3">
            <details>
              <summary className="cursor-pointer font-bold">{item.name}</summary>
              <p className="my-2 text-sm">
                Salvo em {new Date(savedAt).toLocaleDateString("pt-BR")}. Material educativo; não
                substitui avaliação profissional.
              </p>
              {[
                ["Definição", item.definition],
                ["Transmissão", item.transmission],
                ["Sintomas", item.symptoms],
                ["Tratamento", item.treatment],
                ["Complicações", item.complications],
                ["Vacinação e prevenção", item.vaccine],
              ].map(([label, value]) => (
                <div key={label} className="my-3">
                  <h3 className="font-semibold">{label}</h3>
                  <p>{value}</p>
                </div>
              ))}
              <OfficialLink href={item.source}>Consultar referência online</OfficialLink>
            </details>
            <button
              type="button"
              className="text-link mt-3"
              onClick={() => persist(saved.filter((x) => x.item.slug !== item.slug))}
            >
              Excluir {item.name} da biblioteca
            </button>
          </article>
        ))}
        {!!saved.length && (
          <button
            type="button"
            className="text-link"
            onClick={() => {
              if (window.confirm("Excluir todos os resumos salvos neste navegador?")) persist([]);
            }}
          >
            Excluir todos os resumos
          </button>
        )}
      </section>
      <section className="my-8"><h2 className="mb-2 text-2xl font-bold">Acervo temático</h2><p className="mb-5">Materiais de leitura organizados por assunto, com referências para aprofundamento.</p><div className="grid gap-4 md:grid-cols-2">{articles.map(a=><article key={a.slug} className="rounded-2xl border bg-card p-5"><span className="eyebrow text-primary">{a.category} • LEITURA</span><h3 className="my-2 text-xl font-bold">{a.title}</h3><p>{a.summary}</p><details className="my-4"><summary className="cursor-pointer font-semibold">Ler material educativo</summary>{a.sections.map(s=><div key={s.title} className="my-4"><h4 className="font-bold">{s.title}</h4><p>{s.text}</p></div>)}</details><OfficialLink href={a.source}>Referência do conteúdo</OfficialLink><button type="button" className="mt-3 rounded-lg border px-4 py-2" onClick={()=>{const blob=new Blob([a.title+'\n\n'+a.summary+'\n\n'+a.sections.map(s=>s.title+'\n'+s.text).join('\n\n')+'\n\nReferência: '+a.source+'\nMaterial educativo pendente de revisão técnica.'],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=a.slug+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}}>Baixar texto para leitura offline</button></article>)}</div></section><section className="my-8"><h2 className="mb-4 text-2xl font-bold">Publicações e campanhas oficiais</h2><div className="grid gap-4 md:grid-cols-2">{[["Cinco passos para a prevenção combinada","PDF • Ministério da Saúde / SES-MG","https://www.saude.mg.gov.br/wp-content/uploads/2025/01/cinco_passos_para_a_prevencao_combinada_ao_hiv_na_42165.pdf"],["Guia prático de gestão: doenças e infecções","PDF • Ministério da Saúde • 2025","https://www.gov.br/aids/pt-br/central-de-conteudo/publicacoes/2025/guia-pratico-de-gestao_modulo-i_doencas-e-infeccoes.pdf"],["Campanha HIV e aids","Campanha educativa • Ministério da Saúde","https://www.gov.br/saude/pt-br/campanhas-da-saude/2026/hiv-e-aids"],["Prevenção combinada","Leitura • Ministério da Saúde","https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada"],["HIV e aids","Leitura • Secretaria de Saúde de Minas Gerais","https://www.saude.mg.gov.br/aids/"],["Prevenção das ISTs","Leitura • Ministério da Saúde","https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/i/ist/prevencao"]].map(([title,type,url])=><article key={url} className="rounded-2xl border bg-card p-5"><span className="eyebrow text-primary">{type}</span><h3 className="my-3 text-lg font-bold">{title}</h3><OfficialLink href={url}>Abrir publicação original</OfficialLink></article>)}</div></section><h2 className="my-3 text-xl font-bold">Instituições e acervos complementares</h2><div className="mb-6 grid gap-4 md:grid-cols-2">{[{name:'Fiocruz',url:'https://portal.fiocruz.br/',desc:'Pesquisa, divulgação científica e saúde pública.'},{name:'UNAIDS Brasil',url:'https://unaids.org.br/',desc:'HIV, direitos humanos e enfrentamento do estigma.'},{name:'OPAS',url:'https://www.paho.org/pt',desc:'Saúde pública e orientações regionais.'},{name:'Biblioteca Virtual em Saúde',url:'https://bvsalud.org/',desc:'Pesquisa de literatura científica e técnica.'},{name:'Sociedade Brasileira de Infectologia',url:'https://infectologia.org.br/',desc:'Informação especializada em doenças infecciosas.'},{name:'Sociedade Brasileira de Dermatologia',url:'https://www.sbd.org.br/',desc:'Informações sobre saúde da pele.'}].map(x=><article key={x.name} className="rounded-2xl border bg-card p-5"><h3 className="font-bold">{x.name}</h3><p className="my-2">{x.desc}</p><OfficialLink href={x.url}>Explorar acervo externo</OfficialLink></article>)}</div><h2 className="my-3 text-xl font-bold">Referências institucionais</h2>
      <p className="mb-4">Links externos exigem conexão. Vídeos aguardam curadoria.</p>
      <div className="grid gap-3">
        {Object.entries(sources).map(([key, url]) => (
          <OfficialLink key={key} href={url}>
            {(
              {
                ist: "ISTs",
                diagnosis: "Diagnóstico",
                hiv: "HIV e AIDS",
                test: "Testagem",
                pep: "PEP",
                prep: "PrEP",
                prevention: "Prevenção combinada",
                condoms: "Preservativos",
                vaccine: "Vacinação e prevenção",
              } as Record<string, string>
            )[key] || key}{" "}
            — Ministério da Saúde
          </OfficialLink>
        ))}
      </div>
    </div>
  );
}
