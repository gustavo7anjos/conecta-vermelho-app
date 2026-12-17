import "leaflet/dist/leaflet.css";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock, ShieldCheck, HeartHandshake } from "lucide-react";
import { PageHeading, OfficialLink } from "@/components/conecta/common";
import { seo, sources, normalize } from "@/data/content";
const cta =
  "https://prefeitura.pbh.gov.br/saude/informacoes/atencao-a-saude/atencao-secundaria/cta";
const sae =
  "https://prefeitura.pbh.gov.br/saude/informacoes/atencao-a-saude/atencao-secundaria/sae";
const units = [
  {
    name: "CTA Sagrada Família",
    address: "Rua Joaquim Felício, 141 — Sagrada Família",
    phone: "3132775757",
    hours: "Segunda a sexta: testagem 7h–19h30; PEP 7h–19h",
    services: ["Testagem", "PEP", "Tratamento especializado"],
    source: cta,
  },
  {
    name: "CTA Hipercentro",
    address: "Rua Caetés, 466, Shopping Caetés, Piso Caetés — Centro",
    phone: "3132467007",
    hours: "Segunda a sexta: testagem e PEP 9h–17h",
    services: ["Testagem", "PEP"],
    source: cta,
  },
  {
    name: "CTR Orestes Diniz",
    address: "Alameda Vereador Álvaro Celso, 241 — Santa Efigênia",
    phone: "3132771198",
    hours: "Funcionamento informado: 7h–21h",
    services: ["Tratamento especializado"],
    source: sae,
  },
  {
    name: "URS Centro-Sul",
    address: "Rua Paraíba, 890 — Funcionários",
    phone: "3132775356",
    hours: "Funcionamento informado: 7h–21h",
    services: ["Tratamento especializado"],
    source: sae,
  },
  {
    name: "Hospital Eduardo de Menezes",
    address: "Estrada Sanatório Eduardo de Menezes, 100 — Bonsucesso",
    phone: "3133285055",
    hours: "Funcionamento hospitalar: 24h; confirme o serviço específico",
    services: ["Tratamento especializado"],
    source: sae,
  },
  {
    name: "SAE UNIFENAS",
    address: "Rua Professor Hermínio Guerra, 75 — Itapoã",
    phone: "3125365655",
    hours: "Funcionamento informado: 7h–17h",
    services: ["Tratamento especializado"],
    source: sae,
  },
];

async function getList<T>(url: string): Promise<T[]> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Consulta indisponível");
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Resposta inválida");
  return data;
}
type CnesUnit = {
  cnes: string;
  name: string;
  address: string;
  coordinates: [number, number] | null;
};
type CnesDirectory = { importedAt: string; units: CnesUnit[] };
async function loadCnes(city: string, signal: AbortSignal): Promise<CnesDirectory | null> {
  if (!/^\d{7}$/.test(city)) throw new Error("Município inválido");
  const response = await fetch("/cnes/" + city.slice(0, 6) + ".json", { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Consulta indisponível");
  if (!response.headers.get("content-type")?.includes("json")) return null;
  const data = await response.json();
  if (!data || !Array.isArray(data.units) || typeof data.importedAt !== "string")
    throw new Error("Dados inválidos");
  const units = data.units.filter((u: unknown): u is CnesUnit => {
    if (!u || typeof u !== "object") return false;
    const v = u as Record<string, unknown>;
    return (
      typeof v["cnes"] === "string" &&
      typeof v["name"] === "string" &&
      typeof v["address"] === "string"
    );
  });
  return { importedAt: data.importedAt, units };
}
function validCoordinates(value: unknown): value is [number, number] {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    typeof value[0] === "number" &&
    typeof value[1] === "number" &&
    Number.isFinite(value[0]) &&
    Number.isFinite(value[1]) &&
    value[0] >= -34 &&
    value[0] <= 6 &&
    value[1] >= -74 &&
    value[1] <= -28
  );
}
function MunicipalMap({ units, selected }: { units: CnesUnit[]; selected: string }) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const markers = useRef(new Map<string, import("leaflet").CircleMarker>());
  const [failed, setFailed] = useState(false);
  const mapped = useMemo(() => units.filter((u) => validCoordinates(u.coordinates)), [units]);
  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    if (!mapped.length) return;
    void import("leaflet")
      .then((L) => {
        if (cancelled || !host.current) return;
        const map = L.map(host.current, { scrollWheelZoom: true });
        mapRef.current = map;
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          referrerPolicy: "strict-origin-when-cross-origin",
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);
        const bounds = L.latLngBounds([]);
        for (const unit of mapped) {
          if (!validCoordinates(unit.coordinates)) continue;
          const marker = L.circleMarker(unit.coordinates, {
            radius: 8,
            color: "#991b1b",
            fillColor: "#dc2626",
            fillOpacity: 0.85,
          }).addTo(map);
          const popup = document.createElement("div");
          const name = document.createElement("strong");
          name.textContent = unit.name;
          popup.append(
            name,
            document.createElement("br"),
            document.createTextNode(unit.address || "Endereço não informado"),
          );
          marker.bindPopup(popup);
          markers.current.set(unit.cnes, marker);
          bounds.extend(unit.coordinates);
        }
        if (bounds.isValid()) map.fitBounds(bounds, { padding: [24, 24], maxZoom: 15 });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markers.current.clear();
    };
  }, [mapped]);
  useEffect(() => {
    const marker = markers.current.get(selected);
    if (marker && mapRef.current) {
      mapRef.current.setView(marker.getLatLng(), 16);
      marker.openPopup();
    }
  }, [selected, mapped]);
  return (
    <div className="my-4">
      <p className="text-sm mb-2">
        {mapped.length} unidades com coordenadas válidas. O mapa usa OpenStreetMap e requer conexão.
      </p>
      {!mapped.length ? (
        <p role="status">Nenhuma coordenada disponível para os resultados.</p>
      ) : (
        <div
          ref={host}
          role="region"
          aria-label="Mapa de estabelecimentos cadastrados"
          className="h-[360px] w-full rounded-xl border relative z-0"
        />
      )}
      {failed && <p role="alert">Mapa indisponível. Consulte a lista de unidades abaixo.</p>}
    </div>
  );
}
function MunicipalDirectory({
  city,
  location,
  district,
}: {
  city: string;
  location: string;
  district: string;
}) {
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(20);
  const [showMap, setShowMap] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState("");
  const result = useQuery({
    queryKey: ["cnes-directory", city],
    queryFn: ({ signal }) => loadCnes(city, signal),
    retry: false,
    staleTime: 3600000,
  });
  const filtered = useMemo(
    () =>
      result.data?.units.filter(
        (u) =>
          normalize(u.name + " " + u.address).includes(normalize(query)) &&
          normalize(u.address).includes(normalize(district.trim())),
      ) ?? [],
    [result.data, query, district],
  );
  return (
    <section className="my-6 rounded-xl border p-4">
      <h3 className="text-lg font-bold">Diretório municipal CNES</h3>
      <p className="my-2 text-sm">
        Cadastro geral de unidades. A oferta de serviços de ISTs deve ser confirmada diretamente.
      </p>
      {result.isPending ? (
        <p role="status">Consultando base municipal…</p>
      ) : result.isError ? (
        <div role="alert">
          Não foi possível consultar a base.{" "}
          <button className="text-link" onClick={() => void result.refetch()}>
            Tentar novamente
          </button>
        </div>
      ) : !result.data ? (
        <p role="status">
          Base municipal ainda não disponibilizada neste aplicativo. Utilize as consultas oficiais
          abaixo.
        </p>
      ) : (
        <>
          <p className="text-sm">
            Importação: {new Date(result.data.importedAt).toLocaleDateString("pt-BR")}
          </p>
          <label className="block my-3">
            Buscar unidade
            <input
              className="mt-2 w-full rounded-xl border bg-background p-3"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(20);
              }}
            />
          </label>
          <p role="status">{filtered.length} registros encontrados</p>
          <button
            className="text-link my-3"
            aria-expanded={showMap}
            onClick={() => setShowMap((v) => !v)}
          >
            {showMap ? "Ocultar mapa" : "Exibir mapa interativo"}
          </button>
          {showMap && <MunicipalMap units={filtered} selected={selectedUnit} />}
          <div className="grid gap-5 mt-3 lg:grid-cols-2">
            {filtered.slice(0, limit).map((u) => (
              <article key={u.cnes} className="rounded-2xl border bg-card p-6">
                <h4 className="font-bold">{u.name}</h4>
                <p>{u.address || "Endereço não informado"}</p>
                <p className="text-sm">CNES: {u.cnes}</p>
                {showMap && validCoordinates(u.coordinates) && (
                  <button className="text-link mr-3" onClick={() => setSelectedUnit(u.cnes)}>
                    Destacar no mapa
                  </button>
                )}
                <a
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(u.name + " " + u.address + " " + location)
                  }
                >
                  Consultar localização
                </a>
              </article>
            ))}
          </div>
          {filtered.length > limit && (
            <button className="text-link mt-4" onClick={() => setLimit((v) => v + 20)}>
              Mostrar mais unidades
            </button>
          )}
        </>
      )}
    </section>
  );
}
function ServicePhoto({src,alt}:{src:string;alt:string}) { const [failed,setFailed]=useState(false); return failed ? <p className="text-sm text-muted-foreground">Fotografia temporariamente indisponível.</p> : <figure className="my-4 overflow-hidden rounded-xl border"><img src={src} alt={alt} loading="lazy" className="w-full max-h-96 object-contain bg-muted" onError={()=>setFailed(true)}/><figcaption className="p-3 text-sm text-muted-foreground">{alt}</figcaption></figure>; }
function LocalDirectory() {
  const [filter, setFilter] = useState("Todos");
  const [query, setQuery] = useState("");
  const filtered = units.filter(u => (filter === "Todos" || u.services.includes(filter)) && normalize(u.name + " " + u.address).includes(normalize(query)));
  return <section>      <h2 className="mb-4 text-2xl font-bold">Serviços especializados — Belo Horizonte</h2>
      
      <p className="mb-4">
        Unidades cadastradas com referência à PBH. Dados ainda não reconfirmados nesta revisão;
        confirme diretamente com o serviço.
      </p>
      <input
        type="search"
        aria-label="Buscar unidade ou bairro"
        placeholder="Busque por unidade ou bairro"
        className="mb-4 w-full rounded-xl border bg-card p-4"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="mb-5 flex flex-wrap gap-2">
        {["Todos", "Testagem", "PEP", "Tratamento especializado"].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            className={
              "rounded-full border px-4 py-2 " +
              (filter === f ? "bg-primary text-primary-foreground" : "bg-card")
            }
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mb-4">
        {filtered.length} unidades listadas
      </p>
      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((u) => (
          <article key={u.name} className="rounded-2xl border bg-card p-6">
            <div className="mb-3 flex flex-wrap gap-2">
              {u.services.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-primary-soft px-3 py-1 text-sm text-primary-soft-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
            <h2 className="mb-3 text-xl font-bold">{u.name}</h2>
            <p className="flex gap-2">
              <MapPin className="shrink-0" size={20} />
              {u.address}
            </p>
            <p className="my-3 flex gap-2">
              <Clock className="shrink-0" size={20} />
              {u.hours}
            </p>
            <a className="flex gap-2 text-primary" href={"tel:+55" + u.phone}>
              <Phone size={20} />
              {"(" + u.phone.slice(0, 2) + ") " + u.phone.slice(2, 6) + "-" + u.phone.slice(6)}
            </a>
            <div className="mt-5 flex flex-wrap gap-4">
              <a
                className="rounded-xl bg-primary px-4 py-2 text-primary-foreground"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent(u.name + " " + u.address + " Belo Horizonte MG Brasil")
                }
              >
                Ver no mapa
              </a>
              <a
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://www.google.com/maps/dir/?api=1&destination=" +
                  encodeURIComponent(u.name + " " + u.address + " Belo Horizonte MG Brasil")
                }
              >
                Como chegar
              </a>
              <a className="text-link" href={u.source} target="_blank" rel="noopener noreferrer">
                Fonte oficial
              </a>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && (
        <div role="status">
          <p>Nenhuma unidade corresponde à busca.</p>
          <button
            className="text-link"
            onClick={() => {
              setFilter("Todos");
              setQuery("");
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}
      <section className="source-note">
        <h2 className="flex gap-2 font-bold">
          <ShieldCheck />
          Informações locais — confirme com a unidade
        </h2>
        <p>
          Dados cadastrados com referência à PBH, sujeitos a confirmação. A lista não inclui todos
          os centros de saúde. Tratamento especializado pode exigir encaminhamento. Horários e
          disponibilidade podem mudar.
        </p>
        <OfficialLink href={cta}>Lista oficial de CTAs</OfficialLink>
        <OfficialLink href={sae}>Lista oficial de serviços especializados</OfficialLink>
      </section>
</section>;
}

type Municipality = { id: number; nome: string };
function NationalDirectory() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Municipality | null>(null);
  const cities = useQuery({
    queryKey: ["ibge-all-municipalities"],
    queryFn: () => getList<Municipality>("https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome"),
    staleTime: 86400000,
  });
  const states: Record<string,string> = {"11":"RO","12":"AC","13":"AM","14":"RR","15":"PA","16":"AP","17":"TO","21":"MA","22":"PI","23":"CE","24":"RN","25":"PB","26":"PE","27":"AL","28":"SE","29":"BA","31":"MG","32":"ES","33":"RJ","35":"SP","41":"PR","42":"SC","43":"RS","50":"MS","51":"MT","52":"GO","53":"DF"};
  const label = (m: Municipality) => m.nome + " — " + (states[String(m.id).slice(0,2)] ?? "");
  const matches = query.trim().length >= 2 && !selected ? (cities.data ?? []).filter(m => normalize(label(m)).includes(normalize(query.trim()))).slice(0,12) : [];
  return <section>
    <div className="mb-3 rounded-2xl bg-gradient-to-br from-[#780722] via-[#890a2a] to-[#ac183a] p-5 text-white shadow-md sm:p-7">
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:size-14">
          <MapPin size={27} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            <label htmlFor="cidade-atendimento">Digite sua cidade</label>
          </h2>
          <p id="cidade-atendimento-ajuda" className="mt-2 text-sm leading-relaxed text-white/95 sm:text-base">
            Encontre uma unidade de saúde do SUS para fazer o teste.
          </p>
        </div>
      </div>
      <input
        id="cidade-atendimento"
        type="search"
        aria-describedby="cidade-atendimento-ajuda"
        className="mt-5 block min-h-14 w-full min-w-0 rounded-xl border border-white/50 bg-white px-4 py-3 text-base font-medium text-slate-900 shadow-sm placeholder:text-slate-500 focus-visible:outline-white"
        placeholder="Ex.: Belo Horizonte, Mariana, Recife"
        value={query}
        onChange={e=>{setQuery(e.target.value);setSelected(null);}}
      />
    </div>
    {cities.isPending && <p role="status">Carregando municípios…</p>}
    {cities.isError && <button className="text-link" onClick={()=>void cities.refetch()}>Não foi possível carregar cidades. Tentar novamente</button>}
    {matches.length > 0 && <ul className="mb-5 rounded-xl border bg-card">{matches.map(m=><li key={m.id}><button className="w-full text-left p-3 hover:bg-muted" onClick={()=>{setSelected(m);setQuery(label(m));}}>{label(m)}</button></li>)}</ul>}
    {!selected && query.trim().length>=2 && cities.isSuccess && !matches.length && <p role="status">Nenhuma cidade encontrada.</p>}
    {selected && <><h2 className="my-4 text-2xl font-bold">Atendimento em {label(selected)}</h2>{selected.id===3106200 && <LocalDirectory />}<MunicipalDirectory key={selected.id} city={String(selected.id)} location={label(selected)+", Brasil"} district="" /></>}
    <p className="my-4 text-sm">Confirme horários e serviços diretamente com a unidade. O cadastro CNES não comprova oferta de testagem, PrEP ou PEP.</p>
    <OfficialLink href="https://cnes.datasus.gov.br/pages/estabelecimentos/consulta.jsp">Consultar CNES oficial</OfficialLink>
  </section>;
}
export const Route = createFileRoute("/atendimento")({
  head: () => seo("Atendimento no SUS", "Diretório nacional de atendimento por cidade"),
  component: Page,
});
const preventionStates: Record<string,string> = {"AC":"Acre","AL":"Alagoas","AP":"Amapá","AM":"Amazonas","BA":"Bahia","CE":"Ceará","DF":"Distrito Federal","ES":"Espírito Santo","GO":"Goiás","MA":"Maranhão","MT":"Mato Grosso","MS":"Mato Grosso do Sul","MG":"Minas Gerais","PA":"Pará","PB":"Paraíba","PR":"Paraná","PE":"Pernambuco","PI":"Piauí","RJ":"Rio de Janeiro","RN":"Rio Grande do Norte","RS":"Rio Grande do Sul","RO":"Rondônia","RR":"Roraima","SC":"Santa Catarina","SP":"São Paulo","SE":"Sergipe","TO":"Tocantins"};
function PreventionAccess() {
 const [uf,setUf]=useState("");
 const [city,setCity]=useState("");
 const [showMap,setShowMap]=useState(false);
 const directory=useQuery({queryKey:["prevention-directory"],queryFn:()=>getList<CnesUnit & {uf:string;city:string;source:string}>("/atendimento/rede-prevencao.json"),retry:false});
 const available=directory.data??[];
 const municipalities=useQuery({queryKey:["ibge-all-municipalities"],queryFn:()=>getList<Municipality>("https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome"),staleTime:86400000});
 const codes:Record<string,string>={"AC":"12","AL":"27","AP":"16","AM":"13","BA":"29","CE":"23","DF":"53","ES":"32","GO":"52","MA":"21","MT":"51","MS":"50","MG":"31","PA":"15","PB":"25","PR":"41","PE":"26","PI":"22","RJ":"33","RN":"24","RS":"43","RO":"11","RR":"14","SC":"42","SP":"35","SE":"28","TO":"17"};
 const cities=[...new Set((municipalities.data??[]).filter(m=>String(m.id).slice(0,2)===codes[uf]).map(m=>m.nome))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
 const results=useMemo(()=>available.filter(u=>u.uf===uf && u.city===city),[available,uf,city]);
 const [photoAvailable,setPhotoAvailable]=useState(true);
 return <section className="mt-6 rounded-2xl border bg-card p-5 sm:p-7 space-y-4" aria-labelledby="dispensacao">
 <p className="text-xs font-bold uppercase tracking-widest text-primary">Prevenção e continuidade do cuidado</p>
 <h2 id="dispensacao" className="text-2xl font-bold">Pontos de retirada e insumos de prevenção</h2>
 <p className="leading-relaxed">As Unidades Dispensadoras de Medicamentos (UDM) integram a rede de cuidado do SUS. A dispensação de PrEP depende de avaliação, prescrição válida e acompanhamento profissional. Consulte sua equipe de saúde sobre a continuidade do cuidado.</p>
 {photoAvailable && <figure className="overflow-hidden rounded-xl border"><img src="/atendimento/ponto-prevencao.jpg" alt="Registro de estrutura de distribuição de insumos de prevenção" loading="lazy" className="w-full max-h-96 object-contain bg-muted" onError={()=>setPhotoAvailable(false)}/><figcaption className="p-3 text-sm text-muted-foreground">Estrutura de distribuição de insumos de prevenção.</figcaption></figure>}
 <div className="grid gap-3 sm:grid-cols-2"><article className="rounded-xl border p-4"><h3 className="font-bold">Já utiliza PrEP?</h3><p className="mt-2 text-sm">Converse com a equipe responsável pelo seu acompanhamento sobre a dispensação e os retornos necessários.</p></article><article className="rounded-xl border p-4"><h3 className="font-bold">Preservativos e gel lubrificante</h3><p className="mt-2 text-sm">São insumos de prevenção oferecidos pelo SUS. A disponibilidade e as estruturas de distribuição variam entre municípios.</p></article></div>
 <div className="rounded-xl border p-4 space-y-3"><h3 className="text-xl font-bold">Rede de prevenção pelo Brasil</h3><p className="text-sm">Selecione um município para consultar a cobertura da base de serviços.</p><label className="block">Estado<select className="mt-1 w-full rounded-xl border bg-background p-3" value={uf} onChange={e=>{setUf(e.target.value);setCity("");setShowMap(false);}}><option value="">Selecione seu estado</option>{Object.entries(preventionStates).sort((a,b)=>a[1].localeCompare(b[1],"pt-BR")).map(([code,name])=><option key={code} value={code}>{name}</option>)}</select></label><label className="block">Município<select className="mt-1 w-full rounded-xl border bg-background p-3" value={city} disabled={!cities.length} onChange={e=>{setCity(e.target.value);setShowMap(false);}}><option value="">Selecione a cidade</option>{cities.map(name=><option key={name}>{name}</option>)}</select></label>{directory.isPending?<p role="status">Consultando registros…</p>:directory.isError?<p role="status">Base de prevenção indisponível no momento.</p>:!available.length?<p role="status">A base de serviços específicos ainda está em preparação. Consulte a rede municipal de saúde.</p>:uf&&!cities.length?<p role="status">Ainda não temos registros confirmados neste estado.</p>:<p className="text-sm">{new Set(available.filter(u=>!uf||u.uf===uf).map(u=>u.uf+u.city)).size} municípios com registros confirmados.</p>}{city&&!results.length&&<p role="status">Ainda não temos serviços específicos confirmados neste município. Consulte a rede municipal de saúde.</p>}{city&&results.length>0&&<><button className="text-link" aria-expanded={showMap} onClick={()=>setShowMap(v=>!v)}>{showMap?"Ocultar mapa":"Exibir mapa interativo"}</button>{showMap&&<MunicipalMap units={results} selected=""/>}{results.map(u=><article key={u.cnes} className="rounded-xl border p-4"><h4 className="font-bold">{u.name}</h4><p>{u.address}</p><OfficialLink href={u.source}>Fonte oficial</OfficialLink></article>)}</>}</div><p className="text-sm text-muted-foreground">Nem todo ponto de distribuição de insumos realiza dispensação de medicamentos. O cadastro CNES acima não confirma esses serviços.</p>
 <OfficialLink href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/prep">Informações oficiais sobre PrEP</OfficialLink>
 </section>;
}
function Page() {
  return <div className="page-container">
    <PageHeading eyebrow="REDE DE CUIDADO • SUS BRASIL" title="Encontre atendimento" description="Digite sua cidade e consulte as unidades de saúde." />
    <section className="mb-6 rounded-2xl border border-primary/30 bg-primary-soft p-4">
      <h2 className="font-bold">Possível exposição recente ao HIV?</h2>
      <p>Procure atendimento imediatamente. A PEP deve começar em até 72 horas, quando indicada.</p>
      <OfficialLink href={sources.pep}>Orientações oficiais sobre PEP</OfficialLink>
    </section>
    <ServicePhoto src="/atendimento/cta.jpg" alt="Registro fotográfico de um Centro de Testagem e Aconselhamento" />
    <NationalDirectory />
    <PreventionAccess />
    <section
      className="mt-6 rounded-2xl border border-primary/20 bg-card p-5 sm:p-7"
      aria-labelledby="acolhimento-testagem"
    >
      <h2 id="acolhimento-testagem" className="text-2xl font-bold">Fazer o teste é um ato de cuidado</h2>
      <p className="mt-3 max-w-3xl leading-relaxed">
        Conhecer sua saúde não precisa ser motivo de medo ou vergonha. Se você passou por uma situação
        de risco ou quer se cuidar de forma preventiva, procure o SUS. Você tem direito a um atendimento
        acolhedor, respeitoso e sem julgamentos, mesmo que não tenha sintomas.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border bg-background p-4">
          <Clock className="mb-3 text-primary" size={26} aria-hidden="true" />
          <h3 className="font-bold">Rápido, simples e gratuito</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Os testes rápidos para HIV, sífilis e hepatites B e C são oferecidos gratuitamente
            pelo SUS. A coleta costuma ser simples e o resultado pode ficar pronto em cerca de
            30 minutos. O tempo total de atendimento e a oferta de exames variam por unidade.
          </p>
        </div>
        <div className="rounded-xl border bg-background p-4">
          <ShieldCheck className="mb-3 text-primary" size={26} aria-hidden="true" />
          <h3 className="font-bold">Privacidade e sigilo</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Suas informações de saúde e resultados são protegidos pelo sigilo. Você pode conversar
            em um ambiente reservado e receber explicações claras antes e depois da realização do teste.
          </p>
        </div>
        <div className="rounded-xl border bg-background p-4">
          <HeartHandshake className="mb-3 text-primary" size={26} aria-hidden="true" />
          <h3 className="font-bold">Acolhimento em cada etapa</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            A equipe de saúde pode esclarecer suas dúvidas sobre prevenção, orientar sobre a janela
            diagnóstica e encaminhar o tratamento ou acompanhamento adequado, se necessário.
            Você não precisa enfrentar esse momento sozinho.
          </p>
        </div>
      </div>
      <div className="mt-5 border-t pt-5">
        <div className="flex items-center gap-2">
          <MapPin className="shrink-0 text-primary" size={22} aria-hidden="true" />
          <h3 className="text-lg font-bold">Onde buscar atendimento?</h3>
        </div>
        <p className="mt-2 leading-relaxed">
          Além das Unidades Básicas de Saúde (UBS), conhecidas como postos de saúde, o SUS conta com os
          Centros de Testagem e Aconselhamento (CTA), serviços especializados em testagem e orientação
          sobre HIV e outras ISTs. Você pode procurar o serviço de sua cidade para receber informação,
          acolhimento e ajuda na interpretação do resultado.
        </p>
        <p className="mt-3 font-semibold text-primary">
          Independentemente do resultado, você merece respeito e cuidado. Não deixe o medo impedir
          você de cuidar da sua saúde.
        </p>
        <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
          <Link to="/conteudo/$slug" params={{ slug: "testagem" }} className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">
            Saiba como funciona a testagem
          </Link>
          <OfficialLink href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/aids-hiv/diagnostico">
            Orientações do Ministério da Saúde
          </OfficialLink>
        </div>
      </div>
    </section>
  </div>;
}
