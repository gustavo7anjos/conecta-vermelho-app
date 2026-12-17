import { createFileRoute, Link } from "@tanstack/react-router";
import {
  PageHeading,
  ContentCard,
  SourceNote,
  SaveButton,
  EmptyState,
  OfficialLink,
} from "@/components/conecta/common";
import {
  articles,
  infections,
  preventionMethods,
  faqs,
  myths,
  quizQuestions,
  glossary,
  normalize,
  seo,
  sources,
} from "@/data/content";
import { usePreferences } from "@/components/conecta/preferences";
import { useState } from "react";
export const Route = createFileRoute("/faq")({
  head: () => seo("Conecta Responde", "Conecta Vermelho"),
  component: Page,
});
function Page() {
  const [query, setQuery] = useState("");
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="CONECTA VERMELHO"
        title="Conecta Responde"
        description="Informação, conhecimento e cuidado."
      />
      <input
        className="my-4 w-full rounded-xl border bg-card p-4"
        aria-label="Pesquisar perguntas"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Pesquisar dúvidas"
      />
      <div className="grid gap-3">
        {faqs
          .filter((f) => normalize(f.question + " " + f.answer).includes(normalize(query)))
          .map((f) => (
            <details key={f.question} className="rounded-xl border bg-card p-5">
              <summary className="cursor-pointer font-semibold">{f.question}</summary>
              <p className="my-3">{f.answer}</p>
              <Link className="text-link" to="/conteudo/$slug" params={{ slug: f.slug }}>
                Saiba mais
              </Link>
            </details>
          ))}
      </div>
    </div>
  );
}
