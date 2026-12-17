import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/data/content";
import { PageHeading, OfficialLink } from "@/components/conecta/common";
import { usePreferences } from "@/components/conecta/preferences";
export const Route = createFileRoute("/quiz")({
  head: () => seo("Quiz educativo", "Teste seus conhecimentos"),
  component: Page,
});
type Level = "Básico" | "Intermediário" | "Avançado";
const bank = [["Básico","Uma campanha distribui preservativos e oferece vacinação contra HPV. Por que manter as duas estratégias?",["A vacinação substitui a proteção contra todas as ISTs","As estratégias protegem contra riscos diferentes","O preservativo torna a vacinação desnecessária"],1,"A vacinação protege contra infecções específicas; preservativos ajudam a reduzir outros riscos."],["Básico","Uma pessoa sem sintomas quer saber se tem HIV. Qual orientação é adequada?",["Aguardar sintomas","Avaliar apenas a aparência","Procurar testagem"],2,"A ausência de sintomas não exclui HIV."],["Básico","Qual é uma característica do preservativo interno?",["É uma alternativa ao externo","Deve ser usado junto com o externo","Protege apenas contra gravidez"],0,"O preservativo interno ajuda a prevenir ISTs e gravidez; não deve ser combinado com o externo."],["Básico","Qual ação contribui para reduzir o estigma?",["Divulgar diagnósticos sem autorização","Respeitar o sigilo e combater informações falsas","Evitar convívio social"],1,"O HIV não é transmitido pelo convívio social cotidiano."],["Básico","Qual vacina integra a prevenção de ISTs?",["Hepatite B","Influenza","Febre amarela"],0,"A vacinação contra hepatite B é uma estratégia preventiva."],["Intermediário","Uma pessoa teve possível exposição ao HIV ontem. Qual orientação tem prioridade?",["Esperar o próximo teste de rotina","Buscar avaliação imediata para PEP","Iniciar PrEP por conta própria"],1,"A PEP deve ser avaliada imediatamente e iniciada em até 72 horas, quando indicada."],["Intermediário","Um teste de HIV negativo logo após exposição encerra a investigação?",["Sim, independentemente do teste","Sim, se não houver sintomas","Não; o momento do teste e a janela diagnóstica importam"],2,"A equipe de saúde orienta a repetição conforme o teste e a exposição."],["Intermediário","Uma pessoa usa PrEP. Por que a prevenção combinada continua relevante?",["PrEP previne HIV, mas não todas as ISTs","PrEP substitui todas as vacinas","PrEP elimina a necessidade de acompanhamento"],0,"A PrEP é específica para HIV e exige acompanhamento."],["Intermediário","Uma pessoa recebeu diagnóstico de sífilis. Qual orientação é adequada?",["Aguardar o desaparecimento dos sintomas","Buscar tratamento e orientação sobre avaliação das parcerias","Realizar apenas vacinação contra HPV"],1,"A sífilis tem tratamento; a avaliação das parcerias ajuda a prevenir reinfecção."],["Intermediário","Por que a testagem para gonorreia e clamídia pode ser importante mesmo sem sintomas?",["Porque ambas sempre causam febre","Porque a vacinação confirma o diagnóstico","Porque ambas podem ocorrer sem sintomas"],2,"Gonorreia e clamídia podem ser assintomáticas."],["Avançado","Qual condição fundamenta indetectável = intransmissível?",["Apenas ter iniciado tratamento","Supressão viral sustentada com acompanhamento","Ausência de sintomas"],1,"A supressão viral sustentada impede a transmissão sexual do HIV."],["Avançado","Qual diferença é importante entre a prevenção das hepatites B e C?",["Existe vacina para ambas","Existe vacina apenas para hepatite C","Existe vacina para hepatite B, mas não para hepatite C"],2,"A vacina contra hepatite B está disponível; não existe vacina contra hepatite C."],["Avançado","Por que a prevenção da transmissão vertical requer acompanhamento?",["Porque o cuidado depende da avaliação durante gestação, parto e pós-parto","Porque basta um teste antes da gestação","Porque a ausência de sintomas exclui risco"],0,"O acompanhamento permite definir medidas adequadas em cada etapa."],["Avançado","Qual resposta educativa distingue HIV de aids?",["São termos equivalentes em qualquer situação","HIV é o vírus; aids é uma condição clínica associada à infecção avançada","Aids é um tipo de teste"],1,"O tratamento pode evitar a progressão da infecção."],["Avançado","Após tratamento de uma IST bacteriana, por que a prevenção continua necessária?",["Porque o tratamento sempre produz imunidade permanente","Porque todas as ISTs são causadas pelo mesmo agente","Porque pode ocorrer reinfecção após nova exposição"],2,"O tratamento de uma IST não garante proteção contra reinfecção."]].map(([level, question, options, correct, explanation]) => ({level: level as Level, question: question as string, options: options as string[], correct: correct as number, explanation: explanation as string, source: "https://www.gov.br/aids/pt-br"}));
function makeRound(level: Level) {
  return bank.filter(q=>q.level===level).map(q=>{
    const options=q.options.map((text,index)=>({text,index,order:Math.random()})).sort((a,b)=>a.order-b.order);
    return {...q, options:options.map(o=>o.text), correct:options.findIndex(o=>o.index===q.correct)};
  }).map(q=>({q,order:Math.random()})).sort((a,b)=>a.order-b.order).map(x=>x.q);
}
function Page() {
  const [level,setLevel]=useState<Level>("Básico");
  const [quizQuestions,setQuestions]=useState(()=>bank.filter(q=>q.level==="Básico"));
  function restart(next: Level) {
    setLevel(next);
    setQuestions(makeRound(next));
    setAnswers([]);
    setFinished(false);
  }
  const { preferences, update } = usePreferences();
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const score = Math.round(
    (100 * answers.filter((a, i) => a === quizQuestions[i]?.correct).length) / quizQuestions.length,
  );
  const count = quizQuestions.filter((_, i) => answers[i] !== undefined).length;
  return (
    <div className="page-container">
      <PageHeading
        eyebrow="ACADEMIA CONECTA"
        title="Quiz inteligente"
        description="Escolha seu nível e pratique situações de prevenção e cuidado."
      />
      <ConectaAssistant />
      <div className="mb-5 flex flex-wrap gap-2" aria-label="Nível de dificuldade">
        {(["Básico","Intermediário","Avançado"] as Level[]).map(l=><button key={l} aria-pressed={level===l} className={level===l?"rounded-xl bg-primary p-3 text-primary-foreground":"rounded-xl border p-3"} onClick={()=>restart(l)}>{l}</button>)}
      </div>
      <p className="mb-3 text-sm">Banco educativo de questões com ordem e alternativas embaralhadas nas novas tentativas. Não utiliza IA generativa.</p>
      <p aria-live="polite">
        {count} de {quizQuestions.length} respondidas
      </p>
      <progress className="my-4 w-full accent-primary" value={count} max={quizQuestions.length} />
      <div className="grid gap-5">
        {quizQuestions.map((q, i) => (
          <fieldset key={q.question} className="rounded-2xl border bg-card p-6">
            <legend className="font-bold">
              {i + 1}. {q.question}
            </legend>
            {q.options.map((o, j) => (
              <label key={o} className="my-2 flex cursor-pointer gap-3 rounded-xl border p-3">
                <input
                  type="radio"
                  name={"q" + i}
                  checked={answers[i] === j}
                  disabled={finished}
                  onChange={() =>
                    setAnswers((old) => {
                      const next = [...old];
                      next[i] = j;
                      return next;
                    })
                  }
                />
                {o}
              </label>
            ))}
            {finished && (
              <div className="mt-4">
                <strong>
                  {answers[i] === q.correct
                    ? "Resposta correta"
                    : "Resposta correta: " + q.options[q.correct]}
                </strong>
                <p>{q.explanation}</p>
                <OfficialLink href={q.source}>Referência</OfficialLink>
              </div>
            )}
          </fieldset>
        ))}
      </div>
      {finished ? (
        <div className="my-5 rounded-2xl border bg-card p-6">
          <p role="status" className="text-2xl font-bold">
            Pontuação: {score}%
          </p>
          <p className="my-2">{score>=80?"Bom desempenho. Experimente o próximo nível.":"Revise as explicações e tente novamente."}</p>
          <button
            className="my-3 rounded-xl border p-3"
            onClick={() => {
              restart(level);
            }}
          >
            Tentar novamente
          </button>
          <Link className="ml-4 text-link" to="/academia">
            Voltar à academia
          </Link>
        </div>
      ) : (
        <button
          className="my-5 rounded-xl bg-primary p-4 text-primary-foreground disabled:opacity-50"
          disabled={count !== quizQuestions.length}
          onClick={() => {
            setFinished(true);
            update({ quizBest: Math.max(preferences.quizBest, score) });
          }}
        >
          Concluir quiz
        </button>
      )}
    </div>
  );
}

function ConectaAssistant() {
  const [question,setQuestion]=useState("");
  const [reply,setReply]=useState("");
  const topics=[
    {label:"PrEP e PEP",keys:/prep|pep|exposi/,answer:"A PrEP é uma estratégia de prevenção do HIV antes da exposição. A PEP é uma medida de emergência: procure atendimento imediatamente após possível exposição, em até 72 horas."},
    {label:"Preservativo interno",keys:/camisinha|preservativo/,answer:"O preservativo interno é uma alternativa ao externo e ajuda a prevenir ISTs e gravidez. Não utilize os dois simultaneamente."},
    {label:"Testagem gratuita",keys:/test|sus|atendimento/,answer:"O SUS oferece testagem para HIV e outras ISTs. Consulte a Central de Atendimento e confirme os serviços disponíveis na unidade."},
    {label:"HIV e aids",keys:/hiv|aids|indetect/,answer:"HIV é o vírus; aids é uma condição clínica associada à infecção avançada. O tratamento protege a saúde. A supressão viral sustentada impede a transmissão sexual do HIV."}
  ];
  function respond(value:string) {
    const normalized=value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    setReply(topics.find(t=>t.keys.test(normalized))?.answer ?? "Não encontrei uma resposta específica na base educativa. Consulte a Central de Prevenção ou procure orientação de um profissional de saúde.");
    setQuestion("");
  }
  return <section className="my-6 rounded-2xl border bg-card p-5">
    <h2 className="text-xl font-bold">Conecta IA — assistente educativo</h2>
    <p className="my-2 text-sm">Versão demonstrativa: respostas predefinidas, sem IA generativa. Não informe dados pessoais ou informações clínicas. Não realiza diagnóstico.</p>
    <div className="my-3 flex flex-wrap gap-2">{topics.map(t=><button key={t.label} className="rounded-xl border p-2" onClick={()=>respond(t.label)}>{t.label}</button>)}</div>
    <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();if(question.trim())respond(question);}}>
      <input aria-label="Pergunta educativa" className="min-w-0 flex-1 rounded-xl border bg-background p-3" maxLength={200} value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Digite uma dúvida geral"/>
      <button className="rounded-xl bg-primary p-3 text-primary-foreground" disabled={!question.trim()}>Perguntar</button>
    </form>
    {reply && <div role="status" className="mt-4 rounded-xl border p-4"><p>{reply}</p><OfficialLink href="https://www.gov.br/aids/pt-br">Ministério da Saúde</OfficialLink></div>}
    <div className="mt-3 flex flex-wrap gap-4"><Link to="/prevencao" className="text-link">Central de prevenção</Link><Link to="/atendimento" className="text-link">Buscar atendimento</Link></div>
  </section>;
}
