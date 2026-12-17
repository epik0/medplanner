import { useEffect, useMemo, useState } from "react";
import { AlertCircle, BookOpen, Plus, Trash2, X } from "lucide-react";
import type {
  QuestaoErrada,
  SessaoEstudo,
  TemaEdital,
  TipoEstudo,
} from "../types";

interface SessaoModalProps {
  aberto: boolean;
  temas: TemaEdital[];
  temaInicial?: string;
  onFechar: () => void;
  onSalvar: (
    sessao: Omit<SessaoEstudo, "id" | "data">,
    dataRealizacao?: string
  ) => void;
}

const TIPOS_ESTUDO: { value: TipoEstudo; label: string }[] = [
  { value: "Estudo Inicial", label: "Estudo Inicial (Teoria + Questões)" },
  { value: "Revisão Espaçada", label: "Revisão Espaçada (FSRS)" },
  { value: "Bateria QBank", label: "Bateria de Questões (QBank)" },
  { value: "Simulado Direcionado", label: "Simulado Direcionado" },
];

const MOTIVOS_GERAIS = [
  { value: "", label: "Nenhum erro relevante / Acerto sólido" },
  { value: "Falha Teórica", label: "Falha Teórica" },
  { value: "Pegadinha", label: "Pegadinha da Banca" },
  { value: "Falta de Atenção", label: "Falta de Atenção" },
  { value: "Excesso de Confiança", label: "Excesso de Confiança" },
  { value: "Lacuna", label: "Lacuna de Memória" },
  { value: "Tempo de Prova", label: "Tempo de Prova" },
];

const MOTIVOS_QUESTAO_ERRADA = [
  "Pegadinha da Banca / Distrator",
  "Falha Teórica / Desconhecimento",
  "Falta de Atenção / Leitura Rápida",
  "Lacuna de Memória",
  "Tempo Esgotado / Pressa",
];

function hojeIsoLocal(): string {
  const dt = new Date();
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function SessaoModal({
  aberto,
  temas,
  temaInicial,
  onFechar,
  onSalvar,
}: SessaoModalProps) {
  const [temaNome, setTemaNome] = useState("");
  const [tipoEstudo, setTipoEstudo] = useState<TipoEstudo>("Revisão Espaçada");
  const [dataRealizacao, setDataRealizacao] = useState(hojeIsoLocal);
  const [horas, setHoras] = useState("0");
  const [mins, setMins] = useState("30");
  const [dificuldade, setDificuldade] = useState<1 | 2 | 3>(2);
  const [semFiltroQbank, setSemFiltroQbank] = useState(false);
  const [questoes, setQuestoes] = useState("15");
  const [acertos, setAcertos] = useState("12");
  const [fsrs, setFsrs] = useState<number>(3);
  const [erroGeral, setErroGeral] = useState("");
  const [questoesErradas, setQuestoesErradas] = useState<QuestaoErrada[]>([]);
  const [aviso, setAviso] = useState<string | null>(null);

  useEffect(() => {
    if (!aberto) return;
    setDataRealizacao(hojeIsoLocal());
    if (temaInicial) {
      setTemaNome(temaInicial);
    } else if (!temaNome && temas[0]) {
      setTemaNome(temas[0].tema);
    }
    setAviso(null);
  }, [aberto, temaInicial, temas]);

  const temaSelecionadoObj = useMemo(
    () =>
      temas.find(
        (t) => t.tema.toLowerCase() === temaNome.trim().toLowerCase()
      ) || null,
    [temas, temaNome]
  );

  if (!aberto) return null;

  const qNum = semFiltroQbank ? 0 : Math.max(0, Number(questoes || 0));
  const aNum = semFiltroQbank
    ? 0
    : Math.max(0, Math.min(qNum, Number(acertos || 0)));
  const pctAcerto = qNum > 0 ? Math.round((aNum / qNum) * 100) : null;

  const pctClass =
    pctAcerto === null
      ? "text-slate-500"
      : pctAcerto < 60
        ? "text-red-700"
        : pctAcerto < 80
          ? "text-amber-700"
          : "text-emerald-700";

  const pctLabel =
    pctAcerto === null
      ? "—%"
      : pctAcerto < 60
        ? `Falha (<60% de acerto) · ${pctAcerto}%`
        : pctAcerto < 80
          ? `Atenção (60–79% de acerto) · ${pctAcerto}%`
          : `Excelente (≥80% de acerto) · ${pctAcerto}%`;

  function handleAddQuestaoErrada() {
    setQuestoesErradas((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        enunciado: "",
        alternativaMarcada: "",
        alternativaCorreta: "",
        motivo: MOTIVOS_QUESTAO_ERRADA[0],
        mnemonico: "",
      },
    ]);
  }

  function handleUpdateQuestaoErrada(
    id: string,
    campo: keyof QuestaoErrada,
    valor: string
  ) {
    setQuestoesErradas((prev) =>
      prev.map((q) => (q.id === id ? { ...q, [campo]: valor } : q))
    );
  }

  function handleRemoveQuestaoErrada(id: string) {
    setQuestoesErradas((prev) => prev.filter((q) => q.id !== id));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nomeTrim = temaNome.trim();
    const totalMin = Math.max(0, Number(horas || 0)) * 60 + Math.max(0, Number(mins || 0));

    if (!nomeTrim) {
      setAviso("Selecione ou digite o tema estudado.");
      return;
    }
    if (totalMin <= 0) {
      setAviso("Informe pelo menos 1 minuto de tempo gasto.");
      return;
    }

    const erradasValidas = questoesErradas.filter(
      (q) =>
        q.enunciado.trim() ||
        q.alternativaMarcada.trim() ||
        q.alternativaCorreta.trim() ||
        q.mnemonico.trim()
    );

    onSalvar(
      {
        tema: nomeTrim,
        minutos: totalMin,
        questoes: qNum,
        acertos: aNum,
        fsrs,
        erro: erroGeral,
        tipoEstudo,
        dificuldade,
        semFiltroQbank,
        questoesErradas: erradasValidas,
      },
      dataRealizacao
    );

    setQuestoesErradas([]);
    setErroGeral("");
    setAviso(null);
    onFechar();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-sessao-titulo"
    >
      <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-blue-700" />
            <div>
              <h2
                id="modal-sessao-titulo"
                className="text-base font-semibold text-slate-900"
              >
                Registrar Sessão de Estudo / Questões
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar modal"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto p-6 space-y-5"
        >
          <div>
            <label
              htmlFor="modal-sessao-tema"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
            >
              Selecionar Tema
            </label>
            <input
              id="modal-sessao-tema"
              type="text"
              list="modal-sessao-datalist"
              value={temaNome}
              onChange={(e) => setTemaNome(e.target.value)}
              placeholder="Digite ou escolha um tema do edital..."
              required
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
            <datalist id="modal-sessao-datalist">
              {temas.map((t) => (
                <option
                  key={t.id}
                  value={t.tema}
                >{`[${t.bloco} · ${t.prioridade}] ${t.tema}`}</option>
              ))}
            </datalist>
            {temaSelecionadoObj && (
              <p className="mt-1 text-xs text-slate-500">
                {temaSelecionadoObj.bloco} · {temaSelecionadoObj.area} ·{" "}
                {temaSelecionadoObj.prioridade}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="modal-sessao-tipo"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
              >
                Tipo de Estudo
              </label>
              <select
                id="modal-sessao-tipo"
                value={tipoEstudo}
                onChange={(e) => setTipoEstudo(e.target.value as TipoEstudo)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              >
                {TIPOS_ESTUDO.map((tp) => (
                  <option key={tp.value} value={tp.value}>
                    {tp.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="modal-sessao-data"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
              >
                Data de Realização
              </label>
              <input
                id="modal-sessao-data"
                type="date"
                value={dataRealizacao}
                onChange={(e) => setDataRealizacao(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg tabular-nums"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Tempo Gasto
              </span>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <input
                    aria-label="Horas gastas"
                    type="number"
                    min={0}
                    max={24}
                    value={horas}
                    onChange={(e) => setHoras(e.target.value)}
                    className="w-full px-2.5 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg pr-7"
                  />
                  <span className="absolute right-2.5 top-2.5 text-xs text-slate-400">
                    h
                  </span>
                </div>
                <div className="relative">
                  <input
                    aria-label="Minutos gastos"
                    type="number"
                    min={0}
                    max={59}
                    value={mins}
                    onChange={(e) => setMins(e.target.value)}
                    className="w-full px-2.5 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg pr-9"
                  />
                  <span className="absolute right-2.5 top-2.5 text-xs text-slate-400">
                    min
                  </span>
                </div>
              </div>
            </div>
          </div>

          {tipoEstudo === "Revisão Espaçada" && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-3.5 py-2.5 text-xs text-blue-900">
              <strong>Repetição Espaçada (FSRS):</strong> O sistema recalculará
              a estabilidade de memória e agendará a próxima revisão com base na
              dificuldade e taxa de acerto.
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Dificuldade do Tema (1 a 3)
              </span>
              <span className="text-xs font-semibold text-slate-700">
                {dificuldade === 1
                  ? "1/3 · Fácil"
                  : dificuldade === 2
                    ? "2/3 · Média"
                    : "3/3 · Difícil"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { v: 1 as const, titulo: "1 · Fácil", sub: "Alta afinidade" },
                { v: 2 as const, titulo: "2 · Médio", sub: "Média dificuldade" },
                { v: 3 as const, titulo: "3 · Difícil", sub: "Alta dificuldade" },
              ].map((op) => {
                const ativo = dificuldade === op.v;
                return (
                  <button
                    key={op.v}
                    type="button"
                    onClick={() => setDificuldade(op.v)}
                    className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      ativo
                        ? "border-blue-700 bg-blue-50 text-blue-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-sm font-semibold">{op.titulo}</div>
                    <div className="text-xs text-slate-500">{op.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={semFiltroQbank}
              onChange={(e) => setSemFiltroQbank(e.target.checked)}
              className="rounded border-slate-300 text-blue-700"
            />
            <span className="text-sm font-medium text-slate-800">
              Tema sem filtro no QBank (Estudo puramente conceitual / Flashcards)
            </span>
          </label>

          {!semFiltroQbank && (
            <div className="border border-slate-200 rounded-lg p-4 space-y-3 bg-slate-50/50">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="modal-sessao-q"
                      className="text-xs font-medium text-slate-700"
                    >
                      Questões Feitas
                    </label>
                    {temaSelecionadoObj && (
                      <span className="text-xs text-slate-500 tabular-nums">
                        Sugerido: {temaSelecionadoObj.qtsSugeridas} qts
                      </span>
                    )}
                  </div>
                  <input
                    id="modal-sessao-q"
                    type="number"
                    min={0}
                    value={questoes}
                    onChange={(e) => setQuestoes(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-sessao-acertos"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Acertos
                  </label>
                  <input
                    id="modal-sessao-acertos"
                    type="number"
                    min={0}
                    value={acertos}
                    onChange={(e) => setAcertos(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className={`text-xs font-semibold tabular-nums ${pctClass}`}>
                {pctLabel}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Resultado da Sessão no Algoritmo FSRS
              </span>
              <span className="text-xs text-slate-500">Escala 1 a 4</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { v: 1, titulo: "[1] Novamente", sub: "Errei / Esqueci" },
                { v: 2, titulo: "[2] Difícil", sub: "Com esforço" },
                { v: 3, titulo: "[3] Bom", sub: "Lembrei bem" },
                { v: 4, titulo: "[4] Fácil", sub: "Dominado" },
              ].map((op) => {
                const ativo = fsrs === op.v;
                return (
                  <button
                    key={op.v}
                    type="button"
                    onClick={() => setFsrs(op.v)}
                    className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      ativo
                        ? "border-blue-700 bg-blue-50 text-blue-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-xs font-semibold">{op.titulo}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {op.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-sessao-erro-geral"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
            >
              Motivo Principal Geral da Sessão (Mentoria)
            </label>
            <select
              id="modal-sessao-erro-geral"
              value={erroGeral}
              onChange={(e) => setErroGeral(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            >
              {MOTIVOS_GERAIS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-semibold text-slate-900">
                  Mapeamento de Erros (Caderno de Erros)
                </span>
              </div>
              <button
                type="button"
                onClick={handleAddQuestaoErrada}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Adicionar Questão Errada</span>
              </button>
            </div>

            {questoesErradas.length === 0 ? (
              <p className="text-xs text-slate-500 border border-dashed border-slate-200 rounded-lg px-3.5 py-3 text-center">
                Nenhuma questão errada mapeada nesta sessão. Clique em
                &quot;+ Adicionar Questão Errada&quot; para registrar detalhes das
                pegadinhas.
              </p>
            ) : (
              <div className="space-y-3">
                {questoesErradas.map((item, idx) => (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded-lg p-3.5 bg-slate-50 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-800">
                        Questão Errada #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestaoErrada(item.id)}
                        className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                        aria-label={`Remover questão errada ${idx + 1}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <textarea
                      rows={2}
                      value={item.enunciado}
                      onChange={(e) =>
                        handleUpdateQuestaoErrada(
                          item.id,
                          "enunciado",
                          e.target.value
                        )
                      }
                      placeholder="Descreva o caso clínico ou a dúvida da questão..."
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={item.alternativaMarcada}
                        onChange={(e) =>
                          handleUpdateQuestaoErrada(
                            item.id,
                            "alternativaMarcada",
                            e.target.value
                          )
                        }
                        placeholder="Alternativa marcada (Seu erro)"
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                      <input
                        type="text"
                        value={item.alternativaCorreta}
                        onChange={(e) =>
                          handleUpdateQuestaoErrada(
                            item.id,
                            "alternativaCorreta",
                            e.target.value
                          )
                        }
                        placeholder="Alternativa correta (Gabarito)"
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <select
                        value={item.motivo}
                        onChange={(e) =>
                          handleUpdateQuestaoErrada(
                            item.id,
                            "motivo",
                            e.target.value
                          )
                        }
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                      >
                        {MOTIVOS_QUESTAO_ERRADA.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>

                      <input
                        type="text"
                        value={item.mnemonico}
                        onChange={(e) =>
                          handleUpdateQuestaoErrada(
                            item.id,
                            "mnemonico",
                            e.target.value
                          )
                        }
                        placeholder="Mnemônico / Anotação de fixação"
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {aviso && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {aviso}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onFechar}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
            >
              Salvar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
