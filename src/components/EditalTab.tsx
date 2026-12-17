import { useMemo, useState } from "react";
import { Check, ChevronDown, ChevronRight, Search } from "lucide-react";
import type { TemaEdital } from "../types";
import {
  getPrioridadeRank,
  isTemaConcluido,
  normalizarTexto,
  parseNumeroBloco,
} from "../utils/planner";

interface EditalTabProps {
  temas: TemaEdital[];
  onToggleTemaConcluido: (id: number) => void;
  onIrParaSessao: (temaNome: string, focus: "questoes" | "minutos") => void;
}

const ORDEM_AREAS = [
  "Clínica Médica",
  "Cirurgia",
  "G.O",
  "Pediatria",
  "Preventiva",
];

function getPrioridadeTextoClasse(prio: string): string {
  const rank = getPrioridadeRank(prio);
  if (rank === 1) return "text-sky-700";
  if (rank === 2) return "text-emerald-700";
  if (rank === 3) return "text-amber-700";
  if (rank === 4) return "text-red-700";
  return "text-slate-600";
}

export function EditalTab({
  temas,
  onToggleTemaConcluido,
  onIrParaSessao,
}: EditalTabProps) {
  const [busca, setBusca] = useState("");
  const [areaFiltro, setAreaFiltro] = useState("todas");
  const [prioFiltro, setPrioFiltro] = useState("todas");
  const [blocosExpandidos, setBlocosExpandidos] = useState<Set<string>>(
    () => new Set(["Bloco 01"])
  );

  const totalConcluidosGeral = useMemo(
    () => temas.filter(isTemaConcluido).length,
    [temas]
  );

  const pctGeral =
    temas.length > 0
      ? Math.round((totalConcluidosGeral / temas.length) * 100)
      : 0;

  const temasFiltrados = useMemo(() => {
    const q = normalizarTexto(busca);
    return temas.filter((t) => {
      const okBusca =
        !q ||
        normalizarTexto(t.tema).includes(q) ||
        normalizarTexto(t.bloco).includes(q) ||
        normalizarTexto(t.subespecialidade).includes(q);
      const okArea = areaFiltro === "todas" || t.area === areaFiltro;
      const okPrio = prioFiltro === "todas" || t.prioridade === prioFiltro;
      return okBusca && okArea && okPrio;
    });
  }, [temas, busca, areaFiltro, prioFiltro]);

  const blocosOrdenados = useMemo(() => {
    const mapa = new Map<string, TemaEdital[]>();
    for (const t of temasFiltrados) {
      const nomeBloco = String(t.bloco || "Sem Bloco").trim();
      const lista = mapa.get(nomeBloco);
      if (lista) lista.push(t);
      else mapa.set(nomeBloco, [t]);
    }
    return Array.from(mapa.entries()).sort((a, b) => {
      const na = parseNumeroBloco(a[0]);
      const nb = parseNumeroBloco(b[0]);
      if (na !== nb) return na - nb;
      return a[0].localeCompare(b[0], "pt-BR");
    });
  }, [temasFiltrados]);

  function toggleBloco(nome: string) {
    setBlocosExpandidos((prev) => {
      const next = new Set(prev);
      if (next.has(nome)) next.delete(nome);
      else next.add(nome);
      return next;
    });
  }

  function expandirTodos() {
    setBlocosExpandidos(new Set(blocosOrdenados.map(([nome]) => nome)));
  }

  function recolherTodos() {
    setBlocosExpandidos(new Set());
  }

  return (
    <div className="space-y-4">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Grade do Edital e Progresso por Blocos
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Exibindo {temasFiltrados.length} de {temas.length} temas · Concluídos:{" "}
              <strong className="text-slate-900">
                {totalConcluidosGeral}/{temas.length} ({pctGeral}%)
              </strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={expandirTodos}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Expandir todos
            </button>
            <button
              type="button"
              onClick={recolherTodos}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Recolher todos
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar tema, subespecialidade ou bloco (ex: Pré-Natal, Bloco 03)..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              aria-label="Filtrar por área"
              value={areaFiltro}
              onChange={(e) => setAreaFiltro(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              <option value="todas">Todas as Áreas</option>
              {ORDEM_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              aria-label="Filtrar por prioridade"
              value={prioFiltro}
              onChange={(e) => setPrioFiltro(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              <option value="todas">Todas as Prioridades</option>
              <option value="1º Diamante">1º Diamante</option>
              <option value="2º Verde">2º Verde</option>
              <option value="3º Amarelo">3º Amarelo</option>
              <option value="4º Vermelho">4º Vermelho</option>
            </select>
          </div>
        </div>
      </section>

      {blocosOrdenados.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
          Nenhum tema encontrado com os filtros atuais.
        </div>
      ) : (
        <div className="space-y-3">
          {blocosOrdenados.map(([nomeBloco, temasBloco]) => {
            const concluidosBloco = temasBloco.filter(isTemaConcluido).length;
            const totalBloco = temasBloco.length;
            const pctBloco =
              totalBloco > 0 ? Math.round((concluidosBloco / totalBloco) * 100) : 0;
            const isOpen =
              blocosExpandidos.has(nomeBloco) ||
              Boolean(busca.trim()) ||
              areaFiltro !== "todas" ||
              prioFiltro !== "todas";

            const mapaAreas = new Map<string, TemaEdital[]>();
            for (const t of temasBloco) {
              const ar = String(t.area || "Outras").trim();
              const arr = mapaAreas.get(ar);
              if (arr) arr.push(t);
              else mapaAreas.set(ar, [t]);
            }

            const areasNoBloco = Array.from(mapaAreas.keys()).sort((a, b) => {
              const ia = ORDEM_AREAS.indexOf(a);
              const ib = ORDEM_AREAS.indexOf(b);
              if (ia !== -1 && ib !== -1) return ia - ib;
              if (ia !== -1) return -1;
              if (ib !== -1) return 1;
              return a.localeCompare(b, "pt-BR");
            });

            return (
              <section
                key={nomeBloco}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleBloco(nomeBloco)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex flex-wrap items-center justify-between gap-4 bg-white hover:bg-slate-50/70 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-[200px]">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {nomeBloco}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                        {areasNoBloco.length} áreas · {totalBloco} temas
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-1 max-w-sm justify-end">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden min-w-[100px]">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-200"
                        style={{ width: `${pctBloco}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums min-w-[84px] text-right">
                      {concluidosBloco}/{totalBloco} ({pctBloco}%)
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 px-5 py-4 space-y-5 bg-slate-50/40">
                    {areasNoBloco.map((areaNome) => {
                      const listaArea = (mapaAreas.get(areaNome) || [])
                        .slice()
                        .sort((a, b) => {
                          const pa = getPrioridadeRank(a.prioridade);
                          const pb = getPrioridadeRank(b.prioridade);
                          if (pa !== pb) return pa - pb;
                          return a.tema.localeCompare(b.tema, "pt-BR");
                        });
                      const conclArea = listaArea.filter(isTemaConcluido).length;

                      return (
                        <div key={areaNome} className="space-y-2">
                          <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                            <h3 className="text-xs font-semibold text-slate-800">
                              {areaNome}
                            </h3>
                            <span className="text-xs font-mono text-slate-500 tabular-nums">
                              {conclArea}/{listaArea.length} concluídos
                            </span>
                          </div>

                          <div className="divide-y divide-slate-200/70 bg-white border border-slate-200 rounded-lg">
                            {listaArea.map((t) => {
                              const feito = isTemaConcluido(t);
                              const qFeitas = Number(t.questoes || 0);
                              const qSug = Number(t.qtsSugeridas || 0);

                              return (
                                <div
                                  key={t.id}
                                  className="px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={`text-sm font-medium ${
                                          feito
                                            ? "text-emerald-800"
                                            : "text-slate-900"
                                        }`}
                                      >
                                        {t.tema}
                                      </span>
                                    </div>
                                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 tabular-nums">
                                      <span
                                        className={`font-medium ${getPrioridadeTextoClasse(
                                          t.prioridade
                                        )}`}
                                      >
                                        {t.prioridade}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span>
                                        {qSug > 0
                                          ? `${qFeitas}/${qSug} questões`
                                          : `${qFeitas} questões`}
                                      </span>
                                      {t.previsto && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span>Prev: {t.previsto}</span>
                                        </>
                                      )}
                                      {t.proxRev && (
                                        <>
                                          <span aria-hidden="true">·</span>
                                          <span className="text-blue-700">
                                            Rev: {t.proxRev}
                                          </span>
                                        </>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => onToggleTemaConcluido(t.id)}
                                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                                        feito
                                          ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                                      }`}
                                    >
                                      {feito && <Check className="w-3.5 h-3.5" />}
                                      <span>
                                        {feito ? "Concluído" : "Marcar concluído"}
                                      </span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onIrParaSessao(t.tema, "questoes")
                                      }
                                      className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      QBank
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onIrParaSessao(t.tema, "minutos")
                                      }
                                      className="px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      Estudar
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
