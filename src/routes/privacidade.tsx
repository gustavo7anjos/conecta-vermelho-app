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
        "Redefinir as preferências e remover os dados locais da plataforma neste navegador?",
      )
    )
      return;
    try {
      clear();
      localStorage.removeItem("conecta-biblioteca-offline-v1");
      setMessage("Preferências e dados locais redefinidos.");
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
            O Conecta Vermelho oferece informações educativas. Não substitui atendimento profissional e
            não solicita cadastro, resultados de exames ou informações clínicas para consultar seus
            conteúdos.
          </p>
        </section>
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">Dados no dispositivo</h2>
          <p>
            As configurações de acessibilidade, como tamanho do texto, contraste, modo escuro, espaçamento e redução de animações, podem ser armazenadas neste navegador para preservar suas escolhas. O navegador também pode manter páginas e recursos técnicos em cache. Em dispositivos compartilhados, outras pessoas podem ter acesso aos dados locais. Dados de versões anteriores podem permanecer até que sejam removidos.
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
            Você pode restaurar as configurações da plataforma e remover dados locais, inclusive os de versões anteriores. Também pode limpar separadamente o cache offline, quando disponível. Essas ações não excluem o histórico geral do navegador nem registros mantidos por serviços externos.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              className="min-h-11 rounded-xl border p-3"
              onClick={() => void clearLocal()}
            >
              Redefinir preferências e dados locais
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
            local. Este aviso descreve os recursos da plataforma e não representa uma certificação de conformidade com a LGPD. A identificação do responsável pelo tratamento, o canal de contato, os prazos de retenção e a avaliação dos serviços externos ainda precisam ser formalizados.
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
