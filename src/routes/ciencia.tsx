import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, ArrowUpRight, BookOpen, Globe2, HeartHandshake, Microscope, ShieldCheck, TrendingUp } from "lucide-react";
import { PageHeading, OfficialLink } from "@/components/conecta/common";
import { seo } from "@/data/content";
import { scienceComparisons, scienceSources, unaidsResources } from "@/data/science";

export const Route = createFileRoute("/ciencia")({
  head: () => seo("Ciência que transforma", "Conhecimento, avanços no cuidado e indicadores oficiais sobre HIV."),
  component: SciencePage,
});

const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const milestones = [
  { value: "32,1 milhões", label: "de pessoas em tratamento", detail: "Estimativa mundial em 2025 (28,2–33,4 milhões).", icon: HeartHandshake },
  { value: "41 milhões", label: "de pessoas vivendo com HIV", detail: "Estimativa mundial em 2025 (35,3–47,5 milhões).", icon: Globe2 },
  { value: "78%", label: "com acesso à terapia antirretroviral", detail: "Entre todas as pessoas vivendo com HIV no mundo (59–94%).", icon: ShieldCheck },
];
const care = [
  { value: 88, title: "Conhecer o diagnóstico", description: "A cada 100 pessoas vivendo com HIV, aproximadamente 88 sabem que têm o vírus.", interval: "67–>98%", icon: Activity },
  { value: 89, title: "Receber tratamento", description: "A cada 100 pessoas que sabem que vivem com HIV, aproximadamente 89 recebem tratamento.", interval: "67–>98%", icon: HeartHandshake },
  { value: 95, title: "Manter o vírus sob controle", description: "A cada 100 pessoas em tratamento, aproximadamente 95 apresentam uma quantidade muito baixa de HIV no sangue (supressão viral).", interval: "72–>98%", icon: ShieldCheck },
];

function SciencePage() {
  const [metric, setMetric] = useState<keyof typeof scienceComparisons>("treatment");
  const comparison = scienceComparisons[metric];
  const max = Math.max(...comparison.values);
  return (
    <div className="page-container">
      <PageHeading eyebrow="CONHECIMENTO E CUIDADO" title="Ciência que transforma"
        description="Conheça os avanços da ciência e da saúde pública que abrem caminhos para uma vida com mais cuidado, dignidade e informação." />
      <section aria-labelledby="science-intro" className="mb-8 overflow-hidden rounded-3xl border bg-primary-soft px-6 py-7 md:px-9 md:py-9">
        <div className="flex flex-wrap items-center gap-3 text-primary">
          <Microscope aria-hidden="true" size={27} strokeWidth={1.5} />
          <span className="text-sm font-semibold">Informação fundamentada em evidências</span>
        </div>
        <h2 id="science-intro" className="mb-3 mt-4 text-2xl font-bold md:text-3xl">Por trás de cada avanço, existem pessoas.</h2>
        <p className="max-w-3xl leading-relaxed">A ciência ajuda a ampliar o acesso ao diagnóstico, à prevenção e ao tratamento do HIV. Conhecer esses avanços também é uma forma de combater a desinformação e o preconceito.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/prevencao" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground">Conheça a prevenção <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link to="/atendimento" className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-card px-4 py-3 font-semibold text-primary">Encontre atendimento <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
      <section aria-labelledby="global-title" className="mb-8">
        <h2 id="global-title" className="text-2xl font-bold">Avanços no mundo</h2>
        <p className="mb-4 mt-1 text-muted-foreground">Dados de 2025 publicados pelo UNAIDS em 2026.</p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {milestones.map(({ value, label, detail, icon: Icon }) => (
            <article key={label} className="min-w-0 rounded-2xl border bg-card p-5">
              <Icon className="mb-3 text-primary" size={27} aria-hidden="true" />
              <p className="break-words text-3xl font-bold text-primary">{value}</p>
              <h3 className="mt-2 font-semibold">{label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border bg-card p-5 md:p-7">
          <div className="mb-4 flex items-center gap-2 text-primary"><TrendingUp size={22} aria-hidden="true" /><h3 className="text-lg font-bold">O que mudou em 15 anos?</h3></div>
          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Escolher indicador">
            {Object.entries(scienceComparisons).map(([key, item]) => (
              <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key as keyof typeof scienceComparisons)} className={"min-h-11 rounded-full border px-4 py-2 text-sm font-semibold " + (metric === key ? "bg-primary text-primary-foreground" : "bg-background text-foreground")}>{item.label}</button>
            ))}
          </div>
          <div aria-live="polite">
            <h4 className="font-semibold">{comparison.title}</h4>
            <p className="mb-4 text-sm text-muted-foreground">{comparison.unit} • estimativas mundiais</p>
            <div className="space-y-4">
              {comparison.values.map((value, index) => (
                <div key={index}>
                  <div className="mb-2 flex items-baseline justify-between gap-2">
                    <span className="font-semibold">{index === 0 ? "2010" : "2025"}</span>
                    <span className="font-bold tabular-nums">{decimal.format(value)} milhões</span>
                  </div>
                  <div className="h-5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                    <div className={"h-full rounded-full " + (index === 0 ? "bg-primary-strong/60" : "bg-primary")} style={{ width: (value / max) * 100 + "%" }} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Intervalo estimado: {comparison.ranges[index]}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 leading-relaxed">{comparison.summary}</p>
          </div>
          <div className="mt-4"><OfficialLink href={scienceSources.global}>Consultar relatório global 2026</OfficialLink></div>
        </div>
      </section>
      <section aria-labelledby="care-title" className="mb-8 rounded-2xl border bg-card p-5 md:p-7">
        <h2 id="care-title" className="text-2xl font-bold">Do diagnóstico à qualidade de vida</h2>
        <p className="mb-5 mt-2">A meta mundial 95–95–95 busca garantir que cada vez mais pessoas vivendo com HIV conheçam seu diagnóstico, recebam tratamento e consigam controlar o vírus.</p>
        <p className="mb-4 text-xs font-bold uppercase tracking-wider text-primary">Resultados mundiais de 2025</p>
        <div className="mx-auto max-w-3xl space-y-3">
          {care.map(({icon: Icon, ...item}, index) => (
            <div key={item.title}>
              {index > 0 && <div className="mb-3 text-center text-xl text-muted-foreground" aria-hidden="true">↓</div>}
              <article className="rounded-2xl border bg-background p-5">
                <h3 className="flex items-center gap-3 font-bold"><Icon size={24} className="shrink-0 text-primary" aria-hidden="true"/>{index+1}. {item.title}</h3>
                <p className="my-3 text-3xl font-bold text-primary">{item.value}%</p>
                <div className="h-3 overflow-hidden rounded-full bg-muted" aria-hidden="true"><div className="h-full rounded-full bg-primary" style={{width:item.value+"%"}}/></div>
                <p className="mt-3 leading-relaxed">{item.description}</p>
              </article>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t pt-5">
          <h3 className="text-xl font-bold">O que ainda precisamos conquistar?</h3>
          <p className="mt-2 leading-relaxed">Ampliar o acesso à testagem e ao tratamento, combater o preconceito e garantir que todas as pessoas vivendo com HIV tenham acesso a uma vida digna e saudável.</p>
        </div>
        <div className="mt-6 rounded-2xl border bg-background p-5">
          <h3 className="text-xl font-bold">Por que a meta se chama 95–95–95?</h3>
          <p className="mt-2 mb-5">Imagine um grupo de 100 pessoas vivendo com HIV. Aplicando os percentuais mundiais de 2025, teríamos aproximadamente:</p>
          <div className="space-y-4">
            {[{value:100,label:"Pessoas vivendo com HIV"},{value:88,label:"Conhecem seu diagnóstico"},{value:78,label:"Recebem tratamento"},{value:74,label:"Mantêm o vírus sob controle"}].map(item=>(
              <div key={item.label}><div className="mb-1 flex items-baseline justify-between gap-3"><span>{item.label}</span><strong className="tabular-nums">{item.value}</strong></div><div className="h-5 overflow-hidden rounded-md bg-muted" aria-hidden="true"><div className="h-full rounded-md bg-primary" style={{width:item.value+"%"}}/></div></div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Exemplo ilustrativo com valores arredondados.</p>
          <p className="mt-4 leading-relaxed">A meta é que 95% das pessoas vivendo com HIV conheçam seu diagnóstico, 95% das diagnosticadas recebam tratamento e 95% das pessoas em tratamento alcancem a supressão viral. As porcentagens não devem ser somadas.</p>
        </div>
        <details className="mt-5 rounded-xl border p-4"><summary className="cursor-pointer font-semibold">Entenda os dados</summary><p className="mt-3 text-sm">Os intervalos abaixo representam a incerteza das estimativas. O símbolo &gt; significa “maior que”. Cada etapa usa uma população de referência diferente.</p><ul className="mt-3 space-y-2 text-sm">{care.map(item=><li key={item.title}>{item.title}: {item.interval}%</li>)}</ul></details>
        <p className="mt-5 text-sm text-muted-foreground">Fonte: UNAIDS — estimativas mundiais de 2025.</p>
        <div className="mt-3"><OfficialLink href={scienceSources.statistics}>Consultar dados oficiais</OfficialLink></div>
      </section>
      <section aria-labelledby="brazil-title" className="mb-8">
        <h2 id="brazil-title" className="mb-2 text-2xl font-bold">O cuidado no Brasil</h2>
        <p className="mb-4 text-muted-foreground">Conquistas do SUS • Ministério da Saúde, dezembro de 2026</p>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border bg-card p-5"><Activity size={25} className="mb-3 text-primary" aria-hidden="true" /><h3 className="text-xl font-bold">Mais acesso à testagem</h3><p className="my-3 text-3xl font-bold text-primary">19,7 milhões</p><p>de testes rápidos de HIV enviados à rede pública em 2025, frente a 10,4 milhões em 2024. São testes distribuídos, não pessoas testadas.</p><Link to="/atendimento" className="text-link mt-4">Buscar atendimento <ArrowRight size={16} aria-hidden="true" /></Link></article>
          <article className="rounded-2xl border bg-card p-5"><HeartHandshake size={25} className="mb-3 text-primary" aria-hidden="true" /><h3 className="text-xl font-bold">Proteção entre gerações</h3><p className="my-3">Em dezembro de 2025, o Brasil recebeu a certificação da OMS pela eliminação da transmissão vertical do HIV como problema de saúde pública. Isso não significa que não existam mais casos.</p><Link to="/conteudo/$slug" params={{slug:"transmissao-vertical"}} className="text-link mt-4">Entenda a prevenção da transmissão vertical <ArrowRight size={16} aria-hidden="true" /></Link></article>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2"><OfficialLink href={scienceSources.brazil}>Boletim epidemiológico do Brasil — 2026</OfficialLink><OfficialLink href={scienceSources.brazilNews}>Conheça os avanços do SUS</OfficialLink></div>
      </section>
      <section aria-labelledby="inovacao-sus" className="mb-8 overflow-hidden rounded-2xl border bg-card">
        <div className="bg-campaign p-6 text-white sm:p-8"><p className="text-xs font-bold uppercase tracking-widest">Avanços e inovações • Belo Horizonte</p><h2 id="inovacao-sus" className="mt-2 text-2xl font-bold">Estações automatizadas de prevenção ao HIV</h2><p className="mt-3">Tecnologia a serviço da prevenção, da autonomia e do cuidado.</p></div>
        <figure><img src="/atendimento/ponto-prevencao.jpg" alt="Registro fotográfico de uma estação automatizada de prevenção" loading="lazy" className="w-full max-h-96 object-contain bg-muted"/><figcaption className="px-5 py-3 text-sm text-muted-foreground">Registro fotográfico da iniciativa.</figcaption></figure>
        <div className="space-y-4 p-5 sm:p-7">
          <h3 className="text-xl font-bold">Inovação na saúde pública</h3><p>As estações automatizadas representam uma iniciativa de modernização da prevenção ao HIV no SUS. Belo Horizonte é o destaque desta edição. A tecnologia busca apoiar a continuidade do cuidado e reduzir barreiras de acesso à saúde.</p>
          <h3 className="text-xl font-bold">Tecnologia e acompanhamento profissional</h3><p>A PrEP não é um medicamento de livre acesso: sua indicação depende de avaliação clínica e prescrição profissional. A testagem e o acompanhamento regular continuam essenciais. A tecnologia complementa, mas não substitui, a equipe de saúde.</p>
          <p>Preservativos e gel lubrificante também fazem parte das estratégias de prevenção combinada. A oferta de insumos varia conforme a estrutura de cada iniciativa.</p>
          <h3 className="text-xl font-bold">Outras regiões brasileiras</h3><p>Esta seção poderá receber novas iniciativas de saúde pública conforme sua divulgação e confirmação pelas instituições responsáveis.</p>
          <OfficialLink href="https://www.saude.mg.gov.br/">Secretaria de Estado de Saúde de Minas Gerais</OfficialLink>
        </div>
      </section>
      <section aria-labelledby="science-library" className="mb-8">
        <h2 id="science-library" className="mb-2 text-2xl font-bold">Conhecimento para compartilhar</h2>
        <p className="mb-4 text-muted-foreground">Campanhas, estudos e materiais originais do UNAIDS para leitura e aprofundamento.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {unaidsResources.map((item) => (
            <article key={item.url} className="rounded-2xl border bg-card p-5">
              <span className="icon-tile"><BookOpen size={23} aria-hidden="true" /></span>
              <p className="mt-3 text-sm font-semibold text-primary">{item.type}</p>
              <h3 className="my-2 text-lg font-bold">{item.title}</h3>
              <p className="mb-4">{item.description}</p>
              <OfficialLink href={item.url}>Acessar fonte original</OfficialLink>
            </article>
          ))}
        </div>
        <Link to="/biblioteca" hash="acervo-unaids" className="text-link mt-5">Explorar a biblioteca educativa <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
      <aside className="source-note">
        <strong>Sobre as informações</strong>
        <p>Dados consultados em 17/12/2026, com referência a 2025, salvo indicação de outro período. As estimativas podem ser revisadas pelas instituições de origem. Esta seção é educativa, não representa parceria ou endosso do UNAIDS ou do Ministério da Saúde e não substitui atendimento profissional. Os materiais externos mantêm suas próprias condições de uso.</p>
        <OfficialLink href={scienceSources.dataset}>Consultar dados atualizados no AIDSinfo</OfficialLink>
      </aside>
    </div>
  );
}
