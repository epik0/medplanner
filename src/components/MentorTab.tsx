import { useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Brain,
  Gauge,
  Loader2,
  PlusCircle,
  Send,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { BancaInfo, EstadoApp } from "../types";
import {
  calcularFilaPrioridade,
  calcularMetaVsCorte,
  calcularPacing,
  gerarRespostaMentorOffline,
  isTemaConcluido,
  normalizarTexto,
  parseNotaCortePontos,
} from "../utils/planner";

interface MentorTabProps {
  estado: EstadoApp;
  bancaSelecionadaId: string;
  onAutoCalibrar: () => string;
  onAbrirModalSessao: () => void;
  onIrParaCronograma: () => void;
}

interface AcaoTaticaDef {
  id: string;
  titulo: string;
  descricao: string;
  construirPrompt: (ctx: {
    bancaNome: string;
    gapCorte: number;
    metaDia: number;
    minPorQ: number;
    totalQ: number;
    topTema: string;
  }) => string;
}

const ACOES_TATICAS: AcaoTaticaDef[] = [
  {
    id: "Prescrição dos 7 Dias",
    titulo: "Prescrição dos 7 Dias",
    descricao: "Gere o foco exato da semana para estudar e revisar agora.",
    construirPrompt: ({ bancaNome, gapCorte, metaDia, topTema }) =>
      `Gere minha Prescrição dos 7 Dias focando na banca ${bancaNome} (gap atual de ${gapCorte} pts, meta de ${metaDia} questões/dia). Estruture segunda a domingo com os temas de maior scorePrioridade (começando por "${topTema}"), indicando quantas questões e revisões FSRS fazer em cada bloco e tratando temas com semHistorico: true como diagnóstico inicial.`,
  },
  {
    id: "Raio-X dos Pontos Fracos",
    titulo: "Raio-X dos Pontos Fracos",
    descricao: "Analise seus erros e vulnerabilidades por especialidade.",
    construirPrompt: ({ bancaNome, totalQ }) =>
      `Faça um Raio-X completo dos meus pontos fracos considerando minhas ${totalQ} questões registradas, minha taxonomia de erros (Falha Teórica, Pegadinha, Falta de Atenção, Excesso de Confiança, Lacuna, Tempo de Prova) e meu histórico por grande área visando ${bancaNome}. Entregue um plano de correção imediata no Caderno de Erros.`,
  },
  {
    id: "Tática da Minha Banca",
    titulo: "Tática da Minha Banca",
    descricao: "Dicas das pegadinhas e temas de ouro da sua banca.",
    construirPrompt: ({ bancaNome, gapCorte }) =>
      `Elabore uma Tática Cirúrgica para a banca ${bancaNome}, considerando meu gap atual de ${gapCorte} pts para a nota de corte. Detalhe perfil de cobrança, pegadinhas recorrentes nas 5 grandes áreas e os temas de maior retorno em pontos nas próximas 2 semanas.`,
  },
  {
    id: "Diagnóstico de Velocidade",
    titulo: "Diagnóstico de Velocidade",
    descricao: "Calcule se seu ritmo atual cobre o edital com folga.",
    construirPrompt: ({ minPorQ, metaDia }) =>
      `Calcule meu Diagnóstico de Velocidade real (ritmo atual ${minPorQ.toFixed(2)} min/questão vs meta ≤ 2,50 min/Q e meta diária de ${metaDia} questões). Diga se cubro os temas restantes do edital a tempo da prova e proponha ajustes práticos de cronometragem por bloco.`,
  },
];

const TAXONOMIA_CORES: { nome: string; cor: string }[] = [
  { nome: "Falha Teórica", cor: "#ef4444" },
  { nome: "Pegadinha", cor: "#f59e0b" },
  { nome: "Falta de Atenção", cor: "#3b82f6" },
  { nome: "Excesso de Confiança", cor: "#8b5cf6" },
  { nome: "Lacuna", cor: "#ec4899" },
  { nome: "Tempo de Prova", cor: "#06b6d4" },
];

const GRANDES_AREAS = [
  { id: "Clínica Médica", curto: "Clínica", cor: "bg-blue-600" },
  { id: "Cirurgia", curto: "Cirurgia", cor: "bg-emerald-600" },
  { id: "G.O", curto: "G.O.", cor: "bg-amber-500" },
  { id: "Pediatria", curto: "Pediatria", cor: "bg-indigo-600" },
  { id: "Preventiva", curto: "Preventiva", cor: "bg-teal-600" },
] as const;

const REGIOES_POR_BANCA: Record<string, string> = {
  "PSU-MG": "Minas Gerais",
  "FELUMA (Ciências Médicas-MG)": "Minas Gerais",
  "ENARE (EBSERH / Nacional)": "Nacional (SUS/MEC)",
  "REVALIDA INEP": "Nacional (INEP)",
  "ENARED / INEP": "Nacional (INEP)",
  "USP-SP (FMUSP)": "São Paulo",
  UNICAMP: "São Paulo (Campinas)",
  "SUS-SP": "São Paulo",
};

export function MentorTab({
  estado,
  bancaSelecionadaId,
  onAutoCalibrar,
  onAbrirModalSessao,
  onIrParaCronograma,
}: MentorTabProps) {
  const [pergunta, setPergunta] = useState("");
  const [modelo, setModelo] = useState("gemini-3.5-flash-lite");
  const [especialidadeBancas, setEspecialidadeBancas] = useState(
    "Geral (Acesso Direto)"
  );
  const [resposta, setResposta] = useState(
    'Clique em qualquer Ação Tática Rápida, em "Gerar foco da semana com Gemini" ou em "Consultar IA" de uma banca abaixo para enviar automaticamente o prompt com sua telemetria real.'
  );
  const [ultimoPromptEnviado, setUltimoPromptEnviado] = useState<string | null>(
    null
  );
  const [origemInfo, setOrigemInfo] = useState<string | null>(null);
  const [avisoDiscreto, setAvisoDiscreto] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  const saidaRef = useRef<HTMLDivElement | null>(null);

  const metricas = useMemo(() => {
    const p = calcularPacing(estado.sessoes);
    const totalTemas = estado.temas.length;
    const temasConcluidos = estado.temas.filter(isTemaConcluido).length;
    const temasRestantes = Math.max(0, totalTemas - temasConcluidos);
    const coberturaPct = totalTemas > 0 ? (temasConcluidos / totalTemas) * 100 : 0;

    const metaCfg = estado.metaConfig || {
      bancaAlvoId: bancaSelecionadaId || "PSU-MG",
      desempenhoAtualPontos: null,
      margemSeguranca: 4,
      semanasRestantes: 16,
      questoesBaseSemana: 160,
    };

    const bancaObj =
      estado.bancas.find(
        (b) => b.id === (metaCfg.bancaAlvoId || bancaSelecionadaId)
      ) || estado.bancas[0];

    let desempenhoAuto = p.totalQ > 0 ? Number(p.pctAcerto.toFixed(1)) : 0;
    if (estado.simulados.length > 0) {
      const ult = estado.simulados[estado.simulados.length - 1];
      if (ult.questoes > 0) {
        desempenhoAuto = Number(((ult.acertos / ult.questoes) * 100).toFixed(1));
      }
    }

    const horasTotaisSemana = Object.values(estado.horasSemana || {}).reduce(
      (s, v) => s + Number(v || 0),
      0
    );
    const diasAtivos = Math.max(
      1,
      Object.values(estado.horasSemana || {}).filter((h) => Number(h || 0) > 0)
        .length
    );

    const metaRes = calcularMetaVsCorte({
      bancaAlvo: bancaObj?.nome || metaCfg.bancaAlvoId,
      desempenhoAtualPontos:
        metaCfg.desempenhoAtualPontos != null
          ? Number(metaCfg.desempenhoAtualPontos)
          : desempenhoAuto > 0
            ? desempenhoAuto
            : 60,
      notaCortePontos: parseNotaCortePontos(bancaObj?.corte),
      margemSeguranca: metaCfg.margemSeguranca,
      semanasRestantes: metaCfg.semanasRestantes,
      questoesBaseSemana: metaCfg.questoesBaseSemana,
      diasAtivosSemana: diasAtivos,
    });

    const pendentes = estado.temas.filter((t) => !isTemaConcluido(t));
    const filaPrioridade = calcularFilaPrioridade(
      pendentes,
      estado.bancas,
      estado.pesosBancas || {}
    );

    const totalHorasEstudadas =
      (p.totalMin +
        estado.simulados.reduce((s, x) => s + Number(x.minutos || 0), 0)) /
      60;
    const tempoMedioTema =
      estado.sessoes.length > 0 ? p.totalMin / estado.sessoes.length : 0;

    // Revisões FSRS pendentes/atrasadas
    const hojeMs = new Date().setHours(0, 0, 0, 0);
    let revHoje = 0;
    let revAtrasadas = 0;
    estado.temas.forEach((t) => {
      if (!t.proxRev) return;
      const partes = String(t.proxRev).split("/");
      if (partes.length === 3) {
        const dt = new Date(
          Number(partes[2]),
          Number(partes[1]) - 1,
          Number(partes[0])
        ).getTime();
        if (dt < hojeMs) revAtrasadas += 1;
        else if (dt === hojeMs) revHoje += 1;
      }
    });

    // Taxonomia de erros
    const contagemErros: Record<string, number> = {};
    TAXONOMIA_CORES.forEach((c) => {
      contagemErros[c.nome] = 0;
    });
    estado.sessoes.forEach((s) => {
      if (s.erro && s.erro in contagemErros) contagemErros[s.erro] += 1;
      (s.questoesErradas || []).forEach((qe) => {
        const match = TAXONOMIA_CORES.find((c) =>
          normalizarTexto(qe.motivo).includes(normalizarTexto(c.nome))
        );
        if (match) contagemErros[match.nome] += 1;
      });
    });
    const totalErrosTaxonomia = Object.values(contagemErros).reduce(
      (a, b) => a + b,
      0
    );

    // Status de domínio dos temas
    let dominados = 0;
    let consolidados = 0;
    let revisar = 0;
    let naoEstudados = 0;
    estado.temas.forEach((t) => {
      const q = Number(t.questoes || 0);
      const a = Number(t.acertos || 0);
      if (!isTemaConcluido(t) && q === 0) {
        naoEstudados += 1;
      } else if (q > 0) {
        const pct = (a / q) * 100;
        if (pct >= 80) dominados += 1;
        else if (pct >= 65) consolidados += 1;
        else revisar += 1;
      } else {
        consolidados += 1;
      }
    });

    // Métricas por Grande Área
    const porArea = GRANDES_AREAS.map((ar) => {
      const lista = estado.temas.filter(
        (t) => normalizarTexto(t.area) === normalizarTexto(ar.id)
      );
      const estudados = lista.filter(isTemaConcluido).length;
      const qTotal = lista.reduce((s, t) => s + Number(t.questoes || 0), 0);
      const acTotal = lista.reduce((s, t) => s + Number(t.acertos || 0), 0);
      const errosArea = Math.max(0, qTotal - acTotal);
      const taxa = qTotal > 0 ? (acTotal / qTotal) * 100 : 0;
      const progresso = lista.length > 0 ? (estudados / lista.length) * 100 : 0;
      const diag =
        qTotal === 0
          ? "Sem dados"
          : taxa >= 80
            ? "Competitivo (≥80%)"
            : taxa >= 65
              ? "Em evolução"
              : "Alerta (<65%)";
      return {
        ...ar,
        totalTemas: lista.length,
        estudados,
        progresso,
        qTotal,
        acTotal,
        errosArea,
        taxa,
        diag,
      };
    });

    // Capacidade real semanal & fim projetado
    const sessoesPorSem =
      estado.sessoes.length > 0
        ? Math.max(1, Math.round(horasTotaisSemana / Math.max(0.5, tempoMedioTema / 60 || 1)))
        : 0;
    const semanasEstimadas =
      sessoesPorSem > 0
        ? Math.ceil(temasRestantes / sessoesPorSem)
        : metaCfg.semanasRestantes;
    const diasProjetados = semanasEstimadas * 7;

    // Probabilidade de aprovação & curva
    const notaAtualReal =
      desempenhoAuto > 0 ? desempenhoAuto : metaRes.desempenhoAtualPontos;
    const temHistoricoNotas = p.totalQ > 0 || estado.simulados.length > 0;
    const probAprovacao = temHistoricoNotas
      ? Math.max(
          5,
          Math.min(
            98,
            Math.round(50 + (notaAtualReal - metaRes.notaCortePontos) * 3.2)
          )
        )
      : null;
    const notaProjetadaProva = temHistoricoNotas
      ? Number(
          Math.min(
            96,
            Math.max(notaAtualReal, metaRes.notaCortePontos + 2)
          ).toFixed(1)
        )
      : null;

    return {
      p,
      bancaObj,
      metaCfg,
      metaRes,
      filaPrioridade,
      totalTemas,
      temasConcluidos,
      temasRestantes,
      coberturaPct,
      totalHorasEstudadas,
      tempoMedioTema,
      horasTotaisSemana,
      revHoje,
      revAtrasadas,
      contagemErros,
      totalErrosTaxonomia,
      dominados,
      consolidados,
      revisar,
      naoEstudados,
      porArea,
      sessoesPorSem,
      diasProjetados,
      desempenhoAuto,
      temHistoricoNotas,
      probAprovacao,
      notaProjetadaProva,
    };
  }, [estado, bancaSelecionadaId]);

  async function enviarParaMentor(
    acao: string,
    promptAutomatico: string,
    perguntaTexto = "",
    bancaFoco?: BancaInfo
  ) {
    let estadoAtual = estado;
    if (acao === "Auto-Calibrar Cronograma") {
      const novoLog = onAutoCalibrar();
      estadoAtual = { ...estado, ultimoRebalanceamento: novoLog };
    }

    const recorteTop12 = metricas.filaPrioridade.slice(0, 12).map((t) => ({
      tema: t.tema,
      bloco: t.bloco,
      scorePrioridade: t.scorePrioridade,
      taxaAcertoNorm: t.taxaAcerto,
      semHistorico: t.semHistorico,
    }));

    const resumoMeta = {
      bancaAlvo: bancaFoco?.nome || metricas.metaRes.bancaAlvo,
      notaCorteBanca: bancaFoco
        ? parseNotaCortePontos(bancaFoco.corte)
        : metricas.metaRes.notaCortePontos,
      gapCorte: bancaFoco
        ? Number(
            (
              parseNotaCortePontos(bancaFoco.corte) -
              metricas.metaRes.desempenhoAtualPontos
            ).toFixed(1)
          )
        : metricas.metaRes.gapCorte,
      gapMeta: metricas.metaRes.gapMeta,
      metaQuestoesDia: metricas.metaRes.metaQuestoesDia,
      metaQuestoesSemana: metricas.metaRes.metaQuestoesSemana,
    };

    setCarregando(true);
    setOrigemInfo(null);
    setAvisoDiscreto(null);
    setUltimoPromptEnviado(promptAutomatico || perguntaTexto || acao);

    saidaRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          acao,
          pergunta: perguntaTexto,
          promptAutomatico,
          modelo,
          contexto: {
            filaPrioridade: recorteTop12,
            resumoMeta,
            especialidade: especialidadeBancas,
            ritmoMinPorQ: Number(metricas.p.minPorQ.toFixed(2)),
            totalQuestoes: metricas.p.totalQ,
            totalSessoes: estadoAtual.sessoes.length,
            taxonomiaErros: metricas.contagemErros,
          },
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        text?: string;
        error?: string;
        model?: string;
      };

      if (res.ok && data.text) {
        setResposta(data.text);
        setOrigemInfo(`Gemini API (${data.model || modelo})`);
        setCarregando(false);
        return;
      }

      setAvisoDiscreto(
        data.error ||
          `IA indisponível (HTTP ${res.status}). Exibindo diagnóstico local offline.`
      );
    } catch {
      setAvisoDiscreto(
        "Sem conexão com o servidor de IA. O planner segue 100% funcional offline."
      );
    }

    const textoOffline = gerarRespostaMentorOffline(
      acao === "Gerar foco da semana com Gemini" ? "Prescrição dos 7 Dias" : acao,
      perguntaTexto || promptAutomatico,
      estadoAtual,
      bancaFoco?.id || bancaSelecionadaId
    );
    setResposta(textoOffline);
    setOrigemInfo("Modo Offline Local ativo");
    setCarregando(false);
  }

  function handleAcaoRapida(def: AcaoTaticaDef) {
    const promptAuto = def.construirPrompt({
      bancaNome: metricas.metaRes.bancaAlvo,
      gapCorte: metricas.metaRes.gapCorte,
      metaDia: metricas.metaRes.metaQuestoesDia,
      minPorQ: metricas.p.minPorQ,
      totalQ: metricas.p.totalQ,
      topTema: metricas.filaPrioridade[0]?.tema || "Revisão Geral",
    });
    void enviarParaMentor(def.id, promptAuto);
  }

  function handleConsultarBanca(b: BancaInfo) {
    const corteNum = parseNotaCortePontos(b.corte);
    const gapBanca = Number(
      (corteNum - metricas.metaRes.desempenhoAtualPontos).toFixed(1)
    );
    const promptBanca = `Consultoria tática específica para a banca ${b.nome} (${especialidadeBancas}). Nota de corte: ${b.corte}; meu gap atual: ${gapBanca} pts. Perfil da prova: ${b.perfil}. Temas de ouro: ${(b.topTemas || []).join(", ")}. Monte um plano de ataque para esta banca nos próximos 7 dias.`;
    void enviarParaMentor(`Tática da Banca ${b.id}`, promptBanca, "", b);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const texto = pergunta.trim();
    if (!texto) return;
    void enviarParaMentor("Consultar IA (Perguntar)", texto, texto);
  }

  const topTemaObj = metricas.filaPrioridade[0];
  const blocoAtualNome = topTemaObj?.bloco || "Bloco 01";

  // Donut Taxonomia SVG
  const totalTax = metricas.totalErrosTaxonomia;
  let offsetTax = 0;
  const donutTaxSlices = TAXONOMIA_CORES.map((cat) => {
    const qtd = metricas.contagemErros[cat.nome] || 0;
    const pct = totalTax > 0 ? (qtd / totalTax) * 100 : 0;
    const slice = { ...cat, qtd, pct, offset: offsetTax };
    offsetTax += pct;
    return slice;
  });

  // Donut Domínio Temas SVG
  const totalT = Math.max(1, metricas.totalTemas);
  const dominioSeries = [
    { nome: "Dominados (≥80%)", qtd: metricas.dominados, cor: "#10b981" },
    { nome: "Consolidados (65-80%)", qtd: metricas.consolidados, cor: "#06b6d4" },
    { nome: "Revisar (<65%)", qtd: metricas.revisar, cor: "#f59e0b" },
    { nome: "Não Estudados", qtd: metricas.naoEstudados, cor: "#94a3b8" },
  ];
  let offsetDom = 0;
  const donutDomSlices = dominioSeries.map((s) => {
    const pct = (s.qtd / totalT) * 100;
    const slice = { ...s, pct, offset: offsetDom };
    offsetDom += pct;
    return slice;
  });

  // Dados da curva de projeção temporal
  const pontosEixoX = ["Início", "Sem 4", "Sem 8", "Sem 12", "Sem 16", "Prova"];
  const corteRef = metricas.metaRes.notaCortePontos || 70;
  const baseInicio = metricas.temHistoricoNotas
    ? metricas.metaRes.desempenhoAtualPontos
    : Math.max(45, corteRef - 18);
  const projecaoPontos = pontosEixoX.map((_, idx) => {
    const frac = idx / (pontosEixoX.length - 1);
    const val = Math.min(92, baseInicio + (metricas.metaRes.notaMetaPontos - baseInicio) * frac);
    return Number(val.toFixed(1));
  });

  return (
    <div className="space-y-6">
      {/* 1. MENTORIA MÉDICA & GABINETE DO PRECEPTOR */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 shrink-0">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Mentoria Médica &amp; Diagnóstico Tático de Aprovação
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Motor de auto-ajuste de ritmo, telemetria de velocidade de estudo e insights pedagógicos de alta performance.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={carregando}
            onClick={() =>
              void enviarParaMentor(
                "Auto-Calibrar Cronograma",
                "Recalibre meu cronograma com base no meu ritmo real e sugira realocações imediatas dos temas pendentes prioritários."
              )
            }
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Zap className="w-4 h-4" />
            <span>Auto-Calibrar Cronograma ao Meu Ritmo Real</span>
          </button>
        </div>

        {/* Sub-bloco: Diagnóstico Tático • Gabinete do Preceptor */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Diagnóstico Tático • Gabinete do Preceptor
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Controle sua meta diária de treino, tempo para finalizar os temas e conselhos diretos do Preceptor Titular.
              </p>
            </div>
            <button
              type="button"
              disabled={carregando}
              onClick={() =>
                void enviarParaMentor(
                  "Gerar foco da semana com Gemini",
                  `Gere meu foco semanal personalizado priorizando os top temas da fila dinâmica e calibrando minha meta de ${metricas.metaRes.metaQuestoesDia} questões/dia para ${metricas.metaRes.bancaAlvo}.`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gerar foco da semana com Gemini</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-700 mb-1.5">
                <Gauge className="w-4 h-4" />
                <span>Análise de Ritmo</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {metricas.p.totalQ === 0
                  ? `Pacing inicial = 0.00 min/Q com 0 questões registradas. Meta alvo: ${metricas.metaRes.metaQuestoesDia} questões/dia (${metricas.metaRes.metaQuestoesSemana} q/sem) mantendo ritmo ≤ 2,50 min/Q.`
                  : `Ritmo atual de ${metricas.p.minPorQ.toFixed(2)} min/Q em ${metricas.p.totalQ} questões (${metricas.p.pctAcerto.toFixed(1)}% de acerto). ${metricas.p.dentroMeta ? "Dentro da meta de prova." : "Acima de 2,50 min/Q — reduza releitura de enunciados."}`}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-rose-700 mb-1.5">
                <Target className="w-4 h-4" />
                <span>Ataque Imediato</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {topTemaObj
                  ? `Foco prioritário em "${topTemaObj.tema}" (${topTemaObj.bloco} • Score ${topTemaObj.scorePrioridade.toFixed(1)}). Ataque primeiro as questões de ${metricas.metaRes.bancaAlvo} antes de abrir blocos secundários.`
                  : "Todos os temas mapeados estão concluídos. Direcione a carga semanal para simulados cronometrados."}
              </p>
            </div>
          </div>

          <div className="mt-3.5 bg-white border border-slate-200 rounded-lg p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-700 mb-1">
              <AlertTriangle className="w-4 h-4" />
              <span>Dívida de Revisão</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700">
              Fila de Revisões FSRS:{" "}
              <strong>
                {metricas.revHoje} hoje e {metricas.revAtrasadas} atrasada(s)
              </strong>
              . Efetive o ciclo de repetição espaçada antes de avançar para teoria nova para evitar acúmulo de platô.
            </p>
          </div>
        </div>
      </section>

      {/* 2. MENTOR IA & PRECEPTOR DE R1 (AÇÕES TÁTICAS + PERGUNTA) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Mentor IA &amp; Preceptor de R1
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Cada opção abaixo envia automaticamente um prompt contextualizado com seu top 12 de prioridade dinâmica e gap de corte.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <label
              htmlFor="select-modelo-ia"
              className="text-xs font-medium text-slate-600"
            >
              Modelo:
            </label>
            <select
              id="select-modelo-ia"
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
              className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              <option value="gemini-3.5-flash-lite">
                gemini-3.5-flash-lite (Padrão)
              </option>
              <option value="gemini-4-hydrogen">gemini-4-hydrogen</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Ações Táticas Rápidas com IA (Prompt Automático)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ACOES_TATICAS.map((acao) => (
              <button
                key={acao.id}
                type="button"
                disabled={carregando}
                onClick={() => handleAcaoRapida(acao)}
                className="text-left p-3.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50/70 hover:border-blue-300 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <div className="text-xs sm:text-sm font-bold text-slate-900">
                  {acao.titulo}
                </div>
                <div className="text-xs text-slate-600 mt-1 leading-snug">
                  {acao.descricao}
                </div>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="input-pergunta-ia"
              type="text"
              value={pergunta}
              onChange={(e) => setPergunta(e.target.value)}
              placeholder="Pergunte ao Mentor IA (ex: 'Como estudar distúrbios ácido-base para a USP?' ou 'Analise minhas estatísticas')..."
              className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
            <button
              type="submit"
              disabled={carregando}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {carregando ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>Perguntar</span>
            </button>
          </div>
        </form>

        {avisoDiscreto && (
          <div className="mt-3 px-3.5 py-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg">
            {avisoDiscreto}
          </div>
        )}

        <div ref={saidaRef} className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-medium text-slate-500">
              Saída do Preceptor{" "}
              {ultimoPromptEnviado ? `· Ação: ${ultimoPromptEnviado.slice(0, 72)}${ultimoPromptEnviado.length > 72 ? "..." : ""}` : ""}
            </span>
            {origemInfo && (
              <span className="text-xs font-medium text-slate-600">
                {origemInfo}
              </span>
            )}
          </div>
          <pre className="bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed p-4 rounded-lg overflow-auto max-h-[360px] whitespace-pre-wrap">
            {resposta}
          </pre>
        </div>
      </section>

      {/* 3. TELEMETRIA REAL: VELOCIDADE & CAPACIDADE DE ESTUDO */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-blue-700" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Telemetria Real: Velocidade &amp; Capacidade de Estudo
              </h2>
              <p className="text-xs text-slate-500">
                Métricas calculadas a partir dos seus registros reais de tempo e questões resolvidas.
              </p>
            </div>
          </div>
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-lg border whitespace-nowrap ${
              metricas.p.dentroMeta
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-amber-50 text-amber-800 border-amber-200"
            }`}
          >
            {metricas.p.dentroMeta
              ? "Ritmo & Prazo Sob Controle"
              : "Ritmo Acima da Meta"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-4">
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs text-slate-500 font-medium">
              Tempo Médio / Tema
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
              {metricas.tempoMedioTema > 0
                ? `${Math.round(metricas.tempoMedioTema)} min`
                : "0 min"}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {estado.sessoes.length > 0
                ? `${estado.sessoes.length} sessão(ões) registrada(s)`
                : "Aguardando 1º estudo"}
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs text-slate-500 font-medium">
              Ritmo / Questão
            </div>
            <div className="text-2xl font-bold text-blue-700 tabular-nums mt-1">
              {metricas.p.minPorQ.toFixed(2)} min/Q
            </div>
            <div className="text-xs text-slate-500 mt-1">Meta: ≤ 2,50 min</div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs text-slate-500 font-medium">
              Capacidade Real
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
              {metricas.sessoesPorSem > 0
                ? `${metricas.sessoesPorSem} temas/sem`
                : `${metricas.horasTotaisSemana.toFixed(1)}h/sem`}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {metricas.sessoesPorSem > 0
                ? `${metricas.metaRes.metaQuestoesDia} q/dia calibradas`
                : "Calculando ritmo"}
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs text-slate-500 font-medium">
              Fim Projetado Teoria
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
              ~{metricas.diasProjetados} dias
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {metricas.temasRestantes} temas restantes
            </div>
          </div>
        </div>

        <div className="mt-4 px-4 py-3 rounded-lg bg-blue-50 border border-blue-200 text-xs sm:text-sm text-blue-900">
          <strong>Diagnóstico de Prazos:</strong> Restam{" "}
          <strong>{metricas.temasRestantes} temas</strong> no edital.{" "}
          {estado.sessoes.length === 0
            ? "Registre suas primeiras sessões na Trilha ou no Pomodoro para a IA recalibrar automaticamente sua velocidade real de conclusão!"
            : `No ritmo atual (${metricas.metaRes.metaQuestoesSemana} questões/semana), você projeta encerrar o ciclo em ~${Math.ceil(metricas.diasProjetados / 7)} semanas.`}
        </div>
      </section>

      {/* 4. INSIGHTS PERSONALIZADOS & TÁTICAS DE ALTA PERFORMANCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-emerald-700" />
            <h3 className="text-base font-bold text-slate-900">
              Insights Personalizados do Seu Desempenho
            </h3>
          </div>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <div className="text-sm font-bold text-emerald-900">
                Pronto para a Decolagem no {blocoAtualNome}
              </div>
              <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                Priorize o próximo tema de maior retorno:{" "}
                <strong>{topTemaObj?.tema || "Temas Diamante"}</strong> (Score{" "}
                {topTemaObj ? topTemaObj.scorePrioridade.toFixed(1) : "—"}) para
                construir base sólida desde o início.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-sm font-bold text-slate-900">
                Calibragem de Volume Semanal
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Com foco em <strong>{metricas.metaRes.bancaAlvo}</strong>, o
                volume ajustado é de{" "}
                <strong>{metricas.metaRes.metaQuestoesSemana} questões/semana</strong>{" "}
                ({metricas.metaRes.metaQuestoesDia} q/dia · fator{" "}
                {metricas.metaRes.multiplicador.toFixed(2)}x).
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-amber-600" />
            <h3 className="text-base font-bold text-slate-900">
              Táticas de Alta Performance para Provas de R1
            </h3>
          </div>
          <div className="space-y-3">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-sm font-bold text-slate-900">
                1. Leitura Reversa de Casos Clínicos Longos
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Leia primeiro o comando final da questão e as alternativas. Ao
                ir à história clínica, filtre apenas os achados decisivos.
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-sm font-bold text-slate-900">
                2. Técnica do Descarte Ativo (80% de Chance)
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Em dúvidas, elimine primeiro os dois distratores extremos antes
                de escolher a conduta mais segura e prevalente.
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-sm font-bold text-slate-900">
                3. Efeito da Hipercorreção no Caderno de Erros
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Ao errar questão que tinha certeza, anote o gabarito e o
                distrator no Caderno de Erros: a retenção no próximo ciclo
                multiplica.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* 5. EVOLUÇÃO TEMPORAL • CURVA DE PROJEÇÃO & PROBABILIDADE DE APROVAÇÃO */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
              Evolução Temporal
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Curva de Projeção &amp; Probabilidade de Aprovação
            </h2>
            <p className="text-xs text-slate-500">
              Sua trajetória histórica comparada com a Linha de Corte ({corteRef.toFixed(0)}%) e a meta com margem de segurança ({metricas.metaRes.notaMetaPontos.toFixed(0)}%).
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div>
              <div className="text-[11px] font-semibold uppercase text-slate-500">
                Probabilidade de Aprovação
              </div>
              <div className="text-xl font-bold text-emerald-700 tabular-nums">
                {metricas.probAprovacao !== null ? `${metricas.probAprovacao}%` : "--%"}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase text-slate-500">
                Nota Projetada na Prova
              </div>
              <div className="text-xl font-bold text-blue-700 tabular-nums">
                {metricas.notaProjetadaProva !== null
                  ? `${metricas.notaProjetadaProva}%`
                  : "--%"}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <svg
            viewBox="0 0 700 220"
            className="w-full h-52 overflow-visible"
            role="img"
            aria-label="Curva de projeção de aprovação"
          >
            {[0, 25, 50, 75, 100].map((val) => {
              const y = 190 - (val / 100) * 165;
              return (
                <g key={val}>
                  <line
                    x1="44"
                    y1={y}
                    x2="680"
                    y2={y}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                  <text
                    x="36"
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {val}%
                  </text>
                </g>
              );
            })}

            {/* Linha de corte */}
            <line
              x1="44"
              y1={190 - (corteRef / 100) * 165}
              x2="680"
              y2={190 - (corteRef / 100) * 165}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {/* Linha de projeção FSRS */}
            <polyline
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.5"
              strokeDasharray="5 4"
              points={projecaoPontos
                .map((v, i) => {
                  const x = 60 + (i / (pontosEixoX.length - 1)) * 600;
                  const y = 190 - (v / 100) * 165;
                  return `${x},${y}`;
                })
                .join(" ")}
            />

            {/* Desempenho real (ponto inicial + simulados se houver) */}
            {metricas.temHistoricoNotas && (
              <circle
                cx={60}
                cy={190 - (metricas.metaRes.desempenhoAtualPontos / 100) * 165}
                r="5"
                fill="#059669"
              />
            )}

            {pontosEixoX.map((lbl, i) => {
              const x = 60 + (i / (pontosEixoX.length - 1)) * 600;
              return (
                <text
                  key={lbl}
                  x={x}
                  y="212"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748b"
                >
                  {lbl}
                </text>
              );
            })}
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                Desempenho Real
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-600" />
                Projeção FSRS até a Prova
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                Linha de Corte ({corteRef.toFixed(0)}%)
              </span>
            </div>
            <span>
              Meta Alvo: {metricas.metaRes.notaMetaPontos.toFixed(1)}% · Banca:{" "}
              {metricas.metaRes.bancaAlvo}
            </span>
          </div>
        </div>
      </section>

      {/* 6. BANCAS MÉDICAS • PROJEÇÃO DE DESEMPENHO NAS GRANDES BANCAS */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
              Bancas Médicas
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Projeção de Desempenho nas Grandes Bancas
            </h2>
            <p className="text-xs text-slate-500">
              Comparação em tempo real entre seu aproveitamento global e as notas de corte oficiais — clique em “Consultar IA” para prompt automático da banca.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={especialidadeBancas}
              onChange={(e) => setEspecialidadeBancas(e.target.value)}
              aria-label="Selecionar especialidade alvo"
              className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg"
            >
              <option value="Geral (Acesso Direto)">Geral (Acesso Direto)</option>
              <option value="Clínica Médica">Clínica Médica</option>
              <option value="Cirurgia Geral">Cirurgia Geral</option>
              <option value="Pediatria">Pediatria</option>
              <option value="Ginecologia e Obstetrícia">Ginecologia e Obstetrícia</option>
            </select>
            <button
              type="button"
              onClick={onIrParaCronograma}
              className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg cursor-pointer"
            >
              Minhas Bancas-Alvo
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          {estado.bancas.slice(0, 6).map((b) => {
            const corteVal = parseNotaCortePontos(b.corte);
            const suaNota = metricas.temHistoricoNotas
              ? metricas.metaRes.desempenhoAtualPontos
              : null;
            const gap =
              suaNota !== null ? Number((corteVal - suaNota).toFixed(1)) : null;

            return (
              <div
                key={b.id}
                className="border border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {b.nome}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {b.questoesAnalisadas || 150} questões mapeadas
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-semibold rounded border whitespace-nowrap ${
                        gap === null
                          ? "bg-white text-slate-600 border-slate-200"
                          : gap <= 0
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      {gap === null
                        ? "Aguardando Estudos"
                        : gap <= 0
                          ? "Acima do Corte"
                          : `Faltam ${gap} pts`}
                    </span>
                  </div>

                  <div className="mt-2.5 text-xs text-slate-600">
                    Especialidade:{" "}
                    <strong className="text-slate-900">{especialidadeBancas}</strong>
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-2">
                      <div className="text-[11px] text-slate-500">Sua Nota</div>
                      <div className="text-sm font-bold text-slate-900 tabular-nums">
                        {suaNota !== null ? `${suaNota.toFixed(1)}%` : "--%"}
                      </div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-2">
                      <div className="text-[11px] text-slate-500">Corte</div>
                      <div className="text-sm font-bold text-blue-700 tabular-nums">
                        {b.corte}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 mt-2.5 line-clamp-2">
                    {b.perfil}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    disabled={carregando}
                    onClick={() => handleConsultarBanca(b)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 rounded-lg cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Consultar IA</span>
                  </button>
                  <span className="text-[11px] text-slate-500">
                    Região: {REGIOES_POR_BANCA[b.id] || "Nacional"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. TAXONOMIA MÉDICA DE ERROS & PROTOCOLO DE FURO DO PLATÔ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-bold text-slate-900">
            Diagnóstico do Motivo dos Erros (Taxonomia Médica)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">
            Identifique onde você perde mais pontos: falha teórica, distratores ou falta de atenção.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <svg viewBox="0 0 120 120" className="w-36 h-36 shrink-0">
              <circle
                cx="60"
                cy="60"
                r="44"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="16"
              />
              {totalTax > 0 &&
                donutTaxSlices.map((s) =>
                  s.pct > 0 ? (
                    <circle
                      key={s.nome}
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke={s.cor}
                      strokeWidth="16"
                      strokeDasharray={`${(s.pct / 100) * 276.46} 276.46`}
                      strokeDashoffset={-((s.offset / 100) * 276.46)}
                      transform="rotate(-90 60 60)"
                    />
                  ) : null
                )}
              <text
                x="60"
                y="57"
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill="#0f172a"
              >
                {totalTax}
              </text>
              <text
                x="60"
                y="71"
                textAnchor="middle"
                fontSize="9"
                fill="#64748b"
              >
                erros
              </text>
            </svg>

            <div className="w-full space-y-2 text-xs">
              {donutTaxSlices.map((s) => (
                <div
                  key={s.nome}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="inline-flex items-center gap-2 text-slate-700">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: s.cor }}
                    />
                    {s.nome}
                  </span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {s.qtd} ({totalTax > 0 ? s.pct.toFixed(0) : 0}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-bold text-slate-900">
            Protocolo de Furo do Platô (Como passar dos 80%)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">
            Ações estruturadas conforme sua fase atual de preparação para residência.
          </p>

          <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
            <div className="text-sm font-bold text-amber-900">
              {metricas.p.pctAcerto >= 80 && metricas.p.totalQ > 0
                ? "Fase de Manutenção & Alta Performance (≥80%)"
                : metricas.p.totalQ > 100
                  ? "Fase de Quebra de Platô (65%–79%)"
                  : "Fase de Consolidação da Base Teórica"}
            </div>
            <p className="text-xs text-amber-800 mt-1.5 leading-relaxed">
              Siga o cronograma de blocos da fila dinâmica priorizando todos os
              temas <strong>1º Diamante</strong> antes de partir para questões
              de aprofundamento marginal.
            </p>
          </div>

          <ul className="mt-4 space-y-2 text-xs text-slate-700">
            <li>
              • Regra 80/20: bloqueie teoria nova se houver mais de 3 revisões FSRS
              vencidas na fila.
            </li>
            <li>
              • Releia o Caderno de Erros antes de cada bateria de QBank da mesma
              especialidade.
            </li>
            <li>
              • Calibre seu ritmo para ≤ 2,50 min/questão em simulados completos.
            </li>
          </ul>
        </section>
      </div>

      {/* 8. PAINEL DE ALTA PERFORMANCE • DASHBOARD ESTRATÉGICO & MÉTRICAS GLOBAIS */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Painel de Alta Performance
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Dashboard Estratégico &amp; Métricas Globais
            </h2>
            <p className="text-xs text-slate-500">
              Acompanhamento global de questões resolvidas, taxa de acertos, horas líquidas e domínio por especialidade médica.
            </p>
          </div>
          <button
            type="button"
            onClick={onAbrirModalSessao}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Lançar Questões</span>
          </button>
        </div>

        {/* 6 KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
          <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
            <div className="text-[11px] text-slate-500 font-medium">
              Taxa de Acerto Global
            </div>
            <div className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {metricas.p.pctAcerto.toFixed(0)}%
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Meta R1: ≥ 80%</div>
          </div>

          <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
            <div className="text-[11px] text-slate-500 font-medium">
              Total de Questões
            </div>
            <div className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {metricas.p.totalQ}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Questões resolvidas
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
            <div className="text-[11px] text-slate-500 font-medium">
              Acertos vs Erros
            </div>
            <div className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              <span className="text-emerald-700">{metricas.p.totalAcertos}✓</span>{" "}
              /{" "}
              <span className="text-rose-600">
                {Math.max(0, metricas.p.totalQ - metricas.p.totalAcertos)}✗
              </span>
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Saldo líquido</div>
          </div>

          <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
            <div className="text-[11px] text-slate-500 font-medium">
              Horas Estudadas
            </div>
            <div className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {metricas.totalHorasEstudadas.toFixed(1)}h
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Líquidas + Simulados
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
            <div className="text-[11px] text-slate-500 font-medium">
              Simulados Realizados
            </div>
            <div className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {estado.simulados.length} provas
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Histórico completo
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
            <div className="text-[11px] text-slate-500 font-medium">
              Cobertura do Edital
            </div>
            <div className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {metricas.coberturaPct.toFixed(0)}%
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {metricas.temasConcluidos} de {metricas.totalTemas} temas
            </div>
          </div>
        </div>

        {/* 2 Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
          <div className="border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Taxa de Acerto Real por Grande Área
                </h4>
                <p className="text-xs text-slate-500">
                  Desempenho consolidado de todas as questões respondidas.
                </p>
              </div>
              <span className="px-2 py-0.5 text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded">
                Meta: 80%
              </span>
            </div>
            <div className="space-y-3 mt-4">
              {metricas.porArea.map((a) => (
                <div key={a.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-700">{a.curto}</span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {a.taxa.toFixed(0)}% ({a.acTotal}/{a.qTotal})
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${a.cor} rounded-full`}
                      style={{ width: `${Math.min(100, a.taxa)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Status de Domínio dos {metricas.totalTemas} Temas
                </h4>
                <p className="text-xs text-slate-500">
                  Classificação FSRS por retenção e acertos.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-600">
                {metricas.totalTemas} Temas
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 mt-3">
              <svg viewBox="0 0 120 120" className="w-32 h-32 shrink-0">
                <circle
                  cx="60"
                  cy="60"
                  r="44"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="16"
                />
                {donutDomSlices.map((s) =>
                  s.pct > 0 ? (
                    <circle
                      key={s.nome}
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke={s.cor}
                      strokeWidth="16"
                      strokeDasharray={`${(s.pct / 100) * 276.46} 276.46`}
                      strokeDashoffset={-((s.offset / 100) * 276.46)}
                      transform="rotate(-90 60 60)"
                    />
                  ) : null
                )}
              </svg>

              <div className="w-full space-y-2 text-xs">
                {donutDomSlices.map((s) => (
                  <div
                    key={s.nome}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="inline-flex items-center gap-2 text-slate-700">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: s.cor }}
                      />
                      {s.nome}
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {s.qtd}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Table */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-700" />
              <span>Detalhamento Completo por Grande Área Médica</span>
            </h4>
            <span className="text-xs text-slate-500">5 Grandes Áreas</span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
                  <th className="py-2.5 px-3">Especialidade</th>
                  <th className="py-2.5 px-3">Total Temas</th>
                  <th className="py-2.5 px-3">Estudados</th>
                  <th className="py-2.5 px-3">Progresso do Edital</th>
                  <th className="py-2.5 px-3">Questões Feitas</th>
                  <th className="py-2.5 px-3">Acertos</th>
                  <th className="py-2.5 px-3">Erros</th>
                  <th className="py-2.5 px-3">Taxa de Acerto</th>
                  <th className="py-2.5 px-3">Diagnóstico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 tabular-nums">
                {metricas.porArea.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-semibold text-slate-900">
                      {a.id}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {a.totalTemas}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {a.estudados}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${a.cor}`}
                            style={{ width: `${a.progresso}%` }}
                          />
                        </div>
                        <span>{a.progresso.toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-medium text-slate-800">
                      {a.qTotal}
                    </td>
                    <td className="py-2.5 px-3 text-emerald-700 font-medium">
                      {a.acTotal}
                    </td>
                    <td className="py-2.5 px-3 text-rose-600 font-medium">
                      {a.errosArea}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">
                      {a.taxa.toFixed(0)}%
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{a.diag}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
