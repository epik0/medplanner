import { estadoPadrao, META_RITMO_MIN_Q, STORAGE_KEY } from "../data/initialData";
import type {
  AreaMedica,
  BancaInfo,
  EstadoApp,
  MetaConfig,
  ResultadoMetaVsCorte,
  SessaoEstudo,
  SimuladoRegistro,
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

export function identificarGrandeArea(
  texto: string | null | undefined
): AreaMedica | null {
  const norm = normalizarTexto(texto);
  if (!norm) return null;
  if (
    norm.includes("preventiva") ||
    norm.includes("saude coletiva") ||
    norm.includes("epidemiologia") ||
    norm.includes("medicina de familia") ||
    norm === "mfc" ||
    norm === "sus"
  ) {
    return "Preventiva";
  }
  if (
    norm.includes("ginecologia") ||
    norm.includes("obstetricia") ||
    norm === "g.o" ||
    norm === "go" ||
    norm === "g.o."
  ) {
    return "G.O";
  }
  if (norm.includes("pediatria") || norm.includes("neonatologia")) {
    return "Pediatria";
  }
  if (norm.includes("cirurgia")) {
    return "Cirurgia";
  }
  if (norm.includes("clinica medica") || norm === "clinica") {
    return "Clínica Médica";
  }
  return null;
}

export function encontrarTemaEditalCorrespondente(
  nome: string,
  temas: TemaEdital[]
): TemaEdital | null {
  const qNorm = normalizarTexto(nome);
  if (!qNorm || !Array.isArray(temas) || temas.length === 0) return null;

  const exato = temas.find((t) => normalizarTexto(t.tema) === qNorm);
  if (exato) return exato;

  // Evita confundir nome puro de grande área com um tema específico
  if (identificarGrandeArea(nome)) {
    const qTokensArea = qNorm.split(/[^a-z0-9]+/).filter(Boolean);
    if (qTokensArea.length <= 3) return null;
  }

  if (qNorm.length >= 6) {
    const porSub = temas.find((t) => {
      const tNorm = normalizarTexto(t.tema);
      return tNorm.includes(qNorm) || qNorm.includes(tNorm);
    });
    if (porSub) return porSub;
  }

  const stopwords = new Set([
    "com",
    "para",
    "das",
    "dos",
    "sobre",
    "em",
    "de",
    "da",
    "do",
    "geral",
    "introducao",
    "abordagem",
  ]);
  const tokensQ = qNorm
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4 && !stopwords.has(w));
  if (tokensQ.length === 0) return null;

  let melhorTema: TemaEdital | null = null;
  let melhorScore = 0;
  for (const t of temas) {
    const tokensT = normalizarTexto(t.tema)
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4 && !stopwords.has(w));
    if (tokensT.length === 0) continue;
    const comuns = tokensQ.filter((w) =>
      tokensT.some((wt) => wt === w || wt.includes(w) || w.includes(wt))
    ).length;
    const score = comuns / Math.max(tokensQ.length, 1);
    if (score >= 0.6 && score > melhorScore) {
      melhorScore = score;
      melhorTema = t;
    }
  }
  return melhorTema;
}

export interface MetricaGrandeArea {
  id: AreaMedica;
  curto: string;
  totalTemas: number;
  estudados: number;
  progresso: number;
  qTotal: number;
  acTotal: number;
  errosArea: number;
  taxa: number;
  taxaNorm: number | null;
  diag: string;
}

const GRANDES_AREAS_META: { id: AreaMedica; curto: string }[] = [
  { id: "Clínica Médica", curto: "Clínica" },
  { id: "Cirurgia", curto: "Cirurgia" },
  { id: "G.O", curto: "G.O." },
  { id: "Pediatria", curto: "Pediatria" },
  { id: "Preventiva", curto: "Preventiva" },
];

export function calcularDesempenhoPorGrandeArea(
  temas: TemaEdital[],
  sessoes: SessaoEstudo[] = []
): {
  porArea: MetricaGrandeArea[];
  taxasPorArea: Record<string, number>;
} {
  const listaTemas = Array.isArray(temas) ? temas : [];
  const listaSessoes = Array.isArray(sessoes) ? sessoes : [];

  const extrasPorArea: Record<string, { q: number; ac: number }> = {
    "Clínica Médica": { q: 0, ac: 0 },
    Cirurgia: { q: 0, ac: 0 },
    "G.O": { q: 0, ac: 0 },
    Pediatria: { q: 0, ac: 0 },
    Preventiva: { q: 0, ac: 0 },
  };

  for (const s of listaSessoes) {
    const q = Math.max(0, Number(s.questoes || 0));
    const ac = Math.max(0, Math.min(q, Number(s.acertos || 0)));
    if (q <= 0) continue;

    const temaMatch = encontrarTemaEditalCorrespondente(s.tema, listaTemas);
    if (temaMatch && Number(temaMatch.questoes || 0) > 0) {
      continue; // já contabilizado dentro de temaMatch.questoes
    }
    const areaDireta =
      (temaMatch?.area as AreaMedica | undefined) ||
      identificarGrandeArea(s.tema);
    if (areaDireta && extrasPorArea[areaDireta]) {
      extrasPorArea[areaDireta].q += q;
      extrasPorArea[areaDireta].ac += ac;
    }
  }

  const taxasPorArea: Record<string, number> = {};
  const porArea = GRANDES_AREAS_META.map((ar) => {
    const lista = listaTemas.filter(
      (t) => normalizarTexto(t.area) === normalizarTexto(ar.id)
    );
    const estudados = lista.filter(isTemaConcluido).length;
    const qTemas = lista.reduce((s, t) => s + Number(t.questoes || 0), 0);
    const acTemas = lista.reduce((s, t) => s + Number(t.acertos || 0), 0);
    const qTotal = qTemas + (extrasPorArea[ar.id]?.q || 0);
    const acTotal = acTemas + (extrasPorArea[ar.id]?.ac || 0);
    const errosArea = Math.max(0, qTotal - acTotal);
    const taxa = qTotal > 0 ? (acTotal / qTotal) * 100 : 0;
    const taxaNorm = qTotal > 0 ? acTotal / qTotal : null;
    if (taxaNorm !== null) {
      taxasPorArea[ar.id] = taxaNorm;
    }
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
      taxaNorm,
      diag,
    };
  });

  return { porArea, taxasPorArea };
}

export function calcularFilaPrioridade(
  temas: TemaEdital[],
  bancas: BancaInfo[],
  pesosBancas: Record<string, number> = {},
  taxasPorArea: Record<string, number> = {}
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
      const areaCanon =
        identificarGrandeArea(temaObj.area) || String(temaObj.area || "");
      const mediaArea =
        semHistorico && typeof taxasPorArea[areaCanon] === "number"
          ? taxasPorArea[areaCanon]
          : null;
      const usouMediaArea = semHistorico && mediaArea !== null;
      const taxaAcerto = semHistorico
        ? mediaArea !== null
          ? mediaArea
          : 0.5
        : (taxaNorm as number);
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
        usouMediaArea,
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

export function converterEntradaQuestmedParaEstado(
  textoBruto: string
): Partial<EstadoApp> & {
  temaVisual?: "claro" | "escuro";
} {
  const limpo = String(textoBruto || "").trim();
  if (!limpo) {
    throw new Error("Cole um JSON válido ou linhas da tabela do Questmed.");
  }

  // Remove possíveis cercas markdown ```json ... ```
  const semFence = limpo
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (semFence.startsWith("{")) {
    const parsed = JSON.parse(semFence) as Partial<EstadoApp> & {
      versaoBackup?: string;
      exportadoEm?: string;
      temaVisual?: "claro" | "escuro";
    };
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("JSON inválido.");
    }
    const { versaoBackup: _vb, exportadoEm: _ee, ...resto } = parsed;
    return resto;
  }

  // Fallback tabular: linhas copiadas da tela (Área/Tema | Questões | Acertos)
  const linhas = semFence
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const sessoes: SessaoEstudo[] = [];
  const agoraIso = new Date().toISOString();

  linhas.forEach((linha, idx) => {
    const partes = linha.includes("\t")
      ? linha.split("\t")
      : linha.includes(";")
        ? linha.split(";")
        : linha.split("|");
    const cols = partes.map((p) => p.trim()).filter(Boolean);
    if (cols.length < 3) return;
    const nome = cols[0];
    const q = Number(cols[1].replace(/[^\d]/g, ""));
    const ac = Number(cols[2].replace(/[^\d]/g, ""));
    if (!nome || !Number.isFinite(q) || q <= 0 || !Number.isFinite(ac)) return;
    const acertosVal = Math.max(0, Math.min(q, ac));
    const pct = (acertosVal / q) * 100;
    const fsrs = pct >= 85 ? 4 : pct >= 70 ? 3 : pct >= 55 ? 2 : 1;
    sessoes.push({
      id: `qm-tab-${Date.now()}-${idx}`,
      data: agoraIso,
      tema: nome,
      minutos: Math.max(5, q * 2),
      questoes: q,
      acertos: acertosVal,
      fsrs,
      erro: "",
      tipoEstudo: "Bateria QBank",
      origem: "questmed",
    });
  });

  if (sessoes.length === 0) {
    throw new Error(
      "Formato não reconhecido. Cole o JSON gerado pelo Nanobrowser ou linhas com Nome, Questões e Acertos."
    );
  }

  const totQ = sessoes.reduce((s, x) => s + x.questoes, 0);
  const totAc = sessoes.reduce((s, x) => s + x.acertos, 0);
  return {
    sessoes,
    simulados: [],
    metaConfig: {
      bancaAlvoId: "PSU-MG",
      desempenhoAtualPontos:
        totQ > 0 ? Number(((totAc / totQ) * 100).toFixed(1)) : null,
      margemSeguranca: 4,
      semanasRestantes: 16,
      questoesBaseSemana: 160,
    },
  };
}

export function mesclarDadosQuestmed(
  estadoAtual: EstadoApp,
  payload: Partial<EstadoApp>
): {
  novoEstado: EstadoApp;
  resumo: { sessoesCount: number; totalQ: number; totalAc: number; temasCasados: number };
} {
  const isRegistroQuestmed = (s: SessaoEstudo) =>
    s.origem === "questmed" || String(s.id || "").startsWith("qm-");

  const sessoesManuais = estadoAtual.sessoes.filter((s) => !isRegistroQuestmed(s));
  const novasSessoes = (Array.isArray(payload.sessoes) ? payload.sessoes : []).map(
    (s) => ({
      ...s,
      origem: s.origem || (String(s.id || "").startsWith("qm-") ? "questmed" : undefined),
    })
  );

  // Deduplica simulados por id ou (titulo + data)
  const simuladosExistentes = new Map<string, SimuladoRegistro>();
  for (const sim of estadoAtual.simulados) {
    const chave = `${normalizarTexto(sim.titulo)}|${(sim.data || "").slice(0, 10)}`;
    simuladosExistentes.set(sim.id || chave, sim);
  }
  for (const sim of Array.isArray(payload.simulados) ? payload.simulados : []) {
    const chave = `${normalizarTexto(sim.titulo)}|${(sim.data || "").slice(0, 10)}`;
    simuladosExistentes.set(sim.id || chave, sim);
  }

  let temasCasados = 0;
  const temasAtualizados = estadoAtual.temas.map((t) => ({ ...t }));

  // Se o JSON já trouxe temas completos, aplica match quando houver questões > 0
  if (Array.isArray(payload.temas)) {
    for (const tImp of payload.temas) {
      const qImp = Number(tImp.questoes || 0);
      if (qImp <= 0) continue;
      const alvo = encontrarTemaEditalCorrespondente(tImp.tema, temasAtualizados);
      if (alvo) {
        alvo.questoes = qImp;
        alvo.acertos = tImp.acertos != null ? Number(tImp.acertos) : alvo.acertos;
        alvo.status = tImp.status || "Concluído";
        temasCasados += 1;
      }
    }
  }

  // Para sessões específicas de temas (não apenas nome de Grande Área), reflete no tema do edital
  for (const s of novasSessoes) {
    const q = Number(s.questoes || 0);
    const ac = Number(s.acertos || 0);
    if (q <= 0) continue;
    const alvo = encontrarTemaEditalCorrespondente(s.tema, temasAtualizados);
    if (alvo) {
      alvo.questoes = Math.max(Number(alvo.questoes || 0), q);
      alvo.acertos = Math.max(Number(alvo.acertos || 0), ac);
      alvo.status = "Concluído";
      temasCasados += 1;
    }
  }

  const sessoesCombinadas = [...sessoesManuais, ...novasSessoes];
  const totalQ = novasSessoes.reduce((acc, s) => acc + Number(s.questoes || 0), 0);
  const totalAc = novasSessoes.reduce((acc, s) => acc + Number(s.acertos || 0), 0);

  const metaAtualizada: MetaConfig = {
    ...(estadoAtual.metaConfig || (estadoPadrao.metaConfig as MetaConfig)),
    ...(payload.metaConfig?.desempenhoAtualPontos != null
      ? { desempenhoAtualPontos: Number(payload.metaConfig.desempenhoAtualPontos) }
      : {}),
  };

  return {
    novoEstado: {
      ...estadoAtual,
      sessoes: sessoesCombinadas,
      simulados: Array.from(simuladosExistentes.values()),
      temas: temasAtualizados,
      metaConfig: metaAtualizada,
    },
    resumo: {
      sessoesCount: novasSessoes.length,
      totalQ,
      totalAc,
      temasCasados,
    },
  };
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
