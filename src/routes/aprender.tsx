import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ArrowUpRight, BookOpen } from "lucide-react";

import { infections, seo } from "@/data/content";
import { PageHeading, EmptyState } from "@/components/conecta/common";

export const Route = createFileRoute("/aprender")({
  head: () =>
    seo("Pesquisar na Central de ISTs", "Conheça as infecções sexualmente transmissíveis."),
  component: AprenderPage,
});

const categories = ["Todos", "Vírus", "Bactéria", "Protozoário", "Síndrome"];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function AprenderPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");

  const filtered = infections.filter((infection) => {
    const matchesCategory = category === "Todos" || infection.type === category;

    const matchesSearch = normalize(infection.name + " " + infection.agent).includes(
      normalize(search.trim()),
    );

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-container">
      <Link to="/hiv" className="text-link mb-5 inline-block">
        Voltar à Central de ISTs
      </Link>
      <PageHeading
        eyebrow="CONHECIMENTO QUE PROTEGE"
        title="Pesquisar na Central de ISTs"
        description="Conheça as infecções, suas formas de transmissão, prevenção e cuidado."
      />

      <div className="relative my-6">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          size={20}
        />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Pesquisar HIV, sífilis, HPV..."
          aria-label="Pesquisar infecções"
          className="w-full rounded-xl border bg-background py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              category === item ? "bg-primary text-primary-foreground" : "bg-card hover:bg-accent"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
        {filtered.length} temas encontrados
      </p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((infection) => (
          <Link
            key={infection.slug}
            to="/ists/$slug"
            params={{ slug: infection.slug }}
            className="content-card"
          >
            <span className="icon-tile">
              <BookOpen size={24} />
            </span>

            <span className="eyebrow text-primary">{infection.type}</span>

            <h3>{infection.name}</h3>

            <p className="line-clamp-3">{infection.definition}</p>

            <span className="mt-3 text-sm font-medium text-primary">Saiba mais</span>

            <span className="card-arrow">
              <ArrowUpRight size={20} />
            </span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState
          title="Nenhum tema encontrado"
          description="Tente pesquisar outro termo ou selecionar uma categoria diferente."
        />
      )}

      <aside className="source-note mt-8">
        <strong>Informação com responsabilidade</strong>
        <p>
          Este conteúdo possui finalidade educativa e aguarda validação técnica profissional. Não
          substitui avaliação médica ou testagem.
        </p>
      </aside>
    </div>
  );
}
