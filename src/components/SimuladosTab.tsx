import { AlertTriangle, Plus, Trash2 } from "lucide-react";
import { META_RITMO_MIN_Q } from "../data/initialData";
import type { BancaInfo, DiretrizAlerta, SimuladoRegistro } from "../types";

interface SimuladosTabProps {
  simulados: SimuladoRegistro[];
  bancas: BancaInfo[];
  diretrizes: (DiretrizAlerta | string)[];
  bancaSelecionadaId: string;
  onSelectBanca: (id: string) => void;
  onAbrirModalSimulado: () => void;
  onDeleteSimulado: (id: string) => void;
}

const AREAS_ORDEM = [
  "Clínica Médica",
  "Cirurgia",
  "G.O",
  "Pediatria",
  "Preventiva",
];

function getDificuldadeClasse(diff: string): string {
  const d = String(diff || "").toLowerCase();
  if (d.includes("dif")) return "text-red-700";
  if (d.includes("fác") || d.includes("fac")) return "text-emerald-700";
  return "text-amber-700";
}

export function SimuladosTab({
  simulados,
  bancas,
  diretrizes,
  bancaSelecionadaId,
  onSelectBanca,
  onAbrirModalSimulado,
  onDeleteSimulado,
}: SimuladosTabProps) {
  const bancaSel =
    bancas.find((b) => b.id === bancaSelecionadaId) || bancas[0];

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Simulados e Desempenho por Prova
            </h2>
            <p className="text-sm text-slate-500 mt-0.5 tabular-nums">
              {simulados.length} simulado(s) registrado(s) · Compare tempo vs meta ≤{" "}
              {META_RITMO_MIN_Q.toFixed(2)} min/Q e nota de corte da banca.
            </p>
          </div>

          <button
            type="button"
            onClick={onAbrirModalSimulado}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Registrar Simulado</span>
          </button>
        </div>

        {simulados.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Nenhum simulado registrado ainda. Clique em{" "}
            <strong className="text-slate-700">Registrar Simulado</strong> para
            lançar sua primeira prova.
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-3">Data</th>
                  <th className="py-2.5 px-3">Prova / Banca</th>
                  <th className="py-2.5 px-3 text-right">Questões</th>
                  <th className="py-2.5 px-2 text-right">Clín.</th>
                  <th className="py-2.5 px-2 text-right">Cir.</th>
                  <th className="py-2.5 px-2 text-right">G.O.</th>
                  <th className="py-2.5 px-2 text-right">Ped.</th>
                  <th className="py-2.5 px-2 text-right">Prev.</th>
                  <th className="py-2.5 px-3 text-right">Tempo</th>
                  <th className="py-2.5 px-3 text-right">Vel.</th>
                  <th className="py-2.5 px-3 text-right">Corte</th>
                  <th className="py-2.5 pl-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {simulados
                  .slice()
                  .reverse()
                  .map((sim) => {
                    const rit =
                      sim.questoes > 0 ? sim.minutos / sim.questoes : 0;
                    const pct =
                      sim.questoes > 0
                        ? ((sim.acertos / sim.questoes) * 100).toFixed(1)
                        : "0.0";
                    const dtFmt = sim.data
                      ? new Date(sim.data).toLocaleDateString("pt-BR")
                      : "—";
                    const bancaRef = bancas.find(
                      (b) => b.id === sim.banca || b.nome === sim.banca
                    );
                    const corteRef = bancaRef ? bancaRef.corte : "—";
                    const dentroRitmo = rit <= META_RITMO_MIN_Q;

                    return (
                      <tr key={sim.id} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-3 text-slate-600 whitespace-nowrap">
                          {dtFmt}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-medium text-slate-900">
                            {sim.titulo}
                          </div>
                          <div className="text-xs text-slate-500">{sim.banca}</div>
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-slate-800 whitespace-nowrap">
                          {sim.acertos}/{sim.questoes} ({pct}%)
                        </td>
                        <td className="py-3 px-2 text-right font-mono text-slate-600">
                          {sim.areas?.clinica ? `${sim.areas.clinica}%` : "—"}
                        </td>
                        <td className="py-3 px-2 text-right font-mono text-slate-600">
                          {sim.areas?.cirurgia ? `${sim.areas.cirurgia}%` : "—"}
                        </td>
                        <td className="py-3 px-2 text-right font-mono text-slate-600">
                          {sim.areas?.go ? `${sim.areas.go}%` : "—"}
                        </td>
                        <td className="py-3 px-2 text-right font-mono text-slate-600">
                          {sim.areas?.pediatria ? `${sim.areas.pediatria}%` : "—"}
                        </td>
                        <td className="py-3 px-2 text-right font-mono text-slate-600">
                          {sim.areas?.preventiva
                            ? `${sim.areas.preventiva}%`
                            : "—"}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-slate-700 whitespace-nowrap">
                          {sim.minutos} min
                        </td>
                        <td
                          className={`py-3 px-3 text-right font-mono font-medium whitespace-nowrap ${
                            dentroRitmo ? "text-emerald-700" : "text-amber-700"
                          }`}
                        >
                          {rit.toFixed(2)}m/q
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-slate-700">
                          {corteRef}
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteSimulado(sim.id)}
                            aria-label={`Remover simulado ${sim.titulo}`}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-md transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {bancaSel && (
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Inteligência de Banca — O que mais cai
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Análise baseada em {bancaSel.questoesAnalisadas || 150} questões ·
                Nota de corte: <strong className="text-slate-900">{bancaSel.corte}</strong>
              </p>
            </div>

            <select
              aria-label="Selecionar banca de residência"
              value={bancaSel.id}
              onChange={(e) => onSelectBanca(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              {bancas.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nome}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-4 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5">
            {bancaSel.perfil}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
            {AREAS_ORDEM.map((area) => {
              const listaArea = bancaSel.temasPorArea?.[area] || [];
              return (
                <div
                  key={area}
                  className="border border-slate-200 rounded-lg p-4 bg-white"
                >
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {area}
                    </h4>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {listaArea.length} tópicos
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {listaArea.map((item) => (
                      <div key={item.rank + item.tema} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-medium text-slate-800 leading-snug">
                            <span className="font-mono text-slate-500 mr-1">
                              {item.rank}
                            </span>
                            {item.tema}
                          </span>
                          <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums shrink-0">
                            {item.pct}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                          <span>Incidência estimada</span>
                          <span
                            className={`font-semibold ${getDificuldadeClasse(
                              item.diff
                            )}`}
                          >
                            {item.diff}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-200">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Alertas de Atualização de Diretrizes (2016–2024)
            </h3>
            <p className="text-xs text-slate-500">
              Mudanças de protocolo que invalidam gabaritos de provas antigas
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100 mt-2">
          {diretrizes.map((d, i) => {
            if (typeof d === "string") {
              return (
                <div key={i} className="py-3 text-sm text-slate-700">
                  {d}
                </div>
              );
            }
            return (
              <div key={d.titulo} className="py-3.5 first:pt-2 last:pb-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {d.titulo}
                  </span>
                  <span className="text-xs font-mono text-amber-700 font-medium tabular-nums">
                    · Atualização {d.ano}
                  </span>
                </div>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {d.texto}
                </p>
                {d.impacto && (
                  <p className="text-xs text-slate-500 mt-1">
                    <strong className="text-slate-700">Impacto em prova:</strong>{" "}
                    {d.impacto}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
