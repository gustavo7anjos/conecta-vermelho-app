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
export const Route = createFileRoute("/academia")({
  head: () => seo("Academia Conecta", "Conecta Vermelho"),
  component: Page,
});
function Page() {
  const { preferences, clear } = usePreferences();
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="CONECTA VERMELHO"
        title="Academia Conecta"
        description="Informação, conhecimento e cuidado."
      />
      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-xl font-bold">Seu aprendizado</h2>
        <p>Melhor pontuação: {preferences.quizBest}%</p>
        <Link to="/quiz" className="text-link">
          Começar quiz
        </Link>
      </section>
      <h2 className="my-4 text-xl font-bold">Glossário</h2>
      <dl className="grid gap-3">
        {glossary.map(([term, definition]) => (
          <div key={term} className="rounded-xl border bg-card p-4">
            <dt className="font-bold">{term}</dt>
            <dd>{definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
