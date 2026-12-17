import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles, seo } from "@/data/content";
import { PageHeading, SourceNote, ReadMeta } from "@/components/conecta/common";
export const Route = createFileRoute("/conteudo/$slug")({
  loader: ({ params }) => {
    const a = articles.find((a) => a.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) =>
    seo(loaderData?.title ?? "Conteúdo", loaderData?.summary ?? "Educação em saúde"),
  component: Page,
});
const illustrations: Record<string, string[]> = {pep:["pep","pep-72h"],prep:["prep","prep-pep"],indetectavel:["indetectavel"],vacinacao:["prevencao-combinada"]};
function ArticleArt({name,title}:{name:string;title:string}) {
 const [failed,setFailed]=useState(false);
 return failed?null:<figure className="my-6"><img src={"/feed/"+name+".webp"} alt={"Material educativo: "+title} className="mx-auto block h-auto w-full max-w-md rounded-xl" loading="lazy" onError={()=>setFailed(true)}/><figcaption className="mt-2 text-center text-sm text-muted-foreground">Ilustração educativa — Conecta Vermelho</figcaption></figure>;
}
function Page() {
  const a = Route.useLoaderData();
  return (
    <article className="page-container">
      <Link to="/prevencao" className="text-link">
        Explorar prevenção
      </Link>
      <PageHeading
        eyebrow={a.category}
        title={a.title}
        description={a.slug === "preservativo-interno" ? undefined : a.summary}
      />
      {a.slug === "preservativo-interno" && (
        <section aria-labelledby="guia-interno" className="my-6 rounded-2xl border bg-card p-4 sm:p-6">
          <h2 id="guia-interno" className="mb-4 text-2xl font-bold">Guia visual</h2>
          <figure className="mx-auto max-w-[719px]">
            <a
              href="/feed/guia-preservativo-interno.png"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ampliar imagem do guia visual (abre em nova aba)"
              className="block"
            >
              <img
                src="/feed/guia-preservativo-interno.png"
                alt="Guia de utilização do preservativo interno em quatro etapas, com ilustrações ocultadas."
                width={719}
                height={313}
                className="block h-auto w-full rounded-lg"
              />
            </a>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
              <a className="text-link" href="/feed/guia-preservativo-interno.png" target="_blank" rel="noopener noreferrer">
                Ampliar imagem
              </a>
              <a className="text-link" href={a.source} target="_blank" rel="noopener noreferrer">
                Consultar guia oficial do Ministério da Saúde
              </a>
            </figcaption>
          </figure>
        </section>
      )}
      <div className="my-5 flex items-center justify-between">
        <ReadMeta />
        
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
        <div className="min-w-0 space-y-6">
          {illustrations[a.slug]?.slice(0,1).map(name=><ArticleArt key={name} name={name} title={a.title}/>)}
          {a.sections.map((s, i) => (
            <section
              id={"secao-" + i}
              key={s.title}
              className="scroll-mt-24 border-b pb-6"
            >
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="mt-3 leading-relaxed">{s.text}</p>
            </section>
          ))}
          {illustrations[a.slug]?.slice(1).map(name=><ArticleArt key={name} name={name} title={a.title}/>)}
        </div>
        <nav aria-label="Neste artigo" className="self-start border-l pl-5">
          <h2 className="font-bold">Neste artigo</h2>
          {a.sections.map((s, i) => (
            <a key={s.title} className="my-3 block text-sm text-primary" href={"#secao-" + i}>
              {s.title}
            </a>
          ))}
        </nav>
      </div>
      {a.category==='Preservativos'&&a.slug!=='preservativo-interno'&&<section className="my-6 rounded-2xl border bg-card p-6"><h2 className="text-2xl font-bold">Guia visual de cuidados</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{[{title:'Confira a embalagem',text:'Verifique validade e integridade.',shape:0},{title:'Abra com cuidado',text:'Evite objetos cortantes e siga as instruções do fabricante.',shape:1},{title:'Use apenas um preservativo',text:'Não combine o interno e o externo. Consulte o guia oficial para orientação de uso.',shape:2},{title:'Descarte após o uso',text:'Não reutilize. Descarte no lixo.',shape:3}].map((s,i)=><article key={s.title} className="rounded-xl border p-4"><svg viewBox="0 0 180 100" className="mb-3 w-full rounded-lg bg-primary/5 text-primary" role="img" aria-label={s.title}><g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">{s.shape===0?<><rect x="55" y="20" width="70" height="60" rx="6"/><circle cx="90" cy="50" r="19"/><path d="m80 50 7 7 14-15"/></>:s.shape===1?<><path d="M55 25h70v50H55z M55 25l15 12 12-12 12 12 12-12"/><path d="m130 20 15-10"/></>:s.shape===2?<><ellipse cx="90" cy="50" rx="27" ry="31"/><path d="m77 50 9 9 17-20"/></>:<><path d="M65 30h50l-5 50H70z M60 30h60 M80 20h20 M82 42v25 M98 42v25"/></>}</g></svg><h3 className="font-bold">{i+1}. {s.title}</h3><p className="mt-2">{s.text}</p></article>)}</div><a className="text-link mt-4" href={a.source} target="_blank" rel="noreferrer">Consultar orientações oficiais de utilização</a></section>}<SourceNote source={a.source} />
    </article>
  );
}
