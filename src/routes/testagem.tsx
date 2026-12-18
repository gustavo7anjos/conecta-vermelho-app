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
export const Route = createFileRoute("/testagem")({
  head: () => seo("Testagem sem medo", "Conecta Vermelho"),
  component: Page,
});
function Page() {
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="CONECTA VERMELHO"
        title="Testagem sem medo"
        description="Informação, conhecimento e cuidado."
      />
      <figure className="my-6 overflow-hidden rounded-2xl border bg-card">
        <img src="/atendimento/testagem.jpg" decoding="async" alt="Fotografia ilustrativa sobre testagem em saúde" className="block w-full max-h-[420px] object-contain bg-muted" />
      </figure>
      {articles
        .filter((a) => a.slug === "testagem")
        .map((a) => (
          <div key={a.slug} className="grid gap-4">
            {a.sections.map((s) => (
              <section key={s.title} className="rounded-xl border bg-card p-5">
                <h2 className="font-bold">{s.title}</h2>
                <p>{s.text}</p>
              </section>
            ))}
            <SourceNote source={a.source} />
          </div>
        ))}
      <Link className="text-link" to="/atendimento">
        Encontrar atendimento
      </Link>
    </div>
  );
}
