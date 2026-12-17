import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Baby,
  BookOpen,
  Pill,
  ShieldCheck,
  Syringe,
  TestTube,
  Timer,
  createLucideIcon,
  type LucideIcon,
} from "lucide-react";
import { PageHeading, ContentCard } from "@/components/conecta/common";
import { preventionMethods, seo } from "@/data/content";

export const Route = createFileRoute("/prevencao")({
  head: () => seo("Central de prevenção", "Dezembro Vermelho: prevenção combinada e acesso ao SUS"),
  component: Page,
});

// Two distinct, schematic condom icons matching the Lucide line-icon system.
const ExternalCondom = createLucideIcon("ExternalCondom", [
  ["path", { d: "M8 18V7a4 4 0 0 1 3-3.87V2h2v1.13A4 4 0 0 1 16 7v11", key: "body" }],
  ["rect", { x: "6.5", y: "18", width: "11", height: "3.5", rx: "1.75", key: "rim" }],
]);
const InternalCondom = createLucideIcon("InternalCondom", [
  ["ellipse", { cx: "12", cy: "5", rx: "7", ry: "3", key: "outer-ring" }],
  ["path", { d: "M5 5c0 5 2 9 2 13M19 5c0 5-2 9-2 13", key: "pouch" }],
  ["ellipse", { cx: "12", cy: "18", rx: "5", ry: "3", key: "inner-ring" }],
]);

const preventionIcons: Record<string, LucideIcon> = {
  "preservativo-externo": ExternalCondom,
  "preservativo-interno": InternalCondom,
  prep: Pill,
  pep: Timer,
  vacinacao: Syringe,
  testagem: TestTube,
  indetectavel: ShieldCheck,
  "transmissao-vertical": Baby,
  direitos: BookOpen,
  consentimento: BookOpen,
};

function Page() {
  return (
    <div className="page-container">
      <PageHeading eyebrow="DEZEMBRO VERMELHO" title="Central de prevenção" description="Conheça as estratégias de prevenção do HIV e outras ISTs. Informação e cuidado durante todo o ano." />
      <figure className="mx-auto my-6 w-full max-w-[1040px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#790a19] via-[#bd172a] to-[#700916] p-1.5 shadow-lg sm:p-2">
        <a
          href="/feed/prevencao-combinada-capa.webp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ampliar infográfico de prevenção combinada (abre em nova aba)"
          className="block rounded-xl"
        >
          <img
            src="/feed/prevencao-combinada-capa.webp"
            alt="Prevenção combinada: existem várias formas de se proteger. Preservativos, testagem, PrEP, PEP e acompanhamento em saúde."
            width={1774}
            height={887}
            className="block h-auto w-full rounded-xl"
            fetchPriority="high"
          />
        </a>
      </figure>
      <h2 className="mb-4 text-2xl font-bold">Estratégias de proteção</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {preventionMethods.map((m) => (
          <ContentCard key={m.slug} {...m} icon={preventionIcons[m.slug] ?? BookOpen} />
        ))}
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
