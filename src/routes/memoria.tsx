import heroImage from "@/assets/hero-conecta.jpg";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "@/components/conecta/common";
import { seo } from "@/data/content";
import { memoriaCapitulos, memoriaPessoas, memoriaFontes } from "@/data/memoria";
import { memoriaImagens } from "@/data/memoria-imagens";
export const Route = createFileRoute("/memoria")({
 head: () => seo("Memória e resistência", "Conheça a história da luta contra o HIV e a AIDS."),
 component: Page,
});
const fotosLocais: Record<string,string> = {"origens":"origens","campanha":"preconceito","act-up":"resistencia","memorial":"memorial","mobilizacao-brasil":"sus","larry-kramer":"larry-kramer","betinho":"betinho","cazuza":"cazuza","diana":"diana"};
function Foto({id}:{id:string}) {
 const foto = memoriaImagens.find(item=>item.id===id);
 if (!foto) return null;
 const nome=fotosLocais[id];
 return <figure className="overflow-hidden rounded-2xl border bg-card">
 <img src={nome?"/memoria/"+nome+".jpg":foto.src} alt={foto.legenda} loading="lazy" className="w-full max-h-96 object-contain bg-muted" onError={e=>{if(e.currentTarget.getAttribute("src")!==foto.src){e.currentTarget.setAttribute("src",foto.src);}}}/>
 <figcaption className="p-3 text-xs leading-relaxed text-muted-foreground">{nome?"Imagem de referência histórica.":foto.legenda+" Crédito: "+foto.credito+". "+foto.licenca}</figcaption>
 </figure>;
}
const marcos = [
 {ano:"1981",titulo:"Reconhecimento da epidemia",texto:"Relatos médicos publicados nos Estados Unidos marcaram o reconhecimento da AIDS. A resposta à epidemia exigiria ciência, solidariedade e políticas públicas.",foto:"origens"},
 {ano:"1983",titulo:"Identificação do HIV",texto:"Pesquisadores do Instituto Pasteur identificaram o vírus associado à AIDS, abrindo caminho para novos métodos de diagnóstico e pesquisa."},
 {ano:"1987",titulo:"A resistência organizada",texto:"Fundado em Nova York, o ACT UP organizou protestos contra a negligência institucional e as barreiras ao tratamento. Sua mobilização ajudou a ampliar a participação das comunidades nas decisões científicas e sanitárias.",foto:"act-up"},
 {ano:"1991",titulo:"O laço vermelho",texto:"O coletivo Visual AIDS Artists Caucus criou o laço vermelho como símbolo de solidariedade e conscientização."},
 {ano:"1996",titulo:"Uma conquista brasileira",texto:"A Lei nº 9.313 garantiu a distribuição gratuita de medicamentos para o tratamento pelo sistema público de saúde.",foto:"mobilizacao-brasil"},
 {ano:"Hoje",titulo:"A luta continua",texto:"O tratamento eficaz mudou as perspectivas de vida. Hoje, a resposta ao HIV também envolve ampliar o acesso a novas tecnologias, enfrentar desigualdades e garantir atendimento sem discriminação.",foto:"presente"},
];
function BannerContinua(){
 return <article className="overflow-hidden rounded-2xl border bg-card">
 <figure><img src="/memoria/duda-salabert.jpg" alt="Duda Salabert em atividade pública sobre a resposta ao HIV" loading="lazy" className="w-full max-h-96 object-contain bg-muted" onError={e=>{e.currentTarget.hidden=true;}}/><figcaption className="p-3 text-xs text-muted-foreground">Registro fotográfico.</figcaption></figure>
 <div className="p-5 sm:p-7 space-y-4">
 <p className="text-xs font-bold uppercase tracking-widest text-primary">Brasil • 2026 • Ciência e acesso</p>
 <h3 className="text-2xl font-bold">Duda Salabert e o acesso às novas tecnologias de prevenção</h3>
 <p className="leading-relaxed">Em fevereiro de 2026, a deputada apresentou o PL 418/2026, propondo medidas para viabilizar o acesso ao lenacapavir pelo SUS. Em abril, uma audiência pública reuniu representantes de instituições científicas, governo e sociedade civil para discutir o tema.</p>
 <p className="leading-relaxed">O lenacapavir é uma tecnologia de prevenção de longa duração. O debate envolve o preço do medicamento e a exclusão do Brasil de acordos de licenciamento voluntário para versões genéricas. A proposta legislativa não equivale à incorporação do medicamento ao SUS.</p>
 <p className="leading-relaxed">Na Conferência Internacional de AIDS de 2026, Salabert abordou as barreiras enfrentadas por pessoas trans no acesso à saúde. A ABIA, o UNAIDS e outras organizações também participam do debate sobre acesso equitativo às inovações.</p>
 <a className="underline font-semibold text-primary" href="https://unaids.org.br/2026/12/nenhuma-patente-vale-mais-do-que-uma-vida-os-esforcos-de-duda-salabert-para-tornar-a-inovacao-em-hiv-acessivel/" target="_blank" rel="noopener noreferrer">Leia a reportagem do UNAIDS Brasil — 3 de dezembro de 2026</a>
 </div></article>;
}
function LinhaDoTempo(){
 const [ativo,setAtivo]=useState(0);
 const marco=marcos[ativo];
 return <section id="linha-do-tempo" aria-labelledby="linha-titulo" className="scroll-mt-24 rounded-2xl border bg-card p-5 sm:p-8 space-y-5">
 <p className="text-xs font-bold uppercase tracking-widest text-primary">Décadas de transformação</p>
 <h2 id="linha-titulo" className="text-2xl sm:text-3xl font-bold">Uma história em movimento</h2>
 <p>Escolha um marco para conhecer a história.</p>
 <div role="group" aria-label="Marcos históricos" className="flex flex-wrap gap-2">{marcos.map((m,i)=><button key={m.ano} type="button" aria-pressed={ativo===i} aria-controls="marco-historico" onClick={()=>setAtivo(i)} className={"rounded-full border px-4 py-2 font-semibold focus-visible:outline focus-visible:outline-2 "+(ativo===i?"bg-primary text-primary-foreground border-primary":"bg-card hover:bg-muted")}>{m.ano}</button>)}</div>
 <div id="marco-historico" className="rounded-xl border-l-4 border-primary bg-muted/40 p-5 space-y-3">
 <div aria-live="polite" aria-atomic="true"><p className="text-4xl font-bold text-primary">{marco.ano}</p><h3 className="mt-2 text-xl font-bold">{marco.titulo}</h3><p className="mt-2 leading-relaxed">{marco.texto}</p></div>
 {marco.ano==="Hoje" ? <BannerContinua/> : <figure className="overflow-hidden rounded-2xl border bg-card"><img key={marco.ano} src={"/memoria/"+marco.ano+".jpg"} alt={marco.titulo+" — imagem de referência histórica"} loading="lazy" className="w-full max-h-96 object-contain bg-muted" onError={(e)=>{e.currentTarget.style.display="none";}}/><figcaption className="p-3 text-xs text-muted-foreground">{marco.titulo} — imagem de referência histórica.</figcaption></figure>}
 </div>
 <div className="flex items-center justify-between gap-2"><button type="button" disabled={ativo===0} onClick={()=>setAtivo(i=>Math.max(0,i-1))} className="rounded-xl border px-3 py-2 disabled:opacity-40">← Anterior</button><span className="text-sm text-muted-foreground">{ativo+1} de {marcos.length}</span><button type="button" disabled={ativo===marcos.length-1} onClick={()=>setAtivo(i=>Math.min(marcos.length-1,i+1))} className="rounded-xl border px-3 py-2 disabled:opacity-40">Próximo →</button></div>
 </section>;
}
function Page(){
 return <div className="page-container space-y-8">
 <PageHeading eyebrow="MEMÓRIA E RESISTÊNCIA" title="Uma história que não pode ser esquecida" description="Vidas, solidariedade, resistência e conquistas." />
 <section className="relative isolate overflow-hidden rounded-3xl p-6 sm:p-10" style={{backgroundColor:"#b91c1c",backgroundImage:`url("${heroImage}")`,backgroundSize:"cover",backgroundPosition:"center",color:"#e5dfc5"}}>
 <div className="max-w-3xl rounded-2xl p-5 sm:p-7" style={{background:"rgba(255,255,255,.94)",color:"#450a0a"}}>
 <p className="text-xs font-bold uppercase tracking-widest" style={{color:"#991b1b"}}>Conecta Vermelho • Exposição digital</p>
 <h2 className="mt-4 text-3xl sm:text-5xl font-bold leading-tight" style={{color:"#450a0a"}}>Conhecer o passado. Transformar o presente. Proteger o futuro.</h2>
 <p className="mt-4 max-w-xl leading-relaxed" style={{color:"#451a1a"}}>Uma história de mobilização social, dignidade e direito à saúde.</p>
 </div>
 </section>
 <LinhaDoTempo/>
 {memoriaCapitulos.map((c,i)=><section key={c.id} id={c.id} aria-labelledby={c.id+"-titulo"} className="scroll-mt-24 rounded-2xl border bg-card p-5 sm:p-8 space-y-5">
 <p className="text-xs font-bold tracking-widest uppercase text-primary">Capítulo {String(i+1).padStart(2,"0")}</p>
 <h2 id={c.id+"-titulo"} className="text-2xl sm:text-3xl font-bold">{c.titulo}</h2>
 <div className="space-y-4">{c.paragrafos.map((p,j)=><p key={j} className="leading-relaxed">{p}</p>)}</div>
 {c.id==="origens" && <Foto id="origens"/>}
 {c.id==="estigma" && <Foto id="campanha"/>}
 {c.id==="resistencia" && <><Foto id="act-up"/><div className="space-y-4 border-t pt-5"><h3 className="text-xl font-bold">O triângulo rosa: da perseguição à resistência</h3><p className="leading-relaxed">Na Alemanha nazista, muitos homens presos sob a acusação de homossexualidade eram obrigados a usar um triângulo rosa apontado para baixo nos uniformes dos campos de concentração. A marca identificava um grupo submetido à perseguição e à discriminação institucional.</p><p className="leading-relaxed">Na década de 1970, movimentos pelos direitos de pessoas homossexuais recuperaram esse símbolo. Com a ponta voltada para cima, ele passou a representar união, resistência e memória, transformando uma marca imposta de exclusão em uma afirmação pública de dignidade.</p><h3 className="text-xl font-bold">Silence = Death — Silêncio = Morte</h3><p className="leading-relaxed">Em 1987, o coletivo Silence = Death difundiu em Nova York um cartaz com fundo preto, triângulo rosa e uma mensagem direta. O ACT UP adotou o emblema naquele mesmo ano. A campanha denunciava a indiferença governamental, os tabus que dificultavam a informação sobre prevenção e a falta de respostas adequadas à epidemia.</p><p className="leading-relaxed">O silêncio denunciado era o das instituições e da sociedade diante de uma emergência de saúde. A mensagem não exigia que pessoas vivendo com HIV revelassem seu diagnóstico: o direito ao sigilo permanece fundamental. Tratava-se de reivindicar políticas públicas, pesquisas, acesso ao tratamento e respeito.</p><p className="leading-relaxed">As camisetas e os cartazes com esse símbolo nas manifestações tornaram visível uma luta coletiva. Pessoas afetadas pela epidemia reivindicavam participação nas decisões que determinavam seu acesso à saúde. A mobilização deixou um legado de participação comunitária e defesa de direitos.</p><p className="text-sm">Fontes históricas: <a className="underline" href="https://encyclopedia.ushmm.org/content/en/article/gay-men-under-the-nazi-regime">Museu Memorial do Holocausto dos Estados Unidos</a> e <a className="underline" href="https://americanhistory.si.edu/collections/object/nmah_1051178">Smithsonian — cartaz Silence = Death</a>.</p></div></>}
 {c.id==="presente" && <BannerContinua/>}
 {c.id==="memoria" && <Foto id="memorial"/>}
 {c.id==="sus" && <Foto id="mobilizacao-brasil"/>}
 {c.id==="pessoas" && <div className="grid gap-4 sm:grid-cols-2">{memoriaPessoas.map(p=><article key={p.nome} className="rounded-xl border p-4 space-y-3">{p.nome==="Larry Kramer" && <Foto id="larry-kramer"/>}{p.nome==="Betinho" && <Foto id="betinho"/>}{p.nome==="Cazuza" && <Foto id="cazuza"/>}{p.nome==="Princesa Diana" && <Foto id="diana"/>}<h3 className="text-xl font-bold">{p.nome}</h3><p className="leading-relaxed">{p.descricao}</p><a href={p.acervo} className="underline text-sm">Consultar acervo fotográfico</a></article>)}</div>}
 </section>)}
 <nav id="capitulos" aria-label="Capítulos da exposição" className="rounded-2xl border bg-card p-5 scroll-mt-24">
 <h2 className="text-xl font-bold mb-3">Explore os capítulos</h2>
 <ol className="grid gap-2 sm:grid-cols-2">{memoriaCapitulos.map((c,i)=><li key={c.id}><a href={"#"+c.id} className="flex items-center gap-3 rounded-xl border p-3 hover:bg-muted focus-visible:outline focus-visible:outline-2"><span className="font-bold text-primary">{String(i+1).padStart(2,"0")}</span><span>{c.titulo}</span><span aria-hidden="true" className="ml-auto">→</span></a></li>)}</ol>
 </nav>
 <section className="rounded-2xl border bg-card p-5 space-y-3"><h2 className="text-xl font-bold">Fontes e referências</h2><ul className="space-y-2">{memoriaFontes.map(f=><li key={f.url}><a href={f.url} className="underline">{f.titulo}</a></li>)}</ul></section>
 </div>;
}
