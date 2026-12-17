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
export const Route = createFileRoute("/mitos")({
  head: () => seo("Mitos e verdades", "Conecta Vermelho"),
  component: Page,
});
function Page() {
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="CONECTA VERMELHO"
        title="Mitos e verdades"
        description="Informação, conhecimento e cuidado."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {myths.map((m) => (
          <details key={m.statement} className="rounded-xl border bg-card p-5">
            <summary className="cursor-pointer font-semibold">{m.statement}</summary>
            <p className="my-3 font-bold text-primary">{m.truth ? "Verdade" : "Mito"}</p>
            <p>{m.explanation}</p>
            <OfficialLink href={m.source}>Referência</OfficialLink>
          </details>
        ))}
      </div>
    </div>
  );
}
