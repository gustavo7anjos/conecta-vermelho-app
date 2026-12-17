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
function InternalGuide({source}:{source:string}) {
 const steps=[
 {title:"Prepare o preservativo",text:"Confira a validade, a embalagem e os dois anéis flexíveis."},
 {title:"Conheça os anéis",text:"O anel interno auxilia a colocação; o externo permanece fora do corpo. Consulte as instruções oficiais."},
 {title:"Cuidados durante o uso",text:"Não use junto com o preservativo externo. Em caso de dúvida, procure orientação na unidade de saúde."},
 {title:"Descarte após o uso",text:"Use uma unidade nova a cada relação. Não reutilize; descarte no lixo."}
 ];
 return <section className="my-6 rounded-2xl border bg-card p-6"><h2 className="text-2xl font-bold">Guia visual do preservativo interno</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{steps.map((s,i)=><article key={s.title} className="rounded-xl border p-4"><svg viewBox="0 0 200 200" className="mx-auto mb-4 block w-full max-w-[200px]" role="img" aria-label={s.title}><circle cx="100" cy="100" r="94" fill="#fff0f5"/><g stroke="#ad426d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="#f7c3d7">{i===0?<><rect x="45" y="45" width="110" height="110" rx="12"/><rect x="55" y="55" width="90" height="90" rx="8" fill="none" strokeDasharray="4 5"/><ellipse cx="100" cy="100" rx="28" ry="33" fill="none"/></>:i===1?<><path d="M68 57 Q56 100 80 144 Q100 164 120 144 Q144 100 132 57Z" fillOpacity=".6"/><ellipse cx="100" cy="57" rx="43" ry="15" fill="#fff0f5"/><ellipse cx="100" cy="140" rx="21" ry="10" fill="none"/></>:i===2?<><path d="M100 38 L145 55 V99 Q145 137 100 161 Q55 137 55 99 V55Z"/><path d="m77 99 16 17 31-37" fill="none" strokeWidth="7"/></>:<><path d="M65 66h70l-8 89H73Z"/><path d="M58 66h84 M84 55h32 M89 86v48 M111 86v48" fill="none"/></>}</g></svg><h3 className="font-bold">{i+1}. {s.title}</h3><p className="mt-2">{s.text}</p></article>)}</div><a className="text-link mt-4" href={source} target="_blank" rel="noreferrer">Consultar orientações oficiais de utilização</a></section>;
}
function Page() {
  const a = Route.useLoaderData();
  return (
    <article className="page-container">
      <Link to="/prevencao" className="text-link">
        Explorar prevenção
      </Link>
      <PageHeading eyebrow={a.category} title={a.title} description={a.summary} />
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
      {a.slug==='preservativo-interno'&&<InternalGuide source={a.source}/>}
      {a.category==='Preservativos'&&a.slug!=='preservativo-interno'&&<section className="my-6 rounded-2xl border bg-card p-6"><h2 className="text-2xl font-bold">Guia visual de cuidados</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{[{title:'Confira a embalagem',text:'Verifique validade e integridade.',shape:0},{title:'Abra com cuidado',text:'Evite objetos cortantes e siga as instruções do fabricante.',shape:1},{title:'Use apenas um preservativo',text:'Não combine o interno e o externo. Consulte o guia oficial para orientação de uso.',shape:2},{title:'Descarte após o uso',text:'Não reutilize. Descarte no lixo.',shape:3}].map((s,i)=><article key={s.title} className="rounded-xl border p-4"><svg viewBox="0 0 180 100" className="mb-3 w-full rounded-lg bg-primary/5 text-primary" role="img" aria-label={s.title}><g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">{s.shape===0?<><rect x="55" y="20" width="70" height="60" rx="6"/><circle cx="90" cy="50" r="19"/><path d="m80 50 7 7 14-15"/></>:s.shape===1?<><path d="M55 25h70v50H55z M55 25l15 12 12-12 12 12 12-12"/><path d="m130 20 15-10"/></>:s.shape===2?<><ellipse cx="90" cy="50" rx="27" ry="31"/><path d="m77 50 9 9 17-20"/></>:<><path d="M65 30h50l-5 50H70z M60 30h60 M80 20h20 M82 42v25 M98 42v25"/></>}</g></svg><h3 className="font-bold">{i+1}. {s.title}</h3><p className="mt-2">{s.text}</p></article>)}</div><a className="text-link mt-4" href={a.source} target="_blank" rel="noreferrer">Consultar orientações oficiais de utilização</a></section>}<SourceNote source={a.source} />
    </article>
  );
}
