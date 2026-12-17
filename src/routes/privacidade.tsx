import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "@/components/conecta/common";
import { usePreferences } from "@/components/conecta/preferences";
import { seo } from "@/data/content";

export const Route = createFileRoute("/privacidade")({
  head: () => seo("Privacidade", "Preferências e dados locais"),
  component: Page,
});

function Page() {
  const { clear } = usePreferences();
  const [message, setMessage] = useState("");

  async function clearLocal() {
    if (
      !window.confirm(
        "Excluir favoritos, histórico, pontuação, preferências e conteúdos salvos neste navegador?",
      )
    )
      return;
    try {
      clear();
      localStorage.removeItem("conecta-biblioteca-offline-v1");
      setMessage("Dados locais redefinidos.");
    } catch {
      setMessage("Não foi possível concluir a exclusão. Verifique as configurações do navegador.");
    }
  }

  async function clearOffline() {
    if (!window.confirm("Excluir as páginas e os recursos armazenados para acesso offline?"))
      return;
    try {
      if (!("caches" in window)) {
        setMessage("O navegador não disponibiliza o gerenciamento de cache.");
        return;
      }
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith("conecta-offline-")).map((key) => caches.delete(key)),
      );
      setMessage(
        "Cache offline removido. Os recursos poderão ser armazenados novamente durante a navegação.",
      );
    } catch {
      setMessage("Não foi possível remover o cache offline.");
    }
  }

  return (
    <div className="page-container">
      <PageHeading
        eyebrow="TRANSPARÊNCIA"
        title="Privacidade e termos"
        description="Entenda como os dados são utilizados e controle o armazenamento neste dispositivo."
      />
      <div className="grid gap-4">
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">Finalidade educativa</h2>
          <p>
            O Conecta Saúde oferece informações educativas. Não substitui atendimento profissional e
            não solicita cadastro, resultados de exames ou informações clínicas para consultar seus
            conteúdos.
          </p>
        </section>
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">Dados no dispositivo</h2>
          <p>
            Favoritos, histórico de conteúdos, progresso, pontuação, preferências de acessibilidade
            e resumos salvos podem permanecer no navegador. O cache offline armazena páginas e
            recursos técnicos. Em dispositivos compartilhados, outras pessoas podem acessar esses
            dados.
          </p>
        </section>
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">Serviços externos</h2>
          <p>
            Consultas de localidades utilizam o IBGE. Mapas, buscas externas, VLibras e links para
            fontes oficiais podem estabelecer conexões com terceiros, que possuem políticas
            próprias. Esses serviços podem receber endereço IP, informações do navegador e termos de
            busca pertinentes à consulta. A hospedagem também pode registrar informações técnicas de
            acesso.
          </p>
        </section>
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">Controle dos dados locais</h2>
          <p>
            Você pode redefinir suas preferências e remover os conteúdos salvos ou limpar
            separadamente o cache offline. Essas ações não excluem registros mantidos por serviços
            externos.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              className="min-h-11 rounded-xl border p-3"
              onClick={() => void clearLocal()}
            >
              Limpar dados locais
            </button>
            <button
              type="button"
              className="min-h-11 rounded-xl border p-3"
              onClick={() => void clearOffline()}
            >
              Limpar cache offline
            </button>
          </div>
          <p className="mt-3" role="status" aria-live="polite">
            {message}
          </p>
        </section>
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">LGPD e transparência</h2>
          <p>
            A plataforma busca minimizar a coleta de dados e oferecer controle sobre o armazenamento
            local. Este aviso é preliminar: a identificação do responsável pelo tratamento, o canal
            de contato, os prazos de retenção e a avaliação dos serviços de hospedagem precisam ser
            definidos antes da publicação definitiva.
          </p>
          <a
            className="text-link mt-3 inline-block"
            href="https://www.gov.br/anpd/pt-br"
            target="_blank"
            rel="noopener noreferrer"
          >
            Conheça a Autoridade Nacional de Proteção de Dados
          </a>
        </section>
      </div>
    </div>
  );
}
