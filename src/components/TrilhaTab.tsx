import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, Plus, Trash2 } from "lucide-react";
import { META_RITMO_MIN_Q } from "../data/initialData";
import type { SessaoEstudo, TemaEdital } from "../types";
import {
  filtrarSessoesPorPeriodo,
  type PeriodoFiltro,
} from "../utils/planner";

interface TrilhaTabProps {
  temas: TemaEdital[];
  sessoes: SessaoEstudo[];
  prefillTema: { nome: string; focus: "questoes" | "minutos"; seq: number } | null;
  onAddSessao: (sessao: Omit<SessaoEstudo, "id" | "data">) => void;
  onDeleteSessao: (id: string) => void;
}

const ERRO_OPCOES = [
  { value: "", label: "Sem erro / Acerto pleno" },
  { value: "Falha Teórica", label: "Falha Teórica" },
  { value: "Pegadinha", label: "Pegadinha" },
  { value: "Falta de Atenção", label: "Falta de Atenção" },
  { value: "Excesso de Confiança", label: "Excesso de Confiança" },
  { value: "Lacuna", label: "Lacuna" },
  { value: "Tempo de Prova", label: "Tempo de Prova" },
];

export function TrilhaTab({
  temas,
  sessoes,
  prefillTema,
  onAddSessao,
  onDeleteSessao,
}: TrilhaTabProps) {
  const [tema, setTema] = useState("");
  const [minutos, setMinutos] = useState("30");
  const [questoes, setQuestoes] = useState("15");
  const [acertos, setAcertos] = useState("12");
  const [fsrs, setFsrs] = useState("3");
  const [erro, setErro] = useState("");
  const [periodo, setPeriodo] = useState<PeriodoFiltro>("todos");
  const [formAviso, setFormAviso] = useState<string | null>(null);

  const minutosRef = useRef<HTMLInputElement>(null);
  const questoesRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!prefillTema) return;
    setTema(prefillTema.nome);
    const timer = window.setTimeout(() => {
      if (prefillTema.focus === "questoes") {
        questoesRef.current?.focus();
      } else {
        minutosRef.current?.focus();
      }
    }, 50);
    return () => window.clearTimeout(timer);
  }, [prefillTema]);

  const sessoesFiltradas = filtrarSessoesPorPeriodo(sessoes, periodo)
    .slice()
    .reverse();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const temaTrim = tema.trim();
    const minNum = Number(minutos);
    const qNum = Number(questoes);
    const aNum = Number(acertos);
    const fsrsNum = Number(fsrs);

    if (!temaTrim) {
      setFormAviso("Informe o tema estudado.");
      return;
    }
    if (!Number.isFinite(minNum) || minNum <= 0) {
      setFormAviso("Os minutos devem ser maiores que zero.");
      return;
    }
    if (!Number.isFinite(qNum) || qNum < 0) {
      setFormAviso("A quantidade de questões deve ser zero ou maior.");
      return;
    }

    onAddSessao({
      tema: temaTrim,
      minutos: minNum,
      questoes: qNum,
      acertos: Math.max(0, Math.min(aNum, qNum)),
      fsrs: fsrsNum,
      erro,
    });

    setFormAviso(null);
    setTema("");
    setMinutos("30");
    setQuestoes("15");
    setAcertos("12");
    setFsrs("3");
    setErro("");
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Registrar Sessão de Estudo
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Atualiza o progresso do tema no edital, agenda FSRS e recalcula o ritmo.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="sessao-tema"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Tema
            </label>
            <input
              id="sessao-tema"
              type="text"
              list="datalist-temas"
              value={tema}
              onChange={(e) => setTema(e.target.value)}
              placeholder="Ex.: Sífilis"
              required
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
            <datalist id="datalist-temas">
              {temas.map((t) => (
                <option key={t.id} value={t.tema} />
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sessao-minutos"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Minutos gastos
              </label>
              <input
                ref={minutosRef}
                id="sessao-minutos"
                type="number"
                min={1}
                value={minutos}
                onChange={(e) => setMinutos(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="sessao-questoes"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Questões feitas
              </label>
              <input
                ref={questoesRef}
                id="sessao-questoes"
                type="number"
                min={0}
                value={questoes}
                onChange={(e) => setQuestoes(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sessao-acertos"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Acertos
              </label>
              <input
                id="sessao-acertos"
                type="number"
                min={0}
                value={acertos}
                onChange={(e) => setAcertos(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="sessao-fsrs"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Avaliação FSRS
              </label>
              <select
                id="sessao-fsrs"
                value={fsrs}
                onChange={(e) => setFsrs(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              >
                <option value="1">1 — Novamente (+1d)</option>
                <option value="2">2 — Difícil (+3d)</option>
                <option value="3">3 — Bom (+7d)</option>
                <option value="4">4 — Fácil (+14d)</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="sessao-erro"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Categoria de Erro (opcional)
            </label>
            <select
              id="sessao-erro"
              value={erro}
              onChange={(e) => setErro(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              {ERRO_OPCOES.map((op) => (
                <option key={op.value} value={op.value}>
                  {op.label}
                </option>
              ))}
            </select>
          </div>

          {formAviso && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {formAviso}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Salvar Sessão Local</span>
          </button>
        </form>
      </section>

      <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Histórico de Sessões
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {sessoesFiltradas.length} registro(s) exibido(s) · Meta de ritmo ≤{" "}
              {META_RITMO_MIN_Q.toFixed(2)} min/Q
            </p>
          </div>

          <select
            aria-label="Filtrar período das sessões"
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value as PeriodoFiltro)}
            className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          >
            <option value="todos">Todo o histórico</option>
            <option value="hoje">Hoje</option>
            <option value="7d">Últimos 7 Dias</option>
            <option value="30d">Últimos 30 Dias</option>
          </select>
        </div>

        {sessoesFiltradas.length === 0 ? (
          <div className="py-12 text-center">
            <Clock className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-700">
              Nenhuma sessão encontrada para este filtro
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Registre sua primeira bateria de estudos ou questões ao lado para iniciar a telemetria.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 mt-2">
            {sessoesFiltradas.map((s) => {
              const pct =
                s.questoes > 0 ? ((s.acertos / s.questoes) * 100).toFixed(0) : null;
              const ritmo =
                s.questoes > 0 ? (s.minutos / s.questoes).toFixed(2) : null;
              const dentroRitmo =
                ritmo === null ? true : Number(ritmo) <= META_RITMO_MIN_Q;
              const dataFmt = new Date(s.data).toLocaleDateString("pt-BR");

              return (
                <div
                  key={s.id}
                  className="py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/70 px-2 rounded-lg transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-sm text-slate-900 truncate">
                        {s.tema}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                      <span>{dataFmt}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {s.questoes > 0
                          ? `${s.acertos}/${s.questoes} acertos (${pct}%)`
                          : "Estudo teórico"}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{s.minutos} min</span>
                      {ritmo !== null && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              dentroRitmo
                                ? "text-emerald-700 font-medium"
                                : "text-amber-700 font-medium"
                            }
                          >
                            {ritmo} min/Q ({dentroRitmo ? "No ritmo" : "Acima da meta"})
                          </span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>FSRS {s.fsrs}</span>
                      {s.erro && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-red-700 font-medium">
                            Erro: {s.erro}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteSessao(s.id)}
                    title="Remover sessão"
                    aria-label={`Remover sessão ${s.tema}`}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-md transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
