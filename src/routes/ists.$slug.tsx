import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import {
  ArrowLeft,
  BookOpen,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  Info,
  Syringe,
} from "lucide-react";

import { infections, seo } from "@/data/content";

import { PageHeading, SourceNote, ReadMeta } from "@/components/conecta/common";

export const Route = createFileRoute("/ists/$slug")({
  loader: ({ params }) => {
    const infection = infections.find((item) => item.slug === params.slug);

    if (!infection) {
      throw notFound();
    }

    return infection;
  },

  head: ({ loaderData }) =>
    seo(
      loaderData?.name ?? "Enciclopédia das ISTs",
      loaderData?.definition ?? "Educação em saúde.",
    ),

  component: InfectionPage,
});

const clinicalDetails: Record<string, [string, string, string, string]> = {
  hiv: [
    "Testes rápidos e exames laboratoriais identificam a infecção. Uma exposição recente pode exigir nova testagem conforme orientação da equipe.",
    "O acompanhamento pré-natal e o tratamento reduzem o risco de transmissão ao bebê.",
    "Um resultado negativo logo após uma exposição exclui HIV?",
    "Não necessariamente. O intervalo entre exposição e detecção depende do exame.",
  ],
  aids: [
    "A avaliação considera o diagnóstico de HIV, a imunidade e condições clínicas associadas.",
    "O acompanhamento especializado durante a gestação protege a saúde da pessoa gestante e do bebê.",
    "Toda pessoa com HIV tem AIDS?",
    "Não. O tratamento pode impedir a progressão para AIDS.",
  ],
  sifilis: [
    "Testes rápidos e exames de sangue complementares ajudam a confirmar a infecção e acompanhar a resposta ao tratamento.",
    "A testagem no pré-natal e o tratamento oportuno são essenciais para prevenir a sífilis congênita.",
    "É possível ter sífilis novamente após a cura?",
    "Sim. A cura não garante imunidade contra uma nova infecção.",
  ],
  hpv: [
    "A avaliação clínica identifica alterações visíveis; exames de rastreamento do colo uterino seguem critérios próprios.",
    "A equipe do pré-natal avalia alterações relacionadas ao HPV e define o acompanhamento.",
    "A vacina trata uma infecção existente?",
    "Não. A vacinação tem finalidade preventiva.",
  ],
  gonorreia: [
    "Exames moleculares de urina ou amostras coletadas por profissionais podem identificar a bactéria.",
    "A identificação e o tratamento durante a gestação ajudam a evitar complicações no bebê.",
    "É possível não sentir sintomas?",
    "Sim. A ausência de sintomas não exclui a infecção.",
  ],
  clamidia: [
    "Exames moleculares podem identificar a bactéria mesmo quando não há sintomas.",
    "A avaliação no pré-natal ajuda a prevenir complicações maternas e neonatais.",
    "Por que testar sem sintomas?",
    "Porque a infecção pode passar despercebida e causar complicações.",
  ],
  "herpes-genital": [
    "A avaliação clínica e, quando indicado, exames de amostras ajudam a distinguir herpes de outras condições.",
    "Episódios durante a gestação devem ser comunicados à equipe do pré-natal.",
    "O tratamento elimina definitivamente o vírus?",
    "Não. O acompanhamento ajuda a controlar episódios.",
  ],
  "hepatite-b": [
    "Exames de sangue investigam marcadores da infecção e da imunidade.",
    "O pré-natal inclui investigação da hepatite B e planejamento da proteção do recém-nascido.",
    "Existe prevenção por vacina?",
    "Sim. A vacina contra hepatite B está disponível no SUS.",
  ],
  "hepatite-c": [
    "Exames de anticorpos e testes que detectam o material genético viral ajudam a investigar infecção ativa.",
    "O acompanhamento pré-natal orienta a avaliação da pessoa gestante e do bebê.",
    "A hepatite C tem cura?",
    "Sim. Existem tratamentos eficazes, definidos pela equipe de saúde.",
  ],
  tricomoniase: [
    "A avaliação clínica e exames de amostras, quando disponíveis, auxiliam na identificação do protozoário.",
    "Sintomas durante a gestação devem ser avaliados pela equipe do pré-natal.",
    "Pode ocorrer sem sintomas?",
    "Sim. A avaliação profissional é importante.",
  ],
  "cancro-mole": [
    "A avaliação profissional diferencia a condição de outras causas de alterações genitais; exames podem complementar a investigação.",
    "A equipe de saúde deve avaliar suspeitas durante a gestação.",
    "É possível identificar a infecção apenas pela aparência?",
    "Não. Outras condições podem apresentar manifestações semelhantes.",
  ],
  "linfogranuloma-venereo": [
    "A investigação considera a avaliação clínica e exames específicos para clamídia quando disponíveis.",
    "O acompanhamento profissional define os cuidados adequados durante a gestação.",
    "É a mesma condição que a clamídia habitual?",
    "É causada por variantes específicas da mesma espécie bacteriana.",
  ],
  donovanose: [
    "A avaliação especializada pode incluir análise laboratorial de amostras para distinguir outras causas.",
    "Suspeitas durante a gestação exigem avaliação individualizada.",
    "Existe tratamento?",
    "Sim. A equipe de saúde define o tratamento e acompanha a recuperação.",
  ],
};

const hivTopics = [
  {
    title: "Como o HIV afeta a imunidade",
    text: "Os linfócitos T CD4 coordenam parte da resposta imunológica. O HIV utiliza essas células para se multiplicar. Sem controle da infecção, a capacidade de defesa pode diminuir.",
    source:
      "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/janela-e-sistema-imunologicos",
  },
  {
    title: "Janela diagnóstica",
    text: "É o intervalo entre a infecção e sua identificação pelo exame. Um resultado não reagente nesse intervalo não exclui HIV. A equipe de saúde orienta quando repetir o teste.",
    source:
      "https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/diagnosticar-e-tratar-as-pessoas-com-ist-e-hv",
  },
  {
    title: "Testagem e confirmação",
    text: "O SUS disponibiliza testes rápidos e laboratoriais. Um autoteste reagente precisa de confirmação em um serviço de saúde. O Disque Saúde 136 pode orientar sobre locais de atendimento.",
    source: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/aids-hiv",
  },
  {
    title: "Tratamento antirretroviral",
    text: "O tratamento reduz a multiplicação do vírus, protege a imunidade e melhora a qualidade de vida. É disponibilizado pelo SUS e deve ser acompanhado pela equipe de saúde.",
    source:
      "https://www.gov.br/saude/pt-br/assuntos/pcdt/m/manejo-da-infeccao-pelo-hiv-em-adultos-modulo-1/view",
  },
  {
    title: "Indetectável = Intransmissível (I=I)",
    text: "Pessoas em tratamento que mantêm a supressão viral conforme os critérios clínicos não transmitem HIV por via sexual. Isso não significa cura nem proteção contra outras ISTs.",
    source:
      "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv/tratamento-como-prevencao",
  },
];
const hivPhases = [
  [
    "Infecção inicial",
    "Podem ocorrer febre e mal-estar, mas algumas pessoas não percebem sintomas.",
  ],
  ["Fase sem sintomas", "A infecção pode permanecer silenciosa por anos."],
  ["Comprometimento imunológico", "Sem tratamento, as defesas podem diminuir progressivamente."],
  ["Aids", "Estágio avançado, associado à imunodeficiência importante e a doenças oportunistas."],
];
function HivEducation({ AIDS }: { AIDS: boolean }) {
  return (
    <section className="my-8 space-y-6" aria-label="Aprofundamento sobre HIV e AIDS">
      <div className="rounded-2xl border bg-card p-6">
        <h2 className="mb-4 text-2xl font-bold">HIV e AIDS: entenda a diferença</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border p-4">
            <h3 className="font-bold">HIV</h3>
            <p>É o vírus. A pessoa pode viver com HIV sem desenvolver AIDS.</p>
          </div>
          <div className="rounded-xl border p-4">
            <h3 className="font-bold">AIDS</h3>
            <p>É a condição clínica avançada decorrente da infecção pelo HIV.</p>
          </div>
        </div>
        <Link
          className="text-link mt-4 inline-block"
          to="/ists/$slug"
          params={{ slug: AIDS ? "hiv" : "aids" }}
        >
          {AIDS ? "Conheça o HIV" : "Entenda a AIDS"}
        </Link>
      </div>
      <div className="rounded-2xl border bg-card p-6">
        <h2 className="mb-3 text-xl font-bold">Evolução possível sem tratamento</h2>
        <p className="mb-4">
          Esta sequência não é inevitável. O tratamento pode impedir a progressão, e a duração das
          fases varia.
        </p>
        <ol className="space-y-4">
          {hivPhases.map(([title, text], i) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <a
          className="text-link mt-4 inline-block"
          href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/aids-hiv"
          target="_blank"
          rel="noopener noreferrer"
        >
          Fonte: Ministério da Saúde
        </a>
      </div>
      {hivTopics.map((topic) => (
        <article key={topic.title} className="rounded-2xl border bg-card p-6">
          <h2 className="mb-3 text-xl font-bold">{topic.title}</h2>
          <p>{topic.text}</p>
          <a
            className="text-link mt-3 inline-block"
            href={topic.source}
            target="_blank"
            rel="noopener noreferrer"
          >
            Referência oficial
          </a>
        </article>
      ))}
      {AIDS && (
        <article className="rounded-2xl border bg-card p-6">
          <h2 className="mb-3 text-xl font-bold">Infecções oportunistas e acompanhamento</h2>
          <p>
            Quando a imunidade está comprometida, condições como tuberculose e determinadas
            pneumonias podem ocorrer com maior frequência. O cuidado inclui avaliação dessas
            condições e tratamento do HIV.
          </p>
        </article>
      )}
      <article className="rounded-2xl border bg-card p-6">
        <h2 className="mb-3 text-xl font-bold">Prevenção combinada e acolhimento</h2>
        <p className="mb-4">
          A prevenção reúne testagem, preservativos, acompanhamento e estratégias como PrEP e PEP.
          Procure orientação profissional para conhecer as opções adequadas. O convívio cotidiano
          não transmite HIV. Respeite a privacidade e evite julgamentos.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link className="text-link" to="/prevencao">
            Conhecer prevenção
          </Link>
          <Link className="text-link" to="/testagem">
            Conhecer testagem
          </Link>
          <Link className="text-link" to="/atendimento">
            Buscar atendimento
          </Link>
        </div>
      </article>
      <article className="rounded-2xl border bg-card p-6">
        <h2 className="mb-4 text-xl font-bold">Mais dúvidas sobre HIV e AIDS</h2>
        {[
          ["Um abraço transmite HIV?", "Não. O contato social cotidiano não transmite HIV."],
          [
            "Carga viral e CD4 são a mesma coisa?",
            "Não. A carga viral mede a quantidade de vírus; a contagem de CD4 ajuda a avaliar a imunidade.",
          ],
          [
            "É possível viver bem com HIV?",
            "Sim. O tratamento e o acompanhamento permitem uma vida saudável.",
          ],
          ["Indetectável significa cura?", "Não. O tratamento e o acompanhamento devem continuar."],
        ].map(([q, a]) => (
          <details key={q} className="border-b py-3">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </article>
      <p className="text-sm text-muted-foreground">
        Material educativo elaborado com referências oficiais, pendente de validação técnica
        profissional.
      </p>
    </section>
  );
}

const expandedIstContent: Record<string, { source: string; topics: string[][]; faq: string[][] }> =
  {
    "cancro-mole": {
      source:
        "https://www.gov.br/saude/pt-br/assuntos/pcdt/a/atencao-integral-as-pessoas-com-infeccoes-sexualmente-transmissiveis/view",
      topics: [
        [
          "Agente causador",
          "O cancro mole é uma infecção bacteriana causada por Haemophilus ducreyi.",
        ],
        [
          "Diagnóstico diferencial",
          "Pode causar alterações genitais dolorosas. A avaliação profissional é necessária para distinguir a infecção de sífilis, herpes e outras condições. Exames complementares podem ser indicados.",
        ],
        [
          "Tratamento e acompanhamento",
          "Existe tratamento com antibióticos prescritos por profissionais. A avaliação das parcerias e a investigação de outras ISTs podem integrar o cuidado.",
        ],
      ],
      faq: [
        ["Cancro mole é sífilis?", "Não. São infecções causadas por bactérias diferentes."],
        ["Tem cura?", "Sim, com tratamento adequado e acompanhamento profissional."],
      ],
    },
    "linfogranuloma-venereo": {
      source:
        "https://www.gov.br/saude/pt-br/assuntos/pcdt/a/atencao-integral-as-pessoas-com-infeccoes-sexualmente-transmissiveis/view",
      topics: [
        [
          "Agente causador",
          "O linfogranuloma venéreo é causado por variantes L1, L2 e L3 da bactéria Chlamydia trachomatis.",
        ],
        [
          "Evolução e complicações",
          "A infecção pode comprometer os gânglios linfáticos e causar inflamação na região retal. Sem tratamento, pode provocar complicações persistentes.",
        ],
        [
          "Diagnóstico e cuidado",
          "A avaliação considera manifestações clínicas, histórico e exames disponíveis. O tratamento antibiótico e o acompanhamento são definidos pela equipe de saúde.",
        ],
      ],
      faq: [
        [
          "É igual à clamídia comum?",
          "Não exatamente. As variantes bacterianas responsáveis pelo linfogranuloma apresentam características clínicas distintas.",
        ],
        ["Pode ser tratado?", "Sim. O diagnóstico oportuno ajuda a prevenir complicações."],
      ],
    },
    donovanose: {
      source:
        "https://www.gov.br/saude/pt-br/assuntos/pcdt/a/atencao-integral-as-pessoas-com-infeccoes-sexualmente-transmissiveis/view",
      topics: [
        [
          "Agente causador",
          "A donovanose é uma infecção bacteriana causada por Klebsiella granulomatis.",
        ],
        [
          "Reconhecimento e diagnóstico",
          "É uma condição pouco frequente que pode causar alterações persistentes na região genital. A avaliação especializada e exames de amostras podem ajudar a confirmar o diagnóstico.",
        ],
        [
          "Tratamento e recuperação",
          "O tratamento utiliza antibióticos indicados por profissionais. O acompanhamento permite avaliar a recuperação e investigar outras possíveis causas ou infecções associadas.",
        ],
      ],
      faq: [
        ["Donovanose é causada por vírus?", "Não. É uma infecção bacteriana."],
        [
          "É possível diagnosticar por fotografia?",
          "Não com segurança. É necessária avaliação profissional.",
        ],
      ],
    },
    "herpes-genital": {
      source:
        "https://www.gov.br/saude/pt-br/assuntos/pcdt/a/atencao-integral-as-pessoas-com-infeccoes-sexualmente-transmissiveis/view",
      topics: [
        [
          "Persistência do vírus",
          "O herpes simples pode permanecer no organismo após o primeiro episódio e voltar a se manifestar. A frequência das recorrências varia.",
        ],
        [
          "Diagnóstico e controle",
          "A avaliação profissional e, quando indicado, exames específicos ajudam a confirmar a causa. Antivirais podem reduzir a duração e a frequência dos episódios, mas não eliminam o vírus.",
        ],
        [
          "Prevenção e gestação",
          "A transmissão pode ocorrer mesmo sem sintomas perceptíveis. Preservativos reduzem o risco, sem eliminá-lo. Durante a gestação, informe a equipe do pré-natal sobre episódios ou suspeitas.",
        ],
      ],
      faq: [
        [
          "Herpes genital tem cura definitiva?",
          "Atualmente não há tratamento que elimine o vírus do organismo, mas é possível controlar os episódios.",
        ],
        [
          "É possível transmitir sem sintomas?",
          "Sim. A ausência de manifestações não elimina o risco.",
        ],
      ],
    },
    "hepatite-b": {
      source: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/h/hepatite-b",
      topics: [
        [
          "Infecção aguda e crônica",
          "A hepatite B afeta o fígado. Algumas pessoas eliminam a infecção após a fase aguda; outras desenvolvem infecção crônica, que requer acompanhamento.",
        ],
        [
          "Exames e acompanhamento",
          "Exames de sangue ajudam a distinguir infecção, imunidade e necessidade de avaliação complementar. A infecção crônica pode causar cirrose e câncer de fígado.",
        ],
        [
          "Vacinação e prevenção",
          "A vacina está disponível no SUS. A avaliação durante o pré-natal permite planejar medidas de proteção do recém-nascido. Evitar compartilhar objetos que possam conter sangue também ajuda na prevenção.",
        ],
      ],
      faq: [
        ["A vacina trata hepatite B existente?", "Não. A vacina previne a infecção."],
        [
          "Toda pessoa com hepatite B precisa de medicamento?",
          "Não necessariamente. A indicação depende da avaliação clínica e laboratorial.",
        ],
      ],
    },
    "hepatite-c": {
      source: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/h/hepatite-c",
      topics: [
        [
          "Transmissão e evolução",
          "A transmissão ocorre principalmente pelo contato com sangue contaminado. A transmissão sexual também é possível. A infecção pode permanecer silenciosa por anos.",
        ],
        [
          "Diagnóstico em etapas",
          "O exame de anticorpos indica contato com o vírus; a detecção do RNA viral ajuda a confirmar infecção ativa. A equipe avalia também a saúde do fígado.",
        ],
        [
          "Tratamento e prevenção",
          "Antivirais de ação direta permitem curar a maioria das pessoas tratadas. Não existe vacina contra hepatite C. A cura não impede uma nova infecção.",
        ],
      ],
      faq: [
        [
          "Hepatite C tem vacina?",
          "Não. A prevenção depende de medidas que reduzam a exposição ao vírus.",
        ],
        [
          "Um exame de anticorpos reagente confirma infecção ativa?",
          "Não sozinho. É necessária avaliação complementar.",
        ],
      ],
    },
    tricomoniase: {
      source:
        "https://www.gov.br/saude/pt-br/assuntos/pcdt/a/atencao-integral-as-pessoas-com-infeccoes-sexualmente-transmissiveis/view",
      topics: [
        [
          "O agente causador",
          "A tricomoníase é causada pelo protozoário Trichomonas vaginalis, e não por vírus ou bactéria. Pode ocorrer sem sintomas.",
        ],
        [
          "Diagnóstico e tratamento",
          "A avaliação clínica e exames apropriados ajudam a identificar a infecção. Existe tratamento eficaz, indicado por profissional de saúde.",
        ],
        [
          "Prevenção de reinfecção",
          "A avaliação das parcerias e as orientações da equipe de saúde ajudam a evitar reinfecção. Na gestação, a avaliação é especialmente importante devido à associação com complicações obstétricas.",
        ],
      ],
      faq: [
        ["Tricomoníase tem cura?", "Sim, com tratamento adequado."],
        ["A ausência de sintomas exclui tricomoníase?", "Não. A infecção pode ser assintomática."],
      ],
    },
    sifilis: {
      source: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/s/sifilis",
      topics: [
        [
          "Fases da sífilis",
          "A fase primária pode apresentar uma alteração localizada; a secundária pode envolver manifestações pelo corpo. Na fase latente não há sintomas. A fase terciária pode comprometer órgãos. A ausência de sintomas não significa cura.",
        ],
        [
          "Testagem e acompanhamento",
          "O SUS oferece teste rápido. A interpretação considera exames complementares e histórico de tratamento. O acompanhamento laboratorial avalia a resposta.",
        ],
        [
          "Prevenção da sífilis congênita",
          "O diagnóstico e o tratamento oportunos no pré-natal são fundamentais para proteger o bebê.",
        ],
      ],
      faq: [
        ["A sífilis tem cura?", "Sim, com tratamento indicado pela equipe de saúde."],
        [
          "Os sintomas desapareceram. Preciso de avaliação?",
          "Sim. A infecção pode persistir sem sintomas.",
        ],
      ],
    },
    hpv: {
      source:
        "https://www.gov.br/saude/pt-br/assuntos/pcdt/a/atencao-integral-as-pessoas-com-infeccoes-sexualmente-transmissiveis/view",
      topics: [
        [
          "Tipos de HPV",
          "Existem diferentes tipos de papilomavírus humano. Alguns estão associados a verrugas e outros a alterações celulares que podem evoluir para câncer.",
        ],
        [
          "Vacinação e rastreamento",
          "A vacinação é preventiva. O rastreamento do colo do útero segue critérios do SUS e continua importante para pessoas elegíveis.",
        ],
        [
          "Acompanhamento",
          "A avaliação profissional distingue alterações benignas de outras condições e orienta o tratamento quando necessário.",
        ],
      ],
      faq: [
        ["HPV significa câncer?", "Não. A infecção não equivale a um diagnóstico de câncer."],
        [
          "Preservativos eliminam todo o risco?",
          "Não. Reduzem o risco, mas não cobrem todas as áreas de contato.",
        ],
      ],
    },
    gonorreia: {
      source: "https://www.gov.br/aids/pt-br/assuntos/ist/gonorreia-e-clamidia",
      topics: [
        [
          "Infecção bacteriana",
          "A bactéria pode afetar diferentes regiões do corpo, inclusive a garganta. A infecção pode passar despercebida.",
        ],
        [
          "Complicações",
          "Sem cuidado adequado, pode ocorrer inflamação pélvica e comprometimento da fertilidade.",
        ],
        [
          "Tratamento e prevenção de reinfecção",
          "A equipe de saúde define o antibiótico adequado e orienta a avaliação das parcerias. Evite automedicação.",
        ],
      ],
      faq: [
        [
          "Gonorreia e clamídia são iguais?",
          "Não. São causadas por bactérias diferentes e podem coexistir.",
        ],
        ["É possível ter gonorreia novamente?", "Sim. Uma infecção anterior não garante proteção."],
      ],
    },
    clamidia: {
      source: "https://www.gov.br/aids/pt-br/assuntos/ist/gonorreia-e-clamidia",
      topics: [
        [
          "Infecção silenciosa",
          "A clamídia pode ocorrer sem sintomas, tornando a avaliação e a testagem importantes.",
        ],
        [
          "Saúde reprodutiva",
          "A infecção não tratada pode causar inflamação pélvica e problemas de fertilidade.",
        ],
        [
          "Cuidado na gestação",
          "A avaliação e o tratamento orientados no pré-natal ajudam a reduzir riscos para o bebê.",
        ],
      ],
      faq: [
        ["Clamídia pode ser curada?", "Sim, com tratamento adequado indicado por profissional."],
        [
          "Preciso avaliar outras ISTs?",
          "A equipe de saúde pode recomendar exames adicionais conforme a situação.",
        ],
      ],
    },
  };
function ExpandedIst({ slug }: { slug: string }) {
  const content = expandedIstContent[slug];
  if (!content) return null;
  return (
    <section className="my-8 space-y-5">
      <h2 className="text-2xl font-bold">Entenda em detalhes</h2>
      {content.topics.map(([title, description]) => (
        <article key={title} className="rounded-2xl border bg-card p-6">
          <h3 className="mb-3 text-xl font-bold">{title}</h3>
          <p>{description}</p>
        </article>
      ))}
      <article className="rounded-2xl border bg-card p-6">
        <h3 className="mb-3 text-xl font-bold">Mais dúvidas</h3>
        {content.faq.map(([q, a]) => (
          <details key={q} className="border-b py-3">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </article>
      <a href={content.source} target="_blank" rel="noopener noreferrer" className="text-link">
        Referência: Ministério da Saúde
      </a>
      <p className="text-sm text-muted-foreground">
        Conteúdo educativo, pendente de validação profissional.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link to="/prevencao" className="text-link">
          Prevenção
        </Link>
        <Link to="/testagem" className="text-link">
          Testagem
        </Link>
        <Link to="/atendimento" className="text-link">
          Buscar atendimento
        </Link>
      </div>
    </section>
  );
}

function InfectionPage() {
  const infection = Route.useLoaderData();
  const detail = clinicalDetails[infection.slug];

  const sections = [
    {
      title: "O que é?",
      icon: BookOpen,
      text: infection.definition,
    },
    {
      title: "Formas de transmissão",
      icon: Info,
      text: infection.transmission,
    },
    {
      title: "Sinais e sintomas",
      icon: Stethoscope,
      text: infection.symptoms,
    },
    {
      title: "Tratamento e acompanhamento",
      icon: HeartPulse,
      text: infection.treatment,
    },
    {
      title: "Possíveis complicações",
      icon: ShieldCheck,
      text: infection.complications,
    },
    {
      title: "Vacinação e prevenção",
      icon: Syringe,
      text: infection.vaccine,
    },
    {
      title: "Diagnóstico e exames",
      icon: Stethoscope,
      text: detail?.[0] ?? "Procure avaliação profissional para definir os exames adequados.",
    },
    {
      title: "Gestação e cuidado",
      icon: HeartPulse,
      text: detail?.[1] ?? "Consulte a equipe do pré-natal.",
    },
  ];

  return (
    <div className="page-container">
      <Link to="/hiv" className="text-link mb-6 inline-flex items-center gap-2">
        <ArrowLeft size={18} />
        Voltar à Central de ISTs
      </Link>

      <PageHeading
        eyebrow={infection.type.toUpperCase()}
        title={infection.name}
        description={infection.agent}
      />

      <div className="my-6 flex flex-wrap items-center justify-between gap-4">
        <ReadMeta minutes={4} />
        
      </div>

      <aside className="my-6 rounded-xl border bg-card p-4">
        <strong>Antes de continuar</strong>
        <p className="mt-2">
          Este material é educativo e ainda aguarda revisão profissional. A ausência de sintomas não
          exclui uma IST. Não utilize imagens ou descrições para se autodiagnosticar.
        </p>
      </aside>
      <section className="my-6 rounded-2xl border bg-card p-4 sm:p-6">
        <h2 className="mb-4 text-xl font-bold">Entenda o cuidado em três passos</h2>
        <ol className="grid gap-3 sm:grid-cols-3">
          {[
            {
              title: "Informação",
              description: "Conheça a infecção e suas formas de transmissão.",
              Icon: BookOpen,
              anchor: "tema-0",
            },
            {
              title: "Avaliação",
              description: "Entenda a importância dos exames e do diagnóstico.",
              Icon: Stethoscope,
              anchor: "tema-6",
            },
            {
              title: "Cuidado",
              description: "Conheça prevenção, tratamento e acompanhamento.",
              Icon: HeartPulse,
              anchor: "tema-3",
            },
          ].map((step, i) => (
            <li key={step.anchor}>
              <a
                href={"#" + step.anchor}
                className="block h-full rounded-xl border p-4 focus-visible:outline focus-visible:outline-2"
              >
                <step.Icon aria-hidden="true" className="mb-3 text-primary" size={24} />
                <h3 className="font-bold">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed">{step.description}</p>
              </a>
            </li>
          ))}
        </ol>
      </section>
      <section className="my-6 rounded-2xl border bg-card p-4 sm:p-6">
        <h2 className="mb-2 text-xl font-bold">Regiões que podem ser afetadas</h2>
        <p className="mb-4 text-sm leading-relaxed">
          As regiões listadas são referências educativas, não critérios de diagnóstico.
        </p>
        <ul className="flex flex-wrap gap-2">
          {infection.regions.map((region) => (
            <li key={region} className="rounded-full border px-3 py-2 text-sm">
              {region}
            </li>
          ))}
        </ul>
      </section>

      <h2 className="mt-8 text-xl font-bold">Explore os assuntos</h2>
      <nav aria-label="Nesta página" className="my-4 flex flex-wrap gap-2">
        {sections.map((section, i) => (
          <a
            key={section.title}
            href={`#tema-${i}`}
            className="inline-flex min-h-11 items-center rounded-full border px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2"
          >
            {section.title}
          </a>
        ))}
      </nav>
      <div className="grid gap-5 md:grid-cols-2">
        {sections.map((section, i) => (
          <section
            key={section.title}
            id={`tema-${i}`}
            className="scroll-mt-28 rounded-2xl border bg-card p-4 sm:p-6"
          >
            <section.icon size={26} className="mb-4 text-primary" aria-hidden="true" />

            <h2 className="mb-3 text-xl font-semibold">{section.title}</h2>

            <p className="leading-relaxed">{section.text}</p>
          </section>
        ))}
      </div>

      <div id="aprofundamento" className="scroll-mt-28">
        <ExpandedIst slug={infection.slug} />
      </div>
      {(infection.slug === "hiv" || infection.slug === "aids") && (
        <HivEducation AIDS={infection.slug === "aids"} />
      )}
      {infection.slug === "hiv" && (
        <section className="my-8 rounded-3xl border bg-card p-6 md:p-8">
          <span className="eyebrow text-primary">MANIFESTAÇÕES CLÍNICAS</span>
          <h2 className="my-4 text-2xl font-bold">HIV e alterações na pele e nas mucosas</h2>
          <p className="mb-5">
            Nem toda pessoa com HIV apresenta sintomas. Alterações na pele ou na boca podem ter
            muitas causas e não permitem identificar a infecção pela aparência.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Fase aguda",
                text: "Nas primeiras semanas, algumas pessoas apresentam febre e erupções cutâneas, inclusive no tronco e na face.",
                kind: 0,
              },
              {
                title: "Candidíase",
                text: "A redução das defesas imunológicas pode favorecer infecções por Candida na boca ou no esôfago. A candidíase também ocorre em pessoas sem HIV.",
                kind: 1,
              },
              {
                title: "Sarcoma de Kaposi",
                text: "Tumor associado à imunossupressão, que pode afetar a pele e outros órgãos. Tornou-se menos frequente com o tratamento antirretroviral.",
                kind: 2,
              },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border p-5">
                <svg
                  viewBox="0 0 240 140"
                  role="img"
                  aria-label={"Ilustração conceitual: " + item.title}
                  className="mb-4 w-full rounded-xl bg-primary-soft text-primary"
                >
                  <g fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="120" cy="70" r="43" opacity=".25" />
                    <circle cx="120" cy="70" r="31" opacity=".5" />
                    {item.kind === 0 ? (
                      <path d="M95 70h50 M120 45v50" />
                    ) : item.kind === 1 ? (
                      <>
                        <ellipse cx="108" cy="65" rx="12" ry="17" />
                        <ellipse cx="132" cy="78" rx="10" ry="14" />
                      </>
                    ) : (
                      <path d="M90 95 Q110 40 150 45 M105 105 Q125 65 155 70" />
                    )}
                  </g>
                </svg>
                <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Ilustrações conceituais originais, sem representação de lesões. Referência complementar:
            MD.Saúde, Pedro Pinheiro, artigo sobre manifestações cutâneas do HIV, atualizado em 5 de
            abril de 2026. Conteúdo adaptado, pendente de revisão profissional.
          </p>
          <Link to="/testagem" className="text-link mt-4">
            Conheça os exames de HIV
          </Link>
        </section>
      )}
      <div className="my-8 rounded-2xl border border-primary/20 bg-primary/5 p-6">
        <h2 className="mb-2 text-xl font-bold">Informação não é diagnóstico</h2>

        <p className="mb-4 text-muted-foreground">
          Algumas infecções não apresentam sintomas. Procure um profissional de saúde para receber
          orientação adequada.
        </p>

        <Link to="/atendimento" className="text-link">
          Encontrar atendimento no SUS
        </Link>
      </div>

      {detail && (
        <section className="my-8 rounded-2xl border bg-card p-6">
          <h2 className="mb-4 text-xl font-bold">Perguntas frequentes</h2>
          <details>
            <summary className="cursor-pointer font-semibold">{detail[2]}</summary>
            <p className="mt-3">{detail[3]}</p>
          </details>
        </section>
      )}
      <section className="my-6">
        <h2 className="mb-3 text-xl font-bold">Referências complementares</h2>
        <a
          className="text-link block"
          href="https://www.gov.br/saude/pt-br/assuntos/pcdt/a/atencao-integral-as-pessoas-com-infeccoes-sexualmente-transmissiveis/view"
          target="_blank"
          rel="noopener noreferrer"
        >
          Protocolo clínico de ISTs — Ministério da Saúde
        </a>
        <a
          className="text-link block"
          href="https://www.gov.br/aids/pt-br/assuntos/ist"
          target="_blank"
          rel="noopener noreferrer"
        >
          Diagnóstico das ISTs — Ministério da Saúde
        </a>
      </section>
      {infection.slug === "sifilis" && (
        <section className="my-8 space-y-4 rounded-2xl border bg-card p-6">
          <h2 className="text-2xl font-bold">As quatro fases da sífilis</h2>
          {[
            ["Primária", "Geralmente surge uma ferida indolor no local da infecção, entre 10 e 90 dias após o contato. Ela pode desaparecer espontaneamente, mas isso não significa cura."],
            ["Secundária", "Podem aparecer manchas na pele, inclusive nas palmas das mãos e plantas dos pés, febre e ínguas. Os sintomas podem desaparecer mesmo sem tratamento."],
            ["Latente", "Não há sintomas visíveis. A infecção é identificada por exames e avaliação do histórico. O tratamento continua necessário."],
            ["Terciária", "Anos após uma infecção não tratada, podem ocorrer complicações cardiovasculares, neurológicas e em outros órgãos. Alterações neurológicas ou oculares também podem ocorrer em outras fases."]
          ].map(([title, description]) => <article key={title} className="rounded-xl border p-4"><h3 className="font-bold">{title}</h3><p className="mt-2">{description}</p></article>)}
          <p>A sífilis tem cura. Procure o SUS para testagem, tratamento e acompanhamento. A cura não impede uma nova infecção.</p>
        </section>
      )}
      {["hiv", "aids"].includes(infection.slug) && (
        <section className="my-8 rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">Por que não apresentamos fotografias dos sintomas?</h2>
          <p className="mt-3">Os sintomas do HIV podem ser semelhantes aos de muitas outras condições, e a infecção também pode não causar sintomas. Comparar fotografias não permite diagnosticar HIV ou AIDS e pode gerar ansiedade e reforçar estigmas. A testagem e a avaliação profissional são os caminhos adequados.</p>
          <Link to="/testagem" className="text-link mt-3">Conheça a testagem</Link>
        </section>
      )}
      <SourceNote source={infection.source} />
      {["sifilis", "hpv", "gonorreia", "herpes-genital", "mpox"].includes(infection.slug) && (
        <section className="my-8 rounded-2xl border bg-card p-6">
          <h2 className="text-2xl font-bold">Acervo de imagens educativas</h2>
          <p className="mt-3">Espaço destinado a materiais visuais educativos de fontes de saúde, com identificação de autoria e autorização de reprodução.</p>
          <p className="mt-3 text-sm text-muted-foreground">Acervo em preparação. As imagens não substituem avaliação profissional.</p>
        </section>
      )}
    </div>
  );
}
