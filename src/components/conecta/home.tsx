import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, HeartPulse, ShieldCheck, MapPin, Clock, BookOpen, Pill, Shield, Syringe, ChevronRight, Stethoscope, BookOpenCheck, Microscope, UsersRound } from "lucide-react";
import heroImage from "@/assets/hero-conecta.jpg";

const topics = [
 {slug:"prep",title:"Conheça a PrEP",description:"Prevenção ao HIV antes de possíveis exposições.",icon:Pill},
 {slug:"preservativo-externo",title:"Preservativo externo",description:"Proteção e orientações de uso.",icon:Shield},
 {slug:"vacinacao",title:"Vacinação",description:"Vacinas que ajudam a prevenir infecções.",icon:Syringe},
 {slug:"indetectavel",title:"Indetectável = Intransmissível",description:"Entenda a importância do tratamento do HIV.",icon:HeartPulse},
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
 <section className="editorial-urgent" aria-label="Prevenção de emergência">
 <Clock size={25} aria-hidden="true"/>
 <div>
 <h2>Teve exposição sexual com risco?</h2>
 <p>Procure atendimento imediatamente. A PEP deve ser iniciada em até 72 horas, quando indicada.</p>
 </div>
 <Link to="/atendimento">Procurar atendimento <ArrowRight size={18} aria-hidden="true"/></Link>
 </section>
 <div className="editorial-feature-list">
 <section className="editorial-feature" aria-labelledby="home-cuidado">
  <div>
   <span className="editorial-kicker">CUIDADO CONTÍNUO</span>
   <h2 id="home-cuidado">Viver bem com HIV</h2>
   <p>Informações sobre tratamento, acompanhamento e qualidade de vida. Conhecimento para cuidar de si e combater o preconceito.</p>
   <Link to="/ists/$slug" params={{slug:"hiv"}}>Entenda o HIV <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <Stethoscope className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 <section className="editorial-feature" aria-labelledby="home-hiv-aids">
  <div>
   <span className="editorial-kicker">INFORMAÇÃO ESSENCIAL</span>
   <h2 id="home-hiv-aids">Diferenças entre HIV e AIDS</h2>
   <p>HIV é o vírus que afeta o sistema imunológico. A AIDS é a fase avançada da infecção pelo HIV. Com tratamento adequado, é possível evitar essa evolução.</p>
   <Link to="/hiv" hash="hiv-e-aids">Entenda a diferença <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <BookOpenCheck className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 <section className="editorial-feature" aria-labelledby="home-ists">
  <div>
   <span className="editorial-kicker">SAÚDE SEXUAL</span>
   <h2 id="home-ists">Conheça as ISTs</h2>
   <p>Sífilis, gonorreia, clamídia, HPV e outras infecções sexualmente transmissíveis nem sempre apresentam sintomas. Saiba como se prevenir, reconhecer sinais de alerta e buscar testagem e tratamento.</p>
   <Link to="/hiv" hash="explorar-ists">Explorar a Central de ISTs <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <Microscope className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 <section className="editorial-feature" aria-labelledby="home-estigma">
  <div>
   <span className="editorial-kicker">ACOLHIMENTO E RESPEITO</span>
   <h2 id="home-estigma">Combata o estigma e o preconceito</h2>
   <p>HIV e outras ISTs não definem uma pessoa. A discriminação pode afastar pessoas da testagem e do tratamento. Informação, empatia e respeito tornam o cuidado mais acessível para todos.</p>
   <Link to="/conteudo/$slug" params={{slug:"direitos"}}>Saiba como combater o preconceito <ArrowUpRight size={18} aria-hidden="true"/></Link>
  </div>
  <UsersRound className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.45}/>
 </section>
 </div>
 <section className="editorial-reading" aria-labelledby="guia-saude">
 <div className="editorial-section-head">
 <div>
 <span className="editorial-kicker">GUIA DE SAÚDE</span>
 <h2 id="guia-saude">Informação para o seu dia</h2>
 </div>
 <Link to="/prevencao">Ver prevenção <ArrowRight size={17} aria-hidden="true"/></Link>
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
 <Link to="/prevencao"><ShieldCheck size={22} aria-hidden="true"/><span><small className="block">Proteção e autonomia</small>Conheça as formas de prevenção<small className="block">Preservativos internos e externos, PrEP, PEP e outras estratégias.</small></span><ArrowRight size={17} aria-hidden="true"/></Link>
 <Link to="/hiv"><BookOpen size={22} aria-hidden="true"/><span>Conheça as ISTs</span><ArrowRight size={17} aria-hidden="true"/></Link>
 <Link to="/mitos"><ShieldCheck size={22} aria-hidden="true"/><span>Mitos e verdades</span><ArrowRight size={17} aria-hidden="true"/></Link>
 </section>
 </div>;
}
