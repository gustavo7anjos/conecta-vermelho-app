import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "@/components/conecta/common";
import { seo } from "@/data/content";
import { memoriaCapitulos, memoriaPessoas, memoriaFontes } from "@/data/memoria";
import { memoriaImagens } from "@/data/memoria-imagens";
export const Route = createFileRoute("/memoria")({
 head: () => seo("Memória e resistência", "Conheça a história da luta contra o HIV e a AIDS."),
 component: Page,
});
function Foto({id}:{id:string}) {
 const foto = memoriaImagens.find(item=>item.id===id);
 if (!foto) return null;
 return <figure className="overflow-hidden rounded-2xl border bg-card">
 <img src={foto.src} alt={foto.legenda} loading="lazy" className="w-full max-h-96 object-contain bg-muted" />
 <figcaption className="p-3 text-xs leading-relaxed text-muted-foreground">{foto.legenda} Crédito: {foto.credito}. <a className="underline" href={foto.licencaUrl}>{foto.licenca}</a> · <a className="underline" href={foto.fonte}>Original</a></figcaption>
 </figure>;
}
function Page(){
 return <div className="page-container space-y-8">
 <PageHeading eyebrow="MEMÓRIA E RESISTÊNCIA" title="Uma história que não pode ser esquecida" description="Vidas, solidariedade, resistência e conquistas." />
 <section className="overflow-hidden rounded-3xl p-6 sm:p-10" style={{background:"linear-gradient(135deg,#471722,#691c30)",color:"#fff"}}>
 <p className="text-xs font-bold uppercase tracking-widest">Conecta Vermelho • Exposição digital</p>
 <h2 className="mt-4 text-3xl sm:text-5xl font-bold leading-tight">Conhecer o passado. Transformar o presente. Proteger o futuro.</h2>
 <p className="mt-4 max-w-xl leading-relaxed">Uma história de mobilização social, dignidade e direito à saúde.</p>
 <a href="#capitulos" className="mt-6 inline-block rounded-full border border-white px-5 py-3 font-semibold">Explore essa história ↓</a>
 </section>
 <nav id="capitulos" aria-label="Capítulos da exposição" className="rounded-2xl border bg-card p-5 scroll-mt-24">
 <h2 className="text-xl font-bold mb-3">Explore os capítulos</h2>
 <ol className="grid gap-2 sm:grid-cols-2">{memoriaCapitulos.map((c,i)=><li key={c.id}><a href={"#"+c.id} className="flex items-center gap-3 rounded-xl border p-3 hover:bg-muted focus-visible:outline focus-visible:outline-2"><span className="font-bold text-rose-700 dark:text-rose-300">{String(i+1).padStart(2,"0")}</span><span>{c.titulo}</span><span aria-hidden="true" className="ml-auto">→</span></a></li>)}</ol>
 </nav>
 {memoriaCapitulos.map((c,i)=><section key={c.id} id={c.id} aria-labelledby={c.id+"-titulo"} className="scroll-mt-24 rounded-2xl border bg-card p-5 sm:p-8 space-y-5">
 <p className="text-xs font-bold tracking-widest uppercase text-rose-700 dark:text-rose-300">Capítulo {String(i+1).padStart(2,"0")}</p>
 <h2 id={c.id+"-titulo"} className="text-2xl sm:text-3xl font-bold">{c.titulo}</h2>
 <p className="leading-relaxed">{c.texto}</p>
 {c.id==="origens" && <Foto id="origens"/>}
 {c.id==="estigma" && <Foto id="campanha"/>}
 {c.id==="resistencia" && <Foto id="act-up"/>}
 {c.id==="presente" && <Foto id="presente"/>}
 {c.id==="memoria" && <Foto id="memorial"/>}
 {c.id==="sus" && <Foto id="mobilizacao-brasil"/>}
 {c.id==="pessoas" && <div className="grid gap-4 sm:grid-cols-2">{memoriaPessoas.map(p=><article key={p.nome} className="rounded-xl border p-4 space-y-3">{p.nome==="Larry Kramer" && <Foto id="larry-kramer"/>}{p.nome==="Betinho" && <Foto id="betinho"/>}{p.nome==="Cazuza" && <Foto id="cazuza"/>}{p.nome==="Princesa Diana" && <Foto id="diana"/>}<h3 className="text-xl font-bold">{p.nome}</h3><p className="leading-relaxed">{p.descricao}</p><a href={p.acervo} className="underline text-sm">Consultar acervo fotográfico</a></article>)}</div>}
 </section>)}
 <section className="rounded-2xl border bg-card p-5 space-y-3"><h2 className="text-xl font-bold">Fontes e referências</h2><ul className="space-y-2">{memoriaFontes.map(f=><li key={f.url}><a href={f.url} className="underline">{f.titulo}</a></li>)}</ul></section>
 </div>;
}
