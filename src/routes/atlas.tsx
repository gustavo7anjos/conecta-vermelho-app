import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity, ArrowUpRight, CalendarCheck, CircleDot, Eye, Footprints,
  Grid2X2, Hand, Info, LockKeyhole, MessageCircle, ScanLine, ShieldCheck,
} from "lucide-react";
import { PageHeading } from "@/components/conecta/common";
import { infections, seo } from "@/data/content";

export const Route = createFileRoute("/atlas")({
  head: () => seo("Atlas educativo", "Entenda como o HIV e outras ISTs podem afetar diferentes regiões do corpo."),
  component: Page,
});

const regions = [
  {
    key: "Sistema imunológico",
    title: "Sistema imunológico",
    icon: ShieldCheck,
    description: "O HIV afeta as defesas do organismo. Sem tratamento, a infecção pode evoluir para a AIDS. A testagem e o acompanhamento são essenciais.",
  },
  {
    key: "Região oral",
    title: "Boca e garganta",
    icon: MessageCircle,
    description: "Algumas ISTs podem afetar a boca e a garganta, com ou sem sinais visíveis. Feridas ou alterações persistentes merecem avaliação.",
  },
  {
    key: "Região genital",
    title: "Região genital",
    icon: LockKeyhole,
    description: "Feridas, verrugas, corrimento ou desconforto podem ter diferentes causas. Algumas ISTs não provocam sintomas, por isso os exames são importantes.",
  },
  {
    key: "Região anal",
    title: "Região anal e reto",
    icon: CircleDot,
    description: "Certas ISTs podem afetar a região anal ou retal, inclusive sem sintomas. Alterações nessa região devem ser avaliadas por profissionais de saúde.",
  },
  {
    key: "Pele",
    title: "Pele",
    icon: ScanLine,
    description: "Manchas, feridas e outras alterações cutâneas podem ocorrer em algumas ISTs, mas também em diversas outras condições de saúde.",
  },
  {
    key: "Mãos",
    title: "Mãos",
    icon: Hand,
    description: "Na sífilis secundária, manchas podem aparecer inclusive nas palmas das mãos. A aparência isolada não permite identificar a causa.",
  },
  {
    key: "Pés",
    title: "Pés",
    icon: Footprints,
    description: "A sífilis secundária pode causar manchas nas plantas dos pés. Existem muitas outras causas de alterações nessa região.",
  },
  {
    key: "Olhos",
    title: "Olhos",
    icon: Eye,
    description: "Algumas infecções, como gonorreia e clamídia, podem afetar os olhos. Sintomas oculares precisam de avaliação profissional.",
  },
  {
    key: "Fígado",
    title: "Fígado",
    icon: Activity,
    description: "As hepatites B e C afetam o fígado e podem passar despercebidas. Conheça os exames e as estratégias de prevenção e tratamento.",
  },
] as const;

function Page() {
  const [region, setRegion] = useState<string>("");
  const available = regions
    .map((item) => ({
      ...item,
      conditions: infections.filter((infection) => infection.regions.includes(item.key)),
    }))
    .filter((item) => item.conditions.length > 0);
  const results = available.filter((item) => !region || item.key === region);

  return (
    <div className="page-container">
      <PageHeading
        eyebrow="ANATOMIA E SAÚDE"
        title="Atlas educativo"
        description="Conheça as regiões do corpo que podem ser afetadas pelo HIV e por outras ISTs, e saiba por que a testagem e o cuidado profissional são importantes."
      />

      <section className="mb-6 rounded-2xl border bg-card p-4 sm:p-6" aria-labelledby="atlas-regions">
        <h2 id="atlas-regions" className="mb-2 text-xl font-bold">Explore por região do corpo</h2>
        <p className="mb-4 text-sm text-muted-foreground">Escolha uma região para conhecer os temas relacionados.</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por região">
          <button
            type="button"
            aria-pressed={!region}
            aria-controls="atlas-results"
            onClick={() => setRegion("")}
            className={"inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors " + (!region ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:border-primary")}
          >
            <Grid2X2 size={18} aria-hidden="true" /> Todas as regiões
          </button>
          {available.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={region === item.key}
              aria-controls="atlas-results"
              onClick={() => setRegion(item.key)}
              className={"inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors " + (region === item.key ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:border-primary")}
            >
              <item.icon size={18} aria-hidden="true" /> {item.title}
            </button>
          ))}
        </div>
      </section>

      <div role="status" className="mb-3 text-sm font-medium text-muted-foreground">
        {region ? `${results[0]?.title ?? "Região"} selecionada` : `${results.length} regiões para explorar`}
      </div>

      <div id="atlas-results" className={region ? "grid gap-4" : "grid gap-4 md:grid-cols-2 xl:grid-cols-3"}>
        {results.map((item) => (
          <article key={item.key} className="flex min-w-0 flex-col rounded-2xl border bg-card p-5 sm:p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <item.icon size={25} strokeWidth={1.65} aria-hidden="true" />
              </span>
              <h3 className="min-w-0 text-lg font-bold leading-tight">{item.title}</h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            <div className="mt-auto">
              <h4 className="mb-2 text-sm font-semibold">Temas relacionados</h4>
              <ul className={region ? "grid gap-2 sm:grid-cols-2" : "space-y-2"}>
                {item.conditions.map((condition) => (
                  <li key={condition.slug}>
                    <Link
                      to="/ists/$slug"
                      params={{ slug: condition.slug }}
                      className="flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary-soft"
                    >
                      <span>{condition.name}</span>
                      <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <aside className="my-6 flex items-start gap-3 rounded-2xl border bg-primary-soft p-4 sm:p-5">
        <Info className="mt-0.5 shrink-0 text-primary" size={22} aria-hidden="true" />
        <div>
          <h2 className="mb-1 font-semibold">Sinais não são diagnóstico</h2>
          <p className="text-sm leading-relaxed">As mesmas alterações podem ter causas diferentes, e uma IST também pode ocorrer sem sintomas. Este atlas é educativo e não substitui avaliação clínica ou testes.</p>
          <Link to="/atendimento" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary">
            <CalendarCheck size={19} aria-hidden="true" /> Buscar atendimento no SUS <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </aside>
      <p className="text-sm text-muted-foreground">
        Fontes: Ministério da Saúde —{" "}
        <a href="https://www.gov.br/aids/pt-br/assuntos/ist" target="_blank" rel="noopener noreferrer" className="text-link">ISTs</a>,{" "}
        <a href="https://www.gov.br/aids/pt-br/assuntos/ist/sifilis" target="_blank" rel="noopener noreferrer" className="text-link">Sífilis</a>,{" "}
        <a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/aids-hiv/" target="_blank" rel="noopener noreferrer" className="text-link">HIV/Aids</a> e{" "}
        <a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/h/hepatites-virais" target="_blank" rel="noopener noreferrer" className="text-link">Hepatites virais</a>.
      </p>
    </div>
  );
}
