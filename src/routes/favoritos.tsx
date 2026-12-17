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
export const Route = createFileRoute("/favoritos")({
  head: () => seo("Meus favoritos", "Conecta Vermelho"),
  component: Page,
});
function Page() {
  const { preferences, clear } = usePreferences();
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="CONECTA VERMELHO"
        title="Meus favoritos"
        description="Informação, conhecimento e cuidado."
      />
      {!preferences.favorites.length && (
        <EmptyState title="Nenhum favorito" description="Salve conteúdos para consultar depois." />
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {infections
          .filter((i) => preferences.favorites.includes("ist:" + i.slug))
          .map((i) => (
            <div key={i.slug} className="rounded-xl border bg-card p-5">
              <Link to="/ists/$slug" params={{ slug: i.slug }}>
                {i.name}
              </Link>
              <SaveButton id={"ist:" + i.slug} />
            </div>
          ))}
        {articles
          .filter((a) => preferences.favorites.includes("article:" + a.slug))
          .map((a) => (
            <div key={a.slug} className="rounded-xl border bg-card p-5">
              <Link to="/conteudo/$slug" params={{ slug: a.slug }}>
                {a.title}
              </Link>
              <SaveButton id={"article:" + a.slug} />
            </div>
          ))}
      </div>
    </div>
  );
}
