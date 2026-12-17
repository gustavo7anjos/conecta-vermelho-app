import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, HeartPulse, ShieldCheck, MapPin, Clock, BookOpen } from "lucide-react";
import heroImage from "@/assets/hero-conecta.jpg";

const topics = [
 {slug:"prep",title:"Conheça a PrEP",description:"Prevenção ao HIV antes de possíveis exposições."},
 {slug:"preservativo-externo",title:"Preservativo externo",description:"Proteção e orientações de uso."},
 {slug:"vacinacao",title:"Vacinação",description:"Vacinas que ajudam a prevenir infecções."},
 {slug:"indetectavel",title:"Indetectável = Intransmissível",description:"Entenda a importância do tratamento do HIV."},
] as const;

export function HomePage() {
 return <div className="page-container home-page editorial-home">
 <section className="editorial-hero">
 <div className="editorial-hero-copy" style={{gridColumn:"1 / -1",width:"100%",minWidth:0}}><span className="editorial-kicker" style={{display:"block",maxWidth:"none",lineHeight:1.35,fontWeight:800,letterSpacing:".025em",fontSize:"clamp(.7rem, 1.15vw, .85rem)"}}>MÊS DE CONSCIENTIZAÇÃO E ENFRENTAMENTO AO HIV,<br className="hidden md:block"/> AIDS, ISTS E ESTIGMAS.</span><h1 style={{fontFamily:"Montserrat, system-ui, sans-serif",lineHeight:1.02,letterSpacing:"-.045em"}}><span style={{display:"block",fontWeight:200,fontSize:"clamp(1.65rem, 4vw, 3.5rem)"}}>DEZEMBRO</span><span style={{display:"block",fontWeight:950,fontSize:"clamp(2rem, 5.8vw, 5rem)",letterSpacing:"-.055em"}}>VERMELHO</span></h1><p style={{fontWeight:700}}>Informação, prevenção e cuidado salvam vidas.</p><Link to="/prevencao" className="editorial-cta">Conheça as formas de prevenção <ArrowRight size={19} aria-hidden="true"/></Link></div>
 <img src={heroImage} alt="" fetchPriority="high"/>
 </section>
 <section className="editorial-urgent" aria-label="Prevenção de emergência"><Clock size={25} aria-hidden="true"/><div><h2>Precisa de PEP?</h2><p>Procure atendimento imediatamente, em até 72 horas após uma possível exposição ao HIV.</p></div><Link to="/conteudo/$slug" params={{slug:"pep"}}>Entenda a PEP <ArrowRight size={18} aria-hidden="true"/></Link></section>
 <section className="editorial-feature"><div><span className="editorial-kicker">CUIDADO CONTÍNUO</span><h2>Viver bem com HIV</h2><p>Informações sobre tratamento, acompanhamento e qualidade de vida. Conhecimento para cuidar de si e combater o preconceito.</p><Link to="/ists/$slug" params={{slug:"hiv"}}>Entenda o HIV <ArrowUpRight size={18} aria-hidden="true"/></Link></div><HeartPulse className="editorial-feature-icon" aria-hidden="true" strokeWidth={1.2}/></section>
 <section className="editorial-reading"><div className="editorial-section-head"><div><span className="editorial-kicker">GUIA DE SAÚDE</span><h2>Informação para o seu dia</h2></div><Link to="/prevencao">Ver prevenção <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="editorial-topic-grid">{topics.map(t=><Link key={t.slug} to="/conteudo/$slug" params={{slug:t.slug}} className="editorial-topic"><div><h3>{t.title}</h3><p>{t.description}</p></div><ArrowUpRight size={19} aria-hidden="true"/></Link>)}<Link to="/atendimento" className="editorial-topic"><div><h3>Quero fazer um teste e encontrar atendimento</h3><p>Saiba onde realizar testes gratuitos e encontrar atendimento pelo SUS.</p></div><MapPin size={19} aria-hidden="true"/></Link></div></section>
 <section className="editorial-bottom"><Link to="/prevencao"><ShieldCheck size={22} aria-hidden="true"/><span><small className="block">Proteção e autonomia</small>Conheça as formas de prevenção<small className="block">Preservativos internos e externos, PrEP, PEP e outras estratégias.</small></span><ArrowRight size={17} aria-hidden="true"/></Link><Link to="/hiv"><BookOpen size={22} aria-hidden="true"/> Conheça as ISTs <ArrowRight size={17} aria-hidden="true"/></Link><Link to="/mitos"><ShieldCheck size={22} aria-hidden="true"/> Mitos e verdades <ArrowRight size={17} aria-hidden="true"/></Link></section>
 </div>;
}
