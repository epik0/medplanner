import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Save, SlidersHorizontal, Target, TrendingUp } from "lucide-react";
import { META_RITMO_MIN_Q } from "../data/initialData";
import type {
  BancaInfo,
  DiaSemana,
  MetaConfig,
  SessaoEstudo,
  SimuladoRegistro,
  TemaEdital,
} from "../types";
import {
  calcularDesempenhoPorGrandeArea,
  calcularFilaPrioridade,
  calcularMetaVsCorte,
  calcularPacing,
  isTemaConcluido,
  parseNotaCortePontos,
} from "../utils/planner";

interface CronogramaTabProps {
  temas: TemaEdital[];
  bancas: BancaInfo[];
  sessoes: SessaoEstudo[];
  simulados: SimuladoRegistro[];
  horasSemana: Record<DiaSemana, number>;
  bufferAtivo: boolean;
  ultimoRebalanceamento: string;
  pesosBancas: Record<string, number>;
  metaConfig: MetaConfig;
  onAlocarBuffer: () => void;
  onRebalancear: () => void;
  onSalvarCapacidade: (
    horas: Record<DiaSemana, number>,
    bufferAtivo: boolean
  ) => void;
  onSalvarMetaEPesos: (
    pesos: Record<string, number>,
    meta: MetaConfig
  ) => void;
  onIrParaSessao: (temaNome: string, focus: "questoes" | "minutos") => void;
}

const DIAS_ORDEM: DiaSemana[] = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"];

export function CronogramaTab({
  temas,
  bancas,
  sessoes,
  simulados,
  horasSemana,
  bufferAtivo,
  ultimoRebalanceamento,
  pesosBancas,
  metaConfig,
  onAlocarBuffer,
  onRebalancear,
  onSalvarCapacidade,
  onSalvarMetaEPesos,
  onIrParaSessao,
}: CronogramaTabProps) {
  const [horasEdit, setHorasEdit] = useState<Record<DiaSemana, number>>(horasSemana);
  const [bufferEdit, setBufferEdit] = useState(bufferAtivo);
  const [pesosEdit, setPesosEdit] = useState<Record<string, number>>(pesosBancas);
  const [metaEdit, setMetaEdit] = useState<MetaConfig>(metaConfig);
  const [salvoAviso, setSalvoAviso] = useState(false);
  const [metaSalvaAviso, setMetaSalvaAviso] = useState(false);

  useEffect(() => {
    setHorasEdit(horasSemana);
    setBufferEdit(bufferAtivo);
  }, [horasSemana, bufferAtivo]);

  useEffect(() => {
    setPesosEdit(pesosBancas);
    setMetaEdit(metaConfig);
  }, [pesosBancas, metaConfig]);

  const pacing = calcularPacing(sessoes);
  const totalHorasSemana = DIAS_ORDEM.reduce(
    (sum, d) => sum + Number(horasEdit[d] || 0),
    0
  );
  const diasAtivosSemana = Math.max(
    1,
    DIAS_ORDEM.filter((d) => Number(horasEdit[d] || 0) > 0).length
  );

  const desempenhoAuto = useMemo(() => {
    if (simulados.length > 0) {
      const ultimo = simulados[simulados.length - 1];
      if (ultimo.questoes > 0) {
        return Number(((ultimo.acertos / ultimo.questoes) * 100).toFixed(1));
      }
    }
    return pacing.totalQ > 0 ? Number(pacing.pctAcerto.toFixed(1)) : 60;
  }, [simulados, pacing.pctAcerto, pacing.totalQ]);

  const bancaAlvoObj = useMemo(
    () =>
      bancas.find(
        (b) => b.id === metaEdit.bancaAlvoId || b.nome === metaEdit.bancaAlvoId
      ) || bancas[0],
    [bancas, metaEdit.bancaAlvoId]
  );

  const metaCalculada = useMemo(
    () =>
      calcularMetaVsCorte({
        bancaAlvo: bancaAlvoObj?.nome || metaEdit.bancaAlvoId,
        desempenhoAtualPontos:
          metaEdit.desempenhoAtualPontos !== null
            ? metaEdit.desempenhoAtualPontos
            : desempenhoAuto,
        notaCortePontos: parseNotaCortePontos(bancaAlvoObj?.corte),
        margemSeguranca: metaEdit.margemSeguranca,
        semanasRestantes: metaEdit.semanasRestantes,
        questoesBaseSemana: metaEdit.questoesBaseSemana,
        diasAtivosSemana,
      }),
    [bancaAlvoObj, metaEdit, desempenhoAuto, diasAtivosSemana]
  );

  const { porArea, taxasPorArea } = useMemo(
    () => calcularDesempenhoPorGrandeArea(temas, sessoes),
    [temas, sessoes]
  );

  const filaPriorizada = useMemo(
    () =>
      calcularFilaPrioridade(
        temas.filter((t) => !isTemaConcluido(t)),
        bancas,
        pesosEdit,
        taxasPorArea
      ).slice(0, 20),
    [temas, bancas, pesosEdit, taxasPorArea]
  );

  function handleSalvar() {
    onSalvarCapacidade(horasEdit, bufferEdit);
    setSalvoAviso(true);
    window.setTimeout(() => setSalvoAviso(false), 2500);
  }

  function handleSalvarMeta() {
    onSalvarMetaEPesos(pesosEdit, metaEdit);
    setMetaSalvaAviso(true);
    window.setTimeout(() => setMetaSalvaAviso(false), 2500);
  }

  return (
    <div className="space-y-6">
      {/* RESUMO: META DE PONTOS VS. CORTE & RITMO SEMANAL */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-700" />
              <h2 className="text-lg font-semibold text-slate-900">
                Meta de Pontos vs. Nota de Corte &amp; Ritmo Semanal
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-0.5">
              Banca alvo:{" "}
              <strong className="text-slate-900">
                {metaCalculada.bancaAlvo}
              </strong>{" "}
              · Multiplicador de volume:{" "}
              <strong className="font-mono text-blue-700">
                {metaCalculada.multiplicador.toFixed(2)}x
              </strong>{" "}
              ({metaCalculada.status})
            </p>
          </div>

          <button
            type="button"
            onClick={handleSalvarMeta}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Meta e Pesos</span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">
              Nota Atual vs. Corte
            </div>
            <div className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-1">
              {metaCalculada.desempenhoAtualPontos.toFixed(1)}%{" "}
              <span className="text-xs font-normal text-slate-500">
                / {metaCalculada.notaCortePontos.toFixed(1)}%
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">
              Meta c/ margem (+{metaCalculada.margemSeguranca} pts):{" "}
              {metaCalculada.notaMetaPontos.toFixed(1)}%
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">
              Gap para Corte / Meta
            </div>
            <div
              className={`text-xl font-bold font-mono tabular-nums mt-1 ${
                metaCalculada.gapCorte <= 0
                  ? "text-emerald-700"
                  : "text-amber-700"
              }`}
            >
              {metaCalculada.gapCorte > 0
                ? `+${metaCalculada.gapCorte.toFixed(1)} pts`
                : `${metaCalculada.gapCorte.toFixed(1)} pts`}
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">
              Gap p/ meta segura:{" "}
              {metaCalculada.gapMeta > 0
                ? `+${metaCalculada.gapMeta.toFixed(1)}`
                : metaCalculada.gapMeta.toFixed(1)}{" "}
              pts
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">
              Meta Semanal de Questões
            </div>
            <div className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-1">
              {metaCalculada.metaQuestoesSemana}{" "}
              <span className="text-xs font-normal text-slate-500">q/sem</span>
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">
              Base: {metaCalculada.questoesBaseSemana} · Fator{" "}
              {metaCalculada.multiplicador.toFixed(2)}x
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">
              Ritmo Diário Sugerido
            </div>
            <div className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-1">
              {metaCalculada.metaQuestoesDia}{" "}
              <span className="text-xs font-normal text-slate-500">q/dia</span>
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">
              {diasAtivosSemana} dias ativos · {metaCalculada.semanasRestantes}{" "}
              sem restantes
            </div>
          </div>
        </div>

        {porArea.some((a) => a.qTotal > 0) && (
          <div className="mt-4 pt-3 border-t border-slate-200">
            <div className="text-xs font-medium text-slate-500 mb-2">
              Desempenho por Grande Área (usado na calibração da fila quando o tema ainda não tem histórico próprio)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {porArea.map((ar) => (
                <div
                  key={ar.id}
                  className="border border-slate-200 rounded-lg px-3 py-2 bg-slate-50/60 text-xs"
                >
                  <div className="font-semibold text-slate-800">{ar.curto}</div>
                  <div className="font-mono font-bold text-slate-900 mt-0.5">
                    {ar.qTotal > 0 ? `${ar.taxa.toFixed(1)}%` : "—"}
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {ar.qTotal > 0 ? `${ar.acTotal}/${ar.qTotal} qts` : "Sem base"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4 pt-4 border-t border-slate-200">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Banca Alvo
            </label>
            <select
              value={metaEdit.bancaAlvoId}
              onChange={(e) =>
                setMetaEdit((prev) => ({
                  ...prev,
                  bancaAlvoId: e.target.value,
                }))
              }
              className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg"
            >
              {bancas.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nome} ({b.corte})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Nota Atual (%) — Auto: {desempenhoAuto}%
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={0.5}
              placeholder={`Auto (${desempenhoAuto}%)`}
              value={metaEdit.desempenhoAtualPontos ?? ""}
              onChange={(e) =>
                setMetaEdit((prev) => ({
                  ...prev,
                  desempenhoAtualPontos:
                    e.target.value === "" ? null : Number(e.target.value),
                }))
              }
              className="w-full px-3 py-1.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Margem Segurança (+pts)
            </label>
            <input
              type="number"
              min={0}
              max={25}
              value={metaEdit.margemSeguranca}
              onChange={(e) =>
                setMetaEdit((prev) => ({
                  ...prev,
                  margemSeguranca: Math.max(0, Number(e.target.value || 0)),
                }))
              }
              className="w-full px-3 py-1.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Semanas Restantes (mín 1)
            </label>
            <input
              type="number"
              min={1}
              max={104}
              value={metaEdit.semanasRestantes}
              onChange={(e) =>
                setMetaEdit((prev) => ({
                  ...prev,
                  semanasRestantes: Math.max(1, Number(e.target.value || 1)),
                }))
              }
              className="w-full px-3 py-1.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Questões Base / Semana
            </label>
            <input
              type="number"
              min={10}
              max={1000}
              step={10}
              value={metaEdit.questoesBaseSemana}
              onChange={(e) =>
                setMetaEdit((prev) => ({
                  ...prev,
                  questoesBaseSemana: Math.max(
                    10,
                    Number(e.target.value || 160)
                  ),
                }))
              }
              className="w-full px-3 py-1.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
            />
          </div>
        </div>

        {metaSalvaAviso && (
          <p className="mt-3 text-xs font-medium text-emerald-700">
            Configurações de meta e pesos por banca salvos com sucesso.
          </p>
        )}
      </section>

      {/* FILA DE PRIORIDADE DINÂMICA */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-700" />
              <h3 className="text-base font-semibold text-slate-900">
                Fila de Prioridade Dinâmica (Peso Banca × Incidência × Erro)
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Top 20 pendentes ordenados por{" "}
              <code className="font-mono">scorePrioridade</code> decrescente.
              Temas sem histórico aplicam 50% conservador.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4 pb-4 border-b border-slate-200">
          {bancas.map((b) => (
            <div key={b.id}>
              <label className="block text-[11px] font-medium text-slate-600 truncate mb-1">
                Peso {b.id} (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={pesosEdit[b.id] ?? 0}
                onChange={(e) =>
                  setPesosEdit((prev) => ({
                    ...prev,
                    [b.id]: Math.max(0, Number(e.target.value || 0)),
                  }))
                }
                className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
              />
            </div>
          ))}
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 pr-3">Tema / Bloco</th>
                <th className="py-2 pr-3">Incidência</th>
                <th className="py-2 pr-3">Taxa de Acerto</th>
                <th className="py-2 pr-3">Score</th>
                <th className="py-2 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filaPriorizada.map((t, idx) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-3 font-mono text-xs text-slate-500">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 pr-3">
                    <div className="font-medium text-slate-900">{t.tema}</div>
                    <div className="text-xs text-slate-500">
                      {t.bloco} · {t.area} · {t.prioridade}
                    </div>
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-xs text-slate-700">
                    {(t.incidenciaPonderada * 100).toFixed(0)}%
                  </td>
                  <td className="py-2.5 pr-3 text-xs">
                    {t.semHistorico ? (
                      t.usouMediaArea ? (
                        <span className="text-blue-700 font-medium">
                          Média da área ({(t.taxaAcerto * 100).toFixed(0)}%)
                        </span>
                      ) : (
                        <span className="text-amber-700 font-medium">
                          Sem base de questões (50%)
                        </span>
                      )
                    ) : (
                      <span className="font-mono text-slate-800">
                        {(t.taxaAcerto * 100).toFixed(0)}% ({t.acertos}/
                        {t.questoes})
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">
                    {t.scorePrioridade.toFixed(1)}
                  </td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onIrParaSessao(t.tema, "questoes")}
                      className="px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-md cursor-pointer"
                    >
                      QBank
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* TELEMETRIA DE RITMO & CAPACIDADE SEMANAL */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Telemetria de Ritmo e Capacidade
            </h2>
            <p className="text-sm text-slate-500 mt-0.5 tabular-nums">
              Meta operacional: manter ritmo médio ≤ {META_RITMO_MIN_Q.toFixed(2)} min/Q
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onAlocarBuffer}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <span>Alocar Atrasos no Buffer Day</span>
            </button>

            <button
              type="button"
              onClick={onRebalancear}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4 text-slate-500" />
              <span>Rebalancear Excedentes</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">Ritmo Médio</div>
            <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
              {pacing.minPorQ.toFixed(2)} <span className="text-sm font-normal text-slate-500">min/Q</span>
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">
              Meta ≤ {META_RITMO_MIN_Q.toFixed(2)} min/Q
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">Aproveitamento</div>
            <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
              {pacing.pctAcerto.toFixed(1)}%
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">
              {pacing.totalAcertos}/{pacing.totalQ} acertos
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">Tempo Total</div>
            <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
              {pacing.totalMin} <span className="text-sm font-normal text-slate-500">min</span>
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">
              {sessoes.length} sessões registradas
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60">
            <div className="text-xs font-medium text-slate-500">Status do Ritmo</div>
            <div
              className={`text-lg font-semibold mt-1 ${
                pacing.dentroMeta ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {pacing.totalQ === 0
                ? "Aguardando dados"
                : pacing.dentroMeta
                  ? "Dentro da Meta"
                  : "Acima da Meta"}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Buffer Day: {bufferAtivo ? "Ativo" : "Inativo"}
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
          <span className="font-semibold text-slate-800">Último registro:</span>{" "}
          {ultimoRebalanceamento}
        </p>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Capacidade por Dia da Semana
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Domingo = 0h padrão (dia de descanso / reserva) · Total semanal:{" "}
              <strong className="text-slate-900">{totalHorasSemana.toFixed(1)}h</strong>
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={bufferEdit}
              onChange={(e) => setBufferEdit(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            <span>Ativar Buffer Day para atrasos</span>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mt-5">
          {DIAS_ORDEM.map((dia) => (
            <div key={dia}>
              <label
                htmlFor={`dia-${dia}`}
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                {dia} (horas)
              </label>
              <input
                id={`dia-${dia}`}
                type="number"
                step={0.5}
                min={0}
                max={14}
                value={horasEdit[dia] ?? 0}
                onChange={(e) =>
                  setHorasEdit((prev) => ({
                    ...prev,
                    [dia]: Math.max(0, Number(e.target.value || 0)),
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSalvar}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Capacidade Semanal</span>
          </button>

          {salvoAviso && (
            <span className="text-sm font-medium text-emerald-700">
              Capacidade semanal salva localmente.
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
