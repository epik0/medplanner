import { useMemo, useState } from "react";
import { BookOpen, CalendarClock, Plus, Search, Trash2 } from "lucide-react";
import type { SessaoEstudo, TemaEdital } from "../types";
import {
  filtrarSessoesPorPeriodo,
  normalizarTexto,
  type PeriodoFiltro,
} from "../utils/planner";

interface HistoricoTabProps {
  sessoes: SessaoEstudo[];
  temas: TemaEdital[];
  onAbrirRegistrar: () => void;
  onDeleteSessao: (id: string) => void;
}

const PERIODOS: { id: PeriodoFiltro; label: string }[] = [
  { id: "todos", label: "Todos os Registros" },
  { id: "hoje", label: "Hoje" },
  { id: "7d", label: "Últimos 7 Dias (Semana)" },
  { id: "30d", label: "Últimos 30 Dias (Mês)" },
];

function formatarDuracao(minutos: number): string {
  const h = Math.floor(minutos / 60);
  const m = Math.round(minutos % 60);
  return `${h}h ${m}m`;
}

export function HistoricoTab({
  sessoes,
  temas,
  onAbrirRegistrar,
  onDeleteSessao,
}: HistoricoTabProps) {
  const [busca, setBusca] = useState("");
  const [periodo, setPeriodo] = useState<PeriodoFiltro>("todos");

  const mapaTemas = useMemo(() => {
    const map = new Map<string, TemaEdital>();
    for (const t of temas) {
      map.set(normalizarTexto(t.tema), t);
    }
    return map;
  }, [temas]);

  const sessoesPeriodo = useMemo(
    () => filtrarSessoesPorPeriodo(sessoes, periodo),
    [sessoes, periodo]
  );

  const sessoesFiltradas = useMemo(() => {
    const q = normalizarTexto(busca);
    const lista = sessoesPeriodo.filter((s) => {
      if (!q) return true;
      const metaTema = mapaTemas.get(normalizarTexto(s.tema));
      const dataFmt = s.data
        ? new Date(s.data).toLocaleDateString("pt-BR")
        : "";
      return (
        normalizarTexto(s.tema).includes(q) ||
        normalizarTexto(metaTema?.area).includes(q) ||
        normalizarTexto(metaTema?.bloco).includes(q) ||
        normalizarTexto(s.tipoEstudo).includes(q) ||
        normalizarTexto(dataFmt).includes(q)
      );
    });
    return lista.slice().reverse();
  }, [sessoesPeriodo, busca, mapaTemas]);

  const resumo = useMemo(() => {
    const totalMin = sessoesFiltradas.reduce(
      (sum, s) => sum + Number(s.minutos || 0),
      0
    );
    const totalQ = sessoesFiltradas.reduce(
      (sum, s) => sum + Number(s.questoes || 0),
      0
    );
    const totalAcertos = sessoesFiltradas.reduce(
      (sum, s) => sum + Number(s.acertos || 0),
      0
    );
    const pctGlobal =
      totalQ > 0 ? ((totalAcertos / totalQ) * 100).toFixed(0) : "0";
    const iniciais = sessoesFiltradas.filter(
      (s) => s.tipoEstudo === "Estudo Inicial"
    ).length;
    const revisoes = sessoesFiltradas.filter(
      (s) => s.tipoEstudo === "Revisão Espaçada"
    ).length;
    const qbanks = sessoesFiltradas.filter(
      (s) =>
        s.tipoEstudo === "Bateria QBank" ||
        s.tipoEstudo === "Simulado Direcionado"
    ).length;
    return {
      totalMin,
      totalQ,
      pctGlobal,
      iniciais,
      revisoes,
      qbanks,
    };
  }, [sessoesFiltradas]);

  return (
    <div className="space-y-5">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Telemetria Diária
            </p>
            <h1 className="text-xl font-bold text-slate-900 mt-0.5">
              Linha do Tempo &amp; Histórico de Estudos
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Registro cronológico detalhado: temas estudados a cada dia, tempo
              líquido gasto e taxa de acerto real.
            </p>
          </div>

          <button
            type="button"
            onClick={onAbrirRegistrar}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Registrar Sessão</span>
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por tema, especialidade, bloco ou data..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>

          <span className="text-xs font-medium text-slate-600 tabular-nums border border-slate-200 bg-slate-50 px-3 py-2 rounded-lg">
            Exibindo {sessoesFiltradas.length} de {sessoes.length} sessões
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {PERIODOS.map((p) => {
              const ativo = periodo === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPeriodo(p.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    ativo
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-slate-500 tabular-nums">
            {sessoesFiltradas.length} estudos (Ini/Rev/QBank: {resumo.iniciais}/
            {resumo.revisoes}/{resumo.qbanks})
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs font-medium text-slate-500">
              Total de Sessões
            </div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {sessoesFiltradas.length} estudos
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs font-medium text-slate-500">
              Tempo Líquido Total
            </div>
            <div className="text-2xl font-bold text-slate-900 mt-1 font-mono tabular-nums">
              {formatarDuracao(resumo.totalMin)}
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs font-medium text-slate-500">
              Questões Resolvidas
            </div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {resumo.totalQ} qts
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-xs font-medium text-slate-500">
              Acerto Médio Global
            </div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {resumo.pctGlobal}%
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        {sessoesFiltradas.length === 0 ? (
          <div className="py-12 text-center">
            <CalendarClock className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-800">
              Nenhum estudo encontrado ainda.
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Ao concluir uma sessão pelo Pomodoro ou pelo botão &quot;+
              Registrar Sessão&quot;, o histórico cronológico aparecerá aqui com
              tempo líquido, acertos e caderno de erros.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {sessoesFiltradas.map((s) => {
              const meta = mapaTemas.get(normalizarTexto(s.tema));
              const dtFmt = s.data
                ? new Date(s.data).toLocaleDateString("pt-BR")
                : "—";
              const pct =
                s.questoes > 0
                  ? Math.round((s.acertos / s.questoes) * 100)
                  : null;
              const erradas = s.questoesErradas || [];

              return (
                <article key={s.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <BookOpen className="w-4 h-4 text-blue-700 shrink-0" />
                        <h3 className="text-sm font-semibold text-slate-900">
                          {s.tema}
                        </h3>
                        {s.tipoEstudo && (
                          <span className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                            {s.tipoEstudo}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                        <span>{dtFmt}</span>
                        {meta && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {meta.bloco} · {meta.area}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-700">
                          {formatarDuracao(s.minutos)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {s.semFiltroQbank || s.questoes === 0
                            ? "Estudo conceitual"
                            : `${s.acertos}/${s.questoes} acertos (${pct}%)`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>FSRS {s.fsrs}</span>
                        {s.dificuldade && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Dificuldade {s.dificuldade}/3</span>
                          </>
                        )}
                        {s.erro && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-red-700 font-medium">
                              Motivo: {s.erro}
                            </span>
                          </>
                        )}
                      </div>

                      {erradas.length > 0 && (
                        <div className="mt-2.5 bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
                          <div className="text-xs font-semibold text-slate-700">
                            Caderno de Erros ({erradas.length} questão(ões))
                          </div>
                          {erradas.map((qe, idx) => (
                            <div
                              key={qe.id}
                              className="text-xs text-slate-600 border-t border-slate-200 pt-2 first:border-t-0 first:pt-0 space-y-0.5"
                            >
                              {qe.enunciado && (
                                <p className="font-medium text-slate-800">
                                  #{idx + 1}: {qe.enunciado}
                                </p>
                              )}
                              <p>
                                {qe.alternativaMarcada && (
                                  <span className="text-red-700">
                                    Marcada: {qe.alternativaMarcada}
                                  </span>
                                )}
                                {qe.alternativaMarcada && qe.alternativaCorreta
                                  ? " · "
                                  : ""}
                                {qe.alternativaCorreta && (
                                  <span className="text-emerald-700">
                                    Gabarito: {qe.alternativaCorreta}
                                  </span>
                                )}
                              </p>
                              {qe.mnemonico && (
                                <p className="text-blue-800">
                                  Fixação: {qe.mnemonico}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteSessao(s.id)}
                      title="Excluir registro"
                      aria-label={`Excluir sessão ${s.tema}`}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
