import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Home,
  BookOpen,
  ShieldCheck,
  MapPin,
  Grid2X2,
  Search,
  Accessibility,
  Moon,
  Sun,
  ArrowUpRight,
  ChevronRight,
  Volume2,
  Square,
  Minus,
  Plus,
  Contrast,
  TextCursorInput,
  Hand,
  WifiOff,
  ChevronDown,
  Microscope,
  LibraryBig,
  Stethoscope,
  MessageCircleQuestion,
  Info,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Brand } from "./brand";
import { usePreferences } from "./preferences";
import { articles, infections, normalize } from "@/data/content";
const navigation = [
  { to: "/" as const, label: "Início", icon: Home },
  { to: "/prevencao" as const, label: "Prevenção", icon: ShieldCheck },
  { to: "/hiv" as const, label: "Central de ISTs", icon: BookOpen },
  { to: "/atendimento" as const, label: "Atendimento", icon: MapPin },
  { to: "/mais" as const, label: "Mais", icon: Grid2X2 },
];
const desktopKnowledge = [
  { to: "/memoria", label: "Memória e resistência", icon: BookOpen },
  { to: "/ciencia", label: "Ciência que transforma", icon: Microscope },
  { to: "/biblioteca", label: "Biblioteca educativa", icon: LibraryBig },
] as const;
const desktopMore = [
  { to: "/atlas", label: "Atlas educativo", icon: Stethoscope },
  { to: "/mitos", label: "Mitos e verdades", icon: ShieldCheck },
  { to: "/faq", label: "Perguntas frequentes", icon: MessageCircleQuestion },
  { to: "/testagem", label: "Testagem", icon: BookOpen },
  { to: "/sobre", label: "Sobre o projeto", icon: Info },
  { to: "/privacidade", label: "Privacidade", icon: Lock },
] as const;
export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const term = normalize(query);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="search-trigger">
          <Search size={18} />
          <span>O que você quer saber hoje?</span>
          <span className="search-hint">Buscar</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="search-dialog">
        <DialogTitle>Encontre informação confiável</DialogTitle>
        <DialogDescription>Busque temas de saúde, prevenção e cuidado.</DialogDescription>
        <div className="search-field">
          <Search size={19} />
          <input
            autoFocus
            aria-label="Pesquisar em toda a plataforma"
            placeholder="Ex.: HIV, PEP, camisinha…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="search-results">
          {articles
            .filter((a) => normalize(a.title + " " + a.summary).includes(term))
            .slice(0, 8)
            .map((a) => (
              <Link
                onClick={() => setOpen(false)}
                key={a.slug}
                to="/conteudo/$slug"
                params={{ slug: a.slug }}
              >
                <span>
                  <small>{a.category}</small>
                  {a.title}
                </span>
                <ChevronRight size={18} />
              </Link>
            ))}
          {infections
            .filter((a) => normalize(a.name + " " + a.agent).includes(term))
            .slice(0, 8)
            .map((a) => (
              <Link
                onClick={() => setOpen(false)}
                key={a.slug}
                to="/ists/$slug"
                params={{ slug: a.slug }}
              >
                <span>
                  <small>Central de ISTs</small>
                  {a.name}
                </span>
                <ChevronRight size={18} />
              </Link>
            ))}
          {term &&
            !articles.some((a) => normalize(a.title + " " + a.summary).includes(term)) &&
            !infections.some((a) => normalize(a.name + " " + a.agent).includes(term)) && (
              <p className="p-4 text-muted-foreground">
                Nenhum conteúdo encontrado. Tente outro termo ou consulte o Conecta Responde.
              </p>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
export function AccessibilityControl() {
  const { preferences: p, update, ready } = usePreferences();
  const [libras, setLibras] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const speechRun = useRef(0);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const speechTimer = useRef<number | undefined>(undefined);
  const librasWanted = useRef(false);
  const [loadingLibras, setLoadingLibras] = useState(false);
  const [librasActive, setLibrasActive] = useState(false);
  const hideLibras = () => {
    librasWanted.current = false;
    document.documentElement.setAttribute("data-vlibras-disabled", "true");
    for (const id of ["vlibras-widget", "vlibras-access-wrapper", "vlibras-plugin-wrapper"]) {
      const element = document.getElementById(id);
      element?.style.setProperty("display", "none", "important");
      element?.setAttribute("inert", "");
    }
    setLibrasActive(false);
    setLibras("VLibras desativado.");
  };
  useEffect(() => {
    setSpeaking(false);
    const synth = window.speechSynthesis;
    // Prime the system voice list before the first touch on mobile.
    synth?.getVoices();
    return () => {
      speechRun.current++;
      window.clearTimeout(speechTimer.current);
      utterance.current = null;
      if (synth?.speaking || synth?.pending) synth.cancel();
    };
  }, [path]);
  const read = () => {
    const synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance !== "function") {
      setLibras("Leitura em voz alta indisponível neste navegador. Tente abrir o site no Chrome ou Safari.");
      return;
    }
    const run = ++speechRun.current;
    window.clearTimeout(speechTimer.current);
    if (speaking || synth.speaking || synth.pending) {
      synth.cancel();
      utterance.current = null;
      setSpeaking(false);
      setLibras("Leitura interrompida.");
      return;
    }
    const text = document.getElementById("main-content")?.innerText.trim() ?? "";
    if (!text) {
      setLibras("Não há conteúdo para leitura.");
      return;
    }
    const chunks = (text
      .match(/[^.!?\n]+[.!?\n]*|[.!?\n]+/g)
      ?.flatMap((part) => part.match(/.{1,180}(?:\s|$)|.{1,180}/g) ?? []) ?? [text])
      .map((part) => part.trim())
      .filter(Boolean);
    const voices = synth.getVoices();
    const brazilian = voices.filter((voice) => voice.lang.replace("_", "-").toLowerCase() === "pt-br");
    const portuguese = voices.filter((voice) => /^pt(?:[-_]|$)/i.test(voice.lang));
    const voice = brazilian.find((item) => item.localService) ?? brazilian[0]
      ?? portuguese.find((item) => item.localService) ?? portuguese[0];
    let index = 0;
    setSpeaking(true);
    setLibras("Preparando a leitura…");
    const fail = (message: string) => {
      if (run !== speechRun.current) return;
      speechRun.current++;
      window.clearTimeout(speechTimer.current);
      utterance.current = null;
      synth.cancel();
      setSpeaking(false);
      setLibras(message);
    };
    const next = () => {
      if (run !== speechRun.current) return;
      window.clearTimeout(speechTimer.current);
      if (index >= chunks.length) {
        utterance.current = null;
        setSpeaking(false);
        setLibras("Leitura concluída.");
        return;
      }
      const speech = new SpeechSynthesisUtterance(chunks[index++]);
      speech.lang = voice?.lang ?? "pt-BR";
      if (voice) speech.voice = voice;
      speech.rate = 1;
      // Retain the utterance until completion, including between mobile callbacks.
      utterance.current = speech;
      speech.onstart = () => {
        if (run !== speechRun.current) return;
        window.clearTimeout(speechTimer.current);
        setLibras("Leitura iniciada.");
      };
      speech.onend = next;
      speech.onerror = () => fail("Não foi possível reproduzir a leitura. Confira o volume e as configurações de voz em português do aparelho e tente novamente.");
      speechTimer.current = window.setTimeout(() => {
        if (run === speechRun.current && !synth.speaking) {
          fail("A leitura não iniciou. Confira se há uma voz em português no aparelho e tente novamente.");
        }
      }, 8000);
      try {
        if (synth.paused) synth.resume();
        // The first speak() stays synchronous with the user's touch.
        synth.speak(speech);
      } catch {
        fail("Não foi possível iniciar a leitura neste navegador.");
      }
    };
    next();
  };
  const loadLibras = () => {
    if (loadingLibras) return;
    if (librasActive) { hideLibras(); return; }
    librasWanted.current = true;
    document.documentElement.removeAttribute("data-vlibras-disabled");
    const w = window as Window & { VLibras?: { Widget: new (url: string) => unknown } };
    if (document.getElementById("vlibras-widget")) {
      for (const id of ["vlibras-widget", "vlibras-access-wrapper", "vlibras-plugin-wrapper"]) {
        const element = document.getElementById(id);
        element?.style.removeProperty("display");
        element?.removeAttribute("inert");
      }
      setLibrasActive(true);
      setLibras("VLibras ativado.");
      return;
    }
    setLoadingLibras(true);
    setLibras("Carregando a ferramenta oficial…");
    const init = () => {
      if (!librasWanted.current) {
        setLoadingLibras(false);
        return;
      }
      try {
        if (!w.VLibras?.Widget) throw new Error("Widget indisponível");
        const root = document.createElement("div");
        root.id = "vlibras-widget";
        root.setAttribute("vw", "");
        root.className = "enabled";
        root.innerHTML =
          '<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';
        document.body.appendChild(root);
        new w.VLibras.Widget("https://vlibras.gov.br/app");
        setLibrasActive(true);
        setLibras("VLibras inicializado. Feche este painel para acessar o tradutor.");
      } catch {
        librasWanted.current = false;
        document.documentElement.setAttribute("data-vlibras-disabled", "true");
        document.getElementById("vlibras-access-wrapper")?.remove();
        document.getElementById("vlibras-widget")?.remove();
        document.getElementById("vlibras-script")?.remove();
        setLibras("Não foi possível inicializar o VLibras. Tente novamente.");
      } finally {
        setLoadingLibras(false);
      }
    };
    if (w.VLibras?.Widget) {
      init();
      return;
    }
    const script = document.createElement("script");
    script.id = "vlibras-script";
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.referrerPolicy = "no-referrer";
    script.async = true;
    script.onload = init;
    script.onerror = () => {
      script.remove();
      librasWanted.current = false;
      setLoadingLibras(false);
      setLibras("Não foi possível carregar o VLibras. Verifique a conexão e tente novamente.");
    };
    document.body.appendChild(script);
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="accessibility-float"
          size="icon"
          aria-label="Abrir acessibilidade"
          data-ready={ready}
        >
          <Accessibility size={23} />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Acessibilidade</DialogTitle>
        <DialogDescription>
          Personalize a leitura. As preferências ficam somente neste dispositivo.
        </DialogDescription>
        <div className="accessibility-settings">
          <div className="setting-row">
            <span>Tamanho do texto</span>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                aria-label="Diminuir fonte"
                disabled={p.fontScale <= 0.9}
                onClick={() => update({ fontScale: Math.max(0.9, p.fontScale - 0.1) })}
              >
                <Minus />
              </Button>
              <span>{Math.round(p.fontScale * 100)}%</span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Aumentar fonte"
                disabled={p.fontScale >= 1.4}
                onClick={() => update({ fontScale: Math.min(1.4, p.fontScale + 0.1) })}
              >
                <Plus />
              </Button>
            </div>
          </div>
          {[
            { key: "dark" as const, label: "Modo escuro", icon: Moon },
            { key: "contrast" as const, label: "Alto contraste", icon: Contrast },
            { key: "spacious" as const, label: "Mais espaçamento", icon: TextCursorInput },
            { key: "reducedMotion" as const, label: "Reduzir animações", icon: Accessibility },
          ].map((s) => (
            <label className="setting-row" key={s.key}>
              <span className="flex gap-3 items-center">
                <s.icon size={18} />
                {s.label}
              </span>
              <Switch
                aria-label={s.label}
                checked={p[s.key]}
                onCheckedChange={(v) => update({ [s.key]: v })}
              />
            </label>
          ))}
          <Button variant="outline" onClick={read}>
            {speaking ? <Square /> : <Volume2 />}
            {speaking ? "Parar leitura" : "Ler conteúdo em voz alta"}
          </Button>
          <Button variant="outline" onClick={loadLibras} disabled={loadingLibras}>
            <Hand />
            {loadingLibras ? "Carregando VLibras…" : librasActive ? "Desativar VLibras" : "Ativar VLibras oficial"}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              hideLibras();
              update({
                fontScale: 1,
                dark: false,
                contrast: false,
                spacious: false,
                reducedMotion: false,
              });
            }}
          >
            Restaurar configurações de acessibilidade
          </Button>
          <p role="status" className="text-sm text-muted-foreground">
            {libras}
          </p>
          <a
            href="https://www.vlibras.gov.br/doc/widget/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Sobre o VLibras <ArrowUpRight size={14} />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const activePath = path === "/memoria" ? "/mais" : path === "/aprender" || path.startsWith("/ists/") ? "/hiv" : path;
  const [moreOpen, setMoreOpen] = useState(() => desktopMore.some(n => n.to === path) || path === "/mais");
  useEffect(() => { if (desktopMore.some(n => n.to === path) || path === "/mais") setMoreOpen(true); }, [path]);
  const desktopActive = path === "/aprender" || path.startsWith("/ists/") ? "/hiv" : path;
  const { preferences, update } = usePreferences();
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>
      <aside className="desktop-sidebar" style={{overflowY:"auto",overscrollBehaviorY:"contain"}}>
        <Link to="/" aria-label="Conecta Saúde — Dezembro Vermelho — início">
          <Brand />
        </Link>
        <div className="sidebar-label">INFORMAÇÃO QUE PROTEGE</div>
        <nav aria-label="Navegação principal">
          {navigation.filter(n => n.to !== "/mais").map(n => (
            <Link key={n.to} to={n.to} aria-current={desktopActive === n.to ? "page" : undefined} className={desktopActive === n.to ? "nav-item active" : "nav-item"}><n.icon size={20} aria-hidden="true"/>{n.label}{desktopActive === n.to && <span className="nav-dot"/>}</Link>
          ))}
          <div className="sidebar-divider"/>
          <div className="sidebar-label">CONHECIMENTO E CONSCIENTIZAÇÃO</div>
          {desktopKnowledge.map(n => (
            <Link key={n.to} to={n.to} aria-current={desktopActive === n.to ? "page" : undefined} className={desktopActive === n.to ? "nav-item active" : "nav-item"}><n.icon size={20} aria-hidden="true"/>{n.label}{desktopActive === n.to && <span className="nav-dot"/>}</Link>
          ))}
          <div className="sidebar-divider"/>
          <button type="button" className="nav-item w-full text-left" aria-expanded={moreOpen} aria-controls="desktop-more-links" onClick={() => setMoreOpen(v => !v)}><Grid2X2 size={20} aria-hidden="true"/>Mais<ChevronDown size={17} aria-hidden="true" className={"ml-auto "+(moreOpen?"rotate-180":"")}/></button>
          <div id="desktop-more-links" hidden={!moreOpen} className="pl-3">
            {desktopMore.map(n => (
              <Link key={n.to} to={n.to} aria-current={desktopActive === n.to ? "page" : undefined} className={desktopActive === n.to ? "nav-item active" : "nav-item"}><n.icon size={18} aria-hidden="true"/>{n.label}{desktopActive === n.to && <span className="nav-dot"/>}</Link>
            ))}
          </div>
        </nav>
        <div className="sidebar-divider"/>
        <div className="sidebar-bottom">
          <div className="sidebar-care">
            <ShieldCheck size={23} />
            <strong>Ciência e acolhimento.</strong>
            <p>Seu cuidado começa com informação confiável.</p>
            <Link to="/sobre">
              Conheça o projeto <ArrowUpRight size={14} />
            </Link>
          </div>
          <Button variant="ghost" onClick={() => update({ dark: !preferences.dark })}>
            {preferences.dark ? <Sun /> : <Moon />}
            {preferences.dark ? "Modo claro" : "Modo escuro"}
          </Button>
          <small>Educação em saúde, para todos.</small>
        </div>
      </aside>
      <div className="app-body">
        <header className="topbar">
          <div className="mobile-brand">
            <Link to="/" aria-label="Início">
              <Brand />
            </Link>
          </div>
          <div className="topbar-search">
            <GlobalSearch />
          </div>
          <Link to="/atendimento" className="location-label">
            <MapPin size={17} />
            <span>Buscar atendimento</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Alternar modo escuro"
            className="mobile-theme"
            onClick={() => update({ dark: !preferences.dark })}
          >
            {preferences.dark ? <Sun /> : <Moon />}
          </Button>
        </header>
        {!online && (
          <div role="status" className="offline-note">
            <WifiOff size={16} />
            Você está offline. Conteúdos salvos podem estar desatualizados; confirme orientações com
            um serviço de saúde.
          </div>
        )}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="app-footer">
          <span>
            <ShieldCheck size={16} /> Informação educativa. O cuidado profissional é insubstituível.
          </span>
          <div>
            <Link to="/privacidade">Privacidade e termos</Link>
            <Link to="/sobre">Sobre o projeto</Link>
            <Link to="/memoria">Memória e resistência</Link>
          </div>
        </footer>
      </div>
      <nav className="bottom-nav pb-safe" aria-label="Navegação celular">
        {navigation.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            aria-current={activePath === n.to ? "page" : undefined}
            className={activePath === n.to ? "active" : ""}
          >
            <n.icon size={21} />
            <span>{n.label}</span>
          </Link>
        ))}
      </nav>
      <AccessibilityControl />
    </>
  );
}
