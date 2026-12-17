import { useEffect, useMemo, useState } from "react";
import { Compass, Moon, Pause, Play, RotateCcw, Search, Sun } from "lucide-react";
import { estadoPadrao, STORAGE_KEY } from "./data/initialData";
import { BackupTab } from "./components/BackupTab";
import { CronogramaTab } from "./components/CronogramaTab";
import { EditalTab } from "./components/EditalTab";
import { HistoricoTab } from "./components/HistoricoTab";
import { MentorTab } from "./components/MentorTab";
import {
  CommandPaletteModal,
  SimuladoModal,
  TourModal,
} from "./components/Modals";
import { SessaoModal } from "./components/SessaoModal";
import { SimuladosTab } from "./components/SimuladosTab";
import { TrilhaTab } from "./components/TrilhaTab";
import { OfflineIndicator, PWAInstallButton } from "./components/PWAInstallButton";
import type {
  AbaId,
  DiaSemana,
  EstadoApp,
  MetaConfig,
  SessaoEstudo,
  SimuladoRegistro,
} from "./types";
import {
  alocarAtrasosNoBuffer,
  calcularPacing,
  calcularProximaRevisao,
  carregarEstado,
  isTemaConcluido,
  mesclarDadosQuestmed,
  normalizarTexto,
  rebalancearTemasEmCascata,
  salvarEstadoLocal,
} from "./utils/planner";

const NAV_ABAS: { id: AbaId; label: string }[] = [
  { id: "trilha", label: "Trilha" },
  { id: "historico", label: "Histórico" },
  { id: "cronograma", label: "Cronograma" },
  { id: "grade", label: "Edital" },
  { id: "simulados", label: "Simulados" },
  { id: "mentor", label: "Mentor IA" },
  { id: "backup", label: "Backup" },
];

export default function App() {
  const [estado, setEstado] = useState<EstadoApp>(() => carregarEstado());
  const [abaAtiva, setAbaAtiva] = useState<AbaId>("trilha");
  const [bancaSelecionadaId, setBancaSelecionadaId] = useState<string>(
    () => estado.bancas[0]?.id || "REVALIDA INEP"
  );

  const [prefillTema, setPrefillTema] = useState<{
    nome: string;
    focus: "questoes" | "minutos";
    seq: number;
  } | null>(null);

  const [modalSessaoAberto, setModalSessaoAberto] = useState(false);
  const [modalSimuladoAberto, setModalSimuladoAberto] = useState(false);
  const [paletteAberta, setPaletteAberta] = useState(false);
  const [tourAberto, setTourAberto] = useState(false);

  const [pomSegundos, setPomSegundos] = useState(25 * 60);
  const [pomRodando, setPomRodando] = useState(false);
  const [temaVisual, setTemaVisual] = useState<"claro" | "escuro">(() => {
    try {
      return localStorage.getItem("medplanner_theme_v1") === "escuro"
        ? "escuro"
        : "claro";
    } catch {
      return "claro";
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", temaVisual === "escuro");
    try {
      localStorage.setItem("medplanner_theme_v1", temaVisual);
    } catch {
      // ignora restrição de armazenamento
    }
  }, [temaVisual]);

  useEffect(() => {
    salvarEstadoLocal(estado);
  }, [estado]);

  useEffect(() => {
    if (!pomRodando) return;
    const id = window.setInterval(() => {
      setPomSegundos((prev) => {
        if (prev <= 1) {
          setPomRodando(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomRodando]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteAberta((v) => !v);
      } else if (e.key === "Escape") {
        setPaletteAberta(false);
        setModalSessaoAberto(false);
        setModalSimuladoAberto(false);
        setTourAberto(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const temasConcluidos = useMemo(
    () => estado.temas.filter(isTemaConcluido).length,
    [estado.temas]
  );
  const pacing = useMemo(() => calcularPacing(estado.sessoes), [estado.sessoes]);

  const pomMin = String(Math.floor(pomSegundos / 60)).padStart(2, "0");
  const pomSeg = String(pomSegundos % 60).padStart(2, "0");

  function handleAddSessao(
    nova: Omit<SessaoEstudo, "id" | "data">,
    dataRealizacao?: string
  ) {
    let dataIso = new Date().toISOString();
    if (dataRealizacao && /^\d{4}-\d{2}-\d{2}$/.test(dataRealizacao)) {
      const hojeLocal = new Date().toLocaleDateString("en-CA");
      if (dataRealizacao !== hojeLocal) {
        dataIso = `${dataRealizacao}T12:00:00.000Z`;
      }
    }
    const registro: SessaoEstudo = {
      ...nova,
      id: crypto.randomUUID(),
      data: dataIso,
    };

    setEstado((prev) => {
      const temaNorm = normalizarTexto(nova.tema);
      const proxRevData = calcularProximaRevisao(nova.fsrs);

      const temasAtualizados = prev.temas.map((t) => {
        if (normalizarTexto(t.tema) !== temaNorm) return t;
        const novasQuestoes = Number(t.questoes || 0) + Number(nova.questoes || 0);
        const novosAcertos = Number(t.acertos || 0) + Number(nova.acertos || 0);
        return {
          ...t,
          status: "Concluído",
          questoes: novasQuestoes,
          acertos: novasQuestoes > 0 ? novosAcertos : t.acertos,
          proxRev: proxRevData,
        };
      });

      const { temas, log } = rebalancearTemasEmCascata(
        temasAtualizados,
        "Nova sessão registrada"
      );

      return {
        ...prev,
        sessoes: [...prev.sessoes, registro],
        temas,
        ultimoRebalanceamento: log,
      };
    });
  }

  function handleDeleteSessao(id: string) {
    setEstado((prev) => ({
      ...prev,
      sessoes: prev.sessoes.filter((s) => s.id !== id),
    }));
  }

  function handleToggleTemaConcluido(id: number) {
    setEstado((prev) => ({
      ...prev,
      temas: prev.temas.map((t) => {
        if (t.id !== id) return t;
        const jaConcluido = isTemaConcluido(t);
        if (jaConcluido) {
          return {
            ...t,
            status: "Não Estudado",
            questoes: 0,
            acertos: null,
          };
        }
        return {
          ...t,
          status: "Concluído",
          questoes:
            Number(t.questoes || 0) > 0
              ? t.questoes
              : Number(t.qtsSugeridas || 15),
        };
      }),
    }));
  }

  function handleIrParaSessao(
    temaNome: string,
    focus: "questoes" | "minutos"
  ) {
    setPrefillTema({ nome: temaNome, focus, seq: Date.now() });
    setAbaAtiva("trilha");
  }

  function handleAlocarBuffer() {
    setEstado((prev) => {
      const { temas, log } = alocarAtrasosNoBuffer(
        prev.temas,
        prev.bufferAtivo
      );
      return { ...prev, temas, ultimoRebalanceamento: log };
    });
  }

  function handleRebalancear(motivo = "Rebalanceamento manual"): string {
    let logGerado = "";
    setEstado((prev) => {
      const { temas, log } = rebalancearTemasEmCascata(prev.temas, motivo);
      logGerado = log;
      return { ...prev, temas, ultimoRebalanceamento: log };
    });
    return logGerado || `${new Date().toLocaleTimeString("pt-BR")} — ${motivo} executado.`;
  }

  function handleSalvarCapacidade(
    horas: Record<DiaSemana, number>,
    bufferAtivo: boolean
  ) {
    setEstado((prev) => ({
      ...prev,
      horasSemana: horas,
      bufferAtivo,
    }));
  }

  function handleSalvarMetaEPesos(
    pesosBancas: Record<string, number>,
    metaConfig: MetaConfig
  ) {
    setEstado((prev) => ({
      ...prev,
      pesosBancas,
      metaConfig,
    }));
  }

  function handleAddSimulado(novo: Omit<SimuladoRegistro, "id" | "data">) {
    const registro: SimuladoRegistro = {
      ...novo,
      id: crypto.randomUUID(),
      data: new Date().toISOString(),
    };

    setEstado((prev) => {
      const { temas, log } = rebalancearTemasEmCascata(
        prev.temas,
        `Simulado ${novo.banca}`
      );
      return {
        ...prev,
        simulados: [...prev.simulados, registro],
        temas,
        ultimoRebalanceamento: log,
      };
    });
  }

  function handleDeleteSimulado(id: string) {
    setEstado((prev) => ({
      ...prev,
      simulados: prev.simulados.filter((s) => s.id !== id),
    }));
  }

  function handleImportarEstado(
    novoEstado: Partial<EstadoApp>,
    temaImportado?: "claro" | "escuro"
  ) {
    const base = structuredClone(estadoPadrao);
    setEstado({
      ...base,
      ...novoEstado,
      temas:
        Array.isArray(novoEstado.temas) && novoEstado.temas.length > 0
          ? novoEstado.temas
          : base.temas,
      bancas:
        Array.isArray(novoEstado.bancas) && novoEstado.bancas.length > 0
          ? novoEstado.bancas
          : base.bancas,
      diretrizes:
        Array.isArray(novoEstado.diretrizes) && novoEstado.diretrizes.length > 0
          ? novoEstado.diretrizes
          : base.diretrizes,
      horasSemana: {
        ...base.horasSemana,
        ...(novoEstado.horasSemana && typeof novoEstado.horasSemana === "object"
          ? novoEstado.horasSemana
          : {}),
      },
      pesosBancas: {
        ...(base.pesosBancas || {}),
        ...(novoEstado.pesosBancas && typeof novoEstado.pesosBancas === "object"
          ? novoEstado.pesosBancas
          : {}),
      },
      metaConfig: {
        ...(base.metaConfig as MetaConfig),
        ...(novoEstado.metaConfig && typeof novoEstado.metaConfig === "object"
          ? novoEstado.metaConfig
          : {}),
      },
      bufferAtivo:
        typeof novoEstado.bufferAtivo === "boolean"
          ? novoEstado.bufferAtivo
          : base.bufferAtivo,
      ultimoRebalanceamento:
        typeof novoEstado.ultimoRebalanceamento === "string"
          ? novoEstado.ultimoRebalanceamento
          : base.ultimoRebalanceamento,
      sessoes: Array.isArray(novoEstado.sessoes) ? novoEstado.sessoes : [],
      simulados: Array.isArray(novoEstado.simulados)
        ? novoEstado.simulados
        : [],
    });
    if (temaImportado === "claro" || temaImportado === "escuro") {
      setTemaVisual(temaImportado);
    }
  }

  function handleMesclarQuestmed(
    payload: Partial<EstadoApp>,
    temaImportado?: "claro" | "escuro"
  ) {
    const res = mesclarDadosQuestmed(estado, payload);
    setEstado(res.novoEstado);
    if (temaImportado === "claro" || temaImportado === "escuro") {
      setTemaVisual(temaImportado);
    }
    return res.resumo;
  }

  function handleResetarEstado() {
    localStorage.removeItem(STORAGE_KEY);
    setEstado(structuredClone(estadoPadrao));
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#trilha"
            onClick={(e) => {
              e.preventDefault();
              setAbaAtiva("trilha");
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            MedPlanner
          </a>

          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-5 overflow-x-auto"
          >
            {NAV_ABAS.map((item) => {
              const ativa = abaAtiva === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAbaAtiva(item.id)}
                  className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    ativa
                      ? "border-blue-700 text-blue-700"
                      : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setPaletteAberta(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Buscar (Ctrl+K)</span>
            </button>
          </div>
        </div>
      </header>

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-600 tabular-nums flex flex-wrap items-center gap-2">
            <span>
              Base local:{" "}
              <strong className="text-slate-900">
                {temasConcluidos}/{estado.temas.length}
              </strong>{" "}
              temas concluídos
            </span>
            <span aria-hidden="true">·</span>
            <span>{estado.bancas.length} bancas mapeadas</span>
            <span aria-hidden="true">·</span>
            <span>
              Ritmo:{" "}
              <strong className="font-mono text-slate-900">
                {pacing.minPorQ.toFixed(2)} min/Q
              </strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 border border-slate-200 bg-slate-50 rounded-lg px-2.5 py-1">
              <span
                className="font-mono text-sm font-semibold text-slate-900 tabular-nums px-1"
                aria-label="Temporizador Pomodoro"
              >
                {pomMin}:{pomSeg}
              </span>
              <button
                type="button"
                onClick={() => setPomRodando((r) => !r)}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded cursor-pointer whitespace-nowrap"
              >
                {pomRodando ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>Iniciar</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPomRodando(false);
                  setPomSegundos(25 * 60);
                }}
                aria-label="Resetar Pomodoro"
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setTemaVisual((t) => (t === "claro" ? "escuro" : "claro"))
              }
              aria-label="Alternar tema claro ou escuro"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              {temaVisual === "escuro" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Tema Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-500" />
                  <span>Tema Escuro</span>
                </>
              )}
            </button>

            <PWAInstallButton />

            <button
              type="button"
              onClick={() => setTourAberto(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-slate-500" />
              <span>Tour</span>
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
        {abaAtiva === "trilha" && (
          <TrilhaTab
            temas={estado.temas}
            sessoes={estado.sessoes}
            prefillTema={prefillTema}
            onAddSessao={handleAddSessao}
            onDeleteSessao={handleDeleteSessao}
          />
        )}

        {abaAtiva === "historico" && (
          <HistoricoTab
            sessoes={estado.sessoes}
            temas={estado.temas}
            onAbrirRegistrar={() => setModalSessaoAberto(true)}
            onDeleteSessao={handleDeleteSessao}
          />
        )}

        {abaAtiva === "cronograma" && (
          <CronogramaTab
            temas={estado.temas}
            bancas={estado.bancas}
            sessoes={estado.sessoes}
            simulados={estado.simulados}
            horasSemana={estado.horasSemana}
            bufferAtivo={estado.bufferAtivo}
            ultimoRebalanceamento={estado.ultimoRebalanceamento}
            pesosBancas={estado.pesosBancas || estadoPadrao.pesosBancas || {}}
            metaConfig={estado.metaConfig || (estadoPadrao.metaConfig as MetaConfig)}
            onAlocarBuffer={handleAlocarBuffer}
            onRebalancear={() => {
              handleRebalancear("Rebalanceamento manual");
            }}
            onSalvarCapacidade={handleSalvarCapacidade}
            onSalvarMetaEPesos={handleSalvarMetaEPesos}
            onIrParaSessao={handleIrParaSessao}
          />
        )}

        {abaAtiva === "grade" && (
          <EditalTab
            temas={estado.temas}
            onToggleTemaConcluido={handleToggleTemaConcluido}
            onIrParaSessao={handleIrParaSessao}
          />
        )}

        {abaAtiva === "simulados" && (
          <SimuladosTab
            simulados={estado.simulados}
            bancas={estado.bancas}
            diretrizes={estado.diretrizes}
            bancaSelecionadaId={bancaSelecionadaId}
            onSelectBanca={setBancaSelecionadaId}
            onAbrirModalSimulado={() => setModalSimuladoAberto(true)}
            onDeleteSimulado={handleDeleteSimulado}
          />
        )}

        {abaAtiva === "mentor" && (
          <MentorTab
            estado={estado}
            bancaSelecionadaId={bancaSelecionadaId}
            onAutoCalibrar={() =>
              handleRebalancear("Auto-Calibrar Cronograma")
            }
            onAbrirModalSessao={() => setModalSessaoAberto(true)}
            onIrParaCronograma={() => setAbaAtiva("cronograma")}
          />
        )}

        {abaAtiva === "backup" && (
          <BackupTab
            estado={estado}
            temaVisual={temaVisual}
            onImportarEstado={handleImportarEstado}
            onMesclarQuestmed={handleMesclarQuestmed}
            onResetarEstado={handleResetarEstado}
          />
        )}
      </main>

      <SessaoModal
        aberto={modalSessaoAberto}
        temas={estado.temas}
        temaInicial={prefillTema?.nome}
        onFechar={() => setModalSessaoAberto(false)}
        onSalvar={handleAddSessao}
      />

      <SimuladoModal
        aberto={modalSimuladoAberto}
        bancas={estado.bancas}
        bancaPadraoId={bancaSelecionadaId}
        onFechar={() => setModalSimuladoAberto(false)}
        onSalvar={handleAddSimulado}
      />

      <CommandPaletteModal
        aberto={paletteAberta}
        temas={estado.temas}
        onFechar={() => setPaletteAberta(false)}
        onIrAba={(aba) => setAbaAtiva(aba)}
        onIrTemaSessao={(nome) => handleIrParaSessao(nome, "questoes")}
      />

      <TourModal aberto={tourAberto} onFechar={() => setTourAberto(false)} />
      <OfflineIndicator />
    </div>
  );
}
