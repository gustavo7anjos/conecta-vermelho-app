import { useEffect, useState, useRef } from "react";
import { Download, WifiOff } from "lucide-react";
type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};
export function PwaStatus() {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null);
  const [updating, setUpdating] = useState(false);
  const requested = useRef(false);
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let disposed = false;
    let registration: ServiceWorkerRegistration | undefined;
    let watched: ServiceWorker | null = null;
    const inspect = () => {
      if (!disposed)
        setWaiting(
          registration?.waiting && navigator.serviceWorker.controller ? registration.waiting : null,
        );
    };
    const watch = () => {
      watched?.removeEventListener("statechange", inspect);
      watched = registration?.installing ?? null;
      watched?.addEventListener("statechange", inspect);
      inspect();
    };
    const changed = () => {
      if (requested.current) window.location.reload();
      else inspect();
    };
    navigator.serviceWorker.addEventListener("controllerchange", changed);
    void navigator.serviceWorker.ready.then((r) => {
      if (disposed) return;
      registration = r;
      r.addEventListener("updatefound", watch);
      watch();
      if (navigator.onLine) void r.update().catch(() => {});
    });
    return () => {
      disposed = true;
      registration?.removeEventListener("updatefound", watch);
      watched?.removeEventListener("statechange", inspect);
      navigator.serviceWorker.removeEventListener("controllerchange", changed);
    };
  }, []);
  const [online, setOnline] = useState(true);
  const [installed, setInstalled] = useState(false);
  const [prompt, setPrompt] = useState<InstallEvent | null>(null);
  const [help, setHelp] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)");
    const sync = () => setOnline(navigator.onLine);
    const mode = () =>
      setInstalled(
        media.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone),
      );
    const capture = (e: Event) => {
      e.preventDefault();
      setPrompt(e as InstallEvent);
    };
    const complete = () => {
      setInstalled(true);
      setPrompt(null);
      setHelp(false);
      setMessage("Aplicativo instalado.");
    };
    sync();
    mode();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    window.addEventListener("beforeinstallprompt", capture);
    window.addEventListener("appinstalled", complete);
    media.addEventListener("change", mode);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
      window.removeEventListener("beforeinstallprompt", capture);
      window.removeEventListener("appinstalled", complete);
      media.removeEventListener("change", mode);
    };
  }, []);
  async function install() {
    if (!prompt) {
      setHelp((v) => !v);
      return;
    }
    const event = prompt;
    setPrompt(null);
    try {
      await event.prompt();
      const choice = await event.userChoice;
      setMessage(
        choice.outcome === "accepted"
          ? "Solicitação de instalação aceita."
          : "Instalação cancelada.",
      );
    } catch {
      setHelp(true);
      setMessage("Não foi possível abrir a instalação automática.");
    }
  }
  return (
    <section aria-label="Conexão e instalação" className="mb-4 rounded-xl border bg-card p-3">
      <div role="status" aria-live="polite">
        {!online && (
          <p className="flex items-center gap-2">
            <WifiOff aria-hidden="true" size={18} />
            Sem conexão. Alguns conteúdos já visitados podem estar disponíveis; consultas de
            atendimento exigem internet.
          </p>
        )}
        {message && <p>{message}</p>}
      </div>
      {waiting && (
        <div className="my-3 rounded-lg border p-3">
          <p role="status">
            Uma nova versão está disponível. A atualização recarrega a página e mantém os dados
            locais.
          </p>
          <button
            type="button"
            disabled={updating || !online}
            className="text-link min-h-11"
            onClick={() => {
              requested.current = true;
              setUpdating(true);
              waiting.postMessage({ type: "ACTIVATE_UPDATE" });
            }}
          >
            {updating ? "Atualizando…" : "Atualizar aplicativo"}
          </button>
        </div>
      )}
      {!installed && (
        <>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 text-link"
            onClick={() => void install()}
            aria-expanded={help}
          >
            <Download size={18} aria-hidden="true" />
            Instalar Conecta Saúde
          </button>
          {help && (
            <div className="mt-2 text-sm">
              <p>
                Android ou computador: procure a opção de instalação no menu do navegador, se
                disponível.
              </p>
              <p>
                iPhone ou iPad: no Safari, toque em Compartilhar e em Adicionar à Tela de Início.
              </p>
              <p>A instalação depende do navegador e da configuração do site publicado.</p>
            </div>
          )}
        </>
      )}
      {installed && <p className="text-sm">Conecta Saúde em modo aplicativo.</p>}
    </section>
  );
}
