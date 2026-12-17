export const UPDATED = "04/12/2026";
export const PEP_RULES = { startWithinHours: 72, durationDays: 28 } as const;
export const sources = {
  ist: "https://www.gov.br/aids/pt-br/assuntos/ist",
  diagnosis: "https://www.gov.br/aids/pt-br/assuntos/ist/diagnostico",
  hiv: "https://www.gov.br/aids/pt-br/assuntos/hiv-aids",
  test: "https://www.gov.br/aids/pt-br/assuntos/hiv-aids/diagnostico",
  pep: "https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/pep-profilaxia-pos-exposicao-ao-hiv/pep",
  prep: "https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/prep-profilaxia-pre-exposicao/prep-profilaxia-pre-exposicao",
  prevention: "https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada",
  condoms:
    "https://www.gov.br/aids/pt-br/assuntos/prevencao-combinada/usar-preservativos-externos-internos-e-gel-lubrificante",
  vaccine: "https://www.gov.br/aids/pt-br/assuntos/ist/prevencao",
};
export interface Infection {
  slug: string;
  name: string;
  type: "Vírus" | "Bactéria" | "Protozoário" | "Síndrome";
  agent: string;
  definition: string;
  transmission: string;
  symptoms: string;
  regions: string[];
  treatment: string;
  complications: string;
  vaccine: string;
  source: string;
}
const ist = (slug: string) => `${sources.ist}/${slug}`;
export const infections: Infection[] = [
  {
    slug: "hiv",
    name: "HIV",
    type: "Vírus",
    agent: "Vírus da imunodeficiência humana (HIV)",
    definition:
      "O HIV é um vírus que afeta o sistema imunológico, especialmente os linfócitos T CD4+. Ter HIV não significa ter AIDS. Com tratamento e acompanhamento, é possível viver com qualidade de vida.",
    transmission:
      "Pode ser transmitido por contato sexual, sangue contaminado e durante gestação, parto ou amamentação quando não há medidas de prevenção. Abraços, talheres, banheiros, beijo social e picadas de insetos não transmitem HIV.",
    symptoms:
      "A infecção pode permanecer sem sintomas por anos. Sintomas isolados não confirmam nem excluem HIV; a testagem é necessária.",
    regions: ["Sistema imunológico"],
    treatment:
      "O tratamento antirretroviral é oferecido pelo SUS e precisa de acompanhamento. Ele controla a multiplicação do vírus; não elimina a infecção.",
    complications:
      "Sem tratamento, o comprometimento do sistema imunológico pode evoluir para AIDS e infecções oportunistas.",
    vaccine:
      "Não há vacina de uso rotineiro contra o HIV. PrEP, PEP, preservativos e testagem fazem parte da prevenção combinada.",
    source: sources.hiv,
  },
  {
    slug: "aids",
    name: "AIDS",
    type: "Síndrome",
    agent: "Consequência da infecção pelo HIV",
    definition:
      "A AIDS é a síndrome da imunodeficiência adquirida, uma fase avançada da infecção pelo HIV. HIV é o vírus; AIDS é uma condição clínica. Não são sinônimos.",
    transmission:
      "Não se transmite a síndrome AIDS; o que pode ser transmitido é o HIV. O convívio social não transmite HIV.",
    symptoms:
      "Pode envolver infecções oportunistas e outras condições associadas à imunidade comprometida. O diagnóstico depende de avaliação profissional.",
    regions: ["Sistema imunológico"],
    treatment:
      "Tratamento antirretroviral e cuidado das condições associadas, definidos por profissionais de saúde.",
    complications:
      "Infecções oportunistas e outras doenças podem ocorrer. O acesso ao tratamento e ao acompanhamento é essencial.",
    vaccine: "Não existe vacina contra a AIDS. A prevenção é dirigida ao HIV.",
    source: sources.hiv,
  },
  {
    slug: "sifilis",
    name: "Sífilis",
    type: "Bactéria",
    agent: "Treponema pallidum",
    definition:
      "A sífilis é uma infecção curável que pode apresentar diferentes estágios: primário, secundário, latente e terciário.",
    transmission:
      "Contato sexual com lesões infecciosas e transmissão durante a gestação ou parto. Não é transmitida pelo convívio social habitual.",
    symptoms:
      "Pode causar ferida geralmente indolor, manchas na pele, inclusive mãos e pés, ou permanecer sem sintomas na fase latente. O desaparecimento de uma lesão não significa cura.",
    regions: ["Região oral", "Região genital", "Região anal", "Pele", "Mãos", "Pés"],
    treatment:
      "Há tratamento com antibióticos, prescrito conforme avaliação clínica e estágio da infecção. Parcerias e gestantes precisam de atenção profissional.",
    complications:
      "Sem tratamento, pode atingir sistema nervoso, cardiovascular e outros órgãos. A sífilis congênita pode causar danos graves.",
    vaccine: "Não há vacina. Preservativos, testagem e acompanhamento pré-natal são importantes.",
    source: ist("sifilis"),
  },
  {
    slug: "hpv",
    name: "HPV",
    type: "Vírus",
    agent: "Papilomavírus humano",
    definition:
      "O HPV infecta pele e mucosas. Alguns tipos podem causar verrugas e outros estão relacionados a cânceres.",
    transmission:
      "Contato direto com pele ou mucosa infectada, inclusive em contato sexual sem penetração. Pode ocorrer durante o parto.",
    symptoms:
      "Frequentemente não há sintomas. Podem surgir verrugas genitais ou anais. Lesões nem sempre são visíveis.",
    regions: ["Região oral", "Região genital", "Região anal", "Pele"],
    treatment:
      "As lesões podem ser tratadas por profissionais. O rastreamento do câncer do colo do útero deve seguir orientação da equipe de saúde.",
    complications:
      "Infecções persistentes por determinados tipos podem levar a lesões precursoras e câncer.",
    vaccine:
      "Existe vacina ofertada pelo SUS conforme os critérios atuais. Confirme a indicação na unidade de saúde.",
    source: ist("hpv"),
  },
  {
    slug: "gonorreia",
    name: "Gonorreia",
    type: "Bactéria",
    agent: "Neisseria gonorrhoeae",
    definition: "Infecção bacteriana que pode atingir órgãos genitais, garganta, reto e olhos.",
    transmission:
      "Contato sexual e transmissão ao bebê durante o parto. Não é transmitida por abraços ou compartilhamento habitual de talheres.",
    symptoms:
      "Pode causar corrimento, ardência ao urinar e dor pélvica; também pode não apresentar sintomas.",
    regions: ["Região oral", "Região genital", "Região anal", "Olhos"],
    treatment:
      "Tratamento com antibióticos prescritos por profissional. As parcerias também precisam de avaliação.",
    complications:
      "Pode causar doença inflamatória pélvica, infertilidade e complicações no recém-nascido.",
    vaccine: "Não há vacina de rotina específica contra gonorreia.",
    source: ist("gonorreia-e-clamidia"),
  },
  {
    slug: "clamidia",
    name: "Clamídia",
    type: "Bactéria",
    agent: "Chlamydia trachomatis",
    definition:
      "Infecção bacteriana que pode afetar regiões genitais e outras mucosas, frequentemente sem sintomas.",
    transmission:
      "Contato sexual e transmissão no parto. O convívio social habitual não é uma forma de transmissão.",
    symptoms:
      "Pode causar corrimento, dor ao urinar, dor pélvica ou sangramento fora do período menstrual. Muitas pessoas não percebem manifestações.",
    regions: ["Região oral", "Região genital", "Região anal", "Olhos"],
    treatment: "Antibióticos e avaliação das parcerias, sempre com orientação profissional.",
    complications:
      "Pode causar doença inflamatória pélvica, infertilidade e complicações na gestação.",
    vaccine: "Não há vacina de rotina contra clamídia.",
    source: ist("gonorreia-e-clamidia"),
  },
  {
    slug: "herpes-genital",
    name: "Herpes genital",
    type: "Vírus",
    agent: "Vírus herpes simples (HSV-1 e HSV-2)",
    definition:
      "Infecção que pode apresentar episódios recorrentes de lesões. Muitas pessoas nunca desenvolvem manifestações perceptíveis.",
    transmission:
      "Contato com pele ou mucosa infectada. Pode haver transmissão mesmo sem lesões visíveis. O preservativo reduz o risco, mas áreas descobertas podem transmitir.",
    symptoms:
      "Pequenas bolhas e feridas dolorosas, ardência e, em alguns episódios, mal-estar. Manifestações semelhantes podem ter outras causas.",
    regions: ["Região oral", "Região genital", "Região anal", "Pele"],
    treatment:
      "O acompanhamento pode incluir medicamentos antivirais para controlar episódios; não há eliminação definitiva do vírus.",
    complications:
      "Dor, recorrências e riscos específicos na gestação ou em pessoas com imunidade comprometida exigem avaliação.",
    vaccine: "Não há vacina de rotina contra herpes genital.",
    source: ist("ulceras-genitais"),
  },
  {
    slug: "hepatite-b",
    name: "Hepatite B",
    type: "Vírus",
    agent: "Vírus da hepatite B (HBV)",
    definition: "Infecção que afeta o fígado e pode ser aguda ou crônica.",
    transmission:
      "Contato com sangue e secreções, relações sexuais e transmissão durante gestação ou parto. Objetos que cortam ou perfuram não devem ser compartilhados.",
    symptoms:
      "Pode ser silenciosa. Quando presentes, os sintomas podem incluir cansaço, mal-estar, urina escura e pele ou olhos amarelados.",
    regions: ["Fígado"],
    treatment:
      "A avaliação profissional define a necessidade de tratamento e monitoramento da função do fígado.",
    complications: "Infecção crônica pode evoluir para cirrose e câncer de fígado.",
    vaccine: "A vacina contra hepatite B é oferecida gratuitamente pelo SUS.",
    source: "https://www.gov.br/aids/pt-br/assuntos/hepatites-virais/hepatite-b",
  },
  {
    slug: "hepatite-c",
    name: "Hepatite C",
    type: "Vírus",
    agent: "Vírus da hepatite C (HCV)",
    definition: "Infecção inflamatória do fígado, frequentemente silenciosa e crônica.",
    transmission:
      "Principalmente por contato com sangue contaminado. A transmissão sexual e vertical é menos comum. Não se transmite por alimentos, água, abraço ou contato casual.",
    symptoms:
      "Muitas vezes não há sintomas. Podem ocorrer manifestações gerais de hepatite, mas exames são necessários para diagnóstico.",
    regions: ["Fígado"],
    treatment:
      "Há tratamento com antivirais e possibilidade de cura, mediante avaliação e acompanhamento pelo SUS.",
    complications: "Pode provocar cirrose e câncer de fígado se não diagnosticada e tratada.",
    vaccine:
      "Não há vacina contra hepatite C. Não compartilhar objetos perfurocortantes é uma medida importante.",
    source: "https://www.gov.br/aids/pt-br/assuntos/hepatites-virais/hepatite-c",
  },
  {
    slug: "tricomoniase",
    name: "Tricomoníase",
    type: "Protozoário",
    agent: "Trichomonas vaginalis",
    definition: "Infecção causada por um protozoário que afeta o trato genital.",
    transmission: "A transmissão é sexual. Preservativos são uma estratégia de prevenção.",
    symptoms:
      "Pode causar corrimento, coceira, dor ao urinar ou durante relações; também pode ser assintomática.",
    regions: ["Região genital"],
    treatment:
      "Tratamento prescrito por profissional, incluindo cuidado das parcerias mesmo quando não há sintomas.",
    complications: "Pode facilitar outras infecções e estar associada a complicações na gestação.",
    vaccine: "Não há vacina.",
    source: ist("tricomoniase"),
  },
  {
    slug: "cancro-mole",
    name: "Cancro mole",
    type: "Bactéria",
    agent: "Haemophilus ducreyi",
    definition:
      "Infecção bacteriana, também chamada de cancroide, que pode causar úlceras genitais.",
    transmission: "Contato sexual com uma pessoa infectada. O uso de preservativo reduz o risco.",
    symptoms:
      "Feridas dolorosas, por vezes com pus, e ínguas na virilha. É preciso distinguir de outras causas de úlceras.",
    regions: ["Região genital", "Região anal"],
    treatment: "Avaliação clínica e tratamento prescrito por profissional.",
    complications: "Pode causar lesões locais e comprometimento de gânglios da virilha.",
    vaccine: "Não há vacina.",
    source: ist("cancro-mole"),
  },
  {
    slug: "linfogranuloma-venereo",
    name: "Linfogranuloma venéreo",
    type: "Bactéria",
    agent: "Chlamydia trachomatis, sorotipos L1, L2 e L3",
    definition: "Infecção que pode atingir genitais, reto e gânglios linfáticos.",
    transmission: "Contato sexual com pessoa infectada. Preservativos fazem parte da prevenção.",
    symptoms:
      "A lesão inicial pode passar despercebida. Podem aparecer ínguas dolorosas ou sintomas retais.",
    regions: ["Região genital", "Região anal", "Região oral"],
    treatment: "Antibióticos conforme prescrição e avaliação das parcerias.",
    complications:
      "Sem tratamento, pode causar comprometimento dos vasos linfáticos e inchaço persistente.",
    vaccine: "Não há vacina.",
    source: ist("linfogranuloma-venereo-lgv"),
  },
  {
    slug: "donovanose",
    name: "Donovanose",
    type: "Bactéria",
    agent: "Klebsiella granulomatis",
    definition:
      "Infecção crônica e progressiva que afeta pele e mucosas, principalmente genitais, virilha e ânus.",
    transmission:
      "Pode ocorrer por contato sexual com pessoa infectada. Preservativos são uma medida preventiva.",
    symptoms:
      "Feridas avermelhadas que podem sangrar facilmente, geralmente sem dor. Não são suficientes para autodiagnóstico.",
    regions: ["Região genital", "Região anal", "Pele"],
    treatment:
      "Tratamento antibiótico definido pelo profissional, com retorno para acompanhamento da cura.",
    complications: "Pode destruir tecido local e favorecer infecções secundárias.",
    vaccine: "Não há vacina.",
    source: ist("donovanose"),
  },
];
export interface Article {
  slug: string;
  title: string;
  category: string;
  summary: string;
  sections: { title: string; text: string }[];
  source: string;
}
export const articles: Article[] = [
  {
    slug: "prep",
    title: "PrEP: prevenção antes da exposição",
    category: "Prevenção",
    summary: "Uma estratégia de prevenção ao HIV, com avaliação e acompanhamento profissional.",
    source: sources.prep,
    sections: [
{title:"Quem pode conversar com a equipe sobre PrEP?",text:"Pessoas que desejam reduzir o risco de adquirir HIV podem buscar avaliação individual. A indicação considera necessidades de prevenção, idade, condições de saúde e protocolos vigentes."},
{title:"Avaliação antes de iniciar",text:"É necessário confirmar que não há infecção pelo HIV e avaliar a saúde geral. A equipe pode solicitar exames de função renal, hepatites e outras ISTs conforme o caso."},
{title:"Acompanhamento ao longo do tempo",text:"O serviço orienta retornos, exames, adesão e eventuais efeitos adversos. Converse com a equipe se houver dificuldades, mudanças na rotina ou dúvidas."},
{title:"Diferença entre PrEP e PEP",text:"PrEP é prevenção planejada antes da exposição. PEP é uma medida de urgência após possível exposição. Não espere uma consulta de PrEP para buscar avaliação de PEP."},
      {
        title: "O que é a PrEP?",
        text: "PrEP significa Profilaxia Pré-Exposição ao HIV. É o uso de medicamentos antes de uma possível exposição para impedir que o vírus estabeleça uma infecção.",
      },
      {
        title: "Modalidades e acompanhamento",
        text: "As orientações do Ministério da Saúde contemplam PrEP oral diária e sob demanda. A modalidade sob demanda não é indicada para todas as pessoas. A escolha e o início precisam de avaliação profissional; esta plataforma não fornece doses ou esquemas.",
      },
      {
        title: "Proteção e limites",
        text: "A proteção depende do uso conforme orientação e do acompanhamento regular. A PrEP não previne outras ISTs nem gravidez e não substitui outras estratégias de prevenção.",
      },
      {
        title: "Acesso pelo SUS",
        text: "Procure uma unidade de saúde para orientação sobre os serviços que ofertam PrEP. O acompanhamento inclui testagem e avaliação de saúde. Não inicie nem interrompa medicamentos por conta própria.",
      },
    ],
  },
  {
    slug: "pep",
    title: "PEP: cuidado que não pode esperar",
    category: "Prevenção",
    summary: "Após uma possível exposição ao HIV, procure atendimento imediatamente.",
    source: sources.pep,
    sections: [
      {
        title: "O que é PEP?",
        text: "PEP significa Profilaxia Pós-Exposição. Para o HIV, é uma medida de urgência que usa medicamentos após uma exposição com potencial risco, como rompimento do preservativo, violência sexual ou acidente com material biológico.",
      },
      {
        title: "Até 72 horas. Quanto antes, melhor.",
        text: "A avaliação deve ser buscada imediatamente. A PEP para HIV deve começar em até 72 horas após a exposição; não espere o limite para procurar atendimento.",
      },
      {
        title: "28 dias e acompanhamento",
        text: "Quando indicada, a duração geral é de 28 dias, sem interrupção, com orientação e acompanhamento profissional, inclusive após esse período. Esta informação não é uma prescrição individual.",
      },
      {
        title: "Atendimento gratuito",
        text: "A PEP está disponível no SUS. Procure um serviço de saúde imediatamente para avaliação. Não espere sintomas, um resultado de teste ou a confirmação do status da parceria para buscar orientação.",
      },
    ],
  },
  {
    slug: "preservativo-interno",
    title: "Preservativo interno (camisinha feminina)",
    category: "Preservativos",
    summary: "Também conhecido como camisinha feminina: mais uma escolha para o seu cuidado.",
    source: sources.condoms,
    sections: [
      {
        title: "O que é e como funciona",
        text: "É uma bolsa de material resistente, com anéis flexíveis, colocada dentro da vagina. Forma uma barreira que ajuda a prevenir ISTs e gravidez. A autonomia de quem utiliza é um benefício importante.",
      },
      {
        title: "Orientações educativas",
        text: "Confira a validade e a integridade da embalagem; abra sem objetos cortantes. O anel interno auxilia a inserção, e o externo permanece fora da vagina. Garanta que não fique torcido e que a penetração ocorra dentro da bolsa, não entre ela e a parede vaginal. Siga as instruções da embalagem e peça orientação na unidade de saúde.",
      },
      {
        title: "Cuidados e erros comuns",
        text: "Use um novo preservativo a cada relação. Não reutilize e não use o interno junto com o externo: o atrito pode favorecer rompimento. Guarde longe de calor e objetos cortantes. Após o uso, retire cuidadosamente e descarte no lixo.",
      },
      {
        title: "Benefícios, limites e acesso",
        text: "Proteção não significa risco zero, especialmente em áreas de pele não cobertas. É distribuído gratuitamente pelo SUS, conforme disponibilidade local. Conhecer este método amplia as possibilidades de escolha sem julgamento.",
      },
    ],
  },
  {
    slug: "preservativo-externo",
    title: "Preservativo externo: cuidado em cada relação",
    category: "Preservativos",
    summary: "Uma barreira para prevenção de ISTs e gravidez, disponível gratuitamente no SUS.",
    source: sources.condoms,
    sections: [
      {
        title: "O que é",
        text: "Geralmente feito de látex ou poliuretano, é colocado sobre o pênis ereto antes do contato sexual. Ajuda a prevenir ISTs e gravidez.",
      },
      {
        title: "Uso educativo",
        text: "Verifique validade e embalagem. Abra com cuidado, aperte a ponta para deixar espaço e desenrole até a base. Após a ejaculação, segure a base durante a retirada. Use uma unidade nova em cada relação e descarte no lixo.",
      },
      {
        title: "Lubrificantes e conservação",
        text: "Para preservativos de látex, prefira lubrificantes à base de água ou silicone compatíveis com o produto; óleos podem danificar o látex. Consulte as instruções. Não guarde em locais quentes ou com atrito constante.",
      },
      {
        title: "Não use dois ao mesmo tempo",
        text: "Dois preservativos externos ou um externo junto com um interno não oferecem proteção adicional: o atrito pode causar rompimento. Se houver rompimento, procure orientação de saúde sem demora.",
      },
    ],
  },
  {
    slug: "testagem",
    title: "Testagem sem medo",
    category: "Testagem",
    summary:
      "Saber é o primeiro passo para cuidar. Atendimento gratuito, com privacidade e acolhimento.",
    source: sources.test,
    sections: [
      {
        title: "O que é um teste rápido?",
        text: "É um teste que permite obter um resultado em cerca de 30 minutos, dependendo do produto. O SUS oferece testagem para HIV, sífilis e hepatites B e C. A equipe orienta quais testes e amostras são adequados.",
      },
      {
        title: "Janela diagnóstica",
        text: "É o período entre a infecção e a possibilidade de detectá-la no exame. Varia conforme a infecção e o teste. Um resultado não reagente durante esse período pode não excluir a infecção; a equipe orienta se é necessário repetir.",
      },
      {
        title: "Depois do resultado",
        text: "Um resultado reagente requer acolhimento e continuidade do protocolo de diagnóstico. A equipe explica os próximos passos e o acesso ao cuidado. Não interprete isoladamente nem envie resultados a esta plataforma.",
      },
      {
        title: "Autotestagem e direitos",
        text: "O autoteste de HIV é uma opção, mas um resultado reagente não é diagnóstico definitivo: procure um serviço. O atendimento deve preservar privacidade e sigilo, sem discriminação. Em exposição recente, busque avaliação de PEP imediatamente, sem esperar a janela.",
      },
    ],
  },
  {
    slug: "indetectavel",
    title: "Indetectável = intransmissível",
    category: "HIV e AIDS",
    summary: "Tratamento, ciência e respeito: uma informação que combate o preconceito.",
    source:
      "https://www.who.int/news/item/23-07-2023-new-who-guidance-on-hiv-viral-suppression-and-scientific-updates-released-at-ias-2023",
    sections: [
      {
        title: "O que significa I = I?",
        text: "Pessoas vivendo com HIV que mantêm carga viral indetectável com tratamento não transmitem HIV por via sexual. A manutenção da supressão é confirmada pelo acompanhamento profissional.",
      },
      {
        title: "Não é cura",
        text: "Indetectável significa que a quantidade de vírus está abaixo do limite de detecção do teste, não que o vírus foi eliminado. Manter o tratamento e realizar acompanhamento é essencial.",
      },
      {
        title: "O alcance da informação",
        text: "I = I se refere à transmissão sexual. Não deve ser extrapolado para todas as formas de transmissão, como amamentação. Também não protege contra outras ISTs.",
      },
    ],
  },
  {
    slug: "consentimento",
    title: "Saúde sexual, respeito e autonomia",
    category: "Saúde sexual",
    summary: "Cuidar também é respeitar escolhas, limites e a diversidade.",
    source: "https://www.who.int/health-topics/sexual-health",
    sections: [
      {
        title: "Consentimento e limites",
        text: "Consentimento é uma decisão livre, informada e que pode ser retirada. Pressão, coerção e violência não fazem parte de relações saudáveis. Toda pessoa tem direito a respeito e autonomia sobre seu corpo.",
      },
      {
        title: "Contracepção não é prevenção de ISTs",
        text: "Pílulas, DIU e outros métodos contraceptivos não previnem ISTs. Preservativos e prevenção combinada oferecem estratégias específicas; converse com uma equipe de saúde sobre suas opções.",
      },
      {
        title: "Cuidado inclusivo",
        text: "Pessoas de todas as orientações sexuais e identidades de gênero têm direito à saúde sem discriminação. Comunicação, acesso à informação e acolhimento são parte do cuidado.",
      },
    ],
  },
  {
    slug: "vacinacao",
    title: "Vacinação é prevenção",
    category: "Prevenção",
    summary: "Conheça as vacinas que ajudam a prevenir HPV e hepatite B e saiba como atualizar sua proteção gratuitamente pelo SUS.",
    source: sources.vaccine,
    sections: [
      {
        title: "Por que a vacinação é importante?",
        text: "Algumas infecções sexualmente transmissíveis podem ser prevenidas por vacinas. A imunização contra HPV e hepatite B reduz o risco dessas infecções e de complicações que podem surgir ao longo da vida, incluindo alguns tipos de câncer. As duas vacinas estão disponíveis gratuitamente pelo SUS, conforme as indicações do calendário nacional.",
      },
      {
        title: "Vacina contra o HPV",
        text: "A vacina oferecida pelo SUS protege contra quatro tipos de HPV (6, 11, 16 e 18), relacionados a verrugas genitais e a diferentes tipos de câncer, como o do colo do útero. A proteção é mais eficaz antes do contato com o vírus. A vacina não trata uma infecção já existente, não protege contra todos os tipos de HPV e não substitui o rastreamento do câncer do colo do útero quando indicado.",
      },
      {
        title: "Quem pode se vacinar contra o HPV?",
        text: "Na vacinação de rotina, meninas e meninos de 9 a 14 anos recebem uma dose. Adolescentes de 15 a 19 anos não vacinados podem ser contemplados por estratégias de recuperação conforme a organização do estado. Pessoas vivendo com HIV, usuários de PrEP e outros grupos prioritários também podem ter indicação de vacinação, com critérios de idade e esquemas específicos. A equipe do SUS pode verificar a elegibilidade e as doses necessárias.",
      },
      {
        title: "Vacina contra a hepatite B",
        text: "A hepatite B é causada por um vírus que pode ser transmitido por contato sexual e por sangue contaminado. A infecção pode evoluir para problemas graves no fígado, como cirrose e câncer. A vacina está disponível no SUS para pessoas não vacinadas de todas as idades. Para adultos, o esquema habitual é de três doses; bebês e pessoas com imunidade comprometida seguem orientações específicas. Se você já tomou parte das doses, leve seu registro para completar o esquema indicado.",
      },
      {
        title: "Onde atualizar sua vacinação?",
        text: "Procure a Unidade Básica de Saúde (UBS) ou uma sala de vacinação do SUS. Leve a caderneta de vacinas ou o registro digital, se disponível, e informe à equipe sobre doses anteriores e condições de saúde relevantes. O profissional poderá avaliar seu histórico, esclarecer dúvidas e orientar o retorno para completar as doses quando necessário.",
      },
      {
        title: "Vacinação e prevenção combinada",
        text: "Vacinar-se contra HPV e hepatite B não protege contra o HIV, a sífilis ou todas as outras ISTs. Combine a imunização com preservativos, testagem, acompanhamento de saúde e outras estratégias indicadas. A vacinação é uma parte importante do cuidado, e não substitui as demais medidas de prevenção.",
      },
    ],
  },
  {
    slug: "transmissao-vertical",
    title: "Prevenção da transmissão vertical",
    category: "Prevenção",
    summary: "Pré-natal, testagem e acompanhamento protegem gestantes e bebês.",
    source: sources.prevention,
    sections: [
      {
        title: "Cuidado durante a gestação",
        text: "Algumas infecções podem ser transmitidas durante gestação, parto ou amamentação. Pré-natal, testagem e tratamento quando indicado ajudam a reduzir esse risco.",
      },
      {
        title: "Orientações individuais são essenciais",
        text: "A equipe define medidas conforme a infecção e a situação clínica. Decisões sobre parto, medicamentos e amamentação exigem acompanhamento profissional.",
      },
    ],
  },
  {
    slug: "direitos",
    title: "Direitos, acolhimento e combate ao preconceito",
    category: "Direitos",
    summary: "Saúde é um direito. Ninguém deve ser reduzido a um diagnóstico.",
    source: sources.hiv,
    sections: [
      {
        title: "Cuidado sem discriminação",
        text: "Acesso à saúde, dignidade, privacidade e sigilo são fundamentais. O diagnóstico de HIV não define uma pessoa. A transmissão não ocorre em abraços, conversas ou convivência cotidiana.",
      },
      {
        title: "Saúde emocional e vínculos",
        text: "Uma rede de apoio e o acompanhamento de saúde podem ajudar a lidar com estigma e dificuldades emocionais. Procure acolhimento na rede pública. Informação e respeito fortalecem a inclusão.",
      },
    ],
  },
];
export const preventionMethods = [
  {
    slug: "preservativo-externo",
    title: "Camisinha masculina (preservativo externo)",
    description: "Barreira de proteção em cada relação.",
  },
  {
    slug: "preservativo-interno",
    title: "Camisinha feminina (preservativo interno)",
    description: "Proteção com mais autonomia.",
  },
  { slug: "prep", title: "PrEP", description: "Prevenção antes da exposição ao HIV." },
  { slug: "pep", title: "PEP", description: "Cuidado urgente após uma exposição." },
  { slug: "vacinacao", title: "Vacinação", description: "Proteção contra HPV e hepatite B." },
  { slug: "testagem", title: "Testagem regular", description: "Conhecer para cuidar, com sigilo." },
  {
    slug: "indetectavel",
    title: "Tratamento e acompanhamento",
    description: "Qualidade de vida e prevenção.",
  },
  {
    slug: "transmissao-vertical",
    title: "Prevenção da transmissão vertical",
    description: "Cuidado na gestação e no pré-natal.",
  },
  {
    slug: "direitos",
    title: "Redução do estigma",
    description: "Informação que combate o preconceito.",
  },
  {
    slug: "consentimento",
    title: "Direitos e acesso à saúde",
    description: "Respeito, autonomia e inclusão.",
  },
];
export const faqs = [
  {
    question: "HIV e AIDS são a mesma coisa?",
    answer:
      "Não. HIV é o vírus; AIDS é uma fase avançada da infecção, com comprometimento do sistema imunológico. O tratamento ajuda a evitar essa evolução.",
    category: "HIV e AIDS",
    slug: "indetectavel",
    source: sources.hiv,
  },
  {
    question: "HIV é transmitido por abraço ou beijo?",
    answer:
      "Não. Abraços, beijos sociais, compartilhamento de talheres e convivência cotidiana não transmitem HIV.",
    category: "Transmissão",
    slug: "direitos",
    source: sources.hiv,
  },
  {
    question: "Quanto tempo tenho para procurar a PEP?",
    answer:
      "Procure atendimento imediatamente. A PEP para HIV deve começar em até 72 horas após a exposição. Quanto antes, melhor; a duração geral é de 28 dias com acompanhamento.",
    category: "PEP",
    slug: "pep",
    source: sources.pep,
  },
  {
    question: "PrEP protege contra todas as ISTs?",
    answer:
      "Não. A PrEP previne HIV, mas não outras ISTs nem gravidez. Ela integra a prevenção combinada e requer acompanhamento profissional.",
    category: "PrEP",
    slug: "prep",
    source: sources.prep,
  },
  {
    question: "Posso usar o preservativo interno e o externo juntos?",
    answer:
      "Não. O atrito entre eles pode favorecer rompimento. Use apenas um método de barreira por vez, conforme as instruções.",
    category: "Preservativos",
    slug: "preservativo-interno",
    source: sources.condoms,
  },
  {
    question: "A testagem no SUS é gratuita?",
    answer:
      "Sim. A rede pública oferece testes para HIV, sífilis e hepatites B e C. Procure orientação sobre a disponibilidade na sua unidade.",
    category: "Testagem",
    slug: "testagem",
    source: sources.test,
  },
  {
    question: "É possível ter uma IST sem sintomas?",
    answer:
      "Sim. Muitas ISTs não apresentam sinais perceptíveis. A ausência de sintomas não exclui uma infecção, e a equipe orienta sobre testagem.",
    category: "ISTs",
    slug: "testagem",
    source: sources.diagnosis,
  },
  {
    question: "O que é janela imunológica?",
    answer:
      "É o período entre uma infecção e a detecção dos marcadores pelo exame. O tempo varia; a equipe de saúde orienta quando testar e repetir.",
    category: "Testagem",
    slug: "testagem",
    source: sources.test,
  },
  {
    question: "Existe vacina contra HPV e hepatite B?",
    answer:
      "Sim. Ambas são ofertadas no SUS de acordo com critérios vigentes. Consulte a unidade de saúde com sua caderneta.",
    category: "Vacinação",
    slug: "vacinacao",
    source: sources.vaccine,
  },
  {
    question: "Indetectável significa que o HIV foi curado?",
    answer:
      "Não. Significa que a carga viral está abaixo do limite de detecção do exame. É necessário manter tratamento e acompanhamento. A supressão sustentada impede transmissão sexual.",
    category: "Tratamento",
    slug: "indetectavel",
    source: articles.find((a) => a.slug === "indetectavel")?.source ?? sources.hiv,
  },
  {
    question: "Hepatite C é transmitida principalmente pelo sexo?",
    answer:
      "A transmissão ocorre principalmente por sangue contaminado. A transmissão sexual é menos comum. Contato casual não transmite hepatite C.",
    category: "Transmissão",
    slug: "testagem",
    source: "https://www.gov.br/aids/pt-br/assuntos/hepatites-virais/hepatite-c",
  },
  {
    question: "Anticoncepcional previne ISTs?",
    answer:
      "Não. Métodos como pílulas e DIU previnem gravidez, mas não ISTs. Preservativos e outras estratégias de prevenção têm finalidades próprias.",
    category: "Saúde sexual",
    slug: "consentimento",
    source: sources.vaccine,
  },
  {
    question: "Uma pessoa com HIV pode conviver normalmente com outras?",
    answer:
      "Sim. O convívio cotidiano não transmite HIV. Respeito, inclusão e acesso ao cuidado são direitos fundamentais.",
    category: "Preconceito",
    slug: "direitos",
    source: sources.hiv,
  },
  {
    question: "Preciso enviar informações pessoais para aprender aqui?",
    answer:
      "Não. O acesso é livre e não solicitamos resultados de exames, práticas sexuais ou históricos clínicos. Preferências e materiais salvos na biblioteca ficam neste dispositivo.",
    category: "Direitos",
    slug: "direitos",
    source: sources.hiv,
  },
  {question:"Preciso ter sintomas para fazer um teste?",answer:"Não. A testagem pode ser indicada mesmo sem sintomas, conforme histórico e orientação da equipe.",category:"Testagem",slug:"testagem",source:sources.test},
  {question:"Um teste reagente significa diagnóstico definitivo?",answer:"Depende do teste. O serviço deve seguir o protocolo diagnóstico e orientar os próximos passos.",category:"Testagem",slug:"testagem",source:sources.test},
  {question:"Passaram mais de 72 horas. Ainda devo procurar atendimento?",answer:"Sim. Mesmo fora do prazo da PEP para HIV, procure avaliação, testagem e orientação sobre outras medidas de cuidado.",category:"PEP",slug:"pep",source:sources.pep},
  {question:"A PrEP substitui a PEP?",answer:"Não. São estratégias diferentes. Uma exposição recente exige avaliação imediata.",category:"PrEP",slug:"prep",source:sources.prep},
  {question:"Preciso de acompanhamento durante a PrEP?",answer:"Sim. A equipe acompanha a testagem de HIV, a saúde geral e a necessidade de exames conforme o protocolo.",category:"PrEP",slug:"prep",source:sources.prep},
  {question:"Existe vacina contra HIV?",answer:"Não há vacina preventiva contra HIV disponível para uso de rotina.",category:"Vacinação",slug:"vacinacao",source:sources.hiv},
  {question:"Posso ter sífilis novamente após tratamento?",answer:"Sim. O tratamento não produz imunidade permanente contra uma nova infecção.",category:"ISTs",slug:"testagem",source:sources.ist},
  {question:"O preservativo protege contra todas as formas de transmissão?",answer:"Reduz o risco de muitas ISTs, mas não cobre toda a pele e não elimina todos os riscos.",category:"Preservativos",slug:"preservativo-externo",source:sources.condoms},
  {question:"O tratamento do HIV é oferecido pelo SUS?",answer:"Sim. O SUS oferece tratamento antirretroviral e acompanhamento.",category:"Tratamento",slug:"indetectavel",source:sources.hiv},
  {question:"O que fazer se o preservativo romper?",answer:"Procure avaliação de saúde sem demora para orientação sobre PEP, testagem e outros cuidados.",category:"Preservativos",slug:"pep",source:sources.pep},
  {question:"A vacina contra HPV substitui o rastreamento?",answer:"Não. O rastreamento indicado pela equipe continua importante.",category:"Vacinação",slug:"vacinacao",source:sources.vaccine},
  {question:"Posso compartilhar objetos que cortam ou perfuram?",answer:"Evite compartilhar esses objetos, pois podem transmitir infecções pelo sangue.",category:"Transmissão",slug:"testagem",source:sources.prevention},
];
export const myths = [
  {
    statement: "HIV pode ser transmitido por um abraço.",
    truth: false,
    explanation: faqs[1]?.answer ?? "",
    category: "HIV",
    source: sources.hiv,
  },
  {
    statement: "Uma IST pode não apresentar sintomas.",
    truth: true,
    explanation: faqs[6]?.answer ?? "",
    category: "ISTs",
    source: sources.diagnosis,
  },
  {
    statement: "Usar dois preservativos aumenta a proteção.",
    truth: false,
    explanation: faqs[4]?.answer ?? "",
    category: "Preservativos",
    source: sources.condoms,
  },
  {
    statement: "A PrEP também previne gravidez.",
    truth: false,
    explanation: faqs[3]?.answer ?? "",
    category: "PrEP",
    source: sources.prep,
  },
  {
    statement: "A PEP precisa começar em até 72 horas.",
    truth: true,
    explanation: faqs[2]?.answer ?? "",
    category: "PEP",
    source: sources.pep,
  },
  {
    statement: "A testagem para HIV no SUS é gratuita.",
    truth: true,
    explanation: faqs[5]?.answer ?? "",
    category: "Testagem",
    source: sources.test,
  },
  {statement:"Mosquitos transmitem HIV.",truth:false,explanation:"Picadas de mosquitos não transmitem HIV.",category:"HIV",source:sources.hiv},
  {statement:"A aparência de uma pessoa revela se ela tem HIV.",truth:false,explanation:"A infecção pode não apresentar sintomas. A testagem é necessária.",category:"HIV",source:sources.test},
  {statement:"Sífilis pode ocorrer novamente depois da cura.",truth:true,explanation:"Uma nova exposição pode resultar em reinfecção.",category:"ISTs",source:sources.ist},
  {statement:"Vacinas contra HPV e hepatite B fazem parte da prevenção.",truth:true,explanation:"Essas vacinas estão disponíveis no SUS conforme as indicações vigentes.",category:"Vacinação",source:sources.vaccine},
  {statement:"A PEP é uma medida de emergência.",truth:true,explanation:"A avaliação deve ser imediata, dentro do prazo de até 72 horas após exposição.",category:"PEP",source:sources.pep},
  {statement:"A PrEP protege contra sífilis.",truth:false,explanation:"A PrEP é específica para prevenção do HIV.",category:"PrEP",source:sources.prep},
  {statement:"HIV é transmitido por compartilhar talheres.",truth:false,explanation:"O convívio cotidiano não transmite HIV.",category:"HIV",source:sources.hiv},
  {statement:"Hepatite C tem tratamento com possibilidade de cura.",truth:true,explanation:"Antivirais podem curar a hepatite C, com acompanhamento profissional.",category:"ISTs",source:sources.ist},
  {statement:"Toda IST causa sintomas.",truth:false,explanation:"Muitas infecções podem ser assintomáticas.",category:"ISTs",source:sources.diagnosis},
  {statement:"Carga viral indetectável sustentada impede a transmissão sexual do HIV.",truth:true,explanation:"O tratamento e o acompanhamento são essenciais para manter a supressão.",category:"HIV",source:sources.hiv},
];
export const quizQuestions = [
  {
    question: "Qual é o prazo máximo para iniciar a PEP para HIV?",
    options: ["24 horas", "72 horas", "7 dias"],
    correct: 1,
    explanation:
      "Até 72 horas, mas o atendimento deve ser buscado imediatamente. Quanto antes, melhor.",
    source: sources.pep,
  },
  {
    question: "HIV e AIDS são a mesma coisa?",
    options: [
      "Sim, são sinônimos",
      "Não. HIV é o vírus, AIDS é a síndrome",
      "AIDS é um tipo de vacina",
    ],
    correct: 1,
    explanation: faqs[0]?.answer ?? "",
    source: sources.hiv,
  },
  {
    question: "Como devem ser usados os preservativos interno e externo?",
    options: [
      "Sempre juntos",
      "Reutilizados se estiverem intactos",
      "Apenas um por vez e de uso único",
    ],
    correct: 2,
    explanation: faqs[4]?.answer ?? "",
    source: sources.condoms,
  },
  {
    question: "Uma pessoa pode ter uma IST sem sintomas?",
    options: ["Sim", "Não", "Apenas se já fez tratamento"],
    correct: 0,
    explanation: faqs[6]?.answer ?? "",
    source: sources.diagnosis,
  },
  {
    question: "A PrEP protege contra todas as ISTs?",
    options: ["Sim", "Não, sua proteção é contra o HIV", "Protege apenas contra sífilis"],
    correct: 1,
    explanation: faqs[3]?.answer ?? "",
    source: sources.prep,
  },
];
export const glossary: [string, string][] = [
  ["AIDS", "Síndrome da imunodeficiência adquirida: fase avançada da infecção pelo HIV."],
  ["Antirretroviral", "Medicamento usado no controle da multiplicação de retrovírus, como o HIV."],
  ["Carga viral", "Quantidade de vírus medida em uma amostra, usada no acompanhamento."],
  ["CTA", "Centro de Testagem e Aconselhamento."],
  ["HIV", "Vírus da imunodeficiência humana."],
  ["Imunidade", "Conjunto de mecanismos de defesa do organismo."],
  ["Infecção assintomática", "Infecção que não apresenta sinais ou sintomas perceptíveis."],
  ["IST", "Infecção Sexualmente Transmissível."],
  [
    "Janela imunológica",
    "Período até que marcadores da infecção possam ser detectados por um exame.",
  ],
  ["PEP", "Profilaxia Pós-Exposição: medida de urgência após possível exposição."],
  ["PrEP", "Profilaxia Pré-Exposição ao HIV, com acompanhamento profissional."],
  [
    "Prevenção combinada",
    "Associação de diferentes estratégias de prevenção, centradas na pessoa.",
  ],
  ["Profilaxia", "Medida voltada à prevenção de uma infecção ou doença."],
  ["SAE", "Serviço de Assistência Especializada."],
  ["Sorologia", "Exame que investiga marcadores no sangue, como anticorpos."],
  [
    "Transmissão vertical",
    "Transmissão da pessoa gestante ao bebê na gestação, parto ou amamentação, conforme a infecção.",
  ],
  ["UBS", "Unidade Básica de Saúde, porta de entrada para cuidado no SUS."],
];
export const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export const seo = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Conecta Saúde — Dezembro Vermelho` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Conecta Saúde — Dezembro Vermelho` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
