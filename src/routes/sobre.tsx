import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "@/components/conecta/common";
import { seo } from "@/data/content";
export const Route = createFileRoute("/sobre")({
  head: () => seo("Sobre", "Conheça o projeto"),
  component: Page,
});
function Page() {
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="NOSSA MISSÃO"
        title="Tecnologia que cuida"
        description="Informação acessível, ciência e respeito."
      />
      <section className="rounded-2xl border bg-card p-6">
        <h2 className="text-xl font-bold">Conecta Saúde — Dezembro Vermelho</h2>
        <p>
          Projeto acadêmico interdisciplinar de tecnologia e saúde, voltado à educação e à prevenção
          de ISTs.
        </p>
        <h2 className="mt-6 text-xl font-bold">Responsabilidade editorial</h2>
        <p>
          Os conteúdos aguardam validação técnica profissional. A plataforma não realiza
          diagnósticos nem substitui atendimento de saúde.
        </p>
      </section>
    </div>
  );
}
