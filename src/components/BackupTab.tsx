import { useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import type { EstadoApp } from "../types";

interface BackupTabProps {
  estado: EstadoApp;
  temaVisual: "claro" | "escuro";
  onImportarEstado: (
    novoEstado: Partial<EstadoApp>,
    temaImportado?: "claro" | "escuro"
  ) => void;
  onResetarEstado: () => void;
}

interface PayloadBackupJson extends Partial<EstadoApp> {
  versaoBackup?: string;
  exportadoEm?: string;
  temaVisual?: "claro" | "escuro";
}

export function BackupTab({
  estado,
  temaVisual,
  onImportarEstado,
  onResetarEstado,
}: BackupTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mensagem, setMensagem] = useState<{
    tipo: "ok" | "erro";
    texto: string;
  } | null>(null);
  const [confirmandoReset, setConfirmandoReset] = useState(false);

  function handleExportar() {
    const payload: PayloadBackupJson = {
      versaoBackup: "medplanner-json-v2",
      exportadoEm: new Date().toISOString(),
      temaVisual,
      ...estado,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medplanner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMensagem({
      tipo: "ok",
      texto:
        "Backup .json exportado com sucesso (compatível com o computador local e com o GitHub Pages).",
    });
  }

  function handleImportar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      !file.name.toLowerCase().endsWith(".json") &&
      file.type !== "application/json"
    ) {
      setMensagem({
        tipo: "erro",
        texto: "Selecione apenas arquivos no formato .json.",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(
          String(reader.result || "{}")
        ) as PayloadBackupJson;
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Formato inválido");
        }
        const temEstruturaValida =
          Array.isArray(parsed.temas) ||
          Array.isArray(parsed.sessoes) ||
          Array.isArray(parsed.simulados) ||
          (parsed.horasSemana && typeof parsed.horasSemana === "object") ||
          (parsed.metaConfig && typeof parsed.metaConfig === "object");
        if (!temEstruturaValida) {
          throw new Error("Estrutura do MedPlanner não reconhecida");
        }

        const {
          versaoBackup: _vb,
          exportadoEm: _ee,
          temaVisual: temaImp,
          ...estadoLimpo
        } = parsed;

        onImportarEstado(
          estadoLimpo,
          temaImp === "claro" || temaImp === "escuro" ? temaImp : undefined
        );
        setMensagem({
          tipo: "ok",
          texto: `Backup "${file.name}" (.json) restaurado com sucesso.`,
        });
      } catch {
        setMensagem({
          tipo: "erro",
          texto: "Arquivo .json inválido ou incompatível com o MedPlanner.",
        });
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  }

  function handleConfirmarReset() {
    onResetarEstado();
    setConfirmandoReset(false);
    setMensagem({
      tipo: "ok",
      texto: "Estado local restaurado para os valores padrão.",
    });
  }

  const previewJson = JSON.stringify(
    {
      formatoBackup: "medplanner-json-v2 (.json)",
      temaVisual,
      sessoes: estado.sessoes.length,
      simulados: estado.simulados.length,
      temas: estado.temas.length,
      bancas: estado.bancas.length,
      horasSemana: estado.horasSemana,
      pesosBancas: estado.pesosBancas,
      metaConfig: estado.metaConfig,
      bufferAtivo: estado.bufferAtivo,
      ultimoRebalanceamento: estado.ultimoRebalanceamento,
      ultimasSessoes: estado.sessoes.slice(-3),
      ultimosSimulados: estado.simulados.slice(-3),
    },
    null,
    2
  );

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="pb-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">
            Backup e Sincronização (.json)
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Suas alterações ficam salvas automaticamente no navegador (localStorage) tanto no PC local quanto no GitHub Pages. Todo backup exportado ou importado utiliza exclusivamente o formato .json unificado.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportar}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Exportar Backup JSON</span>
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
            <Upload className="w-4 h-4 text-slate-500" />
            <span>Importar Backup JSON</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.JSON,application/json"
              onChange={handleImportar}
              className="sr-only"
            />
          </label>

          {!confirmandoReset ? (
            <button
              type="button"
              onClick={() => setConfirmandoReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-700 bg-white border border-red-200 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Resetar Estado Local</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
              <span className="text-xs font-medium text-red-800">
                Apagar sessões e simulados?
              </span>
              <button
                type="button"
                onClick={handleConfirmarReset}
                className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer"
              >
                Confirmar
              </button>
              <button
                type="button"
                onClick={() => setConfirmandoReset(false)}
                className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>

        {mensagem && (
          <div
            className={`mt-4 text-sm px-3.5 py-2.5 rounded-lg border ${
              mensagem.tipo === "ok"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            {mensagem.texto}
          </div>
        )}

        <div className="mt-5">
          <div className="text-xs font-medium text-slate-500 mb-2">
            Resumo do Estado Atual
          </div>
          <pre className="bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed p-4 rounded-lg overflow-auto max-h-[340px]">
            {previewJson}
          </pre>
        </div>
      </section>
    </div>
  );
}
