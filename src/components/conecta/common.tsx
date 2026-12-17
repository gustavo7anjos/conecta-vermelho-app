import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Clock,
  Bookmark,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { UPDATED } from "@/data/content";
import { usePreferences } from "./preferences";
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="page-heading">
      <span className="eyebrow text-primary">{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
export function SectionHeading({
  title,
  description,
  to,
}: {
  title: string;
  description?: string;
  to?: "/aprender" | "/hiv" | "/biblioteca" | "/prevencao" | "/faq";
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {to && (
        <Link to={to} className="text-link">
          Ver tudo <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
export function ContentCard({
  slug,
  title,
  description,
  label = "SAIBA MAIS",
  icon: Icon = BookOpen,
}: {
  slug: string;
  title: string;
  description: string;
  label?: string;
  icon?: typeof BookOpen;
}) {
  return (
    <Link to="/conteudo/$slug" params={{ slug }} className="content-card">
      <span className="icon-tile">
        <Icon size={24} />
      </span>
      <span className="eyebrow text-muted-foreground">{label}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="card-arrow">
        <ArrowUpRight size={20} />
      </span>
    </Link>
  );
}
export function SourceNote({ source }: { source: string }) {
  return (
    <aside className="source-note">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <ShieldCheck size={18} /> Informação com responsabilidade
      </div>
      <p>
        Conteúdo educativo, pendente de validação técnica profissional. Não substitui uma consulta,
        não realiza diagnósticos e não prescreve tratamentos.
      </p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <span>Publicado em {UPDATED}</span>
        <span>Atualizado em {UPDATED}</span>
        <span>Revisor: ainda não designado</span>
      </div>
      <a href={source} target="_blank" rel="noopener noreferrer" className="text-link mt-4">
        Consultar referência original <ArrowUpRight size={14} />
      </a>
    </aside>
  );
}
export function SaveButton({ id }: { id: string }) {
  const { preferences, toggleFavorite } = usePreferences();
  const saved = preferences.favorites.includes(id);
  return (
    <Button variant="outline" onClick={() => toggleFavorite(id)} aria-pressed={saved}>
      <Bookmark size={16} />
      {saved ? "Salvo" : "Salvar"}
    </Button>
  );
}
export function ReadMeta({ minutes = 4 }: { minutes?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      <Clock size={14} />
      {minutes} min de leitura
    </span>
  );
}
export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="empty-state">
      <BookOpen size={30} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export function OfficialLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="official-link" href={href} target="_blank" rel="noopener noreferrer">
      <Check size={18} />
      <span>{children}</span>
      <ArrowUpRight size={16} />
    </a>
  );
}
