const STORAGE_KEY = "medplanner_offline_state_v2";
const META_RITMO_MIN_Q = 2.5;

const TEMAS_INICIAIS = [
  { id: 3, bloco: "Bloco 01", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Anemias Hipoproliferativas I", previsto: "18/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 5, bloco: "Bloco 01", prioridade: "1º Diamante", area: "G.O", tema: "Assistência ao Pré-Natal", previsto: "18/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 7, bloco: "Bloco 01", prioridade: "1º Diamante", area: "Pediatria", tema: "Aleitamento Materno", previsto: "21/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 1 },
  { id: 12, bloco: "Bloco 01", prioridade: "1º Diamante", area: "Preventiva", tema: "Indicadores de Saúde", previsto: "21/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 14, bloco: "Bloco 01", prioridade: "1º Diamante", area: "Cirurgia", tema: "Introdução ao Trauma e Atendimento Inicial", previsto: "22/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 1 },
  { id: 1, bloco: "Bloco 01", prioridade: "2º Verde", area: "Clínica Médica", tema: "Avaliação Global do Hemograma", previsto: "22/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 4, bloco: "Bloco 01", prioridade: "2º Verde", area: "G.O", tema: "Modificações do Organismo Materno", previsto: "23/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 9, bloco: "Bloco 01", prioridade: "2º Verde", area: "Pediatria", tema: "Desenvolvimento Infantil", previsto: "23/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 1 },
  { id: 11, bloco: "Bloco 01", prioridade: "2º Verde", area: "Preventiva", tema: "Níveis de Prevenção", previsto: "24/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 15, bloco: "Bloco 01", prioridade: "2º Verde", area: "Cirurgia", tema: "Trauma: Vias Aéreas", previsto: "24/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 16, bloco: "Bloco 01", prioridade: "2º Verde", area: "Cirurgia", tema: "Choque e Ressuscitação Hemostática", previsto: "25/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 86, bloco: "Bloco 01", prioridade: "2º Verde", area: "Preventiva", tema: "Boas Vindas à Preventiva", previsto: "25/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Epidemiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 601, bloco: "Bloco 01", prioridade: "2º Verde", area: "Pediatria", tema: "Alterações no Neurodesenvolvimento - TEA e TDAH", previsto: "28/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 640, bloco: "Bloco 01", prioridade: "2º Verde", area: "Clínica Médica", tema: "Anemias Hipoproliferativas II", previsto: "28/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 644, bloco: "Bloco 01", prioridade: "2º Verde", area: "Cirurgia", tema: "Introdução ao Extensivo e Como Acertar Questões de Prova", previsto: "29/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 6, bloco: "Bloco 01", prioridade: "3º Amarelo", area: "G.O", tema: "Ultrassonografia em Obstetrícia", previsto: "29/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 8, bloco: "Bloco 01", prioridade: "3º Amarelo", area: "Pediatria", tema: "Alimentação Infantil", previsto: "30/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 1 },
  { id: 18, bloco: "Bloco 02", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Neurovascular I: AIT e AVCi", previsto: "25/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Neurologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 22, bloco: "Bloco 02", prioridade: "1º Diamante", area: "G.O", tema: "Anatomia Pélvica Feminina", previsto: "25/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 25, bloco: "Bloco 02", prioridade: "1º Diamante", area: "Pediatria", tema: "Síndrome Nefrítica, Nefrótica, Síndrome Hemolítico Urêmica", previsto: "28/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 3 },
  { id: 28, bloco: "Bloco 02", prioridade: "1º Diamante", area: "Preventiva", tema: "Testes Diagnósticos", previsto: "28/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Epidemiologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 34, bloco: "Bloco 02", prioridade: "1º Diamante", area: "Cirurgia", tema: "Trauma de Tórax", previsto: "29/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 20, bloco: "Bloco 02", prioridade: "2º Verde", area: "Clínica Médica", tema: "Neurovascular II: HSA e AVCh", previsto: "29/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Neurologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 33, bloco: "Bloco 02", prioridade: "2º Verde", area: "Cirurgia", tema: "Trauma: Populações especiais", previsto: "30/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 23, bloco: "Bloco 02", prioridade: "3º Amarelo", area: "G.O", tema: "Embriologia do Sistema Genital Feminino", previsto: "30/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Ginecologia Geral", prevalencia: "Baixa", dificuldade: 2 },
  { id: 24, bloco: "Bloco 02", prioridade: "3º Amarelo", area: "G.O", tema: "Malformações Mullerianas", previsto: "31/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 31, bloco: "Bloco 02", prioridade: "3º Amarelo", area: "Preventiva", tema: "Assistência ao Pré-Natal na APS", previsto: "31/12/2026", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Atenção Primária à Saúde", prevalencia: "Alta", dificuldade: 1 },
  { id: 602, bloco: "Bloco 02", prioridade: "3º Amarelo", area: "Pediatria", tema: "Febre sem Sinais Localizatórios", previsto: "01/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 2 },
  { id: 645, bloco: "Bloco 02", prioridade: "3º Amarelo", area: "Pediatria", tema: "Miscelânea em Nefropediatria", previsto: "01/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 2 },
  { id: 26, bloco: "Bloco 02", prioridade: "4º Vermelho", area: "Pediatria", tema: "Doença Renal Crônica e Lesão Renal Aguda", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 3 },
  { id: 32, bloco: "Bloco 02", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Trauma: Medidas Auxiliares e FAST", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 35, bloco: "Bloco 03", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Sífilis", previsto: "01/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 40, bloco: "Bloco 03", prioridade: "1º Diamante", area: "G.O", tema: "Corrimentos Vaginais", previsto: "01/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 43, bloco: "Bloco 03", prioridade: "1º Diamante", area: "Pediatria", tema: "Alergia Alimentar, Refluxo e Constipação", previsto: "04/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia Pediátrica", prevalencia: "Média", dificuldade: 2 },
  { id: 46, bloco: "Bloco 03", prioridade: "1º Diamante", area: "Preventiva", tema: "Determinação Social do Processo Saúde-Doença e Promoção de Saúde", previsto: "04/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 48, bloco: "Bloco 03", prioridade: "1º Diamante", area: "Cirurgia", tema: "Trauma Abdominal", previsto: "05/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 36, bloco: "Bloco 03", prioridade: "2º Verde", area: "Clínica Médica", tema: "Dispepsia, DRGE e Barret", previsto: "05/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 38, bloco: "Bloco 03", prioridade: "2º Verde", area: "Clínica Médica", tema: "Úlcera péptica, H. pylori e Gastrite Atrófica", previsto: "06/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 41, bloco: "Bloco 03", prioridade: "2º Verde", area: "G.O", tema: "Doença Inflamatória Pélvica Aguda", previsto: "06/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Ginecologia Infecciosa", prevalencia: "Alta", dificuldade: 2 },
  { id: 42, bloco: "Bloco 03", prioridade: "2º Verde", area: "G.O", tema: "Úlceras Genitais", previsto: "07/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 45, bloco: "Bloco 03", prioridade: "2º Verde", area: "Pediatria", tema: "Violência Contra a Criança e o Adolescente", previsto: "07/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 3 },
  { id: 44, bloco: "Bloco 03", prioridade: "3º Amarelo", area: "Pediatria", tema: "Diarreia Crônica e Doenças Funcionais", previsto: "08/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 2 },
  { id: 49, bloco: "Bloco 03", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Trauma Urológico", previsto: "08/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 57, bloco: "Bloco 04", prioridade: "1º Diamante", area: "G.O", tema: "Assistência ao Parto", previsto: "08/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 61, bloco: "Bloco 04", prioridade: "1º Diamante", area: "Pediatria", tema: "Crescimento e Baixa Estatura", previsto: "08/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 1 },
  { id: 65, bloco: "Bloco 04", prioridade: "1º Diamante", area: "Preventiva", tema: "Atenção Primária à Saúde", previsto: "11/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 67, bloco: "Bloco 04", prioridade: "1º Diamante", area: "Preventiva", tema: "Redes de Atenção à Saúde e Níveis de Atenção", previsto: "11/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 69, bloco: "Bloco 04", prioridade: "1º Diamante", area: "Cirurgia", tema: "Trauma Cranioencefálico", previsto: "12/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 3 },
  { id: 52, bloco: "Bloco 04", prioridade: "2º Verde", area: "Clínica Médica", tema: "Introdução às Artrites e Artrite Reumatoide (AR)", previsto: "12/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 53, bloco: "Bloco 04", prioridade: "2º Verde", area: "Clínica Médica", tema: "Espondiloartrites", previsto: "13/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Média", dificuldade: 3 },
  { id: 60, bloco: "Bloco 04", prioridade: "2º Verde", area: "G.O", tema: "Sofrimento Fetal Agudo", previsto: "13/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 3 },
  { id: 63, bloco: "Bloco 04", prioridade: "2º Verde", area: "Pediatria", tema: "Puberdade", previsto: "14/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 1 },
  { id: 68, bloco: "Bloco 04", prioridade: "2º Verde", area: "Cirurgia", tema: "Trauma de Pelve", previsto: "14/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 54, bloco: "Bloco 04", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Artrites Microcristalinas (Gota e CPPD)", previsto: "15/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Média", dificuldade: 2 },
  { id: 55, bloco: "Bloco 04", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Osteoartrite", previsto: "15/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Média", dificuldade: 1 },
  { id: 56, bloco: "Bloco 04", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Fibromialgia", previsto: "18/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Baixa", dificuldade: 1 },
  { id: 62, bloco: "Bloco 04", prioridade: "3º Amarelo", area: "Pediatria", tema: "Obesidade e Síndrome Metabólica", previsto: "18/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 1 },
  { id: 64, bloco: "Bloco 04", prioridade: "3º Amarelo", area: "Pediatria", tema: "Desnutrição e Vitaminas", previsto: "19/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 1 },
  { id: 70, bloco: "Bloco 04", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Trauma Raquimedular", previsto: "19/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 71, bloco: "Bloco 04", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Trauma Musculoesquelético", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 73, bloco: "Bloco 04", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Trauma de Pescoço", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 78, bloco: "Bloco 05", prioridade: "1º Diamante", area: "G.O", tema: "Amenorreia Primária", previsto: "15/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 83, bloco: "Bloco 05", prioridade: "1º Diamante", area: "Pediatria", tema: "Diarreia Aguda", previsto: "15/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 1 },
  { id: 84, bloco: "Bloco 05", prioridade: "1º Diamante", area: "Preventiva", tema: "Classificação dos Estudos Epidemiológicos", previsto: "18/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Epidemiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 87, bloco: "Bloco 05", prioridade: "1º Diamante", area: "Cirurgia", tema: "Trauma: Encerramento", previsto: "18/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 646, bloco: "Bloco 05", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Dor Torácica Coronariana", previsto: "19/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Média", dificuldade: 2 },
  { id: 76, bloco: "Bloco 05", prioridade: "2º Verde", area: "Preventiva", tema: "Rastreamentos", previsto: "19/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Medicina Preventiva e Social", prevalencia: "Alta", dificuldade: 2 },
  { id: 77, bloco: "Bloco 05", prioridade: "2º Verde", area: "G.O", tema: "Fisiologia Menstrual", previsto: "20/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 85, bloco: "Bloco 05", prioridade: "2º Verde", area: "Preventiva", tema: "Associação x Causalidade", previsto: "20/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Epidemiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 605, bloco: "Bloco 05", prioridade: "2º Verde", area: "Cirurgia", tema: "Queimaduras", previsto: "21/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 606, bloco: "Bloco 05", prioridade: "2º Verde", area: "Cirurgia", tema: "Escroto Agudo", previsto: "21/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 79, bloco: "Bloco 05", prioridade: "3º Amarelo", area: "G.O", tema: "Esteroidogênese", previsto: "22/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 82, bloco: "Bloco 05", prioridade: "3º Amarelo", area: "Pediatria", tema: "Traumatismo Cranioentecefálico e Hipertensão Intracraniana", previsto: "22/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 3 },
  { id: 603, bloco: "Bloco 05", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Dor Torácica Não Coronariana", previsto: "25/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Média", dificuldade: 2 },
  { id: 81, bloco: "Bloco 05", prioridade: "4º Vermelho", area: "Pediatria", tema: "Politrauma, Afogamento", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 2 },
  { id: 90, bloco: "Bloco 05", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Priapismo", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 604, bloco: "Bloco 05", prioridade: "4º Vermelho", area: "Pediatria", tema: "Queimaduras", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 97, bloco: "Bloco 06", prioridade: "1º Diamante", area: "G.O", tema: "Amenorreia Secundária", previsto: "22/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 101, bloco: "Bloco 06", prioridade: "1º Diamante", area: "Pediatria", tema: "Pneumonias", previsto: "22/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 102, bloco: "Bloco 06", prioridade: "1º Diamante", area: "Pediatria", tema: "Bronquiolite e Coqueluche", previsto: "25/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 107, bloco: "Bloco 06", prioridade: "1º Diamante", area: "Preventiva", tema: "Estudos Longitudinais: Coorte e Caso-Controle", previsto: "25/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 109, bloco: "Bloco 06", prioridade: "1º Diamante", area: "Cirurgia", tema: "Apendicite Aguda", previsto: "26/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 91, bloco: "Bloco 06", prioridade: "2º Verde", area: "Clínica Médica", tema: "Gasometria Arterial", previsto: "26/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 3 },
  { id: 93, bloco: "Bloco 06", prioridade: "2º Verde", area: "Clínica Médica", tema: "Distúrbios do Sódio", previsto: "27/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 2 },
  { id: 94, bloco: "Bloco 06", prioridade: "2º Verde", area: "Clínica Médica", tema: "Distúrbios do Potássio", previsto: "27/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 2 },
  { id: 99, bloco: "Bloco 06", prioridade: "2º Verde", area: "G.O", tema: "Síndrome dos Ovários Policísticos", previsto: "28/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 1 },
  { id: 100, bloco: "Bloco 06", prioridade: "2º Verde", area: "Pediatria", tema: "Infecções de Vias Aéreas Superiores (IVAS)", previsto: "28/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 106, bloco: "Bloco 06", prioridade: "2º Verde", area: "Preventiva", tema: "Estudos Transversais", previsto: "29/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 108, bloco: "Bloco 06", prioridade: "2º Verde", area: "Cirurgia", tema: "Abdome Agudo: Introdução", previsto: "29/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 1 },
  { id: 113, bloco: "Bloco 06", prioridade: "2º Verde", area: "Cirurgia", tema: "Fios de Sutura", previsto: "01/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 1 },
  { id: 114, bloco: "Bloco 06", prioridade: "2º Verde", area: "Cirurgia", tema: "Anestésicos Locais", previsto: "01/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 98, bloco: "Bloco 06", prioridade: "3º Amarelo", area: "G.O", tema: "Hiperprolactinemia", previsto: "02/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 112, bloco: "Bloco 06", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Cicatrização e Lesões por Pressão", previsto: "02/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 3 },
  { id: 607, bloco: "Bloco 06", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Reações Alérgicas", previsto: "03/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Imunologia", prevalencia: "Média", dificuldade: 2 },
  { id: 103, bloco: "Bloco 06", prioridade: "4º Vermelho", area: "Pediatria", tema: "COVID", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 2 },
  { id: 608, bloco: "Bloco 06", prioridade: "4º Vermelho", area: "Pediatria", tema: "Autoinflamatórias", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 115, bloco: "Bloco 07", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Antibióticos", previsto: "29/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Média", dificuldade: 2 },
  { id: 121, bloco: "Bloco 07", prioridade: "1º Diamante", area: "G.O", tema: "Infecções e Gravidez", previsto: "29/01/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 126, bloco: "Bloco 07", prioridade: "1º Diamante", area: "Pediatria", tema: "Infecções Congênitas", previsto: "01/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 129, bloco: "Bloco 07", prioridade: "1º Diamante", area: "Preventiva", tema: "História e Princípios do SUS", previsto: "01/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 641, bloco: "Bloco 07", prioridade: "1º Diamante", area: "Cirurgia", tema: "Urgências da Vesícula Biliar", previsto: "02/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 117, bloco: "Bloco 07", prioridade: "2º Verde", area: "Clínica Médica", tema: "Anemias Hemolíticas", previsto: "02/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 122, bloco: "Bloco 07", prioridade: "2º Verde", area: "G.O", tema: "Rotura Prematura de Membranas Ovulares", previsto: "03/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 123, bloco: "Bloco 07", prioridade: "2º Verde", area: "G.O", tema: "Violência Sexual", previsto: "03/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 125, bloco: "Bloco 07", prioridade: "2º Verde", area: "Pediatria", tema: "Reanimação Neonatal", previsto: "04/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 127, bloco: "Bloco 07", prioridade: "2º Verde", area: "Pediatria", tema: "Icterícia e Colestase Neonatal", previsto: "04/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 131, bloco: "Bloco 07", prioridade: "2º Verde", area: "Cirurgia", tema: "Câncer de Esôfago", previsto: "05/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 3 },
  { id: 647, bloco: "Bloco 07", prioridade: "2º Verde", area: "Preventiva", tema: "Cardiologia na APS", previsto: "05/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 120, bloco: "Bloco 07", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Oncologia: emergências e cuidados paliativos", previsto: "08/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Oncologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 609, bloco: "Bloco 07", prioridade: "3º Amarelo", area: "G.O", tema: "Interrupção Legal da Gestação", previsto: "08/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 140, bloco: "Bloco 08", prioridade: "1º Diamante", area: "G.O", tema: "Abortamento", previsto: "05/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 141, bloco: "Bloco 08", prioridade: "1º Diamante", area: "G.O", tema: "Gestação Ectópica", previsto: "05/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 144, bloco: "Bloco 08", prioridade: "1º Diamante", area: "Pediatria", tema: "Dermatoses e Infecções de Partes Moles", previsto: "08/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Dermatologia", prevalencia: "Baixa", dificuldade: 3 },
  { id: 146, bloco: "Bloco 08", prioridade: "1º Diamante", area: "Preventiva", tema: "Legislação do SUS I: Leis Orgânicas da Saúde", previsto: "08/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 149, bloco: "Bloco 08", prioridade: "1º Diamante", area: "Cirurgia", tema: "Diverticulite Aguda", previsto: "09/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 132, bloco: "Bloco 08", prioridade: "2º Verde", area: "Clínica Médica", tema: "Cefaleias", previsto: "09/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Neurologia", prevalencia: "Média", dificuldade: 1 },
  { id: 136, bloco: "Bloco 08", prioridade: "2º Verde", area: "Clínica Médica", tema: "Avaliação Geriátrica Ampla", previsto: "10/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Geriatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 138, bloco: "Bloco 08", prioridade: "2º Verde", area: "Clínica Médica", tema: "Doenças hepáticas: CBP, CEP, HAI e Doença de Wilson", previsto: "10/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Média", dificuldade: 1 },
  { id: 143, bloco: "Bloco 08", prioridade: "2º Verde", area: "Pediatria", tema: "Dermatite Atópica e Lesões Benignas do Recém-Nascido", previsto: "11/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Dermatologia", prevalencia: "Média", dificuldade: 3 },
  { id: 148, bloco: "Bloco 08", prioridade: "2º Verde", area: "Cirurgia", tema: "Pancreatite Aguda", previsto: "11/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 153, bloco: "Bloco 08", prioridade: "2º Verde", area: "Cirurgia", tema: "Hernias de Hiato", previsto: "12/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 2 },
  { id: 142, bloco: "Bloco 08", prioridade: "3º Amarelo", area: "G.O", tema: "Doença Trofoblástica Gestacional", previsto: "12/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 1 },
  { id: 152, bloco: "Bloco 08", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Disfagia e Acalasia", previsto: "15/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 2 },
  { id: 610, bloco: "Bloco 08", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Grandes Síndromes Geriátricas", previsto: "15/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Geriatria", prevalencia: "Média", dificuldade: 2 },
  { id: 137, bloco: "Bloco 08", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Avaliação de enzimas hepáticas", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Média", dificuldade: 1 },
  { id: 150, bloco: "Bloco 08", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Abscesso Hepático", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 161, bloco: "Bloco 09", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Cirrose Hepática I", previsto: "12/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 163, bloco: "Bloco 09", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Pneumonia: Adquirida na Comunidade", previsto: "12/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 167, bloco: "Bloco 09", prioridade: "1º Diamante", area: "G.O", tema: "Descolamento Prematuro de Placenta", previsto: "15/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 171, bloco: "Bloco 09", prioridade: "1º Diamante", area: "Pediatria", tema: "Anemia Ferropriva e Talassemia", previsto: "15/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Hematologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 177, bloco: "Bloco 09", prioridade: "1º Diamante", area: "Cirurgia", tema: "Abdome Agudo Obstrutivo", previsto: "16/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 159, bloco: "Bloco 09", prioridade: "2º Verde", area: "Clínica Médica", tema: "Cirrose Hepática II", previsto: "16/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 164, bloco: "Bloco 09", prioridade: "2º Verde", area: "Clínica Médica", tema: "Derrame Pleural", previsto: "17/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 165, bloco: "Bloco 09", prioridade: "2º Verde", area: "Preventiva", tema: "Tabagismo", previsto: "17/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 166, bloco: "Bloco 09", prioridade: "2º Verde", area: "G.O", tema: "Placenta Prévia", previsto: "18/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 170, bloco: "Bloco 09", prioridade: "2º Verde", area: "Pediatria", tema: "Anemia Falciforme", previsto: "18/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Hematologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 172, bloco: "Bloco 09", prioridade: "2º Verde", area: "Pediatria", tema: "Hemostasia e Distúrbios Hemorrágicos", previsto: "19/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Hematologia", prevalencia: "Média", dificuldade: 2 },
  { id: 173, bloco: "Bloco 09", prioridade: "2º Verde", area: "Pediatria", tema: "Genética", previsto: "19/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Genética", prevalencia: "Baixa", dificuldade: 2 },
  { id: 175, bloco: "Bloco 09", prioridade: "2º Verde", area: "Preventiva", tema: "Legislação do SUS II: NOBs, NOAS e Pacto pela Saúde", previsto: "22/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 1 },
  { id: 178, bloco: "Bloco 09", prioridade: "2º Verde", area: "Cirurgia", tema: "Abdome Agudo Perfurativo, Vascular e Hemorrágico", previsto: "22/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 481, bloco: "Bloco 09", prioridade: "2º Verde", area: "Cirurgia", tema: "Câncer de Estômago", previsto: "23/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Torácica", prevalencia: "Alta", dificuldade: 2 },
  { id: 168, bloco: "Bloco 09", prioridade: "3º Amarelo", area: "G.O", tema: "Outros Sangramentos de Segunda Metade da Gestação", previsto: "23/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 1 },
  { id: 611, bloco: "Bloco 09", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Coagulação e Hemostasia", previsto: "24/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 156, bloco: "Bloco 09", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Hemoterapia", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 191, bloco: "Bloco 10", prioridade: "1º Diamante", area: "G.O", tema: "Síndromes Hipertensivas na Gestação", previsto: "19/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 193, bloco: "Bloco 10", prioridade: "1º Diamante", area: "G.O", tema: "Sangramento Uterino Anormal", previsto: "19/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 196, bloco: "Bloco 10", prioridade: "1º Diamante", area: "Pediatria", tema: "Suporte Avançado de Vida em Pediatria (PALS)", previsto: "22/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 3 },
  { id: 203, bloco: "Bloco 10", prioridade: "1º Diamante", area: "Cirurgia", tema: "Anatomia da Parede Abdominal e Hérnia Inguinal", previsto: "22/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 648, bloco: "Bloco 10", prioridade: "1º Diamante", area: "Clínica Médica", tema: "HAS : Ambulatorial e Emergências", previsto: "23/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Média", dificuldade: 2 },
  { id: 183, bloco: "Bloco 10", prioridade: "2º Verde", area: "Pediatria", tema: "Hipertensão Arterial Sistêmica (HAS)", previsto: "23/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 185, bloco: "Bloco 10", prioridade: "2º Verde", area: "Clínica Médica", tema: "Insuficiência Cardíaca", previsto: "24/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 187, bloco: "Bloco 10", prioridade: "2º Verde", area: "Clínica Médica", tema: "Espirometria e Asma", previsto: "24/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Média", dificuldade: 2 },
  { id: 189, bloco: "Bloco 10", prioridade: "2º Verde", area: "Clínica Médica", tema: "Doença Pulmonar Obstrutiva Crônica (DPOC)", previsto: "25/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 190, bloco: "Bloco 10", prioridade: "2º Verde", area: "Clínica Médica", tema: "BLS e ACLS", previsto: "25/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Emergências", prevalencia: "Alta", dificuldade: 3 },
  { id: 197, bloco: "Bloco 10", prioridade: "2º Verde", area: "Pediatria", tema: "Cardiopatias Congênitas", previsto: "26/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Cardiologia", prevalencia: "Média", dificuldade: 2 },
  { id: 200, bloco: "Bloco 10", prioridade: "2º Verde", area: "Preventiva", tema: "Legislação do SUS 3: Decreto 7508/11", previsto: "26/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 202, bloco: "Bloco 10", prioridade: "2º Verde", area: "Preventiva", tema: "Medidas de Associação - Exercícios", previsto: "01/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 612, bloco: "Bloco 10", prioridade: "2º Verde", area: "Cirurgia", tema: "Outras Neoplasias Gástricas", previsto: "01/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Alta", dificuldade: 2 },
  { id: 199, bloco: "Bloco 10", prioridade: "3º Amarelo", area: "Pediatria", tema: "Miocardite, Síncope, Insuficiência Cardíaca", previsto: "02/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Cardiologia", prevalencia: "Média", dificuldade: 3 },
  { id: 205, bloco: "Bloco 10", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Hernioplastia Inguinal", previsto: "02/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 210, bloco: "Bloco 10", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Enxertos e Retalhos", previsto: "03/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 649, bloco: "Bloco 10", prioridade: "3º Amarelo", area: "Preventiva", tema: "Rede de Atenção Psicossocial (RAPS)", previsto: "03/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Psiquiatria", prevalencia: "Média", dificuldade: 2 },
  { id: 219, bloco: "Bloco 11", prioridade: "1º Diamante", area: "G.O", tema: "Diabetes na Gestação", previsto: "26/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 223, bloco: "Bloco 11", prioridade: "1º Diamante", area: "Pediatria", tema: "Doenças Exantemáticas", previsto: "26/02/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 1 },
  { id: 227, bloco: "Bloco 11", prioridade: "1º Diamante", area: "Preventiva", tema: "Ensaios Clínicos", previsto: "01/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 236, bloco: "Bloco 11", prioridade: "1º Diamante", area: "Cirurgia", tema: "Urgências endoscópicas", previsto: "01/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 650, bloco: "Bloco 11", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Diabetes: Tratamento", previsto: "02/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Média", dificuldade: 2 },
  { id: 212, bloco: "Bloco 11", prioridade: "2º Verde", area: "Clínica Médica", tema: "Diabetes: Classificação, Diagnóstico e Meta Terapêutica", previsto: "02/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 217, bloco: "Bloco 11", prioridade: "2º Verde", area: "Clínica Médica", tema: "Emergências Hiperglicêmicas (CAD e EHH)", previsto: "03/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Emergências", prevalencia: "Alta", dificuldade: 2 },
  { id: 218, bloco: "Bloco 11", prioridade: "2º Verde", area: "Clínica Médica", tema: "Hiperglicemia Hospitalar", previsto: "03/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Média", dificuldade: 2 },
  { id: 220, bloco: "Bloco 11", prioridade: "2º Verde", area: "G.O", tema: "Infertilidade", previsto: "04/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 221, bloco: "Bloco 11", prioridade: "2º Verde", area: "G.O", tema: "Endometriose", previsto: "04/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 222, bloco: "Bloco 11", prioridade: "2º Verde", area: "Pediatria", tema: "Arboviroses", previsto: "05/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 224, bloco: "Bloco 11", prioridade: "2º Verde", area: "Pediatria", tema: "Cetoacidose Diabética (CAD)", previsto: "05/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Endocrinologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 225, bloco: "Bloco 11", prioridade: "2º Verde", area: "Preventiva", tema: "Financiamento do SUS e Planejamento em Saúde", previsto: "08/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 229, bloco: "Bloco 11", prioridade: "3º Amarelo", area: "Preventiva", tema: "Ética em Pesquisa Clínica", previsto: "08/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 230, bloco: "Bloco 11", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Síndrome Compartimental Intra-Abdominal", previsto: "09/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 231, bloco: "Bloco 11", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Hérnias Incisionais e Fechamento de Parede", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 233, bloco: "Bloco 11", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Outras Hérnias", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 247, bloco: "Bloco 12", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Dislipidemias", previsto: "05/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 251, bloco: "Bloco 12", prioridade: "1º Diamante", area: "G.O", tema: "Incontinência Urinária", previsto: "05/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Uroginecologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 260, bloco: "Bloco 12", prioridade: "1º Diamante", area: "Preventiva", tema: "Revisão Sistemática e Metanálise", previsto: "08/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 262, bloco: "Bloco 12", prioridade: "1º Diamante", area: "Cirurgia", tema: "Pré-Operatório", previsto: "08/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 613, bloco: "Bloco 12", prioridade: "1º Diamante", area: "Pediatria", tema: "Peçonhentos, Raiva e Tétano", previsto: "09/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 3 },
  { id: 243, bloco: "Bloco 12", prioridade: "2º Verde", area: "Clínica Médica", tema: "Síndrome Metabólica e Obesidade", previsto: "09/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 253, bloco: "Bloco 12", prioridade: "2º Verde", area: "G.O", tema: "Prolapso Genital", previsto: "10/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Uroginecologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 255, bloco: "Bloco 12", prioridade: "2º Verde", area: "Pediatria", tema: "Triagens Neonatais", previsto: "10/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 265, bloco: "Bloco 12", prioridade: "2º Verde", area: "Cirurgia", tema: "Cirurgia Bariátrica", previsto: "11/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 1 },
  { id: 614, bloco: "Bloco 12", prioridade: "2º Verde", area: "Preventiva", tema: "Significância Estatística: Valor-p e Intervalo de Confiança", previsto: "11/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 615, bloco: "Bloco 12", prioridade: "2º Verde", area: "Preventiva", tema: "Medicina Baseada em Evidências", previsto: "12/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 651, bloco: "Bloco 12", prioridade: "2º Verde", area: "Preventiva", tema: "Preventiva: a Jornada Continua", previsto: "12/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 250, bloco: "Bloco 12", prioridade: "3º Amarelo", area: "G.O", tema: "Propedêutica em Uroginecologia", previsto: "15/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Uroginecologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 256, bloco: "Bloco 12", prioridade: "3º Amarelo", area: "Pediatria", tema: "Distúrbios Metabólicos Neonatais", previsto: "15/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 258, bloco: "Bloco 12", prioridade: "3º Amarelo", area: "Pediatria", tema: "Ingestão e Aspiração de Corpo Estranho e BRUE", previsto: "16/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 267, bloco: "Bloco 12", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Uro-Oncologia", previsto: "16/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 248, bloco: "Bloco 12", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Doença Hepática Esteatótica Metabólica (DHEM)", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Média", dificuldade: 1 },
  { id: 276, bloco: "Bloco 13", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Tuberculose: clínica e diagnóstico", previsto: "12/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 279, bloco: "Bloco 13", prioridade: "1º Diamante", area: "G.O", tema: "Avaliação de Vitalidade Fetal", previsto: "12/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 284, bloco: "Bloco 13", prioridade: "1º Diamante", area: "Pediatria", tema: "Convulsão na Emergência e Convulsão Febril", previsto: "15/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 290, bloco: "Bloco 13", prioridade: "1º Diamante", area: "Preventiva", tema: "Estratégia da Saúde da Família", previsto: "15/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 293, bloco: "Bloco 13", prioridade: "1º Diamante", area: "Cirurgia", tema: "REMIT e pós-operatório", previsto: "16/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 277, bloco: "Bloco 13", prioridade: "2º Verde", area: "Clínica Médica", tema: "Tuberculose: tratamento", previsto: "16/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 278, bloco: "Bloco 13", prioridade: "2º Verde", area: "Pediatria", tema: "Tuberculose", previsto: "17/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 280, bloco: "Bloco 13", prioridade: "2º Verde", area: "G.O", tema: "Restrição de Crescimento Intrauterino", previsto: "17/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 294, bloco: "Bloco 13", prioridade: "2º Verde", area: "Cirurgia", tema: "Perioperatório: Complicações gerais", previsto: "18/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 295, bloco: "Bloco 13", prioridade: "2º Verde", area: "Cirurgia", tema: "Fraturas de face", previsto: "18/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia de Cabeça e Pescoço", prevalencia: "Baixa", dificuldade: 1 },
  { id: 296, bloco: "Bloco 13", prioridade: "2º Verde", area: "Cirurgia", tema: "Paralisia facial", previsto: "19/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Plástica e Reparadora", prevalencia: "Baixa", dificuldade: 1 },
  { id: 298, bloco: "Bloco 13", prioridade: "2º Verde", area: "Cirurgia", tema: "Cirurgia Geral: Respiro e próximos passos", previsto: "19/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Geral", prevalencia: "Baixa", dificuldade: 1 },
  { id: 616, bloco: "Bloco 13", prioridade: "2º Verde", area: "Preventiva", tema: "Diabetes no SUS", previsto: "22/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 652, bloco: "Bloco 13", prioridade: "2º Verde", area: "Cirurgia", tema: "Hiperplasia prostática benigna", previsto: "22/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 274, bloco: "Bloco 13", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Vasculites", previsto: "23/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Média", dificuldade: 3 },
  { id: 281, bloco: "Bloco 13", prioridade: "3º Amarelo", area: "G.O", tema: "Sofrimento Fetal Crônico", previsto: "23/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 282, bloco: "Bloco 13", prioridade: "3º Amarelo", area: "G.O", tema: "Gemelaridade", previsto: "24/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 286, bloco: "Bloco 13", prioridade: "3º Amarelo", area: "Pediatria", tema: "Pediatria Geral", previsto: "24/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 1 },
  { id: 305, bloco: "Bloco 14", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Taquiarritmias - Cardiologia", previsto: "19/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 314, bloco: "Bloco 14", prioridade: "1º Diamante", area: "G.O", tema: "Anticoncepção", previsto: "19/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 1 },
  { id: 318, bloco: "Bloco 14", prioridade: "1º Diamante", area: "Pediatria", tema: "Kawasaki, Vasculite por Iga e Febre Reumática", previsto: "22/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Reumatologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 320, bloco: "Bloco 14", prioridade: "1º Diamante", area: "Pediatria", tema: "Meningite e Encefalite", previsto: "22/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 642, bloco: "Bloco 14", prioridade: "1º Diamante", area: "Preventiva", tema: "Financiamento da APS", previsto: "23/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 300, bloco: "Bloco 14", prioridade: "2º Verde", area: "Clínica Médica", tema: "Meningites & Encefalites", previsto: "23/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Neurologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 306, bloco: "Bloco 14", prioridade: "2º Verde", area: "Clínica Médica", tema: "Bradiarritimias", previsto: "24/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 307, bloco: "Bloco 14", prioridade: "2º Verde", area: "Clínica Médica", tema: "Síncope", previsto: "24/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 319, bloco: "Bloco 14", prioridade: "2º Verde", area: "Pediatria", tema: "Artrite Idiopática Juvenil", previsto: "25/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Reumatologia", prevalencia: "Média", dificuldade: 2 },
  { id: 321, bloco: "Bloco 14", prioridade: "2º Verde", area: "Cirurgia", tema: "Câncer colorretal e Síndromes associadas", previsto: "25/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Alta", dificuldade: 3 },
  { id: 323, bloco: "Bloco 14", prioridade: "2º Verde", area: "Cirurgia", tema: "Doenças Orificiais e CEC de Canal Anal", previsto: "26/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Alta", dificuldade: 2 },
  { id: 325, bloco: "Bloco 14", prioridade: "2º Verde", area: "Cirurgia", tema: "Doenças da Vesícula Biliar", previsto: "26/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Alta", dificuldade: 2 },
  { id: 618, bloco: "Bloco 14", prioridade: "2º Verde", area: "Preventiva", tema: "Síndrome Depressiva", previsto: "29/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Psiquiatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 326, bloco: "Bloco 14", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Doenças Valvares", previsto: "29/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cardiologia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 301, bloco: "Bloco 14", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Doenças Neuromusculares e Parkinson", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Neurologia", prevalencia: "Média", dificuldade: 2 },
  { id: 617, bloco: "Bloco 14", prioridade: "4º Vermelho", area: "G.O", tema: "Cardiopatias na Gravidez", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 619, bloco: "Bloco 14", prioridade: "4º Vermelho", area: "Preventiva", tema: "Síndrome Maníaca", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Psiquiatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 337, bloco: "Bloco 15", prioridade: "1º Diamante", area: "Pediatria", tema: "Vacinação", previsto: "26/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Média", dificuldade: 1 },
  { id: 340, bloco: "Bloco 15", prioridade: "1º Diamante", area: "G.O", tema: "Propedêutica Mamária", previsto: "26/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Mastologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 345, bloco: "Bloco 15", prioridade: "1º Diamante", area: "Pediatria", tema: "Ortopedia Pediátrica", previsto: "29/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Ortopedia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 350, bloco: "Bloco 15", prioridade: "1º Diamante", area: "Preventiva", tema: "Ferramentas da APS/ESF", previsto: "29/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 351, bloco: "Bloco 15", prioridade: "1º Diamante", area: "Cirurgia", tema: "Fígado para perdidos", previsto: "30/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Baixa", dificuldade: 2 },
  { id: 328, bloco: "Bloco 15", prioridade: "2º Verde", area: "Clínica Médica", tema: "Síndrome do Desconforto Respiratório Agudo (SDRA)", previsto: "30/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "UTI", prevalencia: "Alta", dificuldade: 2 },
  { id: 333, bloco: "Bloco 15", prioridade: "2º Verde", area: "Clínica Médica", tema: "Choque", previsto: "31/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "UTI", prevalencia: "Alta", dificuldade: 3 },
  { id: 341, bloco: "Bloco 15", prioridade: "2º Verde", area: "G.O", tema: "Principais Sintomas em Mastologia", previsto: "31/03/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Mastologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 352, bloco: "Bloco 15", prioridade: "2º Verde", area: "Cirurgia", tema: "Nódulos hepáticos benignos", previsto: "01/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 1 },
  { id: 342, bloco: "Bloco 15", prioridade: "3º Amarelo", area: "G.O", tema: "Classificação das Lesões Benignas", previsto: "01/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Mastologia", prevalencia: "Média", dificuldade: 3 },
  { id: 621, bloco: "Bloco 15", prioridade: "3º Amarelo", area: "Pediatria", tema: "Osteomielite e Artrite Séptica", previsto: "02/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Ortopedia", prevalencia: "Média", dificuldade: 2 },
  { id: 622, bloco: "Bloco 15", prioridade: "3º Amarelo", area: "Preventiva", tema: "Síndrome Ansiosa", previsto: "02/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Psiquiatria", prevalencia: "Média", dificuldade: 2 },
  { id: 327, bloco: "Bloco 15", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Via aérea, intubação e Ventilação Não Invasiva (VNI)", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Emergências", prevalencia: "Alta", dificuldade: 3 },
  { id: 329, bloco: "Bloco 15", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Ventilação Mecânica", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "UTI", prevalencia: "Alta", dificuldade: 3 },
  { id: 335, bloco: "Bloco 15", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Drogas Vasoativas e Sedoanalgesia", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "UTI", prevalencia: "Alta", dificuldade: 2 },
  { id: 343, bloco: "Bloco 15", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Vacinação", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 1 },
  { id: 356, bloco: "Bloco 15", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Ferimento descolante", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Baixa", dificuldade: 2 },
  { id: 404, bloco: "Bloco 15", prioridade: "4º Vermelho", area: "Pediatria", tema: "HIV", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 620, bloco: "Bloco 15", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Infecções Nosocomiais", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "UTI", prevalencia: "Baixa", dificuldade: 2 },
  { id: 359, bloco: "Bloco 16", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Injúria Renal", previsto: "02/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 1 },
  { id: 365, bloco: "Bloco 16", prioridade: "1º Diamante", area: "G.O", tema: "Trabalho de Parto Prematuro", previsto: "02/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 372, bloco: "Bloco 16", prioridade: "1º Diamante", area: "Preventiva", tema: "Método Clínico Centrado na Pessoa e Comunicação de Notícias Difíceis", previsto: "05/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 1 },
  { id: 374, bloco: "Bloco 16", prioridade: "1º Diamante", area: "Cirurgia", tema: "Litíase Renal: Pronto-Socorro e Tratamento Cirúrgico", previsto: "05/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 624, bloco: "Bloco 16", prioridade: "1º Diamante", area: "Preventiva", tema: "Telessaúde e Publicidade Médica", previsto: "06/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 3 },
  { id: 368, bloco: "Bloco 16", prioridade: "2º Verde", area: "Pediatria", tema: "Hiperplasia Adrenal Congênita (HAC)", previsto: "06/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Endocrinologia", prevalencia: "Média", dificuldade: 3 },
  { id: 623, bloco: "Bloco 16", prioridade: "2º Verde", area: "Clínica Médica", tema: "Diarreia Agudas e Colite Pseudomembranosa", previsto: "07/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 362, bloco: "Bloco 16", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Doença Inflamatória Intestinal (DII)", previsto: "07/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 363, bloco: "Bloco 16", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Doenças Negligenciadas", previsto: "08/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 366, bloco: "Bloco 16", prioridade: "3º Amarelo", area: "G.O", tema: "Colo Curto e Incompetência Istmocervical", previsto: "08/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 370, bloco: "Bloco 16", prioridade: "3º Amarelo", area: "Pediatria", tema: "Nutrologia em Pediatria", previsto: "09/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Nutrologia", prevalencia: "Média", dificuldade: 1 },
  { id: 379, bloco: "Bloco 16", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Aneurisma de aorta", previsto: "09/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Vascular", prevalencia: "Média", dificuldade: 3 },
  { id: 407, bloco: "Bloco 16", prioridade: "3º Amarelo", area: "Pediatria", tema: "Hipotireoidismo", previsto: "12/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Endocrinologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 360, bloco: "Bloco 16", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Diarreias Crônicas", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Gastroenterologia", prevalencia: "Média", dificuldade: 1 },
  { id: 367, bloco: "Bloco 16", prioridade: "4º Vermelho", area: "Pediatria", tema: "Diferenças no Desenvolvimento Sexual", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Endocrinologia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 378, bloco: "Bloco 16", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Carcinoma hepatocelular", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 1 },
  { id: 188, bloco: "Bloco 17", prioridade: "1º Diamante", area: "Pediatria", tema: "Asma", previsto: "09/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Pneumologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 383, bloco: "Bloco 17", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Lúpus Eritematoso Sistêmico", previsto: "09/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 390, bloco: "Bloco 17", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Intoxicações Exógenas", previsto: "12/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 2 },
  { id: 391, bloco: "Bloco 17", prioridade: "1º Diamante", area: "G.O", tema: "Hemorragia pós parto", previsto: "12/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 397, bloco: "Bloco 17", prioridade: "1º Diamante", area: "Preventiva", tema: "Vigilância em Saúde", previsto: "13/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Epidemiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 389, bloco: "Bloco 17", prioridade: "2º Verde", area: "Clínica Médica", tema: "Glomerulopatias", previsto: "13/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 3 },
  { id: 395, bloco: "Bloco 17", prioridade: "2º Verde", area: "Pediatria", tema: "Fibrose Cística e Diferenciais", previsto: "14/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Pneumologia", prevalencia: "Média", dificuldade: 2 },
  { id: 399, bloco: "Bloco 17", prioridade: "2º Verde", area: "Cirurgia", tema: "Metástases hepáticas de câncer colorretal", previsto: "14/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 2 },
  { id: 401, bloco: "Bloco 17", prioridade: "2º Verde", area: "Cirurgia", tema: "Fígado e VB: Quiz", previsto: "15/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 2 },
  { id: 402, bloco: "Bloco 17", prioridade: "2º Verde", area: "Cirurgia", tema: "Adenocarcinoma de pâncreas e tumores periampulares", previsto: "15/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Alta", dificuldade: 1 },
  { id: 384, bloco: "Bloco 17", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Osteoporose", previsto: "16/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Média", dificuldade: 2 },
  { id: 392, bloco: "Bloco 17", prioridade: "3º Amarelo", area: "G.O", tema: "Puerpério", previsto: "16/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 396, bloco: "Bloco 17", prioridade: "3º Amarelo", area: "Pediatria", tema: "Imunodeficiências para o Pediatra", previsto: "19/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 2 },
  { id: 398, bloco: "Bloco 17", prioridade: "3º Amarelo", area: "Preventiva", tema: "Registro de Saúde Orientado por Problemas (ReSOAP)", previsto: "19/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 1 },
  { id: 385, bloco: "Bloco 17", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Esclerose Sistêmica", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Média", dificuldade: 3 },
  { id: 386, bloco: "Bloco 17", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Doença de Sjögren", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Média", dificuldade: 2 },
  { id: 388, bloco: "Bloco 17", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Miopatias Autoimunes Sistêmicas", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Reumatologia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 406, bloco: "Bloco 18", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Fisiologia da Tireoide e Hipotireoidismo", previsto: "16/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 413, bloco: "Bloco 18", prioridade: "1º Diamante", area: "G.O", tema: "Câncer de Colo de Útero - Rastreamento", previsto: "16/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 417, bloco: "Bloco 18", prioridade: "1º Diamante", area: "Pediatria", tema: "Desconforto Respiratório Neonatal", previsto: "19/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 424, bloco: "Bloco 18", prioridade: "1º Diamante", area: "Cirurgia", tema: "Síndrome de Fournier", previsto: "19/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 653, bloco: "Bloco 18", prioridade: "1º Diamante", area: "G.O", tema: "Câncer de Colo de Útero - Diagnóstico e Tratamento", previsto: "20/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 405, bloco: "Bloco 18", prioridade: "2º Verde", area: "Clínica Médica", tema: "HIV e Doenças Oportunistas", previsto: "20/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 408, bloco: "Bloco 18", prioridade: "2º Verde", area: "Clínica Médica", tema: "Hipertireoidismo e Tireotoxicose", previsto: "21/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 411, bloco: "Bloco 18", prioridade: "2º Verde", area: "Clínica Médica", tema: "Esclerose Múltipla (EM) e Neuromielite óptica", previsto: "21/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Neurologia", prevalencia: "Média", dificuldade: 3 },
  { id: 420, bloco: "Bloco 18", prioridade: "2º Verde", area: "Preventiva", tema: "Processo Epidêmico", previsto: "22/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Epidemiologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 428, bloco: "Bloco 18", prioridade: "2º Verde", area: "Cirurgia", tema: "Cirurgia Torácica: Pneumotórax", previsto: "22/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Torácica", prevalencia: "Alta", dificuldade: 2 },
  { id: 416, bloco: "Bloco 18", prioridade: "3º Amarelo", area: "Pediatria", tema: "Sepse Neonatal", previsto: "23/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Alta", dificuldade: 3 },
  { id: 421, bloco: "Bloco 18", prioridade: "3º Amarelo", area: "Preventiva", tema: "Abordagem Familiar e Comunitária", previsto: "23/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 427, bloco: "Bloco 18", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Trombose venosa profunda", previsto: "26/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Vascular", prevalencia: "Alta", dificuldade: 1 },
  { id: 410, bloco: "Bloco 18", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Epilepsia", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Neurologia", prevalencia: "Média", dificuldade: 2 },
  { id: 414, bloco: "Bloco 18", prioridade: "4º Vermelho", area: "G.O", tema: "Doenças da Vulva e da Vagina", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 418, bloco: "Bloco 18", prioridade: "4º Vermelho", area: "Pediatria", tema: "Outras Doenças Neonatais", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Média", dificuldade: 2 },
  { id: 419, bloco: "Bloco 18", prioridade: "4º Vermelho", area: "Pediatria", tema: "Nutrição do Pré-Termo", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Neonatologia", prevalencia: "Média", dificuldade: 2 },
  { id: 425, bloco: "Bloco 18", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Ortopedia", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Ortopedia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 429, bloco: "Bloco 19", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Tromboembolismo Pulmonar", previsto: "23/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Alta", dificuldade: 1 },
  { id: 441, bloco: "Bloco 19", prioridade: "1º Diamante", area: "G.O", tema: "Câncer de Mama - Rastreamento", previsto: "23/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Mastologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 442, bloco: "Bloco 19", prioridade: "1º Diamante", area: "G.O", tema: "Câncer de Mama - Fatores de Risco e CDIS", previsto: "26/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Mastologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 444, bloco: "Bloco 19", prioridade: "1º Diamante", area: "Pediatria", tema: "Neoplasias Pediátricas", previsto: "26/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Oncologia Pediátrica", prevalencia: "Alta", dificuldade: 3 },
  { id: 446, bloco: "Bloco 19", prioridade: "1º Diamante", area: "Preventiva", tema: "Acidente de Trabalho", previsto: "27/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Medicina do Trabalho", prevalencia: "Alta", dificuldade: 2 },
  { id: 439, bloco: "Bloco 19", prioridade: "2º Verde", area: "Pediatria", tema: "Parasitoses Intestinais", previsto: "27/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 1 },
  { id: 432, bloco: "Bloco 19", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Nódulo Pulmonar", previsto: "28/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Média", dificuldade: 2 },
  { id: 433, bloco: "Bloco 19", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Adrenal", previsto: "28/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Média", dificuldade: 2 },
  { id: 436, bloco: "Bloco 19", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Síndrome de Cushing", previsto: "29/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Endocrinologia", prevalencia: "Média", dificuldade: 3 },
  { id: 443, bloco: "Bloco 19", prioridade: "3º Amarelo", area: "G.O", tema: "Câncer de Mama - Doença Invasiva", previsto: "29/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Mastologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 449, bloco: "Bloco 19", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Isquemia de membros inferiores", previsto: "30/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Vascular", prevalencia: "Média", dificuldade: 2 },
  { id: 139, bloco: "Bloco 19", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Disfagia, Esofagite Eosinofílica e Acalasias", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 1 },
  { id: 430, bloco: "Bloco 19", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Distúrbios do Sono", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 431, bloco: "Bloco 19", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Doença Pulmonar Intersticial (DPI)", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pneumologia", prevalencia: "Média", dificuldade: 2 },
  { id: 448, bloco: "Bloco 19", prioridade: "4º Vermelho", area: "Preventiva", tema: "Psicofarmacologia", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 1 },
  { id: 625, bloco: "Bloco 19", prioridade: "4º Vermelho", area: "Preventiva", tema: "Síndrome Psicótica", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Psiquiatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 626, bloco: "Bloco 19", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Oncocirurgia Geral", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Oncologia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 451, bloco: "Bloco 20", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Infecção do Trato Urinário (ITU)", previsto: "30/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 2 },
  { id: 459, bloco: "Bloco 20", prioridade: "1º Diamante", area: "G.O", tema: "Síndrome Climatérica", previsto: "30/04/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 1 },
  { id: 460, bloco: "Bloco 20", prioridade: "1º Diamante", area: "G.O", tema: "Terapia Hormonal", previsto: "03/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 468, bloco: "Bloco 20", prioridade: "1º Diamante", area: "Preventiva", tema: "Tuberculose e Hanseníase na APS", previsto: "03/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 1 },
  { id: 470, bloco: "Bloco 20", prioridade: "1º Diamante", area: "Cirurgia", tema: "Cirurgia: Resumão/Encerramento", previsto: "04/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 471, bloco: "Bloco 20", prioridade: "2º Verde", area: "Cirurgia", tema: "Neoplasias Císticas Pancreáticas", previsto: "04/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 2 },
  { id: 473, bloco: "Bloco 20", prioridade: "2º Verde", area: "Cirurgia", tema: "Trauma Vascular", previsto: "05/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Vascular", prevalencia: "Média", dificuldade: 3 },
  { id: 476, bloco: "Bloco 20", prioridade: "2º Verde", area: "Cirurgia", tema: "Estenose Carotídea", previsto: "05/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Vascular", prevalencia: "Baixa", dificuldade: 1 },
  { id: 456, bloco: "Bloco 20", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Doença Renal Crônica", previsto: "06/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 3 },
  { id: 462, bloco: "Bloco 20", prioridade: "3º Amarelo", area: "G.O", tema: "Câncer de Ovário", previsto: "06/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 3 },
  { id: 463, bloco: "Bloco 20", prioridade: "3º Amarelo", area: "Pediatria", tema: "Infecção de Trato Urinário (ITU)", previsto: "07/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Nefrologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 465, bloco: "Bloco 20", prioridade: "3º Amarelo", area: "Pediatria", tema: "Sepse Pediátrica", previsto: "07/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 3 },
  { id: 466, bloco: "Bloco 20", prioridade: "3º Amarelo", area: "Pediatria", tema: "Choque e Drogas Vasoativas", previsto: "10/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Alta", dificuldade: 3 },
  { id: 467, bloco: "Bloco 20", prioridade: "3º Amarelo", area: "Preventiva", tema: "Pneumoconioses", previsto: "10/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Medicina do Trabalho", prevalencia: "Alta", dificuldade: 2 },
  { id: 627, bloco: "Bloco 20", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Outro Distúrbios Hidroeletrolóiticos (Cálcio, Fósforo e Magnésio)", previsto: "11/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 461, bloco: "Bloco 20", prioridade: "4º Vermelho", area: "G.O", tema: "Tumores Anexiais", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 464, bloco: "Bloco 20", prioridade: "4º Vermelho", area: "Pediatria", tema: "Sedoanalgesia e Sequência Rápida de Intubação", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Média", dificuldade: 3 },
  { id: 469, bloco: "Bloco 20", prioridade: "4º Vermelho", area: "Preventiva", tema: "Saúde Socioecológica: Saúde Planetária, Saúde Única e Saúde Global", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 472, bloco: "Bloco 20", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Pancreatite Crônica", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Média", dificuldade: 2 },
  { id: 478, bloco: "Bloco 20", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Cancer de Pulmão", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Torácica", prevalencia: "Alta", dificuldade: 2 },
  { id: 484, bloco: "Bloco 21", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Insuficiência Cognitiva: Demências", previsto: "07/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Geriatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 489, bloco: "Bloco 21", prioridade: "1º Diamante", area: "G.O", tema: "Hiperplasia Endometrial", previsto: "07/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 491, bloco: "Bloco 21", prioridade: "1º Diamante", area: "Pediatria", tema: "Cirurgia Pediátrica no PS", previsto: "10/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 521, bloco: "Bloco 21", prioridade: "1º Diamante", area: "Preventiva", tema: "Atenção à Saúde de Populações Específicas", previsto: "10/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Políticas Públicas de Saúde", prevalencia: "Média", dificuldade: 3 },
  { id: 629, bloco: "Bloco 21", prioridade: "1º Diamante", area: "Preventiva", tema: "Declaração de Óbito, Atestados e Laudos", previsto: "11/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Medicina Legal", prevalencia: "Alta", dificuldade: 3 },
  { id: 483, bloco: "Bloco 21", prioridade: "2º Verde", area: "Clínica Médica", tema: "Depressão e Delirium no Idoso", previsto: "11/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Geriatria", prevalencia: "Alta", dificuldade: 2 },
  { id: 492, bloco: "Bloco 21", prioridade: "2º Verde", area: "Pediatria", tema: "Uropediatria e Hérnias", previsto: "12/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Urologia", prevalencia: "Média", dificuldade: 2 },
  { id: 495, bloco: "Bloco 21", prioridade: "2º Verde", area: "Cirurgia", tema: "Eletrocirurgia", previsto: "12/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 1 },
  { id: 496, bloco: "Bloco 21", prioridade: "2º Verde", area: "Cirurgia", tema: "Nutrição perioperatória", previsto: "13/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 529, bloco: "Bloco 21", prioridade: "2º Verde", area: "Cirurgia", tema: "Diagnósticos diferenciais das massas cervicais", previsto: "13/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 630, bloco: "Bloco 21", prioridade: "2º Verde", area: "Cirurgia", tema: "Pâncreas e vias biliares: Tumores Neuroendócrinos", previsto: "14/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Alta", dificuldade: 2 },
  { id: 631, bloco: "Bloco 21", prioridade: "2º Verde", area: "Cirurgia", tema: "Cirurgia Vascular: Síndromes compressivas", previsto: "14/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 283, bloco: "Bloco 21", prioridade: "3º Amarelo", area: "Pediatria", tema: "Malformações Congênitas", previsto: "17/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 490, bloco: "Bloco 21", prioridade: "3º Amarelo", area: "G.O", tema: "Câncer de Endométrio", previsto: "17/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 3 },
  { id: 494, bloco: "Bloco 21", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Videolaparoscopia", previsto: "18/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 497, bloco: "Bloco 21", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Insuficiência venosa crônica", previsto: "18/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 628, bloco: "Bloco 21", prioridade: "3º Amarelo", area: "G.O", tema: "Outras Intercorrências Clínicas na Gestação", previsto: "19/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 509, bloco: "Bloco 22", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Arboviroses", previsto: "14/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Alta", dificuldade: 2 },
  { id: 511, bloco: "Bloco 22", prioridade: "1º Diamante", area: "Clínica Médica", tema: "Hepatites Virais", previsto: "14/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Alta", dificuldade: 2 },
  { id: 515, bloco: "Bloco 22", prioridade: "1º Diamante", area: "Pediatria", tema: "Ética em Pediatria", previsto: "17/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 24, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Adolescência", prevalencia: "Média", dificuldade: 3 },
  { id: 518, bloco: "Bloco 22", prioridade: "1º Diamante", area: "Preventiva", tema: "Ética Médica", previsto: "17/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Medicina Legal", prevalencia: "Alta", dificuldade: 1 },
  { id: 508, bloco: "Bloco 22", prioridade: "2º Verde", area: "Clínica Médica", tema: "Doenças Virais e Pandêmicas", previsto: "18/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Média", dificuldade: 2 },
  { id: 510, bloco: "Bloco 22", prioridade: "2º Verde", area: "Clínica Médica", tema: "Icterícias febris e Febre Maculosa", previsto: "18/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Infectologia", prevalencia: "Média", dificuldade: 2 },
  { id: 523, bloco: "Bloco 22", prioridade: "2º Verde", area: "Cirurgia", tema: "Tumores do Intestino Delgado", previsto: "19/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Baixa", dificuldade: 2 },
  { id: 524, bloco: "Bloco 22", prioridade: "2º Verde", area: "Cirurgia", tema: "Doenças cirúrgicas do Baço", previsto: "19/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia do Aparelho Digestivo", prevalencia: "Baixa", dificuldade: 2 },
  { id: 527, bloco: "Bloco 22", prioridade: "2º Verde", area: "Cirurgia", tema: "Bronquiectasias e hemoptise", previsto: "20/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Torácica", prevalencia: "Média", dificuldade: 2 },
  { id: 512, bloco: "Bloco 22", prioridade: "3º Amarelo", area: "G.O", tema: "Técnicas de Reprodução Assistida", previsto: "20/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 513, bloco: "Bloco 22", prioridade: "3º Amarelo", area: "G.O", tema: "Cuidado à Saúde LGBTQIAPN+", previsto: "21/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 520, bloco: "Bloco 22", prioridade: "3º Amarelo", area: "Preventiva", tema: "Dermatologia na APS", previsto: "21/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 1 },
  { id: 654, bloco: "Bloco 22", prioridade: "3º Amarelo", area: "Preventiva", tema: "Intoxicações, Perda Auditiva Induzida por Ruído (PAIRO) e Burnout", previsto: "24/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Medicina do Trabalho", prevalencia: "Média", dificuldade: 2 },
  { id: 514, bloco: "Bloco 22", prioridade: "4º Vermelho", area: "Pediatria", tema: "Medicina do Adolescente", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Especialidade Pediátrica: Adolescência", prevalencia: "Média", dificuldade: 3 },
  { id: 525, bloco: "Bloco 22", prioridade: "4º Vermelho", area: "Cirurgia", tema: "CEC de Cabeça e Pescoço", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia de Cabeça e Pescoço", prevalencia: "Baixa", dificuldade: 2 },
  { id: 526, bloco: "Bloco 22", prioridade: "4º Vermelho", area: "Cirurgia", tema: "Doenças Traqueais", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia Torácica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 543, bloco: "Bloco 23", prioridade: "1º Diamante", area: "Preventiva", tema: "Violências e Vulnerabilidade", previsto: "21/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 544, bloco: "Bloco 23", prioridade: "1º Diamante", area: "Preventiva", tema: "Saúde Privada, Suplementar e Judicialização em Saúde", previsto: "21/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 20, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Baixa", dificuldade: 2 },
  { id: 539, bloco: "Bloco 23", prioridade: "2º Verde", area: "Pediatria", tema: "Psiquiatria da Infância e Adolescência", previsto: "24/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 18, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 3 },
  { id: 540, bloco: "Bloco 23", prioridade: "2º Verde", area: "Pediatria", tema: "Epilepsias na Infância", previsto: "24/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 546, bloco: "Bloco 23", prioridade: "2º Verde", area: "Cirurgia", tema: "Cisto pilonidal", previsto: "25/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 1 },
  { id: 548, bloco: "Bloco 23", prioridade: "2º Verde", area: "Cirurgia", tema: "Mediastino", previsto: "25/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 530, bloco: "Bloco 23", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Hiperaldosteronismo Primário", previsto: "26/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 3 },
  { id: 536, bloco: "Bloco 23", prioridade: "3º Amarelo", area: "Preventiva", tema: "Emergências Psiquiátricas", previsto: "26/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 547, bloco: "Bloco 23", prioridade: "3º Amarelo", area: "Cirurgia", tema: "Anomalias Congênitas em cabeça e pescoço", previsto: "27/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 1 },
  { id: 632, bloco: "Bloco 23", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Oncohematologia", previsto: "27/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 531, bloco: "Bloco 23", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Feocromocitoma", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 3 },
  { id: 532, bloco: "Bloco 23", prioridade: "4º Vermelho", area: "Clínica Médica", tema: "Prolactinomas", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 6, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 1 },
  { id: 537, bloco: "Bloco 23", prioridade: "4º Vermelho", area: "G.O", tema: "Cirurgia Ginecológica: Princípios e Complicações", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 538, bloco: "Bloco 23", prioridade: "4º Vermelho", area: "G.O", tema: "Transtornos Psiquiátricos na Gestação e Pós parto", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Baixa", dificuldade: 2 },
  { id: 551, bloco: "Bloco 24", prioridade: "2º Verde", area: "Clínica Médica", tema: "Dermatologia", previsto: "28/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Média", dificuldade: 2 },
  { id: 562, bloco: "Bloco 24", prioridade: "2º Verde", area: "Cirurgia", tema: "Endoscopia", previsto: "28/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Média", dificuldade: 2 },
  { id: 567, bloco: "Bloco 24", prioridade: "2º Verde", area: "Cirurgia", tema: "Neurocirurgia", previsto: "31/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 635, bloco: "Bloco 24", prioridade: "2º Verde", area: "Preventiva", tema: "Transtornos alimentares, somatoformes e de personalidade", previsto: "31/05/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 2 },
  { id: 636, bloco: "Bloco 24", prioridade: "2º Verde", area: "Cirurgia", tema: "Cabeça e Pescoço: Tireóide", previsto: "01/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 637, bloco: "Bloco 24", prioridade: "2º Verde", area: "Cirurgia", tema: "Cabeça e Pescoço: Paratireóide", previsto: "01/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 556, bloco: "Bloco 24", prioridade: "4º Vermelho", area: "G.O", tema: "Medicina Fetal", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 633, bloco: "Bloco 24", prioridade: "4º Vermelho", area: "Pediatria", tema: "Otites, Perda Auditiva, Rinossinusites e Epistaxe", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 634, bloco: "Bloco 24", prioridade: "4º Vermelho", area: "Pediatria", tema: "Rinites e Afecções da Laringe e Faringe", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 570, bloco: "Bloco 25", prioridade: "2º Verde", area: "Clínica Médica", tema: "Otologia I", previsto: "04/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 638, bloco: "Bloco 25", prioridade: "2º Verde", area: "Cirurgia", tema: "Anestesiologia", previsto: "04/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 568, bloco: "Bloco 25", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Oftalmologia para o Generalista - parte I", previsto: "07/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 571, bloco: "Bloco 25", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Otologia II", previsto: "07/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 572, bloco: "Bloco 25", prioridade: "3º Amarelo", area: "G.O", tema: "Doença Hemolítica Perinatal", previsto: "08/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Alta", dificuldade: 2 },
  { id: 573, bloco: "Bloco 25", prioridade: "3º Amarelo", area: "G.O", tema: "Trombofilias na Gestação e Puerpério", previsto: "08/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 3 },
  { id: 575, bloco: "Bloco 25", prioridade: "3º Amarelo", area: "Preventiva", tema: "Saúde do Trabalhador", previsto: "09/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 12, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Alta", dificuldade: 3 },
  { id: 574, bloco: "Bloco 25", prioridade: "4º Vermelho", area: "Pediatria", tema: "Oftalmopediatria", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 569, bloco: "Bloco 26", prioridade: "2º Verde", area: "Clínica Médica", tema: "Oftamologia para o Generalista - parte II", previsto: "11/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 580, bloco: "Bloco 26", prioridade: "2º Verde", area: "Clínica Médica", tema: "Rinologia", previsto: "11/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 582, bloco: "Bloco 26", prioridade: "2º Verde", area: "Clínica Médica", tema: "Bucofaringolaringologia II", previsto: "14/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 588, bloco: "Bloco 26", prioridade: "2º Verde", area: "Cirurgia", tema: "Cirurgia Cardíaca", previsto: "14/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Baixa", dificuldade: 2 },
  { id: 639, bloco: "Bloco 26", prioridade: "2º Verde", area: "Cirurgia", tema: "Tromboelastograma", previsto: "15/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Cirurgia", prevalencia: "Alta", dificuldade: 2 },
  { id: 655, bloco: "Bloco 26", prioridade: "2º Verde", area: "Preventiva", tema: "Preventiva: reta final", previsto: "15/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 16, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 581, bloco: "Bloco 26", prioridade: "3º Amarelo", area: "Clínica Médica", tema: "Bucofaringolaringologia I", previsto: "16/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Clínica Médica", prevalencia: "Baixa", dificuldade: 2 },
  { id: 583, bloco: "Bloco 26", prioridade: "3º Amarelo", area: "Preventiva", tema: "Transtornos Relacionados a Substâncias - Álcool", previsto: "16/06/2027", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 10, ciclo: "Ciclo 1", subespecialidade: "Preventiva", prevalencia: "Média", dificuldade: 2 },
  { id: 584, bloco: "Bloco 26", prioridade: "4º Vermelho", area: "G.O", tema: "Outras Urgências Ginecológicas", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "G.O", prevalencia: "Média", dificuldade: 2 },
  { id: 585, bloco: "Bloco 26", prioridade: "4º Vermelho", area: "Pediatria", tema: "Malformações do Sistema Nervoso", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 },
  { id: 586, bloco: "Bloco 26", prioridade: "4º Vermelho", area: "Pediatria", tema: "Doenças Neuromusculares na Infância", previsto: "", status: "Não Estudado", questoes: 0, acertos: null, proxRev: "", qtsSugeridas: 8, ciclo: "Ciclo 1", subespecialidade: "Pediatria", prevalencia: "Baixa", dificuldade: 2 }
];
const BANCAS_INICIAIS = [
  {
    id: "REVALIDA INEP",
    nome: "REVALIDA INEP",
    corte: "61%",
    perfil: "MFC e APS | Ética médica | Protocolos MS | Corte: ~61%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Hipertensão -> Protocolo HiperDia", pct: "8.0%", diff: "Médio" },
        { rank: "#2", tema: "Diabetes -> Insulinoterapia e Metas", pct: "7.5%", diff: "Médio" },
        { rank: "#3", tema: "DPOC / Asma -> Manejo e Emergências", pct: "7.0%", diff: "Médio" },
        { rank: "#4", tema: "TB / Hanseníase -> Diagnóstico e Tratamento", pct: "6.5%", diff: "Difícil" },
        { rank: "#5", tema: "Depressão / Ansiedade -> Manejo na APS", pct: "6.0%", diff: "Fácil" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Abdome Agudo -> Apendicite e Colecistite", pct: "9.0%", diff: "Médio" },
        { rank: "#2", tema: "Trauma Inicial -> ATLS Básico", pct: "8.0%", diff: "Médio" },
        { rank: "#3", tema: "Hérnias da Parede Abdominal", pct: "7.5%", diff: "Fácil" },
        { rank: "#4", tema: "Obstrução Intestinal", pct: "6.5%", diff: "Difícil" },
        { rank: "#5", tema: "Escroto Agudo -> Torção x Epididimite", pct: "6.0%", diff: "Médio" }
      ],
      "G.O": [
        { rank: "#1", tema: "Pré-Natal -> Rotina e Intercorrências", pct: "9.5%", diff: "Fácil" },
        { rank: "#2", tema: "PE / Eclâmpsia -> Conduta de Urgência", pct: "8.5%", diff: "Difícil" },
        { rank: "#3", tema: "ISTs / Corrimentos -> Protocolo Sindrômico", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Trabalho de Parto -> Partograma e Assistência", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Sangramento 1ª Metade -> Aborto e Ectópica", pct: "7.0%", diff: "Difícil" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Puericultura -> Crescimento e Marcos", pct: "9.0%", diff: "Fácil" },
        { rank: "#2", tema: "Vacinação PNI -> Calendário Vigente", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Diarreia / Desidratação -> Planos A/B/C e SRO", pct: "8.0%", diff: "Fácil" },
        { rank: "#4", tema: "IVAS -> Diagnóstico e Conduta APS", pct: "7.0%", diff: "Médio" },
        { rank: "#5", tema: "Exantemáticas -> Sarampo, Rubéola e Escarlatina", pct: "6.5%", diff: "Médio" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "Medicina de Família -> Atributos e Princípios", pct: "9.5%", diff: "Fácil" },
        { rank: "#2", tema: "SUS -> Leis, Estrutura e Financiamento", pct: "9.0%", diff: "Médio" },
        { rank: "#3", tema: "Vigilância Epidemiológica e Notificação", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Ética Médica -> CFM e Código Deontológico", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Rastreamento -> Diretrizes e Programas MS", pct: "7.0%", diff: "Difícil" }
      ]
    },
    topTemas: ["Pré-Natal -> Rotina e Intercorrências (9.5%)", "Medicina de Família -> Atributos e Princípios (9.5%)", "Abdome Agudo -> Apendicite e Colecistite (9.0%)"]
  },
  {
    id: "FELUMA (Ciências Médicas-MG)",
    nome: "FELUMA (Ciências Médicas-MG)",
    corte: "68%",
    perfil: "75+ AQS | Casos clínicos densos e técnicos (FCMMG) | Alta densidade de ECG, Propedêutica armada, POP-Q e Tempos Cirúrgicos | Corte: ~68%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Eletrocardiograma e Arritmias (Taquiarritmias, BAVs e Fibrilação Atrial)", pct: "10.0%", diff: "Difícil" },
        { rank: "#2", tema: "Doença Renal Crônica e Distúrbios Hidroeletrolíticos", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Insuficiência Cardíaca e Valvopatias", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "Cetoacidose Diabética e Estado Hiperosmolar", pct: "8.0%", diff: "Médio" },
        { rank: "#5", tema: "Sepse e Choque Séptico -> Pacote 1h e Vasopressores", pct: "7.5%", diff: "Difícil" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Tempos Operatórios, Fios de Sutura e Instrumental Cirúrgico", pct: "10.5%", diff: "Médio" },
        { rank: "#2", tema: "Abdome Agudo -> Apendicite, Colecistite e Pancreatite", pct: "9.5%", diff: "Difícil" },
        { rank: "#3", tema: "Trauma Torácico e Abdominal -> ATLS, Drenagem e Laparotomia", pct: "9.0%", diff: "Difícil" },
        { rank: "#4", tema: "Hérnias da Parede Abdominal -> Inguinal, Femoral e Incisional", pct: "8.0%", diff: "Médio" },
        { rank: "#5", tema: "Cuidados Perioperatórios e Profilaxia de TEV/Infecção", pct: "7.5%", diff: "Médio" }
      ],
      "G.O": [
        { rank: "#1", tema: "Propedêutica e Critérios de Elegibilidade de DIU, LA e LARC", pct: "9.5%", diff: "Médio" },
        { rank: "#2", tema: "Pré-Eclâmpsia, Eclâmpsia e Síndrome HELLP", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Estadiamento de Câncer de Colo e Mama (FIGO / BI-RADS)", pct: "8.5%", diff: "Difícil" },
        { rank: "#4", tema: "Sangramento Uterino Anormal (PALM-COEIN)", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Prolapso Genital e Estadiamento POP-Q", pct: "7.0%", diff: "Difícil" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Aleitamento Materno e Manejo de Infecções Congênitas", pct: "9.0%", diff: "Médio" },
        { rank: "#2", tema: "Icterícia Neonatal e incompatibilidade Rh/ABO", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Asma e Bronquiolite Aguda na Infância", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Crescimento e Desenvolvimento -> Curvas OMS", pct: "7.5%", diff: "Fácil" },
        { rank: "#5", tema: "Reanimação Neonatal -> Fluxograma SBP", pct: "7.0%", diff: "Difícil" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "Estudos Epidemiológicos -> Coorte, Caso-Controle e Ensaio Clínico", pct: "9.5%", diff: "Médio" },
        { rank: "#2", tema: "Testes Diagnósticos -> Sensibilidade, Especificidade e VPP/VPN", pct: "9.0%", diff: "Médio" },
        { rank: "#3", tema: "SUS -> Princípios, Leis 8.080/8.142 e Financiamento", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Indicadores de Saúde e Mortalidade", pct: "7.5%", diff: "Fácil" },
        { rank: "#5", tema: "Ética Médica e Bioética Clínica", pct: "7.0%", diff: "Médio" }
      ]
    },
    topTemas: ["Tempos Operatórios, Fios de Sutura e Instrumental Cirúrgico (10.5%)", "Eletrocardiograma e Arritmias (10.0%)", "Abdome Agudo -> Apendicite, Colecistite e Pancreatite (9.5%)"]
  },
  {
    id: "ENARE (EBSERH / Nacional)",
    nome: "ENARE (EBSERH / Nacional)",
    corte: "62%",
    perfil: "103 questões | Saúde Nacional | Muita Preventiva (MFC) | Corte: ~62%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Planejamento Adaptativo na Comunidade (PAC)", pct: "9.0%", diff: "Médio" },
        { rank: "#2", tema: "Diabetes Mellitus -> Rastreio, Diagnóstico e Insulinoterapia", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Hipertensão Arterial Sistêmica -> Manejo na APS", pct: "8.0%", diff: "Fácil" },
        { rank: "#4", tema: "Infecções Respiratórias -> PAC, TB e Covid/Influenza", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Saúde Mental na APS -> Depressão, Ansiedade e Uso de Álcool", pct: "7.0%", diff: "Médio" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Abdome Agudo -> Apendicite e Colecistite", pct: "9.5%", diff: "Médio" },
        { rank: "#2", tema: "Trauma -> ATLS, Choque e Vias Aéreas", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Hérnias da Parede Abdominal -> Conduta e Complicações", pct: "7.5%", diff: "Fácil" },
        { rank: "#4", tema: "Pré e Pós-Operatório -> Antibioticoprofilaxia e Complicações", pct: "7.0%", diff: "Médio" },
        { rank: "#5", tema: "Doenças Orificiais e Coloproctologia Básica", pct: "6.5%", diff: "Médio" }
      ],
      "G.O": [
        { rank: "#1", tema: "Pré-Natal de Risco Habitual e Alto Risco", pct: "10.0%", diff: "Fácil" },
        { rank: "#2", tema: "Síndromes Hipertensivas na Gestação -> PE e Eclâmpsia", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Rastreamento de Câncer de Colo e Mama no SUS", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "ISTs na Gestação e Profilaxia de Transmissão Vertical", pct: "8.0%", diff: "Médio" },
        { rank: "#5", tema: "Puerpério, Aleitamento e Contracepção na APS", pct: "7.5%", diff: "Fácil" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Puericultura -> Crescimento, Desenvolvimento e Alimentação", pct: "9.5%", diff: "Fácil" },
        { rank: "#2", tema: "Imunização -> Calendário Nacional de Vacinação (PNI)", pct: "9.0%", diff: "Médio" },
        { rank: "#3", tema: "Doenças Diarreicas e Desidratação na Infância", pct: "8.0%", diff: "Fácil" },
        { rank: "#4", tema: "Infecções de Vias Aéreas -> IVAS, Otite, Bronquiolite e Pneumonia", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Saúde do Recém-Nascido -> Triagens e Icterícia", pct: "7.0%", diff: "Médio" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "SUS -> Princípios, Diretrizes, Leis 8.080/8.142 e Decreto 7.508", pct: "11.0%", diff: "Médio" },
        { rank: "#2", tema: "Medicina de Família e Comunidade -> Atributos e Ferramentas", pct: "10.0%", diff: "Fácil" },
        { rank: "#3", tema: "Epidemiologia -> Estudos, Medidas e Vigilância", pct: "9.0%", diff: "Médio" },
        { rank: "#4", tema: "Políticas Nacionais de Saúde (PNAB, PNH, RAPS, Saúde do Trabalhador)", pct: "8.0%", diff: "Médio" },
        { rank: "#5", tema: "Ética Médica, Declaração de Óbito e Legislação", pct: "7.5%", diff: "Médio" }
      ]
    },
    topTemas: ["SUS -> Princípios, Diretrizes, Leis 8.080/8.142 e Decreto 7.508 (11.0%)", "Pré-Natal de Risco Habitual e Alto Risco (10.0%)", "Medicina de Família e Comunidade -> Atributos e Ferramentas (10.0%)"]
  },
  {
    id: "USP-SP (FMUSP)",
    nome: "USP-SP (FMUSP)",
    corte: "67%",
    perfil: "Alta complexidade acadêmica | Casos longos | Bioestatística forte | Corte: ~67%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Glomerulopatias -> Síndrome Nefrítica e Nefrótica", pct: "9.5%", diff: "Difícil" },
        { rank: "#2", tema: "Sepse, Choque e Medicina Intensiva / Ventilação", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Síndromes Coronarianas Agudas e IC Descompensada", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "Distúrbios Ácido-Base e Hidroeletrolíticos Complexos", pct: "8.0%", diff: "Difícil" },
        { rank: "#5", tema: "Doenças Autoimunes Sistêmicas e Vasculites", pct: "7.5%", diff: "Difícil" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Trauma Abdominal -> ATLS, FAST e Cirurgia de Controle de Danos", pct: "10.0%", diff: "Difícil" },
        { rank: "#2", tema: "Abdome Agudo Inflamatório, Obstrutivo e Vascular", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Oncologia Cirúrgica -> Esôfago, Estômago, Colorretal e Hepatobiliar", pct: "8.5%", diff: "Difícil" },
        { rank: "#4", tema: "Trauma Torácico e Cervical", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Fisiologia Cirúrgica, Nutrição e Complicações Pós-Operatórias", pct: "7.0%", diff: "Médio" }
      ],
      "G.O": [
        { rank: "#1", tema: "Pré-Eclâmpsia Grave e HELLP", pct: "10.0%", diff: "Difícil" },
        { rank: "#2", tema: "Hemorragias da Gestação e Pós-Parto", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Vitalidade Fetal, Partograma e Distocias", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "Oncologia Ginecológica e Mastologia", pct: "8.0%", diff: "Difícil" },
        { rank: "#5", tema: "Endocrinologia Ginecológica, SOP e Amenorreias", pct: "7.0%", diff: "Médio" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Neonatologia -> Reanimação, Desconforto Respiratório e Infecções", pct: "9.5%", diff: "Difícil" },
        { rank: "#2", tema: "Emergências Pediátricas -> Choque, Parada (PALS) e Convulsão", pct: "8.5%", diff: "Difícil" },
        { rank: "#3", tema: "Nefrologia e Hematologia Pediátrica", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Pneumologia e Infectologia Pediátrica", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Puericultura e Imunizações", pct: "7.0%", diff: "Fácil" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "Bioestatística e Epidemiologia Clínica -> Viés, Confundimento e Testes", pct: "11.0%", diff: "Difícil" },
        { rank: "#2", tema: "Desenhos de Estudos e Medicina Baseada em Evidências", pct: "9.5%", diff: "Difícil" },
        { rank: "#3", tema: "Políticas de Saúde, SUS e Organização de Serviços", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Saúde do Trabalhador e Vigilância em Saúde", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Ética Médica e Bioética", pct: "7.0%", diff: "Médio" }
      ]
    },
    topTemas: ["Bioestatística e Epidemiologia Clínica -> Viés, Confundimento e Testes (11.0%)", "Trauma Abdominal -> ATLS, FAST e Cirurgia de Controle de Danos (10.0%)", "Pré-Eclâmpsia Grave e HELLP (10.0%)"]
  },
  {
    id: "UNICAMP",
    nome: "UNICAMP",
    corte: "66%",
    perfil: "Alta complexidade | Cirurgia e MI avançados | Integrada com saúde coletiva | Corte: ~66%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Insuficiência Cardíaca -> Avançado e Transplante", pct: "9.0%", diff: "Difícil" },
        { rank: "#2", tema: "Doenças Infecciosas e Tropicais / HIV e Opportunistas", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Pneumologia e Terapia Intensiva", pct: "8.0%", diff: "Difícil" },
        { rank: "#4", tema: "Nefrologia, Endocrinologia e Reumatologia", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Neurologia -> AVC, Epilepsia e Neuroinfecções", pct: "7.0%", diff: "Médio" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Trauma Encefálico -> TCE Grave e Hipertensão Intracraniana", pct: "9.5%", diff: "Difícil" },
        { rank: "#2", tema: "Trauma Multissistêmico e Abdome Agudo", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Cirurgia do Aparelho Digestivo e Hepatobiliopancreática", pct: "8.5%", diff: "Difícil" },
        { rank: "#4", tema: "Cirurgia Vascular e Endovascular", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Perioperatório, Cicatrização e Infecção Cirúrgica", pct: "7.0%", diff: "Médio" }
      ],
      "G.O": [
        { rank: "#1", tema: "Diabetes -> Diagnóstico e de Apresentação", pct: "9.5%", diff: "Médio" },
        { rank: "#2", tema: "Pré-Eclâmpsia, Eclâmpsia e Assistência Obstétrica", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Câncer de Colo do Útero -> Rastreio e Conduta", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Infertilidade e Reprodução Assistida", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Erros em Endoscopia -> Laparoscopia e FGO", pct: "7.0%", diff: "Difícil" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Neonatologia e Prematuridade Extrema", pct: "9.0%", diff: "Difícil" },
        { rank: "#2", tema: "Cardiopatias Congênitas -> Diagnóstico por Imagem", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Episódio Infantil -> Classificação LAS", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Infectologia e Imunizações Pediátricas", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Doenças Oncológicas Pediátricas", pct: "7.0%", diff: "Difícil" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "Políticas de Saúde -> Análise de Sobrevida e Kaplan-Meier", pct: "10.0%", diff: "Difícil" },
        { rank: "#2", tema: "Ensaios Clínicos -> Tipos de Randomização e Mascaramento", pct: "9.0%", diff: "Médio" },
        { rank: "#3", tema: "SUS -> Bases da Atenção e Regionalização", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Saúde Mental Comunitária -> CAPS e RAPS", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Epidemiologia das Doenças Crônicas (DCNT)", pct: "7.0%", diff: "Fácil" }
      ]
    },
    topTemas: ["Políticas de Saúde -> Análise de Sobrevida e Kaplan-Meier (10.0%)", "Trauma Encefálico -> TCE Grave e Hipertensão Intracraniana (9.5%)", "Diabetes -> Diagnóstico e de Apresentação (9.5%)"]
  },
  {
    id: "SUS-SP",
    nome: "SUS-SP",
    corte: "60%",
    perfil: "Direto ao ponto | Foco em APS | Casos de cotidiano do SUS | Corte: ~60%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Hipertensão -> Protocolo e APUS", pct: "9.5%", diff: "Fácil" },
        { rank: "#2", tema: "Diabetes -> Insulinoterapia e Metas", pct: "9.0%", diff: "Médio" },
        { rank: "#3", tema: "Tuberculose e Hanseníase -> Manejo na Rede", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "Urgências Comuns na UPA/UBS -> Dor Torácica, Dispneia e Cefaleia", pct: "8.0%", diff: "Médio" },
        { rank: "#5", tema: "Saúde Mental -> Depressão e Transtornos por Uso de Substâncias", pct: "7.5%", diff: "Médio" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Abdome Agudo -> Apendicite", pct: "9.5%", diff: "Médio" },
        { rank: "#2", tema: "Hérnias -> Diagnóstico e Indicação Cirúrgica", pct: "8.5%", diff: "Fácil" },
        { rank: "#3", tema: "Trauma -> Princípios Básicos e BLS", pct: "8.0%", diff: "Fácil" },
        { rank: "#4", tema: "Colelitíase e Colecistite", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Pequenas Cirurgias e Ferimentos -> Sutura e Indicação", pct: "7.0%", diff: "Fácil" }
      ],
      "G.O": [
        { rank: "#1", tema: "Pré-Natal no SUS -> Rotina Básica", pct: "10.0%", diff: "Fácil" },
        { rank: "#2", tema: "Doenças Hipertensivas -> PE/HELLP/EHEG", pct: "9.0%", diff: "Médio" },
        { rank: "#3", tema: "Rastreio de Câncer Ginecológico (SUS)", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "Assistência ao Parto e Puerpério", pct: "8.0%", diff: "Fácil" },
        { rank: "#5", tema: "ISTs e Contracepção -> Protocolo do MS", pct: "7.5%", diff: "Fácil" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Puericultura e APS", pct: "10.0%", diff: "Fácil" },
        { rank: "#2", tema: "Aleitamento Materno -> Protocolo MS", pct: "9.0%", diff: "Fácil" },
        { rank: "#3", tema: "Doenças e Desidratação -> Planos A/B/C", pct: "8.5%", diff: "Fácil" },
        { rank: "#4", tema: "Vacinação -> Calendário e CNAB", pct: "8.0%", diff: "Médio" },
        { rank: "#5", tema: "Crescimento e Desenvolvimento -> Caderneta", pct: "7.5%", diff: "Fácil" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "Saúde da Família -> Estratégia e Atributos da APS", pct: "11.0%", diff: "Fácil" },
        { rank: "#2", tema: "ESF -> Estrutura, Dados e Micro-área", pct: "9.5%", diff: "Fácil" },
        { rank: "#3", tema: "SUS -> Leis, Diretrizes e Financiamento", pct: "9.0%", diff: "Médio" },
        { rank: "#4", tema: "Vigilância Epidemiológica -> Notificação e Bloqueio", pct: "8.0%", diff: "Médio" },
        { rank: "#5", tema: "Rastreamento e Prevenção -> Populações Especiais", pct: "7.5%", diff: "Médio" }
      ]
    },
    topTemas: ["Saúde da Família -> Estratégia e Atributos da APS (11.0%)", "Pré-Natal no SUS -> Rotina Básica (10.0%)", "Puericultura e APS (10.0%)"]
  },
  {
    id: "ENARED / INEP",
    nome: "ENARED / INEP",
    corte: "61%",
    perfil: "Moderada-alta | Casos clínicos | Clínica e Pediatria | Corte: ~61%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Pneumonia -> PAC e Critérios de Internação", pct: "9.0%", diff: "Médio" },
        { rank: "#2", tema: "Diabetes -> Diagnóstico e Tratamento", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Hipertensão -> Manejo e Crises", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Doenças Infecciosas -> Emergências e Urgências", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Insuficiência Cardíaca -> Diagnóstico e Indicação", pct: "7.0%", diff: "Médio" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Apendicite Aguda -> Diagnóstico e Cirurgia", pct: "9.5%", diff: "Médio" },
        { rank: "#2", tema: "Trauma -> ATLS e Condutas", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Colelitíase e Colecistite Aguda", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Obstrução Intestinal", pct: "7.5%", diff: "Difícil" },
        { rank: "#5", tema: "Hemorragia Digestiva -> Alta e Baixa", pct: "7.0%", diff: "Médio" }
      ],
      "G.O": [
        { rank: "#1", tema: "Pré-Natal -> Consultas e Rotina", pct: "10.0%", diff: "Fácil" },
        { rank: "#2", tema: "Doenças Hipertensivas -> PE e HELLP", pct: "9.0%", diff: "Difícil" },
        { rank: "#3", tema: "Câncer de Colo do Útero", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Trabalho de Parto -> Parto Normal e Partograma", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "ISTs e Fluxo Vaginal -> Protocolo Sindrômico", pct: "7.0%", diff: "Médio" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Vacinação -> Calendário 2024", pct: "9.5%", diff: "Médio" },
        { rank: "#2", tema: "Doenças Diarreicas -> DAE", pct: "8.5%", diff: "Fácil" },
        { rank: "#3", tema: "IVAS -> Faringoamigdalite, OMA, Sinusite", pct: "8.0%", diff: "Fácil" },
        { rank: "#4", tema: "Pneumonia -> DMO Pediátrica", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Hematologia -> Fe Anemia e Triagem", pct: "7.0%", diff: "Médio" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "SUS -> Princípios e Lei 8.080", pct: "10.5%", diff: "Médio" },
        { rank: "#2", tema: "APS -> Atributos e ESF", pct: "9.0%", diff: "Fácil" },
        { rank: "#3", tema: "Epidemiologia -> Estudos Observacionais", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "Tuberculose e Hanseníase -> Controle", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Rastreamento -> Sensibilidade e Especificidade", pct: "7.0%", diff: "Médio" }
      ]
    },
    topTemas: ["SUS -> Princípios e Lei 8.080 (10.5%)", "Pré-Natal -> Consultas e Rotina (10.0%)", "Apendicite Aguda -> Diagnóstico e Cirurgia (9.5%)"]
  },
  {
    id: "PSU-MG",
    nome: "PSU-MG (AMRIGS — Minas Gerais)",
    corte: "68%",
    perfil: "Alta competitividade regional (MG) | Casos clínicos objetivos | Forte em Cirurgia, GO e SUS | Corte: ~68%",
    questoesAnalisadas: 150,
    temasPorArea: {
      "Clínica Médica": [
        { rank: "#1", tema: "Síndromes Coronarianas e Emergências Cardiovasculares", pct: "9.0%", diff: "Difícil" },
        { rank: "#2", tema: "Doenças Infecciosas e Arboviroses / Sepse", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Diabetes e Hipertensão -> Manejo Ambulatorial e Hospitalar", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Distúrbios Hidroeletrolíticos e Insuficiência Renal", pct: "7.5%", diff: "Difícil" },
        { rank: "#5", tema: "Asma, DPOC e Pneumonias", pct: "7.0%", diff: "Médio" }
      ],
      "Cirurgia": [
        { rank: "#1", tema: "Trauma Abdominal, Torácico e ATLS", pct: "10.0%", diff: "Difícil" },
        { rank: "#2", tema: "Abdome Agudo -> Apendicite, Colecistite e Obstrução", pct: "9.5%", diff: "Médio" },
        { rank: "#3", tema: "Hérnias da Parede Abdominal", pct: "8.0%", diff: "Fácil" },
        { rank: "#4", tema: "Oncologia Gastrointestinal e Hepatobiliar", pct: "7.5%", diff: "Difícil" },
        { rank: "#5", tema: "Perioperatório e Complicações Cirúrgicas", pct: "7.0%", diff: "Médio" }
      ],
      "G.O": [
        { rank: "#1", tema: "Pré-Eclâmpsia e Eclâmpsia", pct: "10.0%", diff: "Difícil" },
        { rank: "#2", tema: "Pré-Natal e Assistência ao Parto / Partograma", pct: "9.0%", diff: "Médio" },
        { rank: "#3", tema: "Sangramentos da Gestação e Hemorragia Pós-Parto", pct: "8.5%", diff: "Difícil" },
        { rank: "#4", tema: "Rastreamento de Câncer de Colo e Mama", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "ISTs, Corrimentos e Contracepção", pct: "7.0%", diff: "Fácil" }
      ],
      "Pediatria": [
        { rank: "#1", tema: "Puericultura, Aleitamento e Crescimento/Desenvolvimento", pct: "9.0%", diff: "Fácil" },
        { rank: "#2", tema: "Imunizações -> Calendário PNI", pct: "8.5%", diff: "Médio" },
        { rank: "#3", tema: "Emergências e Infecções Respiratórias Pediátricas", pct: "8.0%", diff: "Médio" },
        { rank: "#4", tema: "Neonatologia -> Reanimação, Icterícia e Infecções", pct: "7.5%", diff: "Difícil" },
        { rank: "#5", tema: "Diarreia Aguda e Desidratação", pct: "7.0%", diff: "Fácil" }
      ],
      "Preventiva": [
        { rank: "#1", tema: "Legislação e Estrutura do SUS (Leis 8.080/8.142 e Decreto 7.508)", pct: "10.5%", diff: "Médio" },
        { rank: "#2", tema: "Epidemiologia -> Estudos, Medidas e Testes Diagnósticos", pct: "9.5%", diff: "Médio" },
        { rank: "#3", tema: "APS / Estratégia Saúde da Família e Vigilância", pct: "8.5%", diff: "Médio" },
        { rank: "#4", tema: "Ética Médica e Medicina do Trabalho", pct: "7.5%", diff: "Médio" },
        { rank: "#5", tema: "Financiamento e Redes de Atenção à Saúde (RAS)", pct: "7.0%", diff: "Médio" }
      ]
    },
    topTemas: ["Legislação e Estrutura do SUS (10.5%)", "Trauma Abdominal, Torácico e ATLS (10.0%)", "Pré-Eclâmpsia e Eclâmpsia (10.0%)"]
  }
];

const DIRETRIZES_INICIAIS = [
  {
    titulo: "Sepse — Critérios",
    ano: "2016",
    texto: "Sepsis-3 (2016), consolidado até 2024: SIRS não é mais critério. Usa SOFA ≥2. Sepse grave não existe mais como termo.",
    impacto: "Questões de 2014-2015 com SIRS como critério de sepse estão desatualizadas."
  },
  {
    titulo: "Hipertensão Arterial Sistêmica — Alvo",
    ano: "2020",
    texto: "DBHA 2020: Meta de PA para maioria <130/80 mmHg. Adultos jovens considerar manter <140/90.",
    impacto: "Questões antigas com alvo único <140/90 para todos os pacientes podem estar incorretas."
  },
  {
    titulo: "Reanimação Cardiopulmonar (RCP)",
    ano: "2020",
    texto: "AHA 2020: Leigos não precisam mais verificar pulso. Compressão primeiro. Relação C/V mantém 30:2 para adulto.",
    impacto: "Atenção em questões sobre sequência A-B-C vs C-A-B e reanimação por leigo."
  },
  {
    titulo: "Diabetes — Metas e Nefroproteção",
    ano: "2024",
    texto: "ADA 2024: HbA1c <7% para maioria dos adultos; iSGLT2 e agonistas de GLP-1 priorizados em DRC, IC e risco CV.",
    impacto: "Priorização farmacológica mudou além da metformina isolada em pacientes de alto risco."
  },
  {
    titulo: "Pré-Eclâmpsia — Sinais de Gravidade",
    ano: "2020",
    texto: "ACOG/MS: PA ≥160/110 mmHg ou sinais de gravidade dispensam proteinúria para diagnóstico de pré-eclâmpsia grave.",
    impacto: "Sulfato de magnésio é indicado para prevenção/tratamento de eclâmpsia, não anticonvulsivante de rotina leve."
  }
];

const estadoPadrao = {
  sessoes: [],
  simulados: [],
  temas: TEMAS_INICIAIS,
  bancas: BANCAS_INICIAIS,
  diretrizes: DIRETRIZES_INICIAIS,
  horasSemana: {
    Seg: 3.0,
    Ter: 3.5,
    Qua: 3.0,
    Qui: 3.0,
    Sex: 2.5,
    Sab: 4.5,
    Dom: 0
  },
  bufferAtivo: true,
  ultimoRebalanceamento: "Nenhum rebalanceamento executado ainda."
};

function carregarEstado() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(estadoPadrao);
    return { ...structuredClone(estadoPadrao), ...JSON.parse(raw) };
  } catch {
    return structuredClone(estadoPadrao);
  }
}

let estado = carregarEstado();

function salvarEstado() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  renderizarTudo();
}

function calcularPacing(sessoes) {
  const totalMin = sessoes.reduce((s, x) => s + Number(x.minutos || 0), 0);
  const totalQ = sessoes.reduce((s, x) => s + Number(x.questoes || 0), 0);
  const totalAcertos = sessoes.reduce((s, x) => s + Number(x.acertos || 0), 0);
  const minPorQ = totalQ > 0 ? totalMin / totalQ : 0;
  const pctAcerto = totalQ > 0 ? (totalAcertos / totalQ) * 100 : 0;
  const dentroMeta = totalQ === 0 ? true : minPorQ <= META_RITMO_MIN_Q;
  return { totalMin, totalQ, totalAcertos, minPorQ, pctAcerto, dentroMeta };
}

function filtrarSessoesPorPeriodo(sessoes, periodo) {
  const agora = Date.now();
  if (periodo === "hoje") {
    const hojeStr = new Date().toISOString().slice(0, 10);
    return sessoes.filter(s => (s.data || "").slice(0, 10) === hojeStr);
  }
  if (periodo === "7d") {
    return sessoes.filter(s => agora - new Date(s.data).getTime() <= 7 * 86400000);
  }
  if (periodo === "30d") {
    return sessoes.filter(s => agora - new Date(s.data).getTime() <= 30 * 86400000);
  }
  return sessoes;
}

function rebalancearTemasEmCascata(motivo) {
  if (!estado.temas.length) return;
  const movido = estado.temas.shift();
  estado.temas.push(movido);
  estado.ultimoRebalanceamento = `${new Date().toLocaleTimeString()} — ${motivo}: tema "${movido.tema}" movido para o final da fila ativa.`;
}

function gerarRespostaMentorIA(acao, perguntaLivre) {
  const p = calcularPacing(estado.sessoes);
  const erros = estado.sessoes.filter(s => s.erro).map(s => `${s.tema} (${s.erro})`);
  const bancaAtual = document.getElementById("select-banca")?.value || "PSU-MG";
  const bancaObj = estado.bancas.find(b => b.id === bancaAtual) || estado.bancas[0];
  const proximoTema = estado.temas[0]?.tema || "Revisão Geral";

  if (acao === "Prescrição dos 7 Dias") {
    return [
      "AÇÃO: Prescrição dos 7 Dias (Modo Offline)",
      `• Próximo tema prioritário da fila: ${proximoTema}`,
      `• Aproveitamento atual: ${p.pctAcerto.toFixed(1)}% em ${p.totalQ} questões`,
      `• Regra de execução: alternar teoria + bateria de questões mantendo ritmo <= ${META_RITMO_MIN_Q} min/Q e teto de 3 revisões práticas/dia.`
    ].join("\n");
  }

  if (acao === "Raio-X dos Pontos Fracos") {
    return [
      "AÇÃO: Raio-X dos Pontos Fracos (Modo Offline)",
      erros.length
        ? `• Ocorrências registradas: ${erros.join("; ")}`
        : "• Nenhuma categoria de erro registrada ainda nas sessões locais.",
      "• Taxonomia monitorada: Falha Teórica, Pegadinha, Falta de Atenção, Excesso de Confiança, Lacuna, Tempo de Prova."
    ].join("\n");
  }

  if (acao === "Tática da Minha Banca") {
    return [
      `AÇÃO: Tática da Minha Banca — ${bancaObj.nome} (Modo Offline)`,
      `• Nota de corte de referência: ${bancaObj.corte}`,
      `• Temas de ouro mapeados: ${bancaObj.topTemas.join(" | ")}`
    ].join("\n");
  }

  if (acao === "Diagnóstico de Velocidade") {
    return [
      "AÇÃO: Diagnóstico de Velocidade (Modo Offline)",
      `• Ritmo atual: ${p.minPorQ.toFixed(2)} min/Q (Meta <= ${META_RITMO_MIN_Q.toFixed(2)} min/Q)`,
      `• Status: ${p.dentroMeta ? "Dentro da meta de ritmo." : "Acima da meta — reduzir tempo de leitura/resolução por questão."}`
    ].join("\n");
  }

  if (acao === "Auto-Calibrar Cronograma") {
    rebalancearTemasEmCascata("Auto-Calibrar Cronograma");
    salvarEstado();
    return `AÇÃO: Auto-Calibrar Cronograma concluída.\n• ${estado.ultimoRebalanceamento}`;
  }

  return [
    "AÇÃO: Consultar IA (Perguntar — Modo Offline)",
    `• Pergunta: ${perguntaLivre || "Orientação geral de estudo e revisão"}`,
    `• Resumo local: ${p.totalQ} questões, ${p.pctAcerto.toFixed(1)}% de acerto, ritmo ${p.minPorQ.toFixed(2)} min/Q.`
  ].join("\n");
}

function renderizarBaseTudo() {
  const p = calcularPacing(estado.sessoes);
  const periodo = document.getElementById("filtro-periodo")?.value || "todos";
  const sessoesFiltradas = filtrarSessoesPorPeriodo(estado.sessoes, periodo);

  const datalistEl = document.getElementById("datalist-temas");
  if (datalistEl) {
    datalistEl.innerHTML = estado.temas.map(t => `<option value="${t.tema}"></option>`).join("");
  }

  const listaSessoesEl = document.getElementById("lista-sessoes");
  if (listaSessoesEl) {
    listaSessoesEl.innerHTML = sessoesFiltradas
      .slice()
      .reverse()
      .map(s => {
        const pct = s.questoes > 0 ? ((s.acertos / s.questoes) * 100).toFixed(0) : "0";
        const erroTxt = s.erro ? ` | Erro: ${s.erro}` : "";
        return `<li><strong>${s.tema}</strong> — ${s.acertos}/${s.questoes} (${pct}%) em ${s.minutos} min | FSRS ${s.fsrs}${erroTxt}</li>`;
      })
      .join("") || "<li>Nenhuma sessão encontrada para o filtro selecionado.</li>";
  }

  const resumoPacingEl = document.getElementById("resumo-pacing");
  if (resumoPacingEl) {
    resumoPacingEl.innerHTML = `
      <div class="kpi-item"><div class="muted">Ritmo Médio</div><strong>${p.minPorQ.toFixed(2)} min/Q</strong><div class="muted">Meta &le; 2,50 min/Q</div></div>
      <div class="kpi-item"><div class="muted">Aproveitamento</div><strong>${p.pctAcerto.toFixed(1)}%</strong><div class="muted">${p.totalAcertos}/${p.totalQ} acertos</div></div>
      <div class="kpi-item"><div class="muted">Tempo Total</div><strong>${p.totalMin} min</strong><div class="muted">${estado.sessoes.length} sessões</div></div>
      <div class="kpi-item"><div class="muted">Status do Ritmo</div><strong>${p.dentroMeta ? "Dentro da Meta" : "Acima da Meta"}</strong><div class="muted">Buffer: ${estado.bufferAtivo ? "Ativo" : "Inativo"}</div></div>
    `;
  }

  const logRebEl = document.getElementById("log-rebalanceamento");
  if (logRebEl) {
    logRebEl.textContent = estado.ultimoRebalanceamento;
  }

  const gradeDiasEl = document.getElementById("grade-dias-semana");
  if (gradeDiasEl) {
    gradeDiasEl.innerHTML = Object.entries(estado.horasSemana)
      .map(([dia, h]) => `<label>${dia} (h)<input type="number" step="0.5" min="0" max="14" data-dia="${dia}" value="${h}" /></label>`)
      .join("");
  }

  const busca = (document.getElementById("filtro-busca-tema")?.value || "").toLowerCase().trim();
  const areaFiltro = document.getElementById("filtro-area")?.value || "todas";
  const prioFiltro = document.getElementById("filtro-prioridade")?.value || "todas";

  const temasFiltrados = estado.temas.filter(t => {
    const okBusca = !busca || t.tema.toLowerCase().includes(busca);
    const okArea = areaFiltro === "todas" || t.area === areaFiltro;
    const okPrio = prioFiltro === "todas" || t.prioridade === prioFiltro;
    return okBusca && okArea && okPrio;
  });

  const resumoTotaisEl = document.getElementById("resumo-totais-edital");
  if (resumoTotaisEl) {
    resumoTotaisEl.textContent =
      `Exibindo ${temasFiltrados.length} temas carregados • Referências JSON: 409/413/415 • Planilha 2.0: 589`;
  }

  const listaTemasEl = document.getElementById("lista-temas");
  if (listaTemasEl) {
    listaTemasEl.innerHTML = "";
    listaTemasEl.style.display = "none";
  }

  const selectBanca = document.getElementById("select-banca");
  const selectSimBanca = document.getElementById("sim-banca");
  if (selectBanca && selectSimBanca) {
    const valorAtual = selectBanca.value || (estado.bancas[0] && estado.bancas[0].id) || "REVALIDA INEP";
    const opcoesHtml = estado.bancas.map(b => `<option value="${b.id}">${b.nome}</option>`).join("");
    selectBanca.innerHTML = opcoesHtml;
    selectSimBanca.innerHTML = opcoesHtml;
    selectBanca.value = estado.bancas.some(b => b.id === valorAtual) ? valorAtual : (estado.bancas[0]?.id || "");
  }

  const bancaSel = estado.bancas.find(b => b.id === selectBanca?.value) || estado.bancas[0];
  const detalheBancaEl = document.getElementById("detalhe-banca");
  if (detalheBancaEl && bancaSel) {
    const areasOrdem = ["Clínica Médica", "Cirurgia", "G.O", "Pediatria", "Preventiva"];
    const areaMeta = {
      "Clínica Médica": { icon: "🩺", badgeBg: "rgba(59, 130, 246, 0.16)", badgeColor: "#60a5fa" },
      "Cirurgia": { icon: "🔪", badgeBg: "rgba(239, 68, 68, 0.16)", badgeColor: "#f87171" },
      "G.O": { icon: "🤰", badgeBg: "rgba(168, 85, 247, 0.16)", badgeColor: "#c084fc" },
      "Pediatria": { icon: "👶", badgeBg: "rgba(234, 179, 8, 0.16)", badgeColor: "#facc15" },
      "Preventiva": { icon: "📊", badgeBg: "rgba(34, 197, 94, 0.16)", badgeColor: "#4ade80" }
    };

    const diffStyle = (diff) => {
      const d = String(diff || "").toLowerCase();
      if (d.includes("dif")) return "background: rgba(239, 68, 68, 0.18); color: #f87171; border: 1px solid rgba(239,68,68,0.35);";
      if (d.includes("fác") || d.includes("fac")) return "background: rgba(34, 197, 94, 0.18); color: #4ade80; border: 1px solid rgba(34,197,94,0.35);";
      return "background: rgba(234, 179, 8, 0.18); color: #facc15; border: 1px solid rgba(234,179,8,0.35);";
    };

    const temasPorArea = bancaSel.temasPorArea || {};
    const perfilTxt = bancaSel.perfil || `Perfil da banca • Corte: ${bancaSel.corte}`;
    const qAnalisadas = bancaSel.questoesAnalisadas || 150;

    detalheBancaEl.innerHTML = `
      <div style="background:#0b1020;border:1px solid #1e293b;border-radius:12px;padding:18px;color:#e2e8f0;margin-top:10px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-bottom:14px;border-bottom:1px solid #1e293b;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;font-size:1.1rem;font-weight:700;color:#f8fafc;">
              <span>🎓</span>
              <span>Inteligência de Banca — O que mais cai?</span>
            </div>
            <div style="font-size:0.84rem;color:#94a3b8;margin-top:4px;">
              Rankeamento de tópicos mais cobrados por área — análise baseada em ${qAnalisadas} questões da prova
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:0.82rem;color:#94a3b8;">
            <span>Banca ativa:</span>
            <strong style="color:#f8fafc;background:#1e293b;padding:4px 10px;border-radius:8px;border:1px solid #334155;">${bancaSel.nome}</strong>
          </div>
        </div>

        <div style="margin-top:12px;background:#111827;border:1px solid #1f2937;border-radius:8px;padding:10px 14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font-size:0.84rem;">
          <span style="color:#cbd5e1;">${perfilTxt}</span>
          <span style="background:rgba(56,189,248,0.14);color:#38bdf8;font-weight:700;padding:3px 10px;border-radius:999px;">Nota de corte: ${bancaSel.corte}</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;margin-top:16px;">
          ${areasOrdem.map(area => {
            const listaArea = temasPorArea[area] || [];
            const meta = areaMeta[area] || { icon: "📌", badgeBg: "rgba(148,163,184,0.15)", badgeColor: "#cbd5e1" };
            return `
              <div style="background:#111827;border:1px solid #1f2937;border-radius:10px;padding:14px;">
                <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid #1e293b;">
                  <div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:0.95rem;color:#f8fafc;">
                    <span>${meta.icon}</span>
                    <span>${area}</span>
                  </div>
                  <span style="font-size:0.74rem;padding:2px 8px;border-radius:999px;background:${meta.badgeBg};color:${meta.badgeColor};font-weight:600;">${listaArea.length} tópicos</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${listaArea.map(item => `
                    <div style="background:#0f172a;border:1px solid #1e293b;border-radius:8px;padding:9px 11px;">
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                        <span style="font-size:0.84rem;font-weight:600;color:#f1f5f9;line-height:1.35;">${item.rank} ${item.tema}</span>
                        <span style="font-size:0.8rem;font-weight:700;color:#38bdf8;white-space:nowrap;">${item.pct}</span>
                      </div>
                      <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:0.72rem;color:#64748b;">Incidência estimada</span>
                        <span style="font-size:0.72rem;font-weight:600;padding:1px 7px;border-radius:999px;${diffStyle(item.diff)}">${item.diff}</span>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  const listaDiretrizesEl = document.getElementById("lista-diretrizes");
  if (listaDiretrizesEl) {
    listaDiretrizesEl.innerHTML = `
      <div style="background:#0b1020;border:1px solid #1e293b;border-radius:12px;padding:16px;color:#e2e8f0;margin-top:12px;">
        <div style="margin-bottom:12px;">
          <div style="font-size:1rem;font-weight:700;color:#f8fafc;">⚠️ Alertas de Atualização de Guideline 2016–2024</div>
          <div style="font-size:0.82rem;color:#94a3b8;">Mudanças que podem tornar questões antigas incorretas</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${estado.diretrizes.map(d => {
            if (typeof d === "string") {
              return `<div style="background:#111827;border:1px solid #1f2937;border-left:3px solid #f59e0b;border-radius:8px;padding:10px 12px;font-size:0.85rem;color:#e2e8f0;">${d}</div>`;
            }
            return `
              <div style="background:#111827;border:1px solid #1f2937;border-left:3px solid #f59e0b;border-radius:8px;padding:11px 14px;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong style="color:#f8fafc;font-size:0.9rem;">${d.titulo}</strong>
                  <span style="font-size:0.72rem;font-weight:700;background:rgba(245,158,11,0.18);color:#fbbf24;padding:1px 7px;border-radius:999px;">${d.ano}</span>
                </div>
                <div style="font-size:0.83rem;color:#cbd5e1;line-height:1.4;">${d.texto}</div>
                ${d.impacto ? `<div style="font-size:0.78rem;color:#94a3b8;margin-top:5px;"><strong>Impacto:</strong> ${d.impacto}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  const listaSimuladosEl = document.getElementById("lista-simulados");
  if (listaSimuladosEl) {
    const areaCols = ["CLÍNICA", "CIRURGIA", "G.O.", "PED.", "PREV."];
    listaSimuladosEl.innerHTML = `
      <div style="background:#0b1020;border:1px solid #1e293b;border-radius:12px;padding:16px;color:#e2e8f0;margin-top:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <div style="font-size:1rem;font-weight:700;color:#f8fafc;">🕒 Histórico de Simulados</div>
          <div style="font-size:0.8rem;color:#94a3b8;">${estado.simulados.length} simulados realizados</div>
        </div>
        ${estado.simulados.length ? `
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:0.8rem;text-align:left;">
              <thead>
                <tr style="border-bottom:1px solid #1e293b;color:#64748b;text-transform:uppercase;font-size:0.72rem;">
                  <th style="padding:8px 6px;">DATA</th>
                  <th style="padding:8px 6px;">BANCA</th>
                  <th style="padding:8px 6px;">QS</th>
                  ${areaCols.map(c => `<th style="padding:8px 6px;">${c}</th>`).join("")}
                  <th style="padding:8px 6px;">TEMPO</th>
                  <th style="padding:8px 6px;">VEL.</th>
                  <th style="padding:8px 6px;">CORTE</th>
                  <th style="padding:8px 6px;">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                ${estado.simulados.slice().reverse().map(sim => {
                  const rit = sim.questoes > 0 ? (sim.minutos / sim.questoes).toFixed(2) : "0.00";
                  const pct = sim.questoes > 0 ? ((sim.acertos / sim.questoes) * 100).toFixed(1) : "0.0";
                  const dtFmt = sim.data ? new Date(sim.data).toLocaleDateString("pt-BR") : "—";
                  const bancaRef = estado.bancas.find(b => b.id === sim.banca || b.nome === sim.banca);
                  const corteRef = bancaRef ? bancaRef.corte : "—";
                  return `
                    <tr style="border-bottom:1px solid #172033;">
                      <td style="padding:8px 6px;color:#cbd5e1;">${dtFmt}</td>
                      <td style="padding:8px 6px;font-weight:600;color:#f8fafc;">${sim.banca || sim.titulo}</td>
                      <td style="padding:8px 6px;color:#cbd5e1;">${sim.acertos}/${sim.questoes} (${pct}%)</td>
                      <td style="padding:8px 6px;color:#94a3b8;">—</td>
                      <td style="padding:8px 6px;color:#94a3b8;">—</td>
                      <td style="padding:8px 6px;color:#94a3b8;">—</td>
                      <td style="padding:8px 6px;color:#94a3b8;">—</td>
                      <td style="padding:8px 6px;color:#94a3b8;">—</td>
                      <td style="padding:8px 6px;color:#cbd5e1;">${sim.minutos} min</td>
                      <td style="padding:8px 6px;color:#38bdf8;font-weight:600;">${rit}m/q</td>
                      <td style="padding:8px 6px;color:#cbd5e1;">${corteRef}</td>
                      <td style="padding:8px 6px;color:#64748b;">—</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div style="font-size:0.84rem;color:#94a3b8;">Nenhum simulado registrado ainda.</div>`}
      </div>
    `;
  }
}

function renderizarTudo() {
  renderizarBaseTudo();
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add("active");
  });
});

document.getElementById("form-sessao")?.addEventListener("submit", e => {
  e.preventDefault();
  const tema = document.getElementById("input-tema")?.value.trim();
  const minutos = Number(document.getElementById("input-minutos")?.value || 0);
  const questoes = Number(document.getElementById("input-questoes")?.value || 0);
  const acertos = Number(document.getElementById("input-acertos")?.value || 0);
  const fsrs = Number(document.getElementById("input-fsrs")?.value || 3);
  const erro = document.getElementById("input-erro")?.value || "";
  if (!tema || minutos <= 0 || questoes <= 0) return;

  estado.sessoes.push({
    id: crypto.randomUUID(),
    data: new Date().toISOString(),
    tema,
    minutos,
    questoes,
    acertos: Math.min(acertos, questoes),
    fsrs,
    erro
  });
  rebalancearTemasEmCascata("Nova sessão registrada");
  salvarEstado();
  e.target.reset();
});

document.getElementById("filtro-periodo")?.addEventListener("change", renderizarTudo);
document.getElementById("filtro-busca-tema")?.addEventListener("input", renderizarTudo);
document.getElementById("filtro-area")?.addEventListener("change", renderizarTudo);
document.getElementById("filtro-prioridade")?.addEventListener("change", renderizarTudo);
document.getElementById("select-banca")?.addEventListener("change", renderizarTudo);

document.getElementById("btn-salvar-horas")?.addEventListener("click", () => {
  document.querySelectorAll("#grade-dias-semana input[data-dia]").forEach(inp => {
    estado.horasSemana[inp.dataset.dia] = Math.max(0, Number(inp.value || 0));
  });
  estado.bufferAtivo = Boolean(document.getElementById("chk-buffer-semana")?.checked);
  salvarEstado();
});

document.getElementById("btn-rebalancear-agora")?.addEventListener("click", () => {
  rebalancearTemasEmCascata("Rebalanceamento manual");
  salvarEstado();
});

const modalSim = document.getElementById("modal-simulado");
document.getElementById("btn-abrir-modal-simulado")?.addEventListener("click", () => {
  modalSim?.showModal();
});
document.getElementById("btn-fechar-modal-simulado")?.addEventListener("click", () => {
  modalSim?.close();
});
document.getElementById("form-simulado")?.addEventListener("submit", e => {
  e.preventDefault();
  const banca = document.getElementById("sim-banca")?.value || "ENARE";
  const titulo = document.getElementById("sim-titulo")?.value.trim() || "Simulado";
  const questoes = Math.max(1, Number(document.getElementById("sim-questoes")?.value || 100));
  const acertos = Math.max(0, Math.min(questoes, Number(document.getElementById("sim-acertos")?.value || 0)));
  const minutos = Math.max(1, Number(document.getElementById("sim-minutos")?.value || 180));

  estado.simulados.push({
    id: crypto.randomUUID(),
    data: new Date().toISOString(),
    banca,
    titulo,
    questoes,
    acertos,
    minutos
  });
  rebalancearTemasEmCascata(`Simulado ${banca}`);
  salvarEstado();
  modalSim?.close();
  e.target.reset();
});

document.querySelectorAll("[data-ia-acao]").forEach(btn => {
  btn.addEventListener("click", () => {
    const out = document.getElementById("ia-resposta");
    if (out) out.textContent = gerarRespostaMentorIA(btn.dataset.iaAcao, "");
  });
});

document.getElementById("btn-ia-enviar")?.addEventListener("click", () => {
  const pergunta = document.getElementById("ia-pergunta")?.value.trim() || "";
  const key = document.getElementById("input-gemini-key")?.value.trim() || "";
  const out = document.getElementById("ia-resposta");
  if (!out) return;

  if (!key) {
    out.textContent = gerarRespostaMentorIA("Perguntar", pergunta);
    return;
  }

  out.textContent = "Consultando Gemini API...";
  fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `Você é um mentor de residência médica no Brasil. Responda de forma objetiva e prática: ${pergunta}` }] }]
    })
  })
    .then(r => r.json())
    .then(data => {
      const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      out.textContent = texto || gerarRespostaMentorIA("Perguntar", pergunta);
    })
    .catch(() => {
      out.textContent = gerarRespostaMentorIA("Perguntar", pergunta);
    });
});

let pomSegundos = 25 * 60;
let pomInterval = null;
function renderPomodoro() {
  const min = String(Math.floor(pomSegundos / 60)).padStart(2, "0");
  const seg = String(pomSegundos % 60).padStart(2, "0");
  const el = document.getElementById("pomodoro-display");
  if (el) el.textContent = `${min}:${seg}`;
}
document.getElementById("pomodoro-start")?.addEventListener("click", () => {
  if (pomInterval) return;
  pomInterval = setInterval(() => {
    if (pomSegundos > 0) {
      pomSegundos -= 1;
      renderPomodoro();
    } else {
      clearInterval(pomInterval);
      pomInterval = null;
    }
  }, 1000);
});
document.getElementById("pomodoro-pause")?.addEventListener("click", () => {
  clearInterval(pomInterval);
  pomInterval = null;
});
document.getElementById("pomodoro-reset")?.addEventListener("click", () => {
  clearInterval(pomInterval);
  pomInterval = null;
  pomSegundos = 25 * 60;
  renderPomodoro();
});
renderPomodoro();

const cmdk = document.getElementById("cmdk-dialog");
function abrirCmdk() {
  cmdk?.showModal();
  const inp = document.getElementById("cmdk-input");
  if (inp) {
    inp.value = "";
    inp.focus();
  }
  renderCmdk("");
}
function renderCmdk(filtro) {
  const ul = document.getElementById("cmdk-lista");
  if (!ul) return;
  const acoes = [
    { label: "Ir para Trilha & Pacing", tab: "trilha" },
    { label: "Ir para Cronograma", tab: "cronograma" },
    { label: "Ir para Edital & Blocos", tab: "edital" },
    { label: "Ir para Inteligência de Bancas", tab: "bancas" },
    { label: "Ir para Simulados", tab: "simulados" },
    { label: "Ir para Mentor IA", tab: "mentor" },
    { label: "Ir para Backup & Dados", tab: "backup" }
  ].filter(a => a.label.toLowerCase().includes(filtro.toLowerCase()));

  ul.innerHTML = acoes.map(a => `<li><button type="button" data-cmdk-tab="${a.tab}">${a.label}</button></li>`).join("");
  ul.querySelectorAll("[data-cmdk-tab]").forEach(b => {
    b.addEventListener("click", () => {
      document.querySelector(`.tab-btn[data-tab="${b.dataset.cmdkTab}"]`)?.click();
      cmdk?.close();
    });
  });
}
document.getElementById("btn-open-cmdk")?.addEventListener("click", abrirCmdk);
document.getElementById("cmdk-close")?.addEventListener("click", () => cmdk?.close());
document.getElementById("cmdk-input")?.addEventListener("input", e => renderCmdk(e.target.value));
window.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    abrirCmdk();
  }
});

document.getElementById("btn-exportar-json")?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(estado, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `medplanner-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("input-importar-json")?.addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      estado = { ...structuredClone(estadoPadrao), ...parsed };
      salvarEstado();
    } catch {
      alert("Arquivo JSON inválido.");
    }
  };
  reader.readAsText(file);
});

document.getElementById("btn-resetar-dados")?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  estado = structuredClone(estadoPadrao);
  salvarEstado();
});

(function verificarArquivosNormalizadosRelativos() {
  const out = document.getElementById("verificacao-arquivos");
  if (!out) return;
  const arquivos = [
    "./01_cronograma_mestre_residencia_2026_2027_v2_3_rebalanceado.xlsx",
    "./01_cronograma_mestre_residencia_2026_2027_v2_3_rebalanceado.json",
    "./02_inteligencia_bancas_residencia_2026_2027.json",
    "./03_diretrizes_atualizacoes_medicas_2016_2024.json",
    "./04_dashboard_operacional_residencia_2026_2027.xlsx"
  ];
  Promise.all(
    arquivos.map(async arq => {
      try {
        const res = await fetch(arq, { cache: "no-store" });
        return `${res.ok ? "OK" : "HTTP " + res.status}: ${arq}`;
      } catch {
        return `FALHA/OFFLINE: ${arq}`;
      }
    })
  ).then(linhas => {
    out.textContent = linhas.join("\n");
  });
})();

(function inicializarProgressoPorBlocos() {
  const HOST_ID = "mpb-blocos-container";
  const STYLE_ID = "mpb-blocos-style";

  const AREA_META = {
    "Clínica Médica": { icon: "🩺", badgeBg: "rgba(59, 130, 246, 0.16)", badgeColor: "#60a5fa" },
    "Cirurgia":       { icon: "🔪", badgeBg: "rgba(239, 68, 68, 0.16)",  badgeColor: "#f87171" },
    "G.O":            { icon: "🤰", badgeBg: "rgba(168, 85, 247, 0.16)", badgeColor: "#c084fc" },
    "Pediatria":      { icon: "👶", badgeBg: "rgba(234, 179, 8, 0.16)",  badgeColor: "#facc15" },
    "Preventiva":     { icon: "📊", badgeBg: "rgba(34, 197, 94, 0.16)",  badgeColor: "#4ade80" }
  };

  function normalizarTexto(txt) {
    return String(txt || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function parseNumeroBloco(blocoStr) {
    const m = String(blocoStr || "").match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 9999;
  }

  function getPrioridadeRank(prioStr) {
    const p = normalizarTexto(prioStr);
    if (p.includes("1") || p.includes("diamante")) return 1;
    if (p.includes("2") || p.includes("verde")) return 2;
    if (p.includes("3") || p.includes("amarelo")) return 3;
    if (p.includes("4") || p.includes("vermelho")) return 4;
    return 9;
  }

  function getPrioridadeEstilo(prioStr) {
    const rank = getPrioridadeRank(prioStr);
    if (rank === 1) return { bg: "rgba(56, 189, 248, 0.16)", color: "#38bdf8", border: "rgba(56, 189, 248, 0.35)" };
    if (rank === 2) return { bg: "rgba(34, 197, 94, 0.16)",  color: "#4ade80", border: "rgba(34, 197, 94, 0.35)" };
    if (rank === 3) return { bg: "rgba(234, 179, 8, 0.16)",  color: "#facc15", border: "rgba(234, 179, 8, 0.35)" };
    if (rank === 4) return { bg: "rgba(239, 68, 68, 0.16)",  color: "#f87171", border: "rgba(239, 68, 68, 0.35)" };
    return { bg: "rgba(148, 163, 184, 0.16)", color: "#cbd5e1", border: "rgba(148, 163, 184, 0.3)" };
  }

  function isTemaConcluido(temaObj) {
    const st = normalizarTexto(temaObj.status);
    if (
      st.includes("concluid") ||
      st.includes("concluíd") ||
      st.includes("estudado") && !st.includes("nao estudado") && !st.includes("não estudado") ||
      st.includes("revisad") ||
      st.includes("feito") ||
      st.includes("completo")
    ) {
      return true;
    }
    return Number(temaObj.questoes || 0) > 0;
  }

  function injetarEstilos() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${HOST_ID} {
        margin-top: 14px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        color: #e2e8f0;
      }
      .mpb-toolbar {
        background: #0b1020;
        border: 1px solid #1e293b;
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
        justify-content: space-between;
      }
      .mpb-filters {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        flex: 1 1 420px;
      }
      .mpb-input, .mpb-select {
        background: #111827;
        color: #f8fafc;
        border: 1px solid #334155;
        border-radius: 8px;
        padding: 7px 10px;
        font-size: 0.84rem;
        outline: none;
      }
      .mpb-input {
        min-width: 210px;
        flex: 1 1 210px;
      }
      .mpb-input:focus, .mpb-select:focus {
        border-color: #38bdf8;
      }
      .mpb-actions-top {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .mpb-btn-ghost {
        background: #111827;
        color: #cbd5e1;
        border: 1px solid #334155;
        border-radius: 8px;
        padding: 7px 11px;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
      }
      .mpb-btn-ghost:hover {
        background: #1e293b;
        color: #f8fafc;
      }
      .mpb-bloco-card {
        background: #0b1020;
        border: 1px solid #1e293b;
        border-radius: 12px;
        overflow: hidden;
      }
      .mpb-bloco-header {
        width: 100%;
        background: #0f172a;
        border: none;
        color: inherit;
        padding: 13px 16px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        cursor: pointer;
        text-align: left;
      }
      .mpb-bloco-header:hover {
        background: #131c31;
      }
      .mpb-bloco-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 210px;
      }
      .mpb-chevron {
        font-size: 0.85rem;
        color: #94a3b8;
        width: 16px;
        display: inline-block;
      }
      .mpb-bloco-title {
        font-size: 0.98rem;
        font-weight: 700;
        color: #f8fafc;
      }
      .mpb-bloco-sub {
        font-size: 0.78rem;
        color: #94a3b8;
        margin-top: 2px;
      }
      .mpb-bloco-right {
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 1 1 280px;
        max-width: 440px;
        justify-content: flex-end;
      }
      .mpb-progress-wrap {
        flex: 1;
        background: #1e293b;
        height: 8px;
        border-radius: 999px;
        overflow: hidden;
        min-width: 110px;
      }
      .mpb-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #38bdf8, #22c55e);
        border-radius: 999px;
        transition: width 0.25s ease;
      }
      .mpb-pct-label {
        font-size: 0.82rem;
        font-weight: 700;
        color: #f8fafc;
        min-width: 92px;
        text-align: right;
      }
      .mpb-bloco-body {
        padding: 14px 16px 16px;
        border-top: 1px solid #1e293b;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .mpb-bloco-body.collapsed {
        display: none;
      }
      .mpb-area-group {
        background: #111827;
        border: 1px solid #1f2937;
        border-radius: 10px;
        padding: 12px;
      }
      .mpb-area-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 8px;
        margin-bottom: 10px;
        border-bottom: 1px solid #1e293b;
      }
      .mpb-area-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 700;
        font-size: 0.9rem;
        color: #f1f5f9;
      }
      .mpb-area-badge {
        font-size: 0.74rem;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
      }
      .mpb-temas-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .mpb-tema-row {
        background: #0b1020;
        border: 1px solid #1e293b;
        border-radius: 8px;
        padding: 10px 12px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .mpb-tema-main {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1 1 320px;
      }
      .mpb-tema-name {
        font-size: 0.88rem;
        font-weight: 600;
        color: #f8fafc;
      }
      .mpb-tema-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        font-size: 0.75rem;
        color: #94a3b8;
      }
      .mpb-pill {
        padding: 2px 7px;
        border-radius: 999px;
        font-weight: 600;
        font-size: 0.72rem;
      }
      .mpb-tema-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .mpb-btn-sm {
        background: #1e293b;
        color: #e2e8f0;
        border: 1px solid #334155;
        border-radius: 7px;
        padding: 5px 9px;
        font-size: 0.76rem;
        font-weight: 600;
        cursor: pointer;
      }
      .mpb-btn-sm:hover {
        background: #334155;
        color: #ffffff;
      }
      .mpb-btn-sm.done {
        background: rgba(34, 197, 94, 0.16);
        color: #4ade80;
        border-color: rgba(34, 197, 94, 0.35);
      }
    `;
    document.head.appendChild(style);
  }

  function garantirHost() {
    let host = document.getElementById(HOST_ID);
    if (host) return host;

    const listaTemas = document.getElementById("lista-temas");
    if (listaTemas && listaTemas.parentElement) {
      host = document.createElement("div");
      host.id = HOST_ID;
      listaTemas.insertAdjacentElement("afterend", host);
      return host;
    }

    const tabEdital = document.getElementById("tab-edital");
    if (tabEdital) {
      host = document.createElement("div");
      host.id = HOST_ID;
      tabEdital.appendChild(host);
      return host;
    }

    return null;
  }

  const blocosExpandidos = new Set(["Bloco 01"]);
  let filtroBusca = "";
  let filtroArea = "TODAS";
  let filtroPrio = "TODAS";

  function alternarConclusaoTema(temaId) {
    if (!window.estado || !Array.isArray(window.estado.temas)) return;
    const alvo = window.estado.temas.find(t => String(t.id) === String(temaId));
    if (!alvo) return;

    const jaConcluido = isTemaConcluido(alvo);
    if (jaConcluido) {
      alvo.status = "Não Estudado";
      if (Number(alvo.questoes || 0) > 0 && !alvo._preservarQuestoes) {
        alvo.questoes = 0;
        alvo.acertos = null;
      }
    } else {
      alvo.status = "Concluído";
      if (!alvo.questoes || Number(alvo.questoes) <= 0) {
        alvo.questoes = Number(alvo.qtsSugeridas || 15);
        alvo._preservarQuestoes = false;
      }
    }

    if (typeof window.salvarEstado === "function") {
      window.salvarEstado();
    } else {
      renderizarProgressoPorBlocos();
    }
  }

  function irParaSessaoDoTema(temaNome, focarQuestoes) {
    const btnTrilha = document.querySelector('.tab-btn[data-tab="trilha"]');
    if (btnTrilha) btnTrilha.click();

    setTimeout(() => {
      const inputTema = document.getElementById("input-tema");
      if (inputTema) {
        inputTema.value = temaNome;
        inputTema.dispatchEvent(new Event("input", { bubbles: true }));
      }
      const inputQ = document.getElementById("input-questoes");
      const inputMin = document.getElementById("input-minutos");
      if (focarQuestoes && inputQ) {
        inputQ.focus();
      } else if (inputMin) {
        inputMin.focus();
      }
    }, 60);
  }

  function renderizarProgressoPorBlocos() {
    if (!window.estado || !Array.isArray(window.estado.temas)) return;
    injetarEstilos();
    const host = garantirHost();
    if (!host) return;

    const todosTemas = window.estado.temas;

    const filtrados = todosTemas.filter(t => {
      const okBusca = !filtroBusca || normalizarTexto(t.tema).includes(normalizarTexto(filtroBusca)) || normalizarTexto(t.bloco).includes(normalizarTexto(filtroBusca));
      const okArea = filtroArea === "TODAS" || String(t.area || "").trim() === filtroArea;
      const okPrio = filtroPrio === "TODAS" || getPrioridadeRank(t.prioridade) === Number(filtroPrio);
      return okBusca && okArea && okPrio;
    });

    const mapaBlocos = new Map();
    for (const t of filtrados) {
      const nomeBloco = String(t.bloco || "Sem Bloco").trim();
      if (!mapaBlocos.has(nomeBloco)) mapaBlocos.set(nomeBloco, []);
      mapaBlocos.get(nomeBloco).push(t);
    }

    const blocosOrdenados = Array.from(mapaBlocos.entries()).sort((a, b) => {
      const na = parseNumeroBloco(a[0]);
      const nb = parseNumeroBloco(b[0]);
      if (na !== nb) return na - nb;
      return a[0].localeCompare(b[0], "pt-BR");
    });

    const totalConcluidosGeral = todosTemas.filter(isTemaConcluido).length;
    const pctGeral = todosTemas.length ? Math.round((totalConcluidosGeral / todosTemas.length) * 100) : 0;

    const toolbarHtml = `
      <div class="mpb-toolbar">
        <div class="mpb-filters">
          <input id="mpb-busca" class="mpb-input" type="text" placeholder="Buscar tema ou bloco (ex: Pré-Natal, Bloco 03)..." value="${filtroBusca.replace(/"/g, "&quot;")}" />
          <select id="mpb-area" class="mpb-select">
            <option value="TODAS" ${filtroArea === "TODAS" ? "selected" : ""}>Todas as áreas</option>
            <option value="Clínica Médica" ${filtroArea === "Clínica Médica" ? "selected" : ""}>Clínica Médica</option>
            <option value="Cirurgia" ${filtroArea === "Cirurgia" ? "selected" : ""}>Cirurgia</option>
            <option value="G.O" ${filtroArea === "G.O" ? "selected" : ""}>G.O</option>
            <option value="Pediatria" ${filtroArea === "Pediatria" ? "selected" : ""}>Pediatria</option>
            <option value="Preventiva" ${filtroArea === "Preventiva" ? "selected" : ""}>Preventiva</option>
          </select>
          <select id="mpb-prio" class="mpb-select">
            <option value="TODAS" ${filtroPrio === "TODAS" ? "selected" : ""}>Todas prioridades</option>
            <option value="1" ${filtroPrio === "1" ? "selected" : ""}>1º Diamante</option>
            <option value="2" ${filtroPrio === "2" ? "selected" : ""}>2º Verde</option>
            <option value="3" ${filtroPrio === "3" ? "selected" : ""}>3º Amarelo</option>
            <option value="4" ${filtroPrio === "4" ? "selected" : ""}>4º Vermelho</option>
          </select>
        </div>
        <div class="mpb-actions-top">
          <span style="font-size:0.78rem;color:#94a3b8;margin-right:4px;">Geral: <strong style="color:#38bdf8;">${totalConcluidosGeral}/${todosTemas.length} (${pctGeral}%)</strong></span>
          <button type="button" id="mpb-expandir-todos" class="mpb-btn-ghost">Expandir todos</button>
          <button type="button" id="mpb-recolher-todos" class="mpb-btn-ghost">Recolher todos</button>
        </div>
      </div>
    `;

    if (!blocosOrdenados.length) {
      host.innerHTML = toolbarHtml + `
        <div style="background:#0b1020;border:1px solid #1e293b;border-radius:12px;padding:20px;text-align:center;color:#94a3b8;font-size:0.88rem;">
          Nenhum tema encontrado com os filtros atuais.
        </div>
      `;
      vincularEventosToolbar(host, []);
      return;
    }

    const ordemAreas = ["Clínica Médica", "Cirurgia", "G.O", "Pediatria", "Preventiva"];

    const blocosHtml = blocosOrdenados.map(([nomeBloco, temasBloco]) => {
      const concluidosBloco = temasBloco.filter(isTemaConcluido).length;
      const totalBloco = temasBloco.length;
      const pctBloco = totalBloco > 0 ? Math.round((concluidosBloco / totalBloco) * 100) : 0;
      const isOpen = blocosExpandidos.has(nomeBloco) || Boolean(filtroBusca);

      const mapaAreas = new Map();
      for (const t of temasBloco) {
        const ar = String(t.area || "Outras").trim();
        if (!mapaAreas.has(ar)) mapaAreas.set(ar, []);
        mapaAreas.get(ar).push(t);
      }

      const areasNoBloco = Array.from(mapaAreas.keys()).sort((a, b) => {
        const ia = ordemAreas.indexOf(a);
        const ib = ordemAreas.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.localeCompare(b, "pt-BR");
      });

      const areasHtml = areasNoBloco.map(areaNome => {
        const listaArea = mapaAreas.get(areaNome).slice().sort((a, b) => {
          const pa = getPrioridadeRank(a.prioridade);
          const pb = getPrioridadeRank(b.prioridade);
          if (pa !== pb) return pa - pb;
          return String(a.tema || "").localeCompare(String(b.tema || ""), "pt-BR");
        });

        const conclArea = listaArea.filter(isTemaConcluido).length;
        const meta = AREA_META[areaNome] || { icon: "📌", badgeBg: "rgba(148,163,184,0.15)", badgeColor: "#cbd5e1" };

        const temasRowsHtml = listaArea.map(t => {
          const feito = isTemaConcluido(t);
          const pStyle = getPrioridadeEstilo(t.prioridade);
          const qFeitas = Number(t.questoes || 0);
          const qSug = Number(t.qtsSugeridas || 0);
          const prevTxt = t.previsto ? `Prev: ${t.previsto}` : "";
          const qTxt = qSug > 0 ? `${qFeitas}/${qSug} questões` : `${qFeitas} questões`;

          return `
            <div class="mpb-tema-row">
              <div class="mpb-tema-main">
                <div class="mpb-tema-name">${feito ? "✅ " : ""}${t.tema}</div>
                <div class="mpb-tema-meta">
                  <span class="mpb-pill" style="background:${pStyle.bg};color:${pStyle.color};border:1px solid ${pStyle.border};">${t.prioridade || "Sem prioridade"}</span>
                  <span>${qTxt}</span>
                  ${prevTxt ? `<span>• ${prevTxt}</span>` : ""}
                </div>
              </div>
              <div class="mpb-tema-actions">
                <button type="button" class="mpb-btn-sm ${feito ? "done" : ""}" data-mpb-toggle="${t.id}">
                  ${feito ? "Concluído" : "Marcar concluído"}
                </button>
                <button type="button" class="mpb-btn-sm" data-mpb-qbank="${encodeURIComponent(t.tema)}">QBank</button>
                <button type="button" class="mpb-btn-sm" data-mpb-estudar="${encodeURIComponent(t.tema)}">Estudar</button>
              </div>
            </div>
          `;
        }).join("");

        return `
          <div class="mpb-area-group">
            <div class="mpb-area-head">
              <div class="mpb-area-title">
                <span>${meta.icon}</span>
                <span>${areaNome}</span>
              </div>
              <span class="mpb-area-badge" style="background:${meta.badgeBg};color:${meta.badgeColor};">${conclArea}/${listaArea.length} concluídos</span>
            </div>
            <div class="mpb-temas-list">${temasRowsHtml}</div>
          </div>
        `;
      }).join("");

      return `
        <div class="mpb-bloco-card" data-bloco="${nomeBloco}">
          <button type="button" class="mpb-bloco-header" data-mpb-bloco-toggle="${nomeBloco}">
            <div class="mpb-bloco-left">
              <span class="mpb-chevron">${isOpen ? "▾" : "▸"}</span>
              <div>
                <div class="mpb-bloco-title">${nomeBloco}</div>
                <div class="mpb-bloco-sub">${areasNoBloco.length} áreas • ${totalBloco} temas</div>
              </div>
            </div>
            <div class="mpb-bloco-right">
              <div class="mpb-progress-wrap">
                <div class="mpb-progress-fill" style="width:${pctBloco}%;"></div>
              </div>
              <span class="mpb-pct-label">${concluidosBloco}/${totalBloco} (${pctBloco}%)</span>
            </div>
          </button>
          <div class="mpb-bloco-body ${isOpen ? "" : "collapsed"}">
            ${areasHtml}
          </div>
        </div>
      `;
    }).join("");

    host.innerHTML = toolbarHtml + blocosHtml;
    vincularEventosToolbar(host, blocosOrdenados.map(b => b[0]));
  }

  function vincularEventosToolbar(host, nomesBlocosVisiveis) {
    const inpBusca = host.querySelector("#mpb-busca");
    const selArea = host.querySelector("#mpb-area");
    const selPrio = host.querySelector("#mpb-prio");
    const btnExp = host.querySelector("#mpb-expandir-todos");
    const btnRec = host.querySelector("#mpb-recolher-todos");

    if (inpBusca) {
      inpBusca.addEventListener("input", e => {
        filtroBusca = e.target.value;
        renderizarProgressoPorBlocos();
      });
    }
    if (selArea) {
      selArea.addEventListener("change", e => {
        filtroArea = e.target.value;
        renderizarProgressoPorBlocos();
      });
    }
    if (selPrio) {
      selPrio.addEventListener("change", e => {
        filtroPrio = e.target.value;
        renderizarProgressoPorBlocos();
      });
    }
    if (btnExp) {
      btnExp.addEventListener("click", () => {
        nomesBlocosVisiveis.forEach(b => blocosExpandidos.add(b));
        renderizarProgressoPorBlocos();
      });
    }
    if (btnRec) {
      btnRec.addEventListener("click", () => {
        blocosExpandidos.clear();
        renderizarProgressoPorBlocos();
      });
    }

    host.querySelectorAll("[data-mpb-bloco-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nome = btn.getAttribute("data-mpb-bloco-toggle");
        if (blocosExpandidos.has(nome)) blocosExpandidos.delete(nome);
        else blocosExpandidos.add(nome);
        renderizarProgressoPorBlocos();
      });
    });

    host.querySelectorAll("[data-mpb-toggle]").forEach(btn => {
      btn.addEventListener("click", ev => {
        ev.stopPropagation();
        alternarConclusaoTema(btn.getAttribute("data-mpb-toggle"));
      });
    });

    host.querySelectorAll("[data-mpb-qbank]").forEach(btn => {
      btn.addEventListener("click", ev => {
        ev.stopPropagation();
        irParaSessaoDoTema(decodeURIComponent(btn.getAttribute("data-mpb-qbank") || ""), true);
      });
    });

    host.querySelectorAll("[data-mpb-estudar]").forEach(btn => {
      btn.addEventListener("click", ev => {
        ev.stopPropagation();
        irParaSessaoDoTema(decodeURIComponent(btn.getAttribute("data-mpb-estudar") || ""), false);
      });
    });
  }

  const renderBase = window.renderizarTudo;
  window.renderizarTudo = function renderizarTudoComBlocos() {
    if (typeof renderBase === "function") renderBase();
    renderizarProgressoPorBlocos();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => renderizarProgressoPorBlocos());
  } else {
    renderizarProgressoPorBlocos();
  }
})();
