import "dotenv/config";
import express from "express";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "1mb" }));

const MODELOS_PERMITIDOS = new Set(["gemini-3.5-flash-lite", "gemini-4-hydrogen"]);

app.post("/api/mentor", async (req, res) => {
  const { acao, pergunta, promptAutomatico, contexto, modelo } = req.body ?? {};
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return res.status(503).json({
      error: "GEMINI_API_KEY não configurada no servidor.",
      offlineFallback: true,
    });
  }

  const modeloSelecionado =
    typeof modelo === "string" && MODELOS_PERMITIDOS.has(modelo)
      ? modelo
      : acao === "Gerar foco da semana com Gemini"
        ? "gemini-3.5-flash-lite"
        : "gemini-4-hydrogen";

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const isFocoSemanal =
      acao === "Gerar foco da semana com Gemini" ||
      (contexto && Array.isArray(contexto.filaPrioridade));

    const instrucaoFoco = isFocoSemanal
      ? [
          "Regras obrigatórias para o direcionamento:",
          "1) Priorize no plano os temas com maior scorePrioridade da filaPrioridade.",
          "2) Ajuste o volume e a intensidade de estudo conforme gapCorte, gapMeta e metaQuestoesDia de resumoMeta.",
          "3) Quando semHistorico for true, trate o tema como diagnóstico inicial de questões, nunca como falha confirmada.",
        ].join("\n")
      : "";

    const prompt = [
      `Ação solicitada: ${String(acao || "Consultar IA")}`,
      promptAutomatico ? `Prompt tático da ação:\n${String(promptAutomatico)}` : "",
      pergunta ? `Pergunta do aluno: ${String(pergunta)}` : "",
      instrucaoFoco,
      contexto ? `Contexto de desempenho atual:\n${JSON.stringify(contexto, null, 2)}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const interaction = await ai.interactions.create({
      model: modeloSelecionado,
      input: prompt,
      system_instruction:
        "Você é um preceptor sênior de residência médica no Brasil (R1/Acesso Direto). Responda em português do Brasil de forma objetiva, prática, estruturada em tópicos curtos, citando condutas de estudo, FSRS e metas de ritmo (≤ 2,50 min/questão).",
      store: false,
    });

    const text = interaction.output_text?.trim();
    if (!text) {
      return res.status(502).json({
        error: "Resposta vazia do modelo.",
        offlineFallback: true,
      });
    }

    return res.json({ text, mode: "gemini", model: modeloSelecionado });
  } catch (err) {
    console.error("Erro /api/mentor:", err);
    return res.status(502).json({
      error: "Falha ao consultar Gemini API no servidor.",
      offlineFallback: true,
    });
  }
});

async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const hmrDisabled = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : { server: httpServer },
        ws: hmrDisabled ? false : { server: httpServer },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`MedPlanner server listening on http://localhost:${PORT}`);
  });
}

startServer();
