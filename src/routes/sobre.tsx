import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, UsersRound, BookOpen, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/conecta/common";
import { seo } from "@/data/content";
export const Route = createFileRoute("/sobre")({
  head: () => seo("Sobre", "Conheça o projeto"),
  component: Page,
});
function Page() {
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="NOSSA MISSÃO"
        title="Tecnologia que cuida"
        description="Informação acessível, ciência e respeito."
      />
      <section className="space-y-6">
        <div className="rounded-2xl p-6 sm:p-8" style={{background:"linear-gradient(135deg, #751c32, #a52d46)",color:"#fff"}}>
          <HeartHandshake size={36} aria-hidden="true" className="mb-4"/>
          <span className="text-xs font-bold tracking-widest uppercase">Informação • Memória • Cuidado</span>
          <h2 className="mt-2 text-2xl font-bold">Conecta Saúde — Dezembro Vermelho</h2>
        <p className="mt-3 leading-relaxed">
          Projeto acadêmico interdisciplinar de tecnologia e saúde, voltado à educação e à prevenção
          de ISTs.
        </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[{Icon:BookOpen,label:"Informação acessível"},{Icon:UsersRound,label:"Respeito e inclusão"},{Icon:ShieldCheck,label:"Direito à saúde"}].map(({Icon,label})=><div key={label} className="flex items-center gap-3 rounded-xl border p-4" style={{background:"#fff1f2",color:"#881337"}}><Icon size={24} aria-hidden="true"/><span className="font-semibold">{label}</span></div>)}
        </div>
        <section aria-labelledby="motivacao-projeto" className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8 leading-relaxed">
          <h2 id="motivacao-projeto" className="text-2xl font-bold text-rose-700 dark:text-rose-300">Muito além da prevenção</h2>
          <p>O Conecta Vermelho nasceu da união de diferentes vivências, perspectivas e histórias, conectadas por um propósito comum: utilizar a tecnologia como instrumento de transformação social.</p>
          <p>A escolha deste tema carrega também uma motivação pessoal de quem vos escreve. Eu, Gustavo, integrante desta equipe, enquanto homem homossexual, reconheço a importância histórica da luta contra o HIV e a AIDS, especialmente para a comunidade LGBTQIA+. Essa história me inspira a contribuir, ao lado de Letícia e William, para uma sociedade em que a informação, o respeito e o acesso à saúde sejam direitos de todos.</p>
          <p>Ao longo das décadas, essa luta foi marcada por perdas, preconceitos, exclusão, resistência e importantes conquistas sociais e científicas. Uma história que precisa ser reconhecida, respeitada e preservada.</p>
          <p>Entretanto, compreendemos que essa causa não pertence a uma única comunidade. O acesso à informação, à prevenção, à testagem e ao tratamento é um direito de todas as pessoas, independentemente de sua orientação sexual, identidade de gênero ou condição socioeconômica.</p>
          <p>Como equipe, acreditamos que nossas diferentes vivências fortalecem o propósito deste projeto. Entendemos que não é necessário vivenciar uma realidade para reconhecer sua importância, exercer a empatia e contribuir para sua transformação.</p>
          <p>O Conecta Vermelho representa nosso compromisso com a democratização da informação, o combate ao preconceito e a construção de uma sociedade mais consciente, inclusiva e acolhedora.</p>
          <p>Para nós, o Dezembro Vermelho é muito mais do que uma campanha de prevenção. É memória, resistência, ciência, responsabilidade coletiva e respeito à vida.</p>
          <p className="rounded-xl border-l-4 border-rose-600 p-5 font-semibold" style={{background:"#fff1f2",color:"#881337"}}>Porque nenhuma pessoa deveria ser privada do direito à saúde pela falta de informação, pelo preconceito ou pela desigualdade.</p>
          <p className="border-t pt-4 text-sm font-semibold text-muted-foreground">Gustavo, Letícia e William — Equipe Conecta Vermelho.</p>
        </section>
        <div className="rounded-xl border bg-muted/40 p-5">
        <h2 className="text-lg font-bold">Responsabilidade editorial</h2>
        <p>
          A plataforma não realiza diagnósticos nem substitui atendimento de saúde.
        </p>
        </div>
      </section>
    </div>
  );
}
