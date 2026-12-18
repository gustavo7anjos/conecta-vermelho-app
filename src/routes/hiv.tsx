import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, ShieldCheck, Search } from "lucide-react";
import { PageHeading, SectionHeading, ContentCard } from "@/components/conecta/common";
import { articles, infections, seo } from "@/data/content";
export const Route = createFileRoute("/hiv")({
  head: () =>
    seo("Central de ISTs", "Enciclopédia de HIV e outras infecções sexualmente transmissíveis"),
  component: Page,
});
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const filters = ["Todos", "Vírus", "Bactéria", "Protozoário", "Parasita", "Síndrome"] as const;
function Page() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const term = normalize(query.trim());
  const results = infections.filter(
    (i) =>
      (filter === "Todos" || i.type === filter) &&
      normalize([i.name, i.agent, i.definition].join(" ")).includes(term),
  );
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="CONECTA SAÚDE — DEZEMBRO VERMELHO • ENCICLOPÉDIA"
        title="Central de ISTs"
        description="Explore informações educativas sobre ISTs, diagnóstico, tratamento e prevenção. A AIDS é uma condição decorrente da infecção pelo HIV, não uma IST distinta."
      />
      <section id="hiv-e-aids" className="mb-10 scroll-mt-28 rounded-3xl bg-campaign p-6 text-white md:p-10">
        <span className="eyebrow">DESTAQUE • HIV E AIDS</span>
        <h2 className="my-4 text-3xl font-bold">HIV e AIDS não são a mesma coisa.</h2>
        <p className="mb-6 max-w-3xl">
          HIV é o vírus que afeta o sistema imunológico. A AIDS é a fase avançada da infecção pelo
          HIV. Com tratamento adequado, é possível evitar essa evolução.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {infections
            .filter((i) => ["hiv", "aids"].includes(i.slug))
            .map((i) => (
              <Link
                key={i.slug}
                to="/ists/$slug"
                params={{ slug: i.slug }}
                className="rounded-2xl border border-white/30 bg-white/10 p-6"
              >
                <h3 className="mb-3 text-2xl font-bold">{i.name}</h3>
                <p>{i.definition}</p>
                <span className="mt-4 flex items-center gap-2 font-semibold">
                  Conheça em detalhes <ArrowUpRight size={20} />
                </span>
              </Link>
            ))}
        </div>
      </section>
      <section id="explorar-ists" className="mb-10 scroll-mt-28">
        <SectionHeading
          title="Explore todos os temas"
          description="Pesquise pelo nome ou agente causador e filtre por categoria."
        />
        <div className="mb-5 space-y-4 rounded-2xl border bg-card p-4">
          <label htmlFor="ist-search" className="block font-semibold">
            Pesquisar na Central
          </label>
          <div className="flex items-center gap-2 rounded-xl border px-3">
            <Search size={20} aria-hidden="true" />
            <input
              id="ist-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex.: sífilis, HIV, hepatite"
              className="min-h-12 w-full min-w-0 bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
          <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={
                  "min-h-11 rounded-full border px-4 text-sm font-semibold " +
                  (filter === f ? "bg-primary text-primary-foreground" : "bg-background")
                }
              >
                {f}
              </button>
            ))}
          </div>
          <p role="status" className="text-sm">
            {results.length} de {infections.length} temas encontrados
          </p>
        </div>
        {results.length === 0 ? (
          <div className="rounded-xl border p-6">
            <p>Nenhum tema encontrado.</p>
            <button
              type="button"
              className="text-link mt-3"
              onClick={() => {
                setQuery("");
                setFilter("Todos");
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((i) => (
              <Link
                key={i.slug}
                to="/ists/$slug"
                params={{ slug: i.slug }}
                className="content-card"
              >
                <span className="icon-tile">
                  <BookOpen size={22} aria-hidden="true" />
                </span>
                <span className="eyebrow text-primary">{i.type}</span>
                <h3>{i.name}</h3>
                <p>{i.definition}</p>
                <span className="mt-auto flex items-center gap-2 pt-3 font-semibold text-primary">
                  Saiba mais <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
      <section>
        <SectionHeading
          title="Prevenção e cuidado"
          description="Estratégias para proteger a saúde e acessar o SUS."
          to="/prevencao"
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {articles
            .filter((a) =>
              [
                "prep",
                "pep",
                "preservativo-interno",
                "preservativo-externo",
                "testagem",
                "vacinacao",
              ].includes(a.slug),
            )
            .map((a) => (
              <ContentCard
                key={a.slug}
                slug={a.slug}
                title={a.title}
                description={a.summary}
                icon={ShieldCheck}
              />
            ))}
        </div>
      </section>
    </div>
  );
}
