import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading, ContentCard } from "@/components/conecta/common";
import { preventionMethods, seo } from "@/data/content";

export const Route = createFileRoute("/prevencao")({
  head: () => seo("Central de prevenção", "Dezembro Vermelho: prevenção combinada e acesso ao SUS"),
  component: Page,
});

function Page() {
  return (
    <div className="page-container">
      <PageHeading eyebrow="DEZEMBRO VERMELHO" title="Central de prevenção" description="Conheça as estratégias de prevenção do HIV e outras ISTs. Informação e cuidado durante todo o ano." />
      <figure className="mx-auto my-6 w-full max-w-[480px]">
        <img
          src="/feed/prevencao-combinada.webp"
          alt="Infográfico educativo sobre prevenção combinada do HIV e outras ISTs"
          className="mx-auto block h-auto w-full rounded-xl"
        />
      </figure>
      <h2 className="mb-4 text-2xl font-bold">Estratégias de proteção</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {preventionMethods.map((m) => <ContentCard key={m.slug} {...m} />)}
      </div>
      <section className="my-5 rounded-2xl border bg-card p-6">
        <h2 className="text-2xl font-bold">Prevenção combinada</h2>
        
        <p className="my-3">Não existe uma única estratégia adequada para todas as situações. Preservativos, testagem, vacinação, PrEP, PEP e tratamento do HIV fazem parte do cuidado integral.</p>
        <Link to="/atendimento" className="text-link">Encontre atendimento no SUS</Link>
      </section>
      <section className="mb-5 rounded-2xl border bg-card p-5">
        <h2 className="text-xl font-bold">Possível exposição ao HIV?</h2>
        <p className="my-2">Procure atendimento imediatamente. A PEP deve ser iniciada em até 72 horas após a exposição, quando indicada por profissional de saúde.</p>
        <Link to="/conteudo/$slug" params={{ slug: "pep" }} className="text-link">Entenda a PEP</Link>
      </section>
      <section className="my-5 rounded-2xl border bg-card p-5">
        <h2 className="text-xl font-bold">Informação combate o preconceito</h2>
        <p className="my-2">Pessoas vivendo com HIV têm direito a respeito, sigilo e cuidado. O tratamento protege a saúde e, com carga viral indetectável sustentada, impede a transmissão sexual do HIV.</p>
        <Link to="/mitos" className="text-link">Explore mitos e verdades</Link>
        <p className="mt-4 text-sm">Fonte para consulta: <a className="text-link" href="https://www.gov.br/aids/pt-br" target="_blank" rel="noopener noreferrer">Ministério da Saúde</a>. Conteúdo educativo sujeito a revisão técnica.</p>
      </section>
    </div>
  );
}
