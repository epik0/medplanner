export type AreaMedica =
  | "Clínica Médica"
  | "Cirurgia"
  | "G.O"
  | "Pediatria"
  | "Preventiva";

export type PrioridadeTema =
  | "1º Diamante"
  | "2º Verde"
  | "3º Amarelo"
  | "4º Vermelho";

export type AbaId =
  | "trilha"
  | "historico"
  | "cronograma"
  | "grade"
  | "simulados"
  | "mentor"
  | "backup";

export interface TemaEdital {
  id: number;
  bloco: string;
  prioridade: PrioridadeTema | string;
  area: AreaMedica | string;
  tema: string;
  previsto: string;
  status: string;
  questoes: number;
  acertos: number | null;
  proxRev: string;
  qtsSugeridas: number;
  ciclo: string;
  subespecialidade: string;
  prevalencia: string;
  dificuldade: number;
}

export type TipoEstudo =
  | "Estudo Inicial"
  | "Revisão Espaçada"
  | "Bateria QBank"
  | "Simulado Direcionado";

export interface QuestaoErrada {
  id: string;
  enunciado: string;
  alternativaMarcada: string;
  alternativaCorreta: string;
  motivo: string;
  mnemonico: string;
}

export interface SessaoEstudo {
  id: string;
  data: string;
  tema: string;
  minutos: number;
  questoes: number;
  acertos: number;
  fsrs: number;
  erro: string;
  tipoEstudo?: TipoEstudo;
  dificuldade?: 1 | 2 | 3;
  semFiltroQbank?: boolean;
  origem?: string;
  questoesErradas?: QuestaoErrada[];
}

export interface DesempenhoAreasSimulado {
  clinica?: string;
  cirurgia?: string;
  go?: string;
  pediatria?: string;
  preventiva?: string;
}

export interface SimuladoRegistro {
  id: string;
  data: string;
  banca: string;
  titulo: string;
  questoes: number;
  acertos: number;
  minutos: number;
  areas?: DesempenhoAreasSimulado;
}

export interface BancaTopico {
  rank: string;
  tema: string;
  pct: string;
  diff: string;
}

export interface BancaInfo {
  id: string;
  nome: string;
  corte: string;
  perfil: string;
  questoesAnalisadas: number;
  temasPorArea: Record<string, BancaTopico[]>;
  topTemas: string[];
}

export interface DiretrizAlerta {
  titulo: string;
  ano: string;
  texto: string;
  impacto?: string;
}

export type DiaSemana = "Seg" | "Ter" | "Qua" | "Qui" | "Sex" | "Sab" | "Dom";

export interface MetaConfig {
  bancaAlvoId: string;
  desempenhoAtualPontos: number | null;
  margemSeguranca: number;
  semanasRestantes: number;
  questoesBaseSemana: number;
}

export interface TemaPriorizado extends TemaEdital {
  scorePrioridade: number;
  incidenciaPonderada: number;
  taxaAcerto: number;
  fatorErro: number;
  semHistorico: boolean;
  usouMediaArea?: boolean;
}

export interface ResultadoMetaVsCorte {
  bancaAlvo: string;
  desempenhoAtualPontos: number;
  notaCortePontos: number;
  margemSeguranca: number;
  notaMetaPontos: number;
  gapCorte: number;
  gapMeta: number;
  semanasRestantes: number;
  questoesBaseSemana: number;
  multiplicador: number;
  metaQuestoesSemana: number;
  metaQuestoesDia: number;
  status: "Acima da Meta" | "Acima do Corte (Em Margem)" | "Abaixo do Corte";
}

export interface EstadoApp {
  sessoes: SessaoEstudo[];
  simulados: SimuladoRegistro[];
  temas: TemaEdital[];
  bancas: BancaInfo[];
  diretrizes: (DiretrizAlerta | string)[];
  horasSemana: Record<DiaSemana, number>;
  bufferAtivo: boolean;
  ultimoRebalanceamento: string;
  pesosBancas?: Record<string, number>;
  metaConfig?: MetaConfig;
}
