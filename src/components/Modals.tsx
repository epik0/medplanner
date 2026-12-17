import { useEffect, useRef, useState } from "react";
import { Compass, Search, X } from "lucide-react";
import type {
  AbaId,
  BancaInfo,
  DesempenhoAreasSimulado,
  SimuladoRegistro,
  TemaEdital,
} from "../types";
import { normalizarTexto } from "../utils/planner";

interface SimuladoModalProps {
  aberto: boolean;
  bancas: BancaInfo[];
  bancaPadraoId: string;
  onFechar: () => void;
  onSalvar: (simulado: Omit<SimuladoRegistro, "id" | "data">) => void;
}

export function SimuladoModal({
  aberto,
  bancas,
  bancaPadraoId,
  onFechar,
  onSalvar,
}: SimuladoModalProps) {
  const [titulo, setTitulo] = useState("");
  const [questoes, setQuestoes] = useState("100");
  const [acertos, setAcertos] = useState("70");
  const [minutos, setMinutos] = useState("240");
  const [banca, setBanca] = useState(bancaPadraoId);
  const [areas, setAreas] = useState<DesempenhoAreasSimulado>({
    clinica: "",
    cirurgia: "",
    go: "",
    pediatria: "",
    preventiva: "",
  });

  useEffect(() => {
    if (aberto) {
      setBanca(bancaPadraoId || bancas[0]?.id || "REVALIDA INEP");
    }
  }, [aberto, bancaPadraoId, bancas]);

  if (!aberto) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = Math.max(1, Number(questoes || 100));
    const a = Math.max(0, Math.min(q, Number(acertos || 0)));
    const m = Math.max(1, Number(minutos || 180));

    onSalvar({
      titulo: titulo.trim() || `Simulado ${banca}`,
      banca,
      questoes: q,
      acertos: a,
      minutos: m,
      areas: {
        clinica: areas.clinica?.trim() || undefined,
        cirurgia: areas.cirurgia?.trim() || undefined,
        go: areas.go?.trim() || undefined,
        pediatria: areas.pediatria?.trim() || undefined,
        preventiva: areas.preventiva?.trim() || undefined,
      },
    });

    setTitulo("");
    setAreas({
      clinica: "",
      cirurgia: "",
      go: "",
      pediatria: "",
      preventiva: "",
    });
    onFechar();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-simulado-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-lg p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200">
          <div>
            <h3
              id="modal-simulado-title"
              className="text-base font-semibold text-slate-900"
            >
              Registrar Simulado
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Rebalanceia automaticamente a fila teórica após o lançamento.
            </p>
          </div>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar modal"
            className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="sim-titulo"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Título / Prova
            </label>
            <input
              id="sim-titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex.: Simulado PSU-MG 2026"
              required
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sim-questoes"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Total de Questões
              </label>
              <input
                id="sim-questoes"
                type="number"
                min={1}
                value={questoes}
                onChange={(e) => setQuestoes(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>
            <div>
              <label
                htmlFor="sim-acertos"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Acertos Totais
              </label>
              <input
                id="sim-acertos"
                type="number"
                min={0}
                value={acertos}
                onChange={(e) => setAcertos(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sim-minutos"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Duração Real (min)
              </label>
              <input
                id="sim-minutos"
                type="number"
                min={1}
                value={minutos}
                onChange={(e) => setMinutos(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>
            <div>
              <label
                htmlFor="sim-banca"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Banca de Referência
              </label>
              <select
                id="sim-banca"
                value={banca}
                onChange={(e) => setBanca(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              >
                {bancas.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.nome}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-600 mb-1.5">
              Aproveitamento % por área (opcional)
            </div>
            <div className="grid grid-cols-5 gap-2">
              {(
                [
                  ["clinica", "Clín."],
                  ["cirurgia", "Cir."],
                  ["go", "G.O."],
                  ["pediatria", "Ped."],
                  ["preventiva", "Prev."],
                ] as const
              ).map(([campo, rotulo]) => (
                <div key={campo}>
                  <label
                    htmlFor={`sim-area-${campo}`}
                    className="block text-[11px] text-slate-500 mb-1"
                  >
                    {rotulo}
                  </label>
                  <input
                    id={`sim-area-${campo}`}
                    type="number"
                    min={0}
                    max={100}
                    placeholder="%"
                    value={areas[campo] ?? ""}
                    onChange={(e) =>
                      setAreas((prev) => ({
                        ...prev,
                        [campo]: e.target.value,
                      }))
                    }
                    className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                  />
                </div>
              ))}
            </div>
          </div>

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
              Salvar e Rebalancear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface CommandPaletteModalProps {
  aberto: boolean;
  temas: TemaEdital[];
  onFechar: () => void;
  onIrAba: (aba: AbaId) => void;
  onIrTemaSessao: (temaNome: string) => void;
}

const ACOES_ABAS: { label: string; aba: AbaId }[] = [
  { label: "Ir para Trilha Diária", aba: "trilha" },
  { label: "Ir para Linha do Tempo & Histórico", aba: "historico" },
  { label: "Ir para Cronograma e Pacing", aba: "cronograma" },
  { label: "Ir para Grade do Edital (Blocos)", aba: "grade" },
  { label: "Ir para Simulados e Bancas", aba: "simulados" },
  { label: "Ir para Mentor IA e Métricas", aba: "mentor" },
  { label: "Ir para Backup JSON", aba: "backup" },
];

export function CommandPaletteModal({
  aberto,
  temas,
  onFechar,
  onIrAba,
  onIrTemaSessao,
}: CommandPaletteModalProps) {
  const [busca, setBusca] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (aberto) {
      setBusca("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [aberto]);

  if (!aberto) return null;

  const q = normalizarTexto(busca);
  const abasFiltradas = ACOES_ABAS.filter((a) =>
    normalizarTexto(a.label).includes(q)
  );
  const temasFiltrados = q
    ? temas
        .filter(
          (t) =>
            normalizarTexto(t.tema).includes(q) ||
            normalizarTexto(t.area).includes(q) ||
            normalizarTexto(t.bloco).includes(q)
        )
        .slice(0, 8)
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Busca rápida"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 pt-20 p-4"
      onClick={onFechar}
    >
      <div
        className="bg-white border border-slate-200 rounded-xl w-full max-w-lg overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Digite uma aba ou tema do edital..."
            className="flex-1 text-sm bg-transparent focus:outline-none text-slate-900"
          />
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar busca"
            className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-2">
          {abasFiltradas.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                Navegação
              </div>
              {abasFiltradas.map((a) => (
                <button
                  key={a.aba}
                  type="button"
                  onClick={() => {
                    onIrAba(a.aba);
                    onFechar();
                  }}
                  className="w-full text-left px-3 py-2 text-sm text-slate-800 hover:bg-blue-50 hover:text-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}

          {temasFiltrados.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                Temas do Edital (abrir na Trilha)
              </div>
              {temasFiltrados.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onIrTemaSessao(t.tema);
                    onFechar();
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="text-sm font-medium text-slate-900">
                    {t.tema}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t.bloco} · {t.area} · {t.prioridade}
                  </div>
                </button>
              ))}
            </div>
          )}

          {abasFiltradas.length === 0 && temasFiltrados.length === 0 && (
            <div className="py-8 text-center text-sm text-slate-500">
              Nenhum resultado para "{busca}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface TourModalProps {
  aberto: boolean;
  onFechar: () => void;
}

const PASSOS_TOUR = [
  {
    titulo: "1. Trilha Diária e FSRS",
    texto: "Registre sessões de estudo ou baterias de questões. O sistema atualiza automaticamente o tema no edital e agenda a próxima revisão FSRS.",
  },
  {
    titulo: "2. Cronograma e Ritmo",
    texto: "Acompanhe seu ritmo médio contra a meta de ≤ 2,50 min/Q, ajuste a carga horária por dia da semana e use o Buffer Day para realocar atrasos.",
  },
  {
    titulo: "3. Grade do Edital por Blocos",
    texto: "Navegue pelos 26 blocos organizados por área e prioridade, marque temas concluídos ou envie qualquer tema direto para o QBank na Trilha.",
  },
  {
    titulo: "4. Simulados e Inteligência de Bancas",
    texto: "Lance simulados completos com notas por área, compare com a nota de corte de 8 bancas e consulte alertas de diretrizes 2016–2024.",
  },
  {
    titulo: "5. Mentor IA e Backup Local",
    texto: "Receba prescrições baseadas nos seus números reais e exporte ou restaure backups em JSON a qualquer momento.",
  },
];

export function TourModal({ aberto, onFechar }: TourModalProps) {
  if (!aberto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onFechar}
    >
      <div
        className="bg-white border border-slate-200 rounded-xl w-full max-w-lg p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-blue-700" />
            <h3 id="tour-title" className="text-base font-semibold text-slate-900">
              Guia Rápido do MedPlanner
            </h3>
          </div>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar tour"
            className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {PASSOS_TOUR.map((p) => (
            <div
              key={p.titulo}
              className="border border-slate-200 rounded-lg p-3 bg-slate-50/50"
            >
              <div className="text-sm font-semibold text-slate-900">
                {p.titulo}
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {p.texto}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onFechar}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
