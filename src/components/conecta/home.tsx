import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ShieldCheck, MapPin, Clock, BookOpen, Pill, Syringe, ChevronRight, Stethoscope, BookOpenCheck, Microscope, UsersRound, Timer, TestTube, Baby, Scale, createLucideIcon } from "lucide-react";
import heroImage from "@/assets/hero-conecta.jpg";

// Ícones esquemáticos no mesmo padrão da Central de prevenção.
const ExternalCondom = createLucideIcon("ExternalCondom", [
 ["path", { d: "M8 18V7a4 4 0 0 1 3-3.87V2h2v1.13A4 4 0 0 1 16 7v11", key: "body" }],
 ["rect", { x: "6.5", y: "18", width: "11", height: "3.5", rx: "1.75", key: "rim" }],
]);
const InternalCondom = createLucideIcon("InternalCondom", [
 ["ellipse", { cx: "12", cy: "5", rx: "7", ry: "3", key: "outer-ring" }],
 ["path", { d: "M5 5c0 5 2 9 2 13M19 5c0 5-2 9-2 13", key: "pouch" }],
 ["ellipse", { cx: "12", cy: "18", rx: "5", ry: "3", key: "inner-ring" }],
]);

const topics = [
 {slug:"prep",title:"Conheça a PrEP",description:"Prevenção ao HIV antes de possíveis exposições.",icon:Pill},
 {slug:"pep",title:"Conheça a PEP",description:"Prevenção de emergência ao HIV após exposição. Busque atendimento imediatamente.",icon:Timer},
 {slug:"preservativo-externo",title:"Camisinha masculina (preservativo externo)",description:"Aprenda a usar esse método de proteção.",icon:ExternalCondom},
 {slug:"vacinacao",title:"Vacinação",description:"Vacinas que ajudam a prevenir HPV e hepatite B.",icon:Syringe},
 {slug:"testagem",title:"Testagem regular",description:"Entenda a importância dos exames e quando procurar orientação.",icon:TestTube},
 {slug:"indetectavel",title:"Indetectável = Intransmissível",description:"Conheça a relação entre o tratamento do HIV e a prevenção da transmissão sexual.",icon:ShieldCheck},
 {slug:"transmissao-vertical",title:"Prevenção da transmissão vertical",description:"Cuidados na gestação, no parto e após o nascimento para proteger mãe e bebê.",icon:Baby},
 {slug:"consentimento",title:"Direitos e acesso à saúde",description:"Conheça seus direitos, o acesso ao SUS e o cuidado com respeito e sigilo.",icon:Scale},
] as const;

export function HomePage() {
 return <div className="page-container home-page editorial-home">
 <section className="editorial-hero">
 <div className="editorial-hero-copy" style={{gridColumn:"1 / -1",width:"100%",minWidth:0,containerType:"inline-size"}}>
 <div style={{fontFamily:"Montserrat, Arial, sans-serif",color:"#e5dfc5"}}>
 <span className="editorial-kicker editorial-hero-kicker" style={{display:"block",width:"fit-content",maxWidth:"100%",marginLeft:"min(18%, 150px)",color:"#ff864b",lineHeight:1.15,fontWeight:800,letterSpacing:".035em",fontSize:"clamp(.7rem, 2.25cqi, 1.15rem)"}}>MÊS DE CONSCIENTIZAÇÃO<br/>E ENFRENTAMENTO AO HIV,<br/>AIDS, ISTS E ESTIGMAS.</span>
 <h1 style={{fontFamily:"inherit",lineHeight:.94,letterSpacing:".015em",margin:"14px 0 18px",color:"inherit"}}>
 <span className="editorial-hero-month" style={{display:"block",fontWeight:100,fontSize:"clamp(1.4rem, 11.5cqi, 5.7rem)",whiteSpace:"nowrap"}}>DEZEMBRO</span>
 <span className="editorial-hero-color" style={{display:"block",fontWeight:900,fontSize:"clamp(1.5rem, 12.5cqi, 6.2rem)",letterSpacing:"-.025em",whiteSpace:"nowrap"}}>VERMELHO</span>
 </h1>
 <p className="editorial-hero-tagline" style={{fontWeight:700,color:"#e5dfc5",lineHeight:1.35,fontSize:"clamp(.85rem, 2.5cqi, 1.2rem)",marginLeft:"min(48%, 380px)"}}>Informação, prevenção<br/>e cuidado salvam vidas.</p>
 </div>
 <Link to="/prevencao" className="editorial-cta">Conheça as formas de prevenção <ArrowRight size={19} aria-hidden="true"/></Link>
 </div>
 <img src={heroImage} alt="" fetchPriority="high"/>
 </section>
 <section className="editorial-urgent !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-label="Prevenção de emergência">
 <Clock size={25} aria-hidden="true"/>
 <div>
 <h2>Teve exposição sexual com risco?</h2>
 <p>Procure atendimento imediatamente. A PEP deve ser iniciada em até 72 horas, quando indicada.</p>
 </div>
 <Link to="/atendimento">Procurar atendimento <ArrowRight size={18} aria-hidden="true"/></Link>
 </section>
 <div className="editorial-feature-list !grid !grid-cols-1 !gap-4 !border-0 !bg-transparent !overflow-visible !rounded-none">

 <section className="editorial-feature !rounded-2xl !border !border-solid !border-border !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-labelledby="home-cuidado">
  <div>
   <span className="editorial-kicker">CUIDADO CONTÍNUO</span>
   <h2 id="home-cuidado">Viver bem com HIV</h2>
   <p>Informações sobre tratamento, acompanhamento e qualidade de vida. Conhecimento para cuidar de si e combater o preconceito.</p>
   <Link to="/ists/$slug" params={{slug:"hiv"}}>Entenda o HIV <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <Stethoscope className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 <section className="editorial-feature !rounded-2xl !border !border-solid !border-border !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-labelledby="home-hiv-aids">
  <div>
   <span className="editorial-kicker">INFORMAÇÃO ESSENCIAL</span>
   <h2 id="home-hiv-aids">Diferenças entre HIV e AIDS</h2>
   <p>HIV é o vírus que afeta o sistema imunológico. A AIDS é a fase avançada da infecção pelo HIV. Com tratamento adequado, é possível evitar essa evolução.</p>
   <Link to="/hiv" hash="hiv-e-aids">Entenda a diferença <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <BookOpenCheck className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>

 <section className="editorial-feature !rounded-2xl !border !border-solid !border-border !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-labelledby="home-ists">
  <div>
   <span className="editorial-kicker">SAÚDE SEXUAL</span>
   <h2 id="home-ists">Conheça as ISTs</h2>
   <p>Sífilis, gonorreia, clamídia, HPV e outras infecções sexualmente transmissíveis nem sempre apresentam sintomas. Saiba como se prevenir, reconhecer sinais de alerta e buscar testagem e tratamento.</p>
   <Link to="/hiv" hash="explorar-ists">Explorar a Central de ISTs <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <Microscope className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 <section className="editorial-feature !rounded-2xl !border !border-solid !border-border !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-labelledby="home-estigma">
  <div>
   <span className="editorial-kicker">ACOLHIMENTO E RESPEITO</span>
   <h2 id="home-estigma">Combata o estigma e o preconceito</h2>
   <p>HIV e outras ISTs não definem uma pessoa. A discriminação pode afastar pessoas da testagem e do tratamento. Informação, empatia e respeito tornam o cuidado mais acessível para todos.</p>
   <Link to="/conteudo/$slug" params={{slug:"direitos"}}>Saiba como combater o preconceito <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <UsersRound className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 <section className="editorial-feature !rounded-2xl !border !border-solid !border-border !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-labelledby="home-interno">
  <div>
   <span className="editorial-kicker">PROTEÇÃO E AUTONOMIA</span>
   <h2 id="home-interno">Conheça a camisinha feminina (preservativo interno)</h2>
   <p>Você conhece essa alternativa ao preservativo externo? O preservativo interno é uma opção de proteção pouco conhecida, disponível gratuitamente no SUS. Entenda como utilizar e escolha a forma de prevenção que faz sentido para você.</p>
   <Link to="/conteudo/$slug" params={{slug:"preservativo-interno"}}>Aprenda a usar a camisinha feminina <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <InternalCondom className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 <section className="editorial-feature !rounded-2xl !border !border-solid !border-border !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-labelledby="home-ciencia">
  <div>
   <span className="editorial-kicker">CONHECIMENTO E CUIDADO</span>
   <h2 id="home-ciencia">Ciência que transforma</h2>
   <p>Descubra os avanços no cuidado e na prevenção do HIV, com dados oficiais, pesquisas e campanhas do UNAIDS e do Ministério da Saúde.</p>
   <Link to="/ciencia">Conheça os avanços da ciência <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <Microscope className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 </div>
 <section className="editorial-reading" aria-labelledby="guia-saude">
 <div className="editorial-section-head">
 <div>
 <span className="editorial-kicker">GUIA DE SAÚDE</span>
 <h2 id="guia-saude">Informação para o seu dia a dia</h2>
 </div>
 </div>
 <div className="editorial-topic-grid">
 {topics.map(t=><Link key={t.slug} to="/conteudo/$slug" params={{slug:t.slug}} className="editorial-topic">
 <span className="editorial-topic-icon"><t.icon size={21} aria-hidden="true"/></span>
 <div><h3>{t.title}</h3><p>{t.description}</p></div>
 <ArrowUpRight className="editorial-desktop-arrow" size={19} aria-hidden="true"/>
 <ChevronRight className="editorial-mobile-arrow" size={19} aria-hidden="true"/>
 </Link>)}
 <Link to="/atendimento" className="editorial-topic editorial-topic-attendance">
 <span className="editorial-topic-icon"><MapPin size={21} aria-hidden="true"/></span>
 <div><h3>Quero fazer um teste e encontrar atendimento</h3><p>Saiba onde realizar testes gratuitos e encontrar atendimento pelo SUS.</p></div>
 <MapPin className="editorial-desktop-arrow" size={19} aria-hidden="true"/>
 <ChevronRight className="editorial-mobile-arrow" size={19} aria-hidden="true"/>
 </Link>
 </div>
 </section>
 <section className="editorial-bottom" aria-label="Outros conteúdos de saúde">
 <h2 className="editorial-mobile-shortcut-title">Explore também</h2>
 <Link to="/prevencao"><ShieldCheck size={22} aria-hidden="true"/><span>Conheça as formas de prevenção</span><ArrowRight size={17} aria-hidden="true"/></Link>
 <Link to="/hiv"><BookOpen size={22} aria-hidden="true"/><span>Conheça as ISTs</span><ArrowRight size={17} aria-hidden="true"/></Link>
 <Link to="/mitos"><ShieldCheck size={22} aria-hidden="true"/><span>Mitos e verdades</span><ArrowRight size={17} aria-hidden="true"/></Link>
 </section>
 <section aria-labelledby="home-memoria" className="overflow-hidden rounded-2xl border bg-card text-card-foreground">
 <figure><img src="/memoria/1987.jpg" alt="Manifestantes do ACT UP em luta por direitos e acesso à saúde" loading="lazy" className="w-full max-h-96 object-contain bg-muted"/><figcaption className="px-4 pt-2 text-xs text-muted-foreground">Mobilização do ACT UP pelo acesso ao tratamento e pelos direitos das pessoas vivendo com HIV.</figcaption></figure>
 <div className="p-6 sm:p-8"><span className="text-xs font-bold tracking-widest text-primary">MEMÓRIA E RESISTÊNCIA</span><h2 id="home-memoria" className="mt-2 text-2xl font-bold">Uma história que não pode ser esquecida</h2><p className="mt-3 leading-relaxed">Na década de 1980, pessoas vivendo com HIV, integrantes da comunidade LGBTQIA+ e aliados se mobilizaram contra o preconceito e a negligência. Movimentos como o ACT UP, fundado em 1987, reivindicaram acesso a tratamentos, pesquisas e o direito a uma vida digna. Conheça as lutas e conquistas que transformaram essa história.</p><Link to="/memoria" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary">Conheça essa história <ArrowUpRight size={18} aria-hidden="true"/></Link></div>
 </section>
 <section className="editorial-feature !rounded-2xl !border !border-solid !border-border !transition-all hover:!border-primary/70 hover:!bg-primary/10 hover:!shadow-md focus-within:!border-primary/70 focus-within:!bg-primary/10 focus-within:!shadow-md" aria-labelledby="home-sobre" style={{color:"inherit"}}>
  <div>
   <span className="editorial-kicker" style={{color:"var(--primary)"}}>NOSSA HISTÓRIA E PROPÓSITO</span>
   <h2 id="home-sobre" >Sobre o projeto</h2>
   <p >Muito além da prevenção: conheça a história, as motivações e o compromisso do Conecta Vermelho com a informação, o respeito e o direito à saúde.</p>
   <Link to="/sobre" >Conheça nossa história <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <UsersRound className="editorial-feature-icon" style={{color:"var(--primary)"}} aria-hidden="true" strokeWidth={1.45}/>
 </section>
 </div>;
}
