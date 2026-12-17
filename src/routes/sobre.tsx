import { createFileRoute } from "@tanstack/react-router";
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
      <section className="rounded-2xl border bg-card p-6">
        <h2 className="text-xl font-bold">Conecta Saúde — Dezembro Vermelho</h2>
        <p>
          Projeto acadêmico interdisciplinar de tecnologia e saúde, voltado à educação e à prevenção
          de ISTs.
        </p>
        <section aria-labelledby="motivacao-projeto" className="mt-8 space-y-4 border-t pt-6 leading-relaxed">
          <h2 id="motivacao-projeto" className="text-xl font-bold">Muito além da prevenção</h2>
          <p>O Conecta Vermelho nasceu da união de diferentes vivências, perspectivas e histórias, conectadas por um propósito comum: utilizar a tecnologia como instrumento de transformação social.</p>
          <p>A escolha do tema também carrega uma motivação pessoal de Gustavo, integrante da equipe que, enquanto homem homossexual, reconhece a importância histórica da luta contra o HIV e a AIDS, especialmente para a comunidade LGBTQIA+.</p>
          <p>Ao longo das décadas, essa luta foi marcada por perdas, preconceitos, exclusão, resistência e importantes conquistas sociais e científicas. Uma história que precisa ser reconhecida, respeitada e preservada.</p>
          <p>Entretanto, compreendemos que essa causa não pertence a uma única comunidade. O acesso à informação, à prevenção, à testagem e ao tratamento é um direito de todas as pessoas, independentemente de sua orientação sexual, identidade de gênero ou condição socioeconômica.</p>
          <p>Como equipe, acreditamos que nossas diferentes vivências fortalecem o propósito deste projeto. Entendemos que não é necessário vivenciar uma realidade para reconhecer sua importância, exercer a empatia e contribuir para sua transformação.</p>
          <p>O Conecta Vermelho representa nosso compromisso com a democratização da informação, o combate ao preconceito e a construção de uma sociedade mais consciente, inclusiva e acolhedora.</p>
          <p>Para nós, o Dezembro Vermelho é muito mais do que uma campanha de prevenção. É memória, resistência, ciência, responsabilidade coletiva e respeito à vida.</p>
          <p className="font-semibold">Porque nenhuma pessoa deveria ser privada do direito à saúde pela falta de informação, pelo preconceito ou pela desigualdade.</p>
          <p className="text-sm text-muted-foreground">Gustavo, Letícia e William — Equipe Conecta Vermelho.</p>
        </section>
        <h2 className="mt-6 text-xl font-bold">Responsabilidade editorial</h2>
        <p>
          Os conteúdos aguardam validação técnica profissional. A plataforma não realiza
          diagnósticos nem substitui atendimento de saúde.
        </p>
      </section>
    </div>
  );
}
