import { estadoPadrao, META_RITMO_MIN_Q, STORAGE_KEY } from "../data/initialData";
import type {
  BancaInfo,
  EstadoApp,
  MetaConfig,
  ResultadoMetaVsCorte,
  SessaoEstudo,
  TemaEdital,
  TemaPriorizado,
} from "../types";

export function normalizarTexto(txt: string | null | undefined): string {
  return String(txt || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function parseNumeroBloco(blocoStr: string | null | undefined): number {
  const m = String(blocoStr || "").match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 9999;
}

export function getPrioridadeRank(prioStr: string | null | undefined): number {
  const p = normalizarTexto(prioStr);
  if (p.includes("1") || p.includes("diamante")) return 1;
  if (p.includes("2") || p.includes("verde")) return 2;
  if (p.includes("3") || p.includes("amarelo")) return 3;
  if (p.includes("4") || p.includes("vermelho")) return 4;
  return 9;
}

export function isTemaConcluido(temaObj: TemaEdital): boolean {
  const st = normalizarTexto(temaObj.status);
  if (
    st.includes("concluid") ||
    (st.includes("estudado") && !st.includes("nao estudado")) ||
    st.includes("revisad") ||
    st.includes("feito") ||
    st.includes("completo")
  ) {
    return true;
  }
  return Number(temaObj.questoes || 0) > 0;
}

export function carregarFonteSegura<T>(loader: () => T, fallback: T): T {
  try {
    const res = loader();
    return res == null ? fallback : res;
  } catch {
    return fallback;
  }
}

export function carregarEstado(): EstadoApp {
  const base = structuredClone(estadoPadrao);
  const parsed = carregarFonteSegura<Partial<EstadoApp>>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? (obj as Partial<EstadoApp>) : {};
  }, {});

  return {
    ...base,
    ...parsed,
    temas:
      Array.isArray(parsed.temas) && parsed.temas.length > 0
        ? parsed.temas
        : base.temas,
    bancas:
      Array.isArray(parsed.bancas) && parsed.bancas.length > 0
        ? parsed.bancas
        : base.bancas,
    diretrizes:
      Array.isArray(parsed.diretrizes) && parsed.diretrizes.length > 0
        ? parsed.diretrizes
        : base.diretrizes,
    horasSemana: {
      ...base.horasSemana,
      ...(parsed.horasSemana && typeof parsed.horasSemana === "object"
        ? parsed.horasSemana
        : {}),
    },
    pesosBancas: {
      ...(base.pesosBancas || {}),
      ...(parsed.pesosBancas && typeof parsed.pesosBancas === "object"
        ? parsed.pesosBancas
        : {}),
    },
    metaConfig: {
      ...(base.metaConfig as MetaConfig),
      ...(parsed.metaConfig && typeof parsed.metaConfig === "object"
        ? parsed.metaConfig
        : {}),
    },
    sessoes: Array.isArray(parsed.sessoes) ? parsed.sessoes : [],
    simulados: Array.isArray(parsed.simulados) ? parsed.simulados : [],
  };
}

export function salvarEstadoLocal(estado: EstadoApp): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
}

export interface PacingResumo {
  totalMin: number;
  totalQ: number;
  totalAcertos: number;
  minPorQ: number;
  pctAcerto: number;
  dentroMeta: boolean;
}

export function calcularPacing(sessoes: SessaoEstudo[]): PacingResumo {
  const totalMin = sessoes.reduce((s, x) => s + Number(x.minutos || 0), 0);
  const totalQ = sessoes.reduce((s, x) => s + Number(x.questoes || 0), 0);
  const totalAcertos = sessoes.reduce((s, x) => s + Number(x.acertos || 0), 0);
  const minPorQ = totalQ > 0 ? totalMin / totalQ : 0;
  const pctAcerto = totalQ > 0 ? (totalAcertos / totalQ) * 100 : 0;
  const dentroMeta = totalQ === 0 ? true : minPorQ <= META_RITMO_MIN_Q;
  return { totalMin, totalQ, totalAcertos, minPorQ, pctAcerto, dentroMeta };
}

export type PeriodoFiltro = "todos" | "hoje" | "7d" | "30d";

export function filtrarSessoesPorPeriodo(
  sessoes: SessaoEstudo[],
  periodo: PeriodoFiltro
): SessaoEstudo[] {
  const agora = Date.now();
  if (periodo === "hoje") {
    const hojeStr = new Date().toISOString().slice(0, 10);
    return sessoes.filter((s) => (s.data || "").slice(0, 10) === hojeStr);
  }
  if (periodo === "7d") {
    return sessoes.filter(
      (s) => agora - new Date(s.data).getTime() <= 7 * 86400000
    );
  }
  if (periodo === "30d") {
    return sessoes.filter(
      (s) => agora - new Date(s.data).getTime() <= 30 * 86400000
    );
  }
  return sessoes;
}

export function calcularProximaRevisao(fsrs: number): string {
  const diasPorFsrs: Record<number, number> = {
    1: 1,
    2: 3,
    3: 7,
    4: 14,
  };
  const dias = diasPorFsrs[fsrs] ?? 7;
  const dt = new Date(Date.now() + dias * 86400000);
  return dt.toLocaleDateString("pt-BR");
}

export function rebalancearTemasEmCascata(
  temas: TemaEdital[],
  motivo: string
): { temas: TemaEdital[]; log: string } {
  if (!temas.length) {
    return {
      temas,
      log: `${new Date().toLocaleTimeString("pt-BR")} — ${motivo}: fila vazia.`,
    };
  }
  const copia = [...temas];
  const idx = copia.findIndex((t) => !isTemaConcluido(t));
  const alvoIdx = idx >= 0 ? idx : 0;
  const [movido] = copia.splice(alvoIdx, 1);
  copia.push(movido);
  const log = `${new Date().toLocaleTimeString("pt-BR")} — ${motivo}: tema "${movido.tema}" realocado para o final da fila ativa.`;
  return { temas: copia, log };
}

export function alocarAtrasosNoBuffer(
  temas: TemaEdital[],
  bufferAtivo: boolean
): { temas: TemaEdital[]; log: string } {
  if (!bufferAtivo) {
    return {
      temas,
      log: `${new Date().toLocaleTimeString("pt-BR")} — Buffer Day desativado. Ative o Buffer para realocar pendências.`,
    };
  }
  const pendentes = temas.filter((t) => !isTemaConcluido(t));
  const concluidos = temas.filter((t) => isTemaConcluido(t));
  const ordenadosPendentes = [...pendentes].sort((a, b) => {
    const pa = getPrioridadeRank(a.prioridade);
    const pb = getPrioridadeRank(b.prioridade);
    if (pa !== pb) return pa - pb;
    return parseNumeroBloco(a.bloco) - parseNumeroBloco(b.bloco);
  });
  const atualizados = [...ordenadosPendentes, ...concluidos];
  const topPrioridade = ordenadosPendentes[0]?.tema || "Revisão Geral";
  const log = `${new Date().toLocaleTimeString("pt-BR")} — Buffer Day alocado: ${ordenadosPendentes.length} temas pendentes priorizados (próximo: "${topPrioridade}").`;
  return { temas: atualizados, log };
}

export function gerarRespostaMentorOffline(
  acao: string,
  perguntaLivre: string,
  estado: EstadoApp,
  bancaSelecionadaId: string
): string {
  const p = calcularPacing(estado.sessoes);
  const erros = estado.sessoes
    .filter((s) => s.erro)
    .map((s) => `${s.tema} (${s.erro})`);
  const bancaObj =
    estado.bancas.find((b) => b.id === bancaSelecionadaId) || estado.bancas[0];
  const proximoTema =
    estado.temas.find((t) => !isTemaConcluido(t))?.tema ||
    estado.temas[0]?.tema ||
    "Revisão Geral";

  if (acao === "Prescrição dos 7 Dias") {
    const pendentes = estado.temas
      .filter((t) => !isTemaConcluido(t))
      .slice(0, 3)
      .map((t) => `${t.tema} (${t.area})`);
    return [
      "AÇÃO: Prescrição dos 7 Dias (Análise Local)",
      `• Próximo tema prioritário da fila: ${proximoTema}`,
      `• Top 3 na fila ativa: ${pendentes.join(" | ") || "Todos concluídos"}`,
      `• Aproveitamento atual: ${p.pctAcerto.toFixed(1)}% em ${p.totalQ} questões`,
      `• Regra de execução: alternar teoria + bateria de questões mantendo ritmo ≤ ${META_RITMO_MIN_Q.toFixed(2)} min/Q e teto de 3 revisões práticas/dia.`,
    ].join("\n");
  }

  if (acao === "Raio-X dos Pontos Fracos") {
    return [
      "AÇÃO: Raio-X dos Pontos Fracos (Análise Local)",
      erros.length
        ? `• Ocorrências registradas: ${erros.slice(-8).join("; ")}`
        : "• Nenhuma categoria de erro registrada ainda nas sessões locais.",
      "• Taxonomia monitorada: Falha Teórica, Pegadinha, Falta de Atenção, Excesso de Confiança, Lacuna, Tempo de Prova.",
    ].join("\n");
  }

  if (acao === "Tática da Minha Banca") {
    return [
      `AÇÃO: Tática da Minha Banca — ${bancaObj.nome} (Análise Local)`,
      `• Nota de corte de referência: ${bancaObj.corte}`,
      `• Perfil: ${bancaObj.perfil}`,
      `• Temas de ouro mapeados: ${bancaObj.topTemas.join(" | ")}`,
    ].join("\n");
  }

  if (acao === "Diagnóstico de Velocidade") {
    return [
      "AÇÃO: Diagnóstico de Velocidade (Análise Local)",
      `• Ritmo atual: ${p.minPorQ.toFixed(2)} min/Q (Meta ≤ ${META_RITMO_MIN_Q.toFixed(2)} min/Q)`,
      `• Status: ${
        p.totalQ === 0
          ? "Sem questões registradas ainda — registre uma sessão na Trilha Diária."
          : p.dentroMeta
            ? "Dentro da meta de ritmo."
            : "Acima da meta — reduzir tempo de leitura/resolução por questão."
      }`,
    ].join("\n");
  }

  if (acao === "Auto-Calibrar Cronograma") {
    return `AÇÃO: Auto-Calibrar Cronograma concluída.\n• ${estado.ultimoRebalanceamento}`;
  }

  return [
    "AÇÃO: Consultar IA (Perguntar — Análise Local)",
    `• Pergunta: ${perguntaLivre || "Orientação geral de estudo e revisão"}`,
    `• Resumo local: ${p.totalQ} questões, ${p.pctAcerto.toFixed(1)}% de acerto, ritmo ${p.minPorQ.toFixed(2)} min/Q.`,
    `• Próximo tema recomendado: ${proximoTema}.`,
  ].join("\n");
}

export function normalizarTaxaAcerto(valor: unknown): number | null {
  if (valor === null || valor === undefined || valor === "") return null;
  let num: number;
  if (typeof valor === "string") {
    const limpo = valor.replace(/%/g, "").replace(/,/g, ".").trim();
    if (!limpo) return null;
    num = Number(limpo);
  } else {
    num = Number(valor);
  }
  if (!Number.isFinite(num) || num < 0) return null;
  if (num <= 1) return Math.max(0, Math.min(1, num));
  return Math.max(0, Math.min(1, num / 100));
}

export function parseNotaCortePontos(
  corteStr: string | number | undefined
): number {
  if (typeof corteStr === "number" && Number.isFinite(corteStr)) {
    return Math.max(0, Math.min(100, corteStr));
  }
  const matches = String(corteStr || "").match(/\d+(?:[.,]\d+)?/g);
  if (!matches || matches.length === 0) return 70;
  const nums = matches
    .map((m) => Number(m.replace(",", ".")))
    .filter((n) => Number.isFinite(n));
  if (!nums.length) return 70;
  const media = nums.reduce((s, n) => s + n, 0) / nums.length;
  return Math.max(0, Math.min(100, Number(media.toFixed(1))));
}

function estimarIncidenciaTemaNaBanca(
  temaObj: TemaEdital,
  bancaObj: BancaInfo | undefined
): number {
  const rankPrio = getPrioridadeRank(temaObj.prioridade);
  const prevNorm = normalizarTexto(temaObj.prevalencia);
  let baseIncidencia =
    prevNorm.includes("alta")
      ? 0.72
      : prevNorm.includes("media")
        ? 0.5
        : 0.3;
  if (rankPrio === 1) baseIncidencia += 0.14;
  else if (rankPrio === 2) baseIncidencia += 0.06;
  else if (rankPrio === 4) baseIncidencia -= 0.08;

  if (!bancaObj || !bancaObj.temasPorArea) {
    return Math.max(0.15, Math.min(1, baseIncidencia));
  }

  const areaLista = bancaObj.temasPorArea[temaObj.area] || [];
  const palavrasTema = normalizarTexto(temaObj.tema)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4);

  let melhorPct = 0;
  for (const item of areaLista) {
    const itemNorm = normalizarTexto(item.tema);
    const acertouPalavra = palavrasTema.some((w) => itemNorm.includes(w));
    if (acertouPalavra) {
      const pctNum = Number(
        String(item.pct || "0")
          .replace("%", "")
          .replace(",", ".")
          .trim()
      );
      if (Number.isFinite(pctNum) && pctNum > melhorPct) {
        melhorPct = pctNum;
      }
    }
  }

  if (melhorPct > 0) {
    const escala = Math.max(0.45, Math.min(1, 0.35 + melhorPct / 15));
    return Number(Math.max(baseIncidencia, escala).toFixed(4));
  }

  return Number(Math.max(0.15, Math.min(1, baseIncidencia)).toFixed(4));
}

export function calcularFilaPrioridade(
  temas: TemaEdital[],
  bancas: BancaInfo[],
  pesosBancas: Record<string, number> = {}
): TemaPriorizado[] {
  if (!Array.isArray(temas) || temas.length === 0) return [];
  const bancasValidas = Array.isArray(bancas) ? bancas : [];

  const pesosEntradas = bancasValidas.map((b) => {
    const pesoDireto = Number(pesosBancas[b.id] ?? pesosBancas[b.nome] ?? 0);
    return {
      banca: b,
      peso: Number.isFinite(pesoDireto) && pesoDireto > 0 ? pesoDireto : 0,
    };
  });

  const somaPesos = pesosEntradas.reduce((s, x) => s + x.peso, 0);
  const pesosNormalizados =
    somaPesos > 0
      ? pesosEntradas
          .filter((x) => x.peso > 0)
          .map((x) => ({ banca: x.banca, pesoNorm: x.peso / somaPesos }))
      : bancasValidas.length > 0
        ? bancasValidas.map((b) => ({
            banca: b,
            pesoNorm: 1 / bancasValidas.length,
          }))
        : [{ banca: undefined, pesoNorm: 1 }];

  return temas
    .map((temaObj) => {
      const questoesFeitas = Number(temaObj.questoes || 0);
      const bruto =
        questoesFeitas > 0 && temaObj.acertos !== null
          ? temaObj.acertos / questoesFeitas
          : null;
      const taxaNorm =
        questoesFeitas > 0 ? normalizarTaxaAcerto(bruto) : null;

      const semHistorico = questoesFeitas <= 0 || taxaNorm === null;
      const taxaAcerto = semHistorico ? 0.5 : (taxaNorm as number);
      const fatorErro = Number((1 - taxaAcerto).toFixed(4));

      const incidenciaPonderada = Number(
        pesosNormalizados
          .reduce(
            (acc, entry) =>
              acc +
              entry.pesoNorm * estimarIncidenciaTemaNaBanca(temaObj, entry.banca),
            0
          )
          .toFixed(4)
      );

      const scorePrioridade = Number(
        (incidenciaPonderada * fatorErro * 100).toFixed(2)
      );

      return {
        ...temaObj,
        scorePrioridade,
        incidenciaPonderada,
        taxaAcerto,
        fatorErro,
        semHistorico,
      };
    })
    .sort((a, b) => {
      if (b.scorePrioridade !== a.scorePrioridade) {
        return b.scorePrioridade - a.scorePrioridade;
      }
      const pa = getPrioridadeRank(a.prioridade);
      const pb = getPrioridadeRank(b.prioridade);
      if (pa !== pb) return pa - pb;
      return parseNumeroBloco(a.bloco) - parseNumeroBloco(b.bloco);
    });
}

export function calcularMetaVsCorte(params: {
  bancaAlvo: string;
  desempenhoAtualPontos: number;
  notaCortePontos: number;
  margemSeguranca?: number;
  semanasRestantes?: number;
  questoesBaseSemana?: number;
  diasAtivosSemana?: number;
}): ResultadoMetaVsCorte {
  const desempenho = Math.max(
    0,
    Math.min(100, Number(params.desempenhoAtualPontos || 0))
  );
  const corte = Math.max(
    0,
    Math.min(100, Number(params.notaCortePontos || 70))
  );
  const margem = Math.max(0, Math.min(25, Number(params.margemSeguranca ?? 4)));
  const semanas = Math.max(1, Number(params.semanasRestantes || 1));
  const baseSemana = Math.max(10, Number(params.questoesBaseSemana || 160));
  const diasAtivos = Math.max(
    1,
    Math.min(7, Number(params.diasAtivosSemana || 6))
  );

  const notaMetaPontos = Number(Math.min(100, corte + margem).toFixed(1));
  const gapCorte = Number((corte - desempenho).toFixed(1));
  const gapMeta = Number((notaMetaPontos - desempenho).toFixed(1));

  const fatorBruto =
    gapMeta <= 0
      ? 1 + gapMeta * 0.01
      : 1 + (gapMeta / semanas) * 0.08 + gapMeta * 0.012;
  const multiplicador = Number(
    Math.max(0.9, Math.min(1.6, fatorBruto)).toFixed(2)
  );

  const metaQuestoesSemana = Math.round(baseSemana * multiplicador);
  const metaQuestoesDia = Math.max(
    1,
    Math.round(metaQuestoesSemana / diasAtivos)
  );

  const status: ResultadoMetaVsCorte["status"] =
    gapMeta <= 0
      ? "Acima da Meta"
      : gapCorte <= 0
        ? "Acima do Corte (Em Margem)"
        : "Abaixo do Corte";

  return {
    bancaAlvo: params.bancaAlvo || "Banca Alvo",
    desempenhoAtualPontos: Number(desempenho.toFixed(1)),
    notaCortePontos: Number(corte.toFixed(1)),
    margemSeguranca: margem,
    notaMetaPontos,
    gapCorte,
    gapMeta,
    semanasRestantes: semanas,
    questoesBaseSemana: baseSemana,
    multiplicador,
    metaQuestoesSemana,
    metaQuestoesDia,
    status,
  };
}
