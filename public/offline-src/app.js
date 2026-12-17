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
  ultimoRebalanceamento: "Nenhum rebalanceamento executado ainda.",
  pesosBancas: {
    "PSU-MG": 40,
    "ENARE (EBSERH / Nacional)": 30,
    "REVALIDA INEP": 15,
    "USP-SP (FMUSP)": 15,
    "UNICAMP": 0,
    "SUS-SP": 0,
    "ENARED / INEP": 0,
    "FELUMA (Ciências Médicas-MG)": 0
  },
  metaConfig: {
    bancaAlvoId: "PSU-MG",
    desempenhoAtualPontos: null,
    margemSeguranca: 4,
    semanasRestantes: 16,
    questoesBaseSemana: 160
  }
};

// =========================================================
// LÓGICA CORRIGIDA — MEDPLANNER OFFLINE (100% COMPATÍVEL FILE://)
// =========================================================

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizarTexto(txt) {
  return String(txt || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function gerarId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}

function clonePadrao() {
  return JSON.parse(JSON.stringify(estadoPadrao));
}

function carregarFonteSegura(loader, fallback) {
  try {
    const resultado = loader();
    return resultado == null ? fallback : resultado;
  } catch (err) {
    return fallback;
  }
}

function normalizarEstadoImportado(rawObj) {
  const base = clonePadrao();
  const parsed = rawObj && typeof rawObj === "object" && !Array.isArray(rawObj) ? rawObj : {};

  const dadosPlanilha = carregarFonteSegura(() => (typeof window !== "undefined" && Array.isArray(window.DADOS_PLANILHA) ? window.DADOS_PLANILHA : []), []);
  const dadosNanobrowser = carregarFonteSegura(() => (typeof window !== "undefined" && Array.isArray(window.DADOS_NANOBROWSER) ? window.DADOS_NANOBROWSER : []), []);
  const temasExternos = dadosPlanilha.length ? dadosPlanilha : dadosNanobrowser;

  const {
    versaoBackup: _vb,
    exportadoEm: _ee,
    temaVisual: _tv,
    ...limpo
  } = parsed;

  return {
    ...base,
    ...limpo,
    sessoes: Array.isArray(parsed.sessoes) ? parsed.sessoes : base.sessoes,
    simulados: Array.isArray(parsed.simulados) ? parsed.simulados : base.simulados,
    temas: Array.isArray(parsed.temas) && parsed.temas.length ? parsed.temas : (temasExternos.length ? temasExternos : base.temas),
    bancas: Array.isArray(parsed.bancas) && parsed.bancas.length ? parsed.bancas : base.bancas,
    diretrizes: Array.isArray(parsed.diretrizes) && parsed.diretrizes.length ? parsed.diretrizes : base.diretrizes,
    horasSemana: parsed.horasSemana && typeof parsed.horasSemana === "object" ? { ...base.horasSemana, ...parsed.horasSemana } : base.horasSemana,
    pesosBancas: parsed.pesosBancas && typeof parsed.pesosBancas === "object" ? { ...base.pesosBancas, ...parsed.pesosBancas } : base.pesosBancas,
    metaConfig: parsed.metaConfig && typeof parsed.metaConfig === "object" ? { ...base.metaConfig, ...parsed.metaConfig } : base.metaConfig,
    bufferAtivo: typeof parsed.bufferAtivo === "boolean" ? parsed.bufferAtivo : base.bufferAtivo,
    ultimoRebalanceamento: typeof parsed.ultimoRebalanceamento === "string" ? parsed.ultimoRebalanceamento : base.ultimoRebalanceamento
  };
}

function carregarEstado() {
  const parsed = carregarFonteSegura(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : {};
  }, {});
  return normalizarEstadoImportado(parsed);
}

let estado = carregarEstado();
const blocosExpandidos = new Set(["Bloco 01"]);
let confirmarReset = false;
let histPeriodo = "todos";
let msDificuldade = 2;
let msFsrs = 3;
let msErradas = [];

// =========================================================
// FUNÇÕES PURAS: PRIORIDADE DINÂMICA E META VS CORTE
// =========================================================

function normalizarTaxaAcerto(valor) {
  if (valor === null || valor === undefined || valor === "") return null;
  let num;
  if (typeof valor === "string") {
    const limpo = valor.replace(/%/g, "").replace(/,/g, ".").trim();
    if (!limpo) return null;
    num = Number(limpo);
  } else {
    num = Number(valor);
  }
  if (!Number.isFinite(num) || num < 0) return null;
  if (num <= 1) return Math.max(0, Math.min(1, num));
  return Math.max(0, Math.min(1, num / 100));
}

function parseNotaCortePontos(corteStr) {
  if (typeof corteStr === "number" && Number.isFinite(corteStr)) {
    return Math.max(0, Math.min(100, corteStr));
  }
  const matches = String(corteStr || "").match(/\d+(?:[.,]\d+)?/g);
  if (!matches || !matches.length) return 70;
  const nums = matches.map(m => Number(m.replace(",", "."))).filter(n => Number.isFinite(n));
  if (!nums.length) return 70;
  const media = nums.reduce((acc, n) => acc + n, 0) / nums.length;
  return Math.max(0, Math.min(100, Number(media.toFixed(1))));
}

function estimarIncidenciaTemaNaBanca(temaObj, bancaObj) {
  const rankPrio = getPrioridadeRank(temaObj.prioridade);
  const prevNorm = normalizarTexto(temaObj.prevalencia);
  let baseInc = prevNorm.includes("alta") ? 0.72 : prevNorm.includes("media") ? 0.5 : 0.3;
  if (rankPrio === 1) baseInc += 0.14;
  else if (rankPrio === 2) baseInc += 0.06;
  else if (rankPrio === 4) baseInc -= 0.08;

  if (!bancaObj || !bancaObj.temasPorArea) {
    return Math.max(0.15, Math.min(1, baseInc));
  }

  const areaLista = Array.isArray(bancaObj.temasPorArea[temaObj.area]) ? bancaObj.temasPorArea[temaObj.area] : [];
  const palavras = normalizarTexto(temaObj.tema).split(/[^a-z0-9]+/).filter(w => w.length >= 4);

  let melhorPct = 0;
  for (const item of areaLista) {
    const itemNorm = normalizarTexto(item.tema);
    if (palavras.some(w => itemNorm.includes(w))) {
      const pctNum = Number(String(item.pct || "0").replace("%", "").replace(",", ".").trim());
      if (Number.isFinite(pctNum) && pctNum > melhorPct) melhorPct = pctNum;
    }
  }

  if (melhorPct > 0) {
    const escala = Math.max(0.45, Math.min(1, 0.35 + melhorPct / 15));
    return Number(Math.max(baseInc, escala).toFixed(4));
  }
  return Number(Math.max(0.15, Math.min(1, baseInc)).toFixed(4));
}

function identificarGrandeArea(texto) {
  const norm = normalizarTexto(texto);
  if (!norm) return null;
  if (norm.includes("preventiva") || norm.includes("saude coletiva") || norm.includes("epidemiologia") || norm.includes("medicina de familia") || norm === "mfc" || norm === "sus") {
    return "Preventiva";
  }
  if (norm.includes("ginecologia") || norm.includes("obstetricia") || norm === "g.o" || norm === "go" || norm === "g.o.") {
    return "G.O";
  }
  if (norm.includes("pediatria") || norm.includes("neonatologia")) {
    return "Pediatria";
  }
  if (norm.includes("cirurgia")) {
    return "Cirurgia";
  }
  if (norm.includes("clinica medica") || norm === "clinica") {
    return "Clínica Médica";
  }
  return null;
}

function encontrarTemaEditalCorrespondente(nome, temas) {
  const qNorm = normalizarTexto(nome);
  if (!qNorm || !Array.isArray(temas) || !temas.length) return null;

  const exato = temas.find(t => normalizarTexto(t.tema) === qNorm);
  if (exato) return exato;

  if (identificarGrandeArea(nome)) {
    const tokensArea = qNorm.split(/[^a-z0-9]+/).filter(Boolean);
    if (tokensArea.length <= 3) return null;
  }

  if (qNorm.length >= 6) {
    const porSub = temas.find(t => {
      const tNorm = normalizarTexto(t.tema);
      return tNorm.includes(qNorm) || qNorm.includes(tNorm);
    });
    if (porSub) return porSub;
  }

  const stopwords = new Set(["com", "para", "das", "dos", "sobre", "em", "de", "da", "do", "geral", "introducao", "abordagem"]);
  const tokensQ = qNorm.split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !stopwords.has(w));
  if (!tokensQ.length) return null;

  let melhor = null;
  let melhorScore = 0;
  for (const t of temas) {
    const tokensT = normalizarTexto(t.tema).split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !stopwords.has(w));
    if (!tokensT.length) continue;
    const comuns = tokensQ.filter(w => tokensT.some(wt => wt === w || wt.includes(w) || w.includes(wt))).length;
    const score = comuns / Math.max(tokensQ.length, 1);
    if (score >= 0.6 && score > melhorScore) {
      melhorScore = score;
      melhor = t;
    }
  }
  return melhor;
}

function calcularDesempenhoPorGrandeArea(temas, sessoes = []) {
  const listaTemas = Array.isArray(temas) ? temas : [];
  const listaSessoes = Array.isArray(sessoes) ? sessoes : [];
  const areasDef = [
    { id: "Clínica Médica", curto: "Clínica" },
    { id: "Cirurgia", curto: "Cirurgia" },
    { id: "G.O", curto: "G.O." },
    { id: "Pediatria", curto: "Pediatria" },
    { id: "Preventiva", curto: "Preventiva" }
  ];
  const extras = {
    "Clínica Médica": { q: 0, ac: 0 },
    "Cirurgia": { q: 0, ac: 0 },
    "G.O": { q: 0, ac: 0 },
    "Pediatria": { q: 0, ac: 0 },
    "Preventiva": { q: 0, ac: 0 }
  };

  for (const s of listaSessoes) {
    const q = Math.max(0, Number(s.questoes || 0));
    const ac = Math.max(0, Math.min(q, Number(s.acertos || 0)));
    if (q <= 0) continue;
    const matchTema = encontrarTemaEditalCorrespondente(s.tema, listaTemas);
    if (matchTema && Number(matchTema.questoes || 0) > 0) continue;
    const areaAlvo = (matchTema && matchTema.area) || identificarGrandeArea(s.tema);
    if (areaAlvo && extras[areaAlvo]) {
      extras[areaAlvo].q += q;
      extras[areaAlvo].ac += ac;
    }
  }

  const taxasPorArea = {};
  const porArea = areasDef.map(ar => {
    const lista = listaTemas.filter(t => normalizarTexto(t.area) === normalizarTexto(ar.id));
    const estudados = lista.filter(isTemaConcluido).length;
    const qTemas = lista.reduce((s, t) => s + Number(t.questoes || 0), 0);
    const acTemas = lista.reduce((s, t) => s + Number(t.acertos || 0), 0);
    const qTotal = qTemas + (extras[ar.id]?.q || 0);
    const acTotal = acTemas + (extras[ar.id]?.ac || 0);
    const errosArea = Math.max(0, qTotal - acTotal);
    const taxa = qTotal > 0 ? (acTotal / qTotal) * 100 : 0;
    const taxaNorm = qTotal > 0 ? acTotal / qTotal : null;
    if (taxaNorm !== null) taxasPorArea[ar.id] = taxaNorm;
    const progresso = lista.length > 0 ? (estudados / lista.length) * 100 : 0;
    const diag = qTotal === 0 ? "Sem dados" : taxa >= 80 ? "Competitivo (≥80%)" : taxa >= 65 ? "Em evolução" : "Alerta (<65%)";
    return { ...ar, totalTemas: lista.length, estudados, qTotal, acTotal, errosArea, taxa, taxaNorm, progresso, diag };
  });

  return { porArea, taxasPorArea };
}

function calcularFilaPrioridade(temas, bancas, pesosBancas = {}, taxasPorArea = {}) {
  if (!Array.isArray(temas) || !temas.length) return [];
  const bancasValidas = Array.isArray(bancas) ? bancas : [];

  const pesosEntradas = bancasValidas.map(b => {
    const peso = Number(pesosBancas[b.id] ?? pesosBancas[b.nome] ?? 0);
    return { banca: b, peso: Number.isFinite(peso) && peso > 0 ? peso : 0 };
  });

  const somaPesos = pesosEntradas.reduce((s, x) => s + x.peso, 0);
  const pesosNorm = somaPesos > 0
    ? pesosEntradas.filter(x => x.peso > 0).map(x => ({ banca: x.banca, pesoNorm: x.peso / somaPesos }))
    : bancasValidas.length
      ? bancasValidas.map(b => ({ banca: b, pesoNorm: 1 / bancasValidas.length }))
      : [{ banca: undefined, pesoNorm: 1 }];

  return temas.map(temaObj => {
    const questoesFeitas = Number(temaObj.questoes || 0);
    const bruto = temaObj.taxaAcerto != null
      ? temaObj.taxaAcerto
      : (questoesFeitas > 0 && temaObj.acertos != null ? Number(temaObj.acertos) / questoesFeitas : null);

    const taxaNorm = questoesFeitas > 0 ? normalizarTaxaAcerto(bruto) : null;
    const semHistorico = questoesFeitas <= 0 || taxaNorm === null;
    const areaCanon = identificarGrandeArea(temaObj.area) || String(temaObj.area || "");
    const mediaArea = semHistorico && typeof taxasPorArea[areaCanon] === "number" ? taxasPorArea[areaCanon] : null;
    const usouMediaArea = semHistorico && mediaArea !== null;
    const taxaAcerto = semHistorico ? (mediaArea !== null ? mediaArea : 0.5) : taxaNorm;
    const fatorErro = Number((1 - taxaAcerto).toFixed(4));

    const incidenciaPonderada = Number(
      pesosNorm.reduce((acc, entry) => acc + entry.pesoNorm * estimarIncidenciaTemaNaBanca(temaObj, entry.banca), 0).toFixed(4)
    );

    const scorePrioridade = Number((incidenciaPonderada * fatorErro * 100).toFixed(2));
    return {
      ...temaObj,
      scorePrioridade,
      incidenciaPonderada,
      taxaAcerto,
      fatorErro,
      semHistorico,
      usouMediaArea
    };
  }).sort((a, b) => {
    if (b.scorePrioridade !== a.scorePrioridade) return b.scorePrioridade - a.scorePrioridade;
    const pa = getPrioridadeRank(a.prioridade);
    const pb = getPrioridadeRank(b.prioridade);
    if (pa !== pb) return pa - pb;
    return parseNumeroBloco(a.bloco) - parseNumeroBloco(b.bloco);
  });
}

function calcularMetaVsCorte(params) {
  const cfg = params && typeof params === "object" ? params : {};
  const desempenho = Math.max(0, Math.min(100, Number(cfg.desempenhoAtualPontos || 0)));
  const corte = Math.max(0, Math.min(100, Number(cfg.notaCortePontos || 70)));
  const margem = Math.max(0, Math.min(25, Number(cfg.margemSeguranca ?? 4)));
  const semanas = Math.max(1, Number(cfg.semanasRestantes || 1));
  const baseSemana = Math.max(10, Number(cfg.questoesBaseSemana || 160));
  const diasAtivos = Math.max(1, Math.min(7, Number(cfg.diasAtivosSemana || 6)));

  const notaMetaPontos = Number(Math.min(100, corte + margem).toFixed(1));
  const gapCorte = Number((corte - desempenho).toFixed(1));
  const gapMeta = Number((notaMetaPontos - desempenho).toFixed(1));

  const fatorBruto = gapMeta <= 0
    ? 1 + gapMeta * 0.01
    : 1 + (gapMeta / semanas) * 0.08 + gapMeta * 0.012;
  const multiplicador = Number(Math.max(0.9, Math.min(1.6, fatorBruto)).toFixed(2));

  const metaQuestoesSemana = Math.round(baseSemana * multiplicador);
  const metaQuestoesDia = Math.max(1, Math.round(metaQuestoesSemana / diasAtivos));

  const status = gapMeta <= 0
    ? "Acima da Meta"
    : gapCorte <= 0
      ? "Acima do Corte (Em Margem)"
      : "Abaixo do Corte";

  return {
    bancaAlvo: cfg.bancaAlvo || "Banca Alvo",
    desempenhoAtualPontos: Number(desempenho.toFixed(1)),
    notaCortePontos: Number(corte.toFixed(1)),
    margemSeguranca: margem,
    notaMetaPontos,
    gapCorte,
    gapMeta,
    semanasRestantes: semanas,
    questoesBaseSemana: baseSemana,
    multiplicador,
    metaQuestoesSemana,
    metaQuestoesDia,
    status
  };
}

function mostrarBanner(mensagem, tipo = "ok") {
  const banner = document.getElementById("banner-alerta");
  if (!banner) return;
  banner.textContent = mensagem;
  banner.className = "alerta-info" + (tipo === "aviso" ? " aviso" : tipo === "erro" ? " erro" : "");
}

function salvarEstado() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  } catch {
    // ignora restrição de armazenamento
  }
  renderizarTudo();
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

function isTemaConcluido(temaObj) {
  const st = normalizarTexto(temaObj.status);
  const temNaoEstudado = st.includes("nao estudado");
  if (
    st.includes("concluid") ||
    (st.includes("estudado") && !temNaoEstudado) ||
    st.includes("revisad") ||
    st.includes("feito") ||
    st.includes("completo")
  ) {
    return true;
  }
  return Number(temaObj.questoes || 0) > 0;
}

function calcularProximaRevisao(fsrs) {
  const dias = fsrs === 1 ? 1 : fsrs === 2 ? 3 : fsrs === 4 ? 14 : 7;
  const dt = new Date(Date.now() + dias * 86400000);
  return dt.toLocaleDateString("pt-BR");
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
    return sessoes.filter(s => String(s.data || "").slice(0, 10) === hojeStr);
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
  const pendentes = estado.temas.filter(t => !isTemaConcluido(t));
  if (!pendentes.length) {
    estado.ultimoRebalanceamento = `${new Date().toLocaleTimeString("pt-BR")} — ${motivo}: todos os temas estão concluídos.`;
    return;
  }
  const alvo = pendentes[0];
  const idx = estado.temas.indexOf(alvo);
  if (idx !== -1) {
    estado.temas.splice(idx, 1);
    estado.temas.push(alvo);
    estado.ultimoRebalanceamento = `${new Date().toLocaleTimeString("pt-BR")} — ${motivo}: tema "${alvo.tema}" realocado em cascata na fila ativa.`;
  }
}

function alocarAtrasosNoBuffer() {
  if (!estado.bufferAtivo) {
    mostrarBanner("Ative o Buffer Day Semanal antes de alocar atrasos.", "aviso");
    return;
  }
  const pendentes = estado.temas.filter(t => !isTemaConcluido(t)).slice(0, 3);
  if (!pendentes.length) {
    estado.ultimoRebalanceamento = `${new Date().toLocaleTimeString("pt-BR")} — Buffer Day: não há temas pendentes para alocar.`;
  } else {
    const nomes = pendentes.map(t => t.tema).join(", ");
    estado.ultimoRebalanceamento = `${new Date().toLocaleTimeString("pt-BR")} — Buffer Day: ${pendentes.length} tema(s) priorizados para revisão (${nomes}).`;
  }
  salvarEstado();
  mostrarBanner(estado.ultimoRebalanceamento, "ok");
}

function gerarRespostaMentorIA(acao, perguntaLivre) {
  const p = calcularPacing(estado.sessoes);
  const erros = estado.sessoes.filter(s => s.erro).map(s => `${s.tema} (${s.erro})`);
  const bancaAtual = document.getElementById("select-banca")?.value || "PSU-MG";
  const bancaObj = estado.bancas.find(b => b.id === bancaAtual) || estado.bancas[0];
  const proximoTema = (estado.temas.find(t => !isTemaConcluido(t)) || estado.temas[0])?.tema || "Revisão Geral";
  const concluidos = estado.temas.filter(isTemaConcluido).length;

  if (acao === "Prescrição dos 7 Dias") {
    return [
      "AÇÃO: Prescrição dos 7 Dias (Preceptor Offline)",
      `• Progresso do Edital: ${concluidos}/${estado.temas.length} temas concluídos`,
      `• Próximo tema prioritário da fila: ${proximoTema}`,
      `• Aproveitamento atual: ${p.pctAcerto.toFixed(1)}% em ${p.totalQ} questões`,
      `• Regra de execução: alternar teoria + bateria de questões mantendo ritmo <= ${META_RITMO_MIN_Q.toFixed(2)} min/Q e teto de 3 revisões práticas/dia.`
    ].join("\n");
  }

  if (acao === "Raio-X dos Pontos Fracos") {
    return [
      "AÇÃO: Raio-X dos Pontos Fracos (Preceptor Offline)",
      erros.length
        ? `• Ocorrências registradas (${erros.length}): ${erros.slice(-10).join("; ")}`
        : "• Nenhuma categoria de erro registrada ainda nas sessões locais.",
      "• Taxonomia monitorada: Falha Teórica, Pegadinha, Falta de Atenção, Excesso de Confiança, Lacuna, Tempo de Prova."
    ].join("\n");
  }

  if (acao === "Tática da Minha Banca") {
    return [
      `AÇÃO: Tática da Minha Banca — ${bancaObj.nome}`,
      `• Perfil: ${bancaObj.perfil || "Padrão de residência"}`,
      `• Nota de corte de referência: ${bancaObj.corte}`,
      `• Temas de ouro mapeados: ${(bancaObj.topTemas || []).join(" | ")}`
    ].join("\n");
  }

  if (acao === "Diagnóstico de Velocidade") {
    return [
      "AÇÃO: Diagnóstico de Velocidade",
      `• Ritmo atual: ${p.minPorQ.toFixed(2)} min/Q (Meta <= ${META_RITMO_MIN_Q.toFixed(2)} min/Q)`,
      `• Questões totais: ${p.totalQ} em ${p.totalMin} min`,
      `• Status: ${p.dentroMeta ? "Dentro da meta de ritmo." : "Acima da meta — reduza leitura excessiva e treine blocos cronometrados."}`
    ].join("\n");
  }

  if (acao === "Auto-Calibrar Cronograma") {
    rebalancearTemasEmCascata("Auto-Calibrar Cronograma");
    salvarEstado();
    return `AÇÃO: Auto-Calibrar Cronograma concluída.\n• ${estado.ultimoRebalanceamento}`;
  }

  return [
    "AÇÃO: Consulta ao Preceptor Offline",
    `• Pergunta: ${perguntaLivre || "Orientação geral de estudo e revisão"}`,
    `• Panorama atual: ${concluidos}/${estado.temas.length} temas concluídos, ${p.totalQ} questões (${p.pctAcerto.toFixed(1)}% de acerto), ritmo ${p.minPorQ.toFixed(2)} min/Q.`,
    `• Recomendação imediata: priorize "${proximoTema}" e mantenha revisões FSRS sem acumular mais de 3 atrasos antes do Buffer Day.`
  ].join("\n");
}

const GEMINI_KEY_STORAGE = "medplanner_gemini_api_key_v1";
const GEMINI_MODELO_STORAGE = "medplanner_gemini_modelo_v1";
const GEMINI_MODELO_PADRAO = "gemini-3.5-flash-lite";

function obterChaveGemini() {
  return carregarFonteSegura(() => String(localStorage.getItem(GEMINI_KEY_STORAGE) || "").trim(), "");
}

function salvarChaveGemini(chave) {
  try {
    const limpa = String(chave || "").trim();
    if (!limpa) {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
      return "";
    }
    localStorage.setItem(GEMINI_KEY_STORAGE, limpa);
    return limpa;
  } catch {
    return "";
  }
}

function obterModeloGemini() {
  return carregarFonteSegura(
    () => String(localStorage.getItem(GEMINI_MODELO_STORAGE) || "").trim() || GEMINI_MODELO_PADRAO,
    GEMINI_MODELO_PADRAO
  );
}

function salvarModeloGemini(modelo) {
  try {
    const val = String(modelo || "").trim() || GEMINI_MODELO_PADRAO;
    localStorage.setItem(GEMINI_MODELO_STORAGE, val);
    return val;
  } catch {
    return GEMINI_MODELO_PADRAO;
  }
}

function montarContextoPrioridadeEMeta() {
  const bancas = Array.isArray(estado.bancas) ? estado.bancas : [];
  const metaCfg = estado.metaConfig || clonePadrao().metaConfig;
  const pesos = estado.pesosBancas || clonePadrao().pesosBancas;
  const p = calcularPacing(estado.sessoes);

  let desempenhoAuto = p.totalQ > 0 ? Number(p.pctAcerto.toFixed(1)) : 60;
  if (Array.isArray(estado.simulados) && estado.simulados.length > 0) {
    const ult = estado.simulados[estado.simulados.length - 1];
    if (ult.questoes > 0) desempenhoAuto = Number(((ult.acertos / ult.questoes) * 100).toFixed(1));
  }

  const diasAtivos = Math.max(1, Object.values(estado.horasSemana || {}).filter(h => Number(h || 0) > 0).length);
  const bancaObj = bancas.find(b => b.id === metaCfg.bancaAlvoId) || bancas[0];
  const desUsado = metaCfg.desempenhoAtualPontos != null ? Number(metaCfg.desempenhoAtualPontos) : desempenhoAuto;

  const resumoMeta = calcularMetaVsCorte({
    bancaAlvo: bancaObj ? bancaObj.nome : metaCfg.bancaAlvoId,
    desempenhoAtualPontos: desUsado,
    notaCortePontos: parseNotaCortePontos(bancaObj?.corte),
    margemSeguranca: metaCfg.margemSeguranca,
    semanasRestantes: metaCfg.semanasRestantes,
    questoesBaseSemana: metaCfg.questoesBaseSemana,
    diasAtivosSemana: diasAtivos
  });

  const { taxasPorArea } = calcularDesempenhoPorGrandeArea(estado.temas, estado.sessoes);
  const pendentes = Array.isArray(estado.temas) ? estado.temas.filter(t => !isTemaConcluido(t)) : [];
  const filaPrioridade = calcularFilaPrioridade(pendentes, bancas, pesos, taxasPorArea);
  return { filaPrioridade, resumoMeta };
}

async function gerarDirecionamentoGemini({
  filaPrioridade = [],
  resumoMeta = {},
  modelo = GEMINI_MODELO_PADRAO,
  promptCustom = ""
} = {}) {
  const chave = obterChaveGemini();
  if (!chave) {
    return {
      ok: false,
      erro: "Nenhuma chave Gemini configurada no navegador. Clique em 'Configurar Chave de IA' ou use o modo offline."
    };
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return {
      ok: false,
      erro: "Você está sem conexão no momento. O planner segue funcionando normalmente no modo offline."
    };
  }

  const modeloAtivo = String(modelo || "").trim() || GEMINI_MODELO_PADRAO;

  const top12Temas = (Array.isArray(filaPrioridade) ? filaPrioridade : [])
    .slice(0, 12)
    .map(item => ({
      tema: item.tema,
      bloco: item.bloco,
      scorePrioridade: item.scorePrioridade,
      taxaAcertoNorm: item.taxaAcertoNorm ?? item.taxaAcerto ?? 0.5,
      semHistorico: Boolean(item.semHistorico)
    }));

  const metaEnxuta = {
    bancaAlvo: resumoMeta?.bancaAlvo || "Banca Alvo",
    gapCorte: resumoMeta?.gapCorte ?? 0,
    gapMeta: resumoMeta?.gapMeta ?? 0,
    metaQuestoesDia: resumoMeta?.metaQuestoesDia ?? 25
  };

  const prompt = [
    "Você é um preceptor sênior de Residência Médica (R1/Acesso Direto) no Brasil.",
    promptCustom ? `Solicitação específica: ${promptCustom}` : "Com base APENAS no recorte JSON abaixo, monte um direcionamento objetivo para a semana (tópicos curtos e acionáveis).",
    "Regras obrigatórias:",
    "1. Priorize explicitamente os temas de maior scorePrioridade.",
    "2. Ajuste o ritmo semanal pelo gapCorte, gapMeta e metaQuestoesDia.",
    "3. Trate qualquer tema com semHistorico: true como diagnóstico inicial de questões, nunca como falha confirmada.",
    "",
    `resumoMeta: ${JSON.stringify(metaEnxuta)}`,
    `filaPrioridade (top 12): ${JSON.stringify(top12Temas)}`
  ].join("\n");

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modeloAtivo)}:generateContent?key=${encodeURIComponent(chave)}`;
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 900 }
      })
    });

    let data = {};
    try {
      data = await resp.json();
    } catch {
      data = {};
    }

    if (!resp.ok) {
      const mensagem = data?.error?.message || `Erro HTTP ${resp.status}`;
      return { ok: false, erro: mensagem };
    }

    const partes = data?.candidates?.[0]?.content?.parts;
    const texto = Array.isArray(partes)
      ? partes.map(p => String(p?.text || "")).join("").trim()
      : "";

    if (!texto) {
      return { ok: false, erro: "A Gemini API retornou resposta vazia." };
    }

    return { ok: true, texto };
  } catch (err) {
    const detalhe = err?.name === "TypeError"
      ? "Sem acesso à Gemini API no momento (verifique internet ou bloqueio de rede). Modo offline ativo."
      : (err?.message || "Falha de conexão ao chamar a Gemini API.");
    return {
      ok: false,
      erro: detalhe
    };
  }
}

function mostrarAvisoGemini(mensagem, tipo = "aviso") {
  const el = document.getElementById("gemini-aviso");
  if (!el) return;
  if (!mensagem) {
    el.hidden = true;
    el.textContent = "";
    el.className = "gemini-aviso";
    return;
  }
  el.hidden = false;
  el.textContent = mensagem;
  el.className = tipo === "ok" ? "gemini-aviso ok" : "gemini-aviso";
}

function mostrarStatusModalGemini(mensagem, tipo = "aviso") {
  const el = document.getElementById("gemini-modal-status");
  if (!el) return;
  if (!mensagem) {
    el.hidden = true;
    el.textContent = "";
    el.className = "gemini-aviso";
    return;
  }
  el.hidden = false;
  el.textContent = mensagem;
  el.className = tipo === "ok" ? "gemini-aviso ok" : "gemini-aviso";
}

const TAXONOMIA_CATEGORIAS = [
  { nome: "Falha Teórica", cor: "#ef4444" },
  { nome: "Pegadinha", cor: "#f59e0b" },
  { nome: "Falta de Atenção", cor: "#3b82f6" },
  { nome: "Excesso de Confiança", cor: "#8b5cf6" },
  { nome: "Lacuna", cor: "#ec4899" },
  { nome: "Tempo de Prova", cor: "#06b6d4" }
];

const REGIOES_BANCA_OFFLINE = {
  "PSU-MG": "Minas Gerais",
  "FELUMA (Ciências Médicas-MG)": "Minas Gerais",
  "ENARE (EBSERH / Nacional)": "Nacional (SUS/MEC)",
  "REVALIDA INEP": "Nacional (INEP)",
  "ENARED / INEP": "Nacional (INEP)",
  "USP-SP (FMUSP)": "São Paulo",
  "UNICAMP": "São Paulo (Campinas)",
  "SUS-SP": "São Paulo"
};

function calcularMetricasMentorCompletas() {
  const { filaPrioridade, resumoMeta } = montarContextoPrioridadeEMeta();
  const p = calcularPacing(estado.sessoes);
  const totalTemas = estado.temas.length;
  const temasConcluidos = estado.temas.filter(isTemaConcluido).length;
  const temasRestantes = Math.max(0, totalTemas - temasConcluidos);
  const coberturaPct = totalTemas > 0 ? (temasConcluidos / totalTemas) * 100 : 0;

  const horasSim = estado.simulados.reduce((s, x) => s + Number(x.minutos || 0), 0);
  const totalHorasEstudadas = (p.totalMin + horasSim) / 60;
  const tempoMedioTema = estado.sessoes.length > 0 ? p.totalMin / estado.sessoes.length : 0;
  const horasSemanaTot = Object.values(estado.horasSemana || {}).reduce((s, v) => s + Number(v || 0), 0);

  const hojeMs = new Date().setHours(0, 0, 0, 0);
  let revHoje = 0;
  let revAtrasadas = 0;
  estado.temas.forEach(t => {
    if (!t.proxRev) return;
    const partes = String(t.proxRev).split("/");
    if (partes.length === 3) {
      const dt = new Date(Number(partes[2]), Number(partes[1]) - 1, Number(partes[0])).getTime();
      if (dt < hojeMs) revAtrasadas += 1;
      else if (dt === hojeMs) revHoje += 1;
    }
  });

  const contagemErros = {};
  TAXONOMIA_CATEGORIAS.forEach(c => { contagemErros[c.nome] = 0; });
  estado.sessoes.forEach(s => {
    if (s.erro && s.erro in contagemErros) contagemErros[s.erro] += 1;
    (s.questoesErradas || []).forEach(qe => {
      const match = TAXONOMIA_CATEGORIAS.find(c => normalizarTexto(qe.motivo).includes(normalizarTexto(c.nome)));
      if (match) contagemErros[match.nome] += 1;
    });
  });
  const totalErrosTaxonomia = Object.values(contagemErros).reduce((a, b) => a + b, 0);

  let dominados = 0, consolidados = 0, revisar = 0, naoEstudados = 0;
  estado.temas.forEach(t => {
    const q = Number(t.questoes || 0);
    const a = Number(t.acertos || 0);
    if (!isTemaConcluido(t) && q === 0) naoEstudados += 1;
    else if (q > 0) {
      const pct = (a / q) * 100;
      if (pct >= 80) dominados += 1;
      else if (pct >= 65) consolidados += 1;
      else revisar += 1;
    } else consolidados += 1;
  });

  const { porArea } = calcularDesempenhoPorGrandeArea(estado.temas, estado.sessoes);

  const sessoesPorSem = estado.sessoes.length > 0
    ? Math.max(1, Math.round(horasSemanaTot / Math.max(0.5, tempoMedioTema / 60 || 1)))
    : 0;
  const semanasEst = sessoesPorSem > 0 ? Math.ceil(temasRestantes / sessoesPorSem) : (estado.metaConfig?.semanasRestantes || 16);
  const diasProjetados = semanasEst * 7;
  const temHistoricoNotas = p.totalQ > 0 || estado.simulados.length > 0;
  const probAprovacao = temHistoricoNotas
    ? Math.max(5, Math.min(98, Math.round(50 + (resumoMeta.desempenhoAtualPontos - resumoMeta.notaCortePontos) * 3.2)))
    : null;
  const notaProjetadaProva = temHistoricoNotas
    ? Number(Math.min(96, Math.max(resumoMeta.desempenhoAtualPontos, resumoMeta.notaCortePontos + 2)).toFixed(1))
    : null;

  return {
    filaPrioridade,
    resumoMeta,
    p,
    totalTemas,
    temasConcluidos,
    temasRestantes,
    coberturaPct,
    totalHorasEstudadas,
    tempoMedioTema,
    horasSemanaTot,
    revHoje,
    revAtrasadas,
    contagemErros,
    totalErrosTaxonomia,
    dominados,
    consolidados,
    revisar,
    naoEstudados,
    porArea,
    sessoesPorSem,
    diasProjetados,
    temHistoricoNotas,
    probAprovacao,
    notaProjetadaProva
  };
}

function construirPromptAutomaticoMentor(acaoId, m, bancaFoco) {
  const topTema = m.filaPrioridade[0]?.tema || "Revisão Geral";
  if (bancaFoco) {
    const esp = document.getElementById("select-especialidade-bancas")?.value || "Geral (Acesso Direto)";
    const corteVal = parseNotaCortePontos(bancaFoco.corte);
    const gapB = Number((corteVal - m.resumoMeta.desempenhoAtualPontos).toFixed(1));
    return `Consultoria tática específica para a banca ${bancaFoco.nome} (${esp}). Nota de corte: ${bancaFoco.corte}; gap atual: ${gapB} pts. Perfil: ${bancaFoco.perfil}. Temas de ouro: ${(bancaFoco.topTemas || []).join(", ")}. Monte um plano de ataque para esta banca nos próximos 7 dias.`;
  }
  if (acaoId === "Prescrição dos 7 Dias") {
    return `Gere minha Prescrição dos 7 Dias focando na banca ${m.resumoMeta.bancaAlvo} (gap de ${m.resumoMeta.gapCorte} pts, meta de ${m.resumoMeta.metaQuestoesDia} questões/dia). Estruture segunda a domingo pelos temas de maior scorePrioridade (iniciando por "${topTema}"), indicando questões e revisões FSRS e tratando semHistorico: true como diagnóstico inicial.`;
  }
  if (acaoId === "Raio-X dos Pontos Fracos") {
    return `Faça um Raio-X dos meus pontos fracos considerando minhas ${m.p.totalQ} questões feitas, taxonomia de erros (${JSON.stringify(m.contagemErros)}) e desempenho por grande área visando ${m.resumoMeta.bancaAlvo}. Entregue um plano de correção imediata no Caderno de Erros.`;
  }
  if (acaoId === "Tática da Minha Banca") {
    return `Elabore uma Tática Cirúrgica para a banca ${m.resumoMeta.bancaAlvo} com gap de ${m.resumoMeta.gapCorte} pts para a nota de corte. Detalhe perfil de cobrança, pegadinhas recorrentes nas 5 grandes áreas e temas prioritários das próximas 2 semanas.`;
  }
  if (acaoId === "Diagnóstico de Velocidade") {
    return `Calcule meu Diagnóstico de Velocidade real (ritmo ${m.p.minPorQ.toFixed(2)} min/Q vs meta <= 2.50 min/Q, meta ${m.resumoMeta.metaQuestoesDia} questões/dia). Avalie se cubro os ${m.temasRestantes} temas restantes a tempo e sugira ajustes por bloco.`;
  }
  return acaoId;
}

async function executarAcaoMentorSobDemanda(acao, promptAuto, perguntaLivre = "", bancaFoco = null) {
  const out = document.getElementById("saida-mentor-ia");
  const tag = document.getElementById("mentor-prompt-tag");
  const modelo = document.getElementById("select-gemini-modelo")?.value || obterModeloGemini();
  const { filaPrioridade, resumoMeta } = montarContextoPrioridadeEMeta();
  const metaEnvio = bancaFoco
    ? {
        ...resumoMeta,
        bancaAlvo: bancaFoco.nome,
        notaCortePontos: parseNotaCortePontos(bancaFoco.corte),
        gapCorte: Number((parseNotaCortePontos(bancaFoco.corte) - resumoMeta.desempenhoAtualPontos).toFixed(1))
      }
    : resumoMeta;

  if (tag) {
    tag.textContent = `Prompt automático (${acao}): ${String(promptAuto || perguntaLivre).slice(0, 90)}${String(promptAuto || perguntaLivre).length > 90 ? "..." : ""}`;
  }
  mostrarAvisoGemini("");

  const chave = obterChaveGemini();
  if (chave) {
    if (out) out.textContent = "Consultando Gemini API sob demanda...";
    const res = await gerarDirecionamentoGemini({
      filaPrioridade,
      resumoMeta: metaEnvio,
      modelo,
      promptCustom: promptAuto || perguntaLivre
    });
    if (res.ok) {
      if (out) out.textContent = res.texto;
      mostrarAvisoGemini(`Resposta gerada sob demanda com ${modelo}.`, "ok");
      out?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    mostrarAvisoGemini(`Gemini indisponível (${res.erro}). Exibindo diagnóstico local offline.`, "aviso");
  } else {
    mostrarAvisoGemini("Sem chave Gemini salva — operando 100% no modo offline local.", "aviso");
  }

  if (out) {
    const acaoLocal = acao.startsWith("Tática da Banca") ? "Tática da Minha Banca" : acao;
    out.textContent = gerarRespostaMentorIA(acaoLocal, perguntaLivre || promptAuto);
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function renderizarMentorCompleto() {
  const m = calcularMetricasMentorCompletas();
  const topTema = m.filaPrioridade[0];

  // 1. Gabinete do Preceptor
  const gabHost = document.getElementById("gabinete-preceptor-cards");
  if (gabHost) {
    const txtRitmo = m.p.totalQ === 0
      ? `Pacing inicial = 0.00 min/Q com 0 questões registradas. Meta alvo: ${m.resumoMeta.metaQuestoesDia} q/dia (${m.resumoMeta.metaQuestoesSemana} q/sem) mantendo ritmo <= 2,50 min/Q.`
      : `Ritmo atual: ${m.p.minPorQ.toFixed(2)} min/Q em ${m.p.totalQ} questões (${m.p.pctAcerto.toFixed(1)}% de acerto). ${m.p.dentroMeta ? "Dentro da meta de prova." : "Acima de 2,50 min/Q — reduza releitura excessiva."}`;
    const txtAtaque = topTema
      ? `Foco prioritário em "${topTema.tema}" (${topTema.bloco} · Score ${topTema.scorePrioridade.toFixed(1)}). Ataque primeiro as questões de ${m.resumoMeta.bancaAlvo}.`
      : "Todos os temas concluídos. Direcione a carga semanal para simulados cronometrados.";
    gabHost.innerHTML = `
      <div class="row-2" style="margin-bottom:10px;">
        <div class="card-check">
          <strong>Análise de Ritmo</strong>
          <p class="muted" style="margin:4px 0 0;">${escapeHtml(txtRitmo)}</p>
        </div>
        <div class="card-check">
          <strong>Ataque Imediato</strong>
          <p class="muted" style="margin:4px 0 0;">${escapeHtml(txtAtaque)}</p>
        </div>
      </div>
      <div class="card-check">
        <strong>Dívida de Revisão</strong>
        <p class="muted" style="margin:4px 0 0;">Fila de Revisões FSRS: <strong>${m.revHoje} hoje e ${m.revAtrasadas} atrasada(s)</strong>. Efetive o ciclo de repetição espaçada antes de avançar para teoria nova.</p>
      </div>
    `;
  }

  // 3. Telemetria Real
  const stTel = document.getElementById("mentor-telemetria-status");
  if (stTel) {
    stTel.textContent = m.p.dentroMeta ? "Ritmo & Prazo Sob Controle" : "Ritmo Acima da Meta";
  }
  const telKpis = document.getElementById("mentor-telemetria-kpis");
  if (telKpis) {
    telKpis.innerHTML = `
      <div class="kpi-item"><div class="muted">Tempo Médio / Tema</div><strong>${m.tempoMedioTema > 0 ? `${Math.round(m.tempoMedioTema)} min` : "0 min"}</strong><div class="muted">${estado.sessoes.length > 0 ? `${estado.sessoes.length} sessão(ões)` : "Aguardando 1º estudo"}</div></div>
      <div class="kpi-item"><div class="muted">Ritmo / Questão</div><strong>${m.p.minPorQ.toFixed(2)} min/Q</strong><div class="muted">Meta: &le; 2,50 min</div></div>
      <div class="kpi-item"><div class="muted">Capacidade Real</div><strong>${m.sessoesPorSem > 0 ? `${m.sessoesPorSem} temas/sem` : `${m.horasSemanaTot.toFixed(1)}h/sem`}</strong><div class="muted">${m.sessoesPorSem > 0 ? `${m.resumoMeta.metaQuestoesDia} q/dia calibradas` : "Calculando ritmo"}</div></div>
      <div class="kpi-item"><div class="muted">Fim Projetado Teoria</div><strong>~${m.diasProjetados} dias</strong><div class="muted">${m.temasRestantes} temas restantes</div></div>
    `;
  }
  const telDiag = document.getElementById("mentor-telemetria-diag");
  if (telDiag) {
    telDiag.innerHTML = `<strong>Diagnóstico de Prazos:</strong> Restam <strong>${m.temasRestantes} temas</strong> no edital. ${estado.sessoes.length === 0 ? "Registre suas primeiras sessões na Trilha ou Pomodoro para calibrar sua velocidade real!" : `No ritmo atual (${m.resumoMeta.metaQuestoesSemana} questões/sem), conclusão estimada em ~${Math.ceil(m.diasProjetados / 7)} semanas.`}`;
  }

  // 4. Insights Personalizados
  const insHost = document.getElementById("mentor-insights-host");
  if (insHost) {
    insHost.innerHTML = `
      <div class="card-check" style="background:var(--ok-bg);border-color:var(--ok-border);">
        <strong>Pronto para a Decolagem no ${escapeHtml(topTema?.bloco || "Bloco 01")}</strong>
        <p class="muted" style="margin:4px 0 0;color:var(--ok-text);">Priorize <strong>${escapeHtml(topTema?.tema || "Temas Diamante")}</strong> (Score ${topTema ? topTema.scorePrioridade.toFixed(1) : "—"}) para construir base sólida.</p>
      </div>
      <div class="card-check">
        <strong>Calibragem de Volume Semanal</strong>
        <p class="muted" style="margin:4px 0 0;">Para <strong>${escapeHtml(m.resumoMeta.bancaAlvo)}</strong>, o ritmo sugerido é de <strong>${m.resumoMeta.metaQuestoesSemana} q/sem</strong> (${m.resumoMeta.metaQuestoesDia} q/dia · fator ${m.resumoMeta.multiplicador.toFixed(2)}x).</p>
      </div>
    `;
  }

  // 5. Curva de Projeção
  const curvaHost = document.getElementById("mentor-curva-aprovacao");
  if (curvaHost) {
    const pontosX = ["Início", "Sem 4", "Sem 8", "Sem 12", "Sem 16", "Prova"];
    const corte = m.resumoMeta.notaCortePontos || 70;
    const baseIni = m.temHistoricoNotas ? m.resumoMeta.desempenhoAtualPontos : Math.max(45, corte - 18);
    const pts = pontosX.map((_, i) => {
      const f = i / (pontosX.length - 1);
      const val = Math.min(92, baseIni + (m.resumoMeta.notaMetaPontos - baseIni) * f);
      return `${60 + f * 600},${190 - (val / 100) * 165}`;
    }).join(" ");

    curvaHost.innerHTML = `
      <div class="cabecalho-bloco">
        <div>
          <span class="eyebrow">Evolução Temporal</span>
          <h2 style="margin-bottom:2px;">Curva de Projeção &amp; Probabilidade de Aprovação</h2>
          <p class="muted" style="margin-bottom:0;">Trajetória comparada com a Linha de Corte (${corte.toFixed(0)}%) e Meta (${m.resumoMeta.notaMetaPontos.toFixed(0)}%).</p>
        </div>
        <div class="acoes-linha sem-margem">
          <div class="kpi-item" style="padding:8px 12px;"><div class="muted" style="font-size:0.74rem;">Probabilidade</div><strong>${m.probAprovacao !== null ? `${m.probAprovacao}%` : "--%"}</strong></div>
          <div class="kpi-item" style="padding:8px 12px;"><div class="muted" style="font-size:0.74rem;">Nota Projetada</div><strong>${m.notaProjetadaProva !== null ? `${m.notaProjetadaProva}%` : "--%"}</strong></div>
        </div>
      </div>
      <svg viewBox="0 0 700 220" style="width:100%;height:210px;overflow:visible;">
        ${[0, 25, 50, 75, 100].map(v => {
          const y = 190 - (v / 100) * 165;
          return `<line x1="44" y1="${y}" x2="680" y2="${y}" stroke="#e2e8f0" stroke-width="1" /><text x="36" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748b">${v}%</text>`;
        }).join("")}
        <line x1="44" y1="${190 - (corte / 100) * 165}" x2="680" y2="${190 - (corte / 100) * 165}" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4" />
        <polyline fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 4" points="${pts}" />
        ${m.temHistoricoNotas ? `<circle cx="60" cy="${190 - (m.resumoMeta.desempenhoAtualPontos / 100) * 165}" r="5" fill="#059669" />` : ""}
        ${pontosX.map((lbl, i) => `<text x="${60 + (i / (pontosX.length - 1)) * 600}" y="212" text-anchor="middle" font-size="10" fill="#64748b">${lbl}</text>`).join("")}
      </svg>
      <div class="cabecalho-bloco sem-margem muted" style="font-size:0.8rem;">
        <span>Desempenho Real • Projeção FSRS • Linha de Corte (${corte.toFixed(0)}%)</span>
        <span>Meta Alvo: ${m.resumoMeta.notaMetaPontos.toFixed(1)}% · ${escapeHtml(m.resumoMeta.bancaAlvo)}</span>
      </div>
    `;
  }

  // 6. Projeção nas Grandes Bancas
  const bancasGrid = document.getElementById("mentor-bancas-grid");
  const espSel = document.getElementById("select-especialidade-bancas")?.value || "Geral (Acesso Direto)";
  if (bancasGrid) {
    bancasGrid.innerHTML = (estado.bancas || []).slice(0, 6).map(b => {
      const corteNum = parseNotaCortePontos(b.corte);
      const suaNota = m.temHistoricoNotas ? m.resumoMeta.desempenhoAtualPontos : null;
      const gap = suaNota !== null ? Number((corteNum - suaNota).toFixed(1)) : null;
      const badgeTxt = gap === null ? "Aguardando Estudos" : gap <= 0 ? "Acima do Corte" : `Faltam ${gap} pts`;
      return `
        <div class="banca-mentor-card">
          <div>
            <div class="cabecalho-bloco" style="margin-bottom:6px;">
              <div><strong>${escapeHtml(b.nome)}</strong><div class="muted" style="font-size:0.75rem;">${b.questoesAnalisadas || 150} questões</div></div>
              <span class="tag-local">${badgeTxt}</span>
            </div>
            <div class="muted" style="font-size:0.78rem;margin-bottom:8px;">Especialidade: <strong>${escapeHtml(espSel)}</strong></div>
            <div class="row-2" style="margin-bottom:8px;">
              <div class="kpi-item" style="padding:8px;"><div class="muted" style="font-size:0.72rem;">Sua Nota</div><strong style="font-size:1rem;">${suaNota !== null ? `${suaNota.toFixed(1)}%` : "--%"}</strong></div>
              <div class="kpi-item" style="padding:8px;"><div class="muted" style="font-size:0.72rem;">Corte</div><strong style="font-size:1rem;">${escapeHtml(b.corte)}</strong></div>
            </div>
            <div class="muted" style="font-size:0.78rem;">${escapeHtml(b.perfil || "")}</div>
          </div>
          <div class="cabecalho-bloco sem-margem" style="padding-top:8px;border-top:1px solid var(--border);">
            <button type="button" class="btn-sm btn-indigo" data-consultar-banca="${escapeHtml(b.id)}">Consultar IA</button>
            <span class="muted" style="font-size:0.75rem;">Região: ${escapeHtml(REGIOES_BANCA_OFFLINE[b.id] || "Nacional")}</span>
          </div>
        </div>
      `;
    }).join("");
  }

  // 7. Taxonomia de Erros & Protocolo de Furo do Platô
  const taxHost = document.getElementById("mentor-taxonomia-host");
  if (taxHost) {
    let off = 0;
    const slices = TAXONOMIA_CATEGORIAS.map(c => {
      const qtd = m.contagemErros[c.nome] || 0;
      const pct = m.totalErrosTaxonomia > 0 ? (qtd / m.totalErrosTaxonomia) * 100 : 0;
      const item = { ...c, qtd, pct, off };
      off += pct;
      return item;
    });
    taxHost.innerHTML = `
      <div class="donut-wrap">
        <svg viewBox="0 0 120 120" style="width:132px;height:132px;flex-shrink:0;">
          <circle cx="60" cy="60" r="44" fill="none" stroke="#e2e8f0" stroke-width="16" />
          ${m.totalErrosTaxonomia > 0 ? slices.filter(s => s.pct > 0).map(s => `<circle cx="60" cy="60" r="44" fill="none" stroke="${s.cor}" stroke-width="16" stroke-dasharray="${(s.pct / 100) * 276.46} 276.46" stroke-dashoffset="${-((s.off / 100) * 276.46)}" transform="rotate(-90 60 60)" />`).join("") : ""}
          <text x="60" y="57" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">${m.totalErrosTaxonomia}</text>
          <text x="60" y="71" text-anchor="middle" font-size="9" fill="#64748b">erros</text>
        </svg>
        <div class="donut-legenda">
          ${slices.map(s => `<div class="donut-legenda-row"><span><span class="dot-cor" style="background:${s.cor};"></span>${escapeHtml(s.nome)}</span><strong>${s.qtd} (${m.totalErrosTaxonomia > 0 ? s.pct.toFixed(0) : 0}%)</strong></div>`).join("")}
        </div>
      </div>
    `;
  }

  const platoHost = document.getElementById("mentor-plato-host");
  if (platoHost) {
    const fase = m.p.pctAcerto >= 80 && m.p.totalQ > 0
      ? "Fase de Manutenção & Alta Performance (≥80%)"
      : m.p.totalQ > 100
        ? "Fase de Quebra de Platô (65%–79%)"
        : "Fase de Consolidação da Base Teórica";
    platoHost.innerHTML = `
      <div class="card-check" style="background:var(--warn-bg);border-color:var(--warn-border);margin-bottom:10px;">
        <strong>${fase}</strong>
        <p class="muted" style="margin:4px 0 0;color:var(--warn-text);">Siga os blocos da fila dinâmica priorizando todos os temas 1º Diamante antes de avançar para temas marginais.</p>
      </div>
      <div class="muted" style="font-size:0.82rem;display:grid;gap:6px;">
        <div>• Regra 80/20: zere revisões FSRS vencidas antes de abrir teoria nova.</div>
        <div>• Releia o Caderno de Erros antes de cada bateria de questões da mesma área.</div>
        <div>• Calibre seu ritmo para &le; 2,50 min/questão em simulados completos.</div>
      </div>
    `;
  }

  // 8. Dashboard Estratégico & Métricas Globais
  const globKpis = document.getElementById("mentor-global-kpis");
  if (globKpis) {
    const errosTot = Math.max(0, m.p.totalQ - m.p.totalAcertos);
    globKpis.innerHTML = `
      <div class="kpi-item"><div class="muted">Taxa de Acerto Global</div><strong>${m.p.pctAcerto.toFixed(0)}%</strong><div class="muted">Meta R1: ≥ 80%</div></div>
      <div class="kpi-item"><div class="muted">Total de Questões</div><strong>${m.p.totalQ}</strong><div class="muted">Resolvidas</div></div>
      <div class="kpi-item"><div class="muted">Acertos vs Erros</div><strong>${m.p.totalAcertos}✓ / ${errosTot}✗</strong><div class="muted">Saldo líquido</div></div>
      <div class="kpi-item"><div class="muted">Horas Estudadas</div><strong>${m.totalHorasEstudadas.toFixed(1)}h</strong><div class="muted">Líquidas + Simulados</div></div>
      <div class="kpi-item"><div class="muted">Simulados</div><strong>${estado.simulados.length} provas</strong><div class="muted">Histórico completo</div></div>
      <div class="kpi-item"><div class="muted">Cobertura do Edital</div><strong>${m.coberturaPct.toFixed(0)}%</strong><div class="muted">${m.temasConcluidos} de ${m.totalTemas} temas</div></div>
    `;
  }

  const areasBarras = document.getElementById("mentor-areas-barras");
  if (areasBarras) {
    areasBarras.innerHTML = `
      <div class="cabecalho-bloco" style="margin-bottom:8px;">
        <strong>Taxa de Acerto Real por Grande Área</strong>
        <span class="tag-local">Meta: 80%</span>
      </div>
      ${m.porArea.map(a => `
        <div class="area-bar-row">
          <div class="cabecalho-bloco sem-margem"><span>${escapeHtml(a.curto)}</span><strong>${a.taxa.toFixed(0)}% (${a.acTotal}/${a.qTotal})</strong></div>
          <div class="area-bar-track"><div class="area-bar-fill" style="width:${Math.min(100, a.taxa)}%;"></div></div>
        </div>
      `).join("")}
    `;
  }

  const domHost = document.getElementById("mentor-dominio-donut");
  if (domHost) {
    const domSeries = [
      { nome: "Dominados (≥80%)", qtd: m.dominados, cor: "#10b981" },
      { nome: "Consolidados (65–80%)", qtd: m.consolidados, cor: "#06b6d4" },
      { nome: "Revisar (<65%)", qtd: m.revisar, cor: "#f59e0b" },
      { nome: "Não Estudados", qtd: m.naoEstudados, cor: "#94a3b8" }
    ];
    let offDom = 0;
    const totDom = Math.max(1, m.totalTemas);
    const slicesDom = domSeries.map(s => {
      const pct = (s.qtd / totDom) * 100;
      const item = { ...s, pct, off: offDom };
      offDom += pct;
      return item;
    });
    domHost.innerHTML = `
      <div class="cabecalho-bloco" style="margin-bottom:8px;">
        <strong>Status de Domínio dos ${m.totalTemas} Temas</strong>
        <span class="muted">${m.totalTemas} Temas</span>
      </div>
      <div class="donut-wrap">
        <svg viewBox="0 0 120 120" style="width:124px;height:124px;flex-shrink:0;">
          <circle cx="60" cy="60" r="44" fill="none" stroke="#e2e8f0" stroke-width="16" />
          ${slicesDom.filter(s => s.pct > 0).map(s => `<circle cx="60" cy="60" r="44" fill="none" stroke="${s.cor}" stroke-width="16" stroke-dasharray="${(s.pct / 100) * 276.46} 276.46" stroke-dashoffset="${-((s.off / 100) * 276.46)}" transform="rotate(-90 60 60)" />`).join("")}
        </svg>
        <div class="donut-legenda">
          ${slicesDom.map(s => `<div class="donut-legenda-row"><span><span class="dot-cor" style="background:${s.cor};"></span>${escapeHtml(s.nome)}</span><strong>${s.qtd}</strong></div>`).join("")}
        </div>
      </div>
    `;
  }

  const tabHost = document.getElementById("mentor-tabela-areas");
  if (tabHost) {
    tabHost.innerHTML = `
      <table class="tabela-dados">
        <thead>
          <tr>
            <th>Especialidade</th>
            <th>Total Temas</th>
            <th>Estudados</th>
            <th>Progresso</th>
            <th>Questões</th>
            <th>Acertos</th>
            <th>Erros</th>
            <th>Acerto %</th>
            <th>Diagnóstico</th>
          </tr>
        </thead>
        <tbody>
          ${m.porArea.map(a => `
            <tr>
              <td><strong>${escapeHtml(a.id)}</strong></td>
              <td>${a.totalTemas}</td>
              <td>${a.estudados}</td>
              <td>${a.progresso.toFixed(0)}%</td>
              <td>${a.qTotal}</td>
              <td>${a.acTotal}</td>
              <td>${a.errosArea}</td>
              <td><strong>${a.taxa.toFixed(0)}%</strong></td>
              <td class="muted">${escapeHtml(a.diag)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }
}

function ativarAba(abaId) {
  document.querySelectorAll("#nav-abas button[data-aba]").forEach(b => {
    b.classList.toggle("ativa", b.dataset.aba === abaId);
  });
  document.querySelectorAll("main .painel").forEach(p => {
    p.classList.toggle("ativa", p.id === `aba-${abaId}`);
  });
}

function irParaSessaoDoTema(temaNome, focarQuestoes) {
  ativarAba("trilha");
  setTimeout(() => {
    const inputTema = document.getElementById("sessao-tema");
    if (inputTema) {
      inputTema.value = temaNome;
    }
    const alvo = document.getElementById(focarQuestoes ? "sessao-questoes" : "sessao-minutos");
    if (alvo) alvo.focus();
  }, 40);
}

function alternarConclusaoTema(temaId) {
  const alvo = estado.temas.find(t => String(t.id) === String(temaId));
  if (!alvo) return;
  const jaConcluido = isTemaConcluido(alvo);
  if (jaConcluido) {
    alvo.status = "Não Estudado";
    alvo.questoes = 0;
    alvo.acertos = null;
  } else {
    alvo.status = "Concluído";
    if (!alvo.questoes || Number(alvo.questoes) <= 0) {
      alvo.questoes = Number(alvo.qtsSugeridas || 15);
    }
  }
  salvarEstado();
}

function renderizarEditalBlocos() {
  const host = document.getElementById("blocos-edital-container");
  if (!host) return;

  const busca = normalizarTexto(document.getElementById("filtro-busca-tema")?.value || "");
  const areaFiltro = document.getElementById("filtro-area")?.value || "todas";
  const prioFiltro = document.getElementById("filtro-prioridade")?.value || "todas";

  const filtrados = estado.temas.filter(t => {
    const okBusca = !busca || normalizarTexto(t.tema).includes(busca) || normalizarTexto(t.bloco).includes(busca);
    const okArea = areaFiltro === "todas" || String(t.area || "").trim() === areaFiltro;
    const okPrio = prioFiltro === "todas" || getPrioridadeRank(t.prioridade) === Number(prioFiltro);
    return okBusca && okArea && okPrio;
  });

  const totalConcluidos = estado.temas.filter(isTemaConcluido).length;
  const pctGeral = estado.temas.length ? Math.round((totalConcluidos / estado.temas.length) * 100) : 0;

  const resumoTotaisEl = document.getElementById("resumo-totais-edital");
  if (resumoTotaisEl) {
    resumoTotaisEl.textContent = `Exibindo ${filtrados.length} de ${estado.temas.length} temas • Concluídos: ${totalConcluidos}/${estado.temas.length} (${pctGeral}%)`;
  }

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

  if (!blocosOrdenados.length) {
    host.innerHTML = `<div class="muted" style="padding: 16px; text-align: center;">Nenhum tema encontrado com os filtros atuais.</div>`;
    return;
  }

  const ordemAreas = ["Clínica Médica", "Cirurgia", "G.O", "Pediatria", "Preventiva"];

  host.innerHTML = blocosOrdenados.map(([nomeBloco, temasBloco]) => {
    const concluidosBloco = temasBloco.filter(isTemaConcluido).length;
    const totalBloco = temasBloco.length;
    const pctBloco = totalBloco > 0 ? Math.round((concluidosBloco / totalBloco) * 100) : 0;
    const isOpen = blocosExpandidos.has(nomeBloco) || Boolean(busca);

    const mapaAreas = new Map();
    for (const t of temasBloco) {
      const ar = String(t.area || "Outras").trim();
      if (!mapaAreas.has(ar)) mapaAreas.set(ar, []);
      mapaAreas.get(ar).push(t);
    }

    const areasOrdenadas = Array.from(mapaAreas.keys()).sort((a, b) => {
      const ia = ordemAreas.indexOf(a);
      const ib = ordemAreas.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b, "pt-BR");
    });

    const areasHtml = isOpen ? areasOrdenadas.map(areaNome => {
      const listaArea = mapaAreas.get(areaNome).slice().sort((a, b) => {
        const pa = getPrioridadeRank(a.prioridade);
        const pb = getPrioridadeRank(b.prioridade);
        if (pa !== pb) return pa - pb;
        return String(a.tema || "").localeCompare(String(b.tema || ""), "pt-BR");
      });
      const conclArea = listaArea.filter(isTemaConcluido).length;

      const temasHtml = listaArea.map(t => {
        const feito = isTemaConcluido(t);
        const rank = getPrioridadeRank(t.prioridade);
        const qFeitas = Number(t.questoes || 0);
        const qSug = Number(t.qtsSugeridas || 0);
        const qTxt = qSug > 0 ? `${qFeitas}/${qSug} questões` : `${qFeitas} questões`;
        const prevTxt = t.previsto ? `Previsto: ${escapeHtml(t.previsto)}` : "";
        const revTxt = t.proxRev ? `Revisão: ${escapeHtml(t.proxRev)}` : "";

        return `
          <div class="tema-row">
            <div class="tema-info">
              <div class="tema-nome">${feito ? "✓ " : ""}${escapeHtml(t.tema)}</div>
              <div class="tema-meta">
                <span class="prio-tag prio-${rank <= 4 ? rank : 1}">${escapeHtml(t.prioridade || "Geral")}</span>
                <span>${qTxt}</span>
                ${prevTxt ? `<span>• ${prevTxt}</span>` : ""}
                ${revTxt ? `<span>• ${revTxt}</span>` : ""}
              </div>
            </div>
            <div class="tema-acoes">
              <button type="button" class="btn-sm ${feito ? "concluido" : ""}" data-tema-toggle="${escapeHtml(t.id)}">${feito ? "Concluído" : "Marcar concluído"}</button>
              <button type="button" class="btn-sm" data-tema-qbank="${encodeURIComponent(t.tema)}">QBank</button>
              <button type="button" class="btn-sm" data-tema-estudar="${encodeURIComponent(t.tema)}">Estudar</button>
            </div>
          </div>
        `;
      }).join("");

      return `
        <div class="area-group">
          <div class="area-head">
            <span>${escapeHtml(areaNome)}</span>
            <span class="muted">${conclArea}/${listaArea.length} concluídos</span>
          </div>
          <div class="temas-list">${temasHtml}</div>
        </div>
      `;
    }).join("") : "";

    return `
      <div class="bloco-card">
        <button type="button" class="bloco-header" data-bloco-toggle="${escapeHtml(nomeBloco)}">
          <div class="bloco-left">
            <span>${isOpen ? "▾" : "▸"}</span>
            <div>
              <strong>${escapeHtml(nomeBloco)}</strong>
              <div class="muted">${areasOrdenadas.length} áreas • ${totalBloco} temas</div>
            </div>
          </div>
          <div class="bloco-right">
            <div class="progress-wrap"><div class="progress-fill" style="width:${pctBloco}%;"></div></div>
            <span class="pct-label">${concluidosBloco}/${totalBloco} (${pctBloco}%)</span>
          </div>
        </button>
        ${isOpen ? `<div class="bloco-body">${areasHtml}</div>` : ""}
      </div>
    `;
  }).join("");
}

function renderizarTudo() {
  const p = calcularPacing(estado.sessoes);
  const totalConcluidos = estado.temas.filter(isTemaConcluido).length;

  const statusBaseEl = document.getElementById("status-base");
  if (statusBaseEl) {
    statusBaseEl.textContent = `${estado.temas.length} temas (${totalConcluidos} concluídos) • ${estado.sessoes.length} sessões • ${estado.simulados.length} simulados`;
  }

  const datalistEl = document.getElementById("datalist-temas");
  if (datalistEl) {
    datalistEl.innerHTML = estado.temas.map(t => `<option value="${escapeHtml(t.tema)}"></option>`).join("");
  }

  const periodo = document.getElementById("filtro-periodo")?.value || "todos";
  const sessoesFiltradas = filtrarSessoesPorPeriodo(estado.sessoes, periodo);
  const listaSessoesEl = document.getElementById("lista-sessoes");
  if (listaSessoesEl) {
    listaSessoesEl.innerHTML = sessoesFiltradas.slice().reverse().map(s => {
      const pct = s.questoes > 0 ? ((s.acertos / s.questoes) * 100).toFixed(0) : "0";
      const dtFmt = s.data ? new Date(s.data).toLocaleDateString("pt-BR") : "";
      const erroTxt = s.erro ? ` • Erro: ${escapeHtml(s.erro)}` : "";
      return `
        <li>
          <div>
            <strong>${escapeHtml(s.tema)}</strong>
            <div class="muted">${dtFmt} • ${s.acertos}/${s.questoes} (${pct}%) em ${s.minutos} min • FSRS ${s.fsrs}${erroTxt}</div>
          </div>
          <button type="button" class="btn-sm btn-perigo" data-excluir-sessao="${escapeHtml(s.id)}">Excluir</button>
        </li>
      `;
    }).join("") || `<li><span class="muted">Nenhuma sessão encontrada para o filtro selecionado.</span></li>`;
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
  if (logRebEl) logRebEl.textContent = estado.ultimoRebalanceamento;

  const chkBuffer = document.getElementById("chk-buffer-semana");
  if (chkBuffer) chkBuffer.checked = Boolean(estado.bufferAtivo);

  const gradeDiasEl = document.getElementById("grade-dias-semana");
  if (gradeDiasEl) {
    gradeDiasEl.innerHTML = Object.entries(estado.horasSemana)
      .map(([dia, h]) => `<label>${escapeHtml(dia)} (h)<input type="number" step="0.5" min="0" max="14" data-dia="${escapeHtml(dia)}" value="${Number(h)}" /></label>`)
      .join("");
  }

  renderizarEditalBlocos();
  renderizarHistoricoTimeline();
  renderizarMetaEPrioridade();
  renderizarMentorCompleto();

  const selectBanca = document.getElementById("select-banca");
  const selectSimBanca = document.getElementById("sim-banca");
  if (selectBanca && selectSimBanca) {
    const valorAtual = selectBanca.value || estado.bancas[0]?.id || "PSU-MG";
    const opcoesHtml = estado.bancas.map(b => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.nome)}</option>`).join("");
    selectBanca.innerHTML = opcoesHtml;
    selectSimBanca.innerHTML = opcoesHtml;
    selectBanca.value = estado.bancas.some(b => b.id === valorAtual) ? valorAtual : (estado.bancas[0]?.id || "");
  }

  const bancaSel = estado.bancas.find(b => b.id === selectBanca?.value) || estado.bancas[0];
  const detalheBancaEl = document.getElementById("detalhe-banca");
  if (detalheBancaEl && bancaSel) {
    const areasOrdem = ["Clínica Médica", "Cirurgia", "G.O", "Pediatria", "Preventiva"];
    const temasPorArea = bancaSel.temasPorArea || {};
    detalheBancaEl.innerHTML = `
      <div class="banca-resumo">
        <div>
          <strong>${escapeHtml(bancaSel.nome)}</strong> — <span class="muted">${escapeHtml(bancaSel.perfil || "")}</span>
        </div>
        <div class="tag-local">Corte: ${escapeHtml(bancaSel.corte)} • ${bancaSel.questoesAnalisadas || 150} questões analisadas</div>
      </div>
      <div class="banca-areas-grid">
        ${areasOrdem.map(area => {
          const lista = temasPorArea[area] || [];
          return `
            <div class="banca-area-card">
              <h4><span>${escapeHtml(area)}</span><span class="muted">${lista.length} tópicos</span></h4>
              ${lista.map(item => `
                <div class="banca-topico">
                  <div class="banca-topico-top">
                    <span>${escapeHtml(item.rank)} ${escapeHtml(item.tema)}</span>
                    <span>${escapeHtml(item.pct)}</span>
                  </div>
                  <div class="banca-topico-sub">
                    <span>Incidência estimada</span>
                    <span>${escapeHtml(item.diff)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  const listaDiretrizesEl = document.getElementById("lista-diretrizes");
  if (listaDiretrizesEl) {
    listaDiretrizesEl.innerHTML = estado.diretrizes.map(d => {
      if (typeof d === "string") return `<div class="diretriz-card">${escapeHtml(d)}</div>`;
      return `
        <div class="diretriz-card">
          <div><strong>${escapeHtml(d.titulo)} (${escapeHtml(d.ano)})</strong></div>
          <div style="margin-top:4px;">${escapeHtml(d.texto)}</div>
          ${d.impacto ? `<div style="margin-top:4px;"><strong>Impacto:</strong> ${escapeHtml(d.impacto)}</div>` : ""}
        </div>
      `;
    }).join("");
  }

  const listaSimuladosEl = document.getElementById("lista-simulados");
  if (listaSimuladosEl) {
    if (!estado.simulados.length) {
      listaSimuladosEl.innerHTML = `<p class="muted">Nenhum simulado registrado ainda. Clique em "+ Registrar Simulado" para iniciar.</p>`;
    } else {
      listaSimuladosEl.innerHTML = `
        <div class="table-wrap">
          <table class="tabela-dados">
            <thead>
              <tr>
                <th>Data</th>
                <th>Prova / Banca</th>
                <th>Acertos</th>
                <th>CLM</th>
                <th>CIR</th>
                <th>G.O</th>
                <th>PED</th>
                <th>PREV</th>
                <th>Tempo</th>
                <th>Vel.</th>
                <th>Corte</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              ${estado.simulados.slice().reverse().map(sim => {
                const rit = sim.questoes > 0 ? (sim.minutos / sim.questoes).toFixed(2) : "0.00";
                const pct = sim.questoes > 0 ? ((sim.acertos / sim.questoes) * 100).toFixed(1) : "0.0";
                const dtFmt = sim.data ? new Date(sim.data).toLocaleDateString("pt-BR") : "—";
                const bancaRef = estado.bancas.find(b => b.id === sim.banca || b.nome === sim.banca);
                const corteRef = bancaRef ? bancaRef.corte : "—";
                const ar = sim.areas || {};
                const fmtAr = v => (v !== undefined && v !== null && v !== "" ? `${v}%` : "—");
                return `
                  <tr>
                    <td>${dtFmt}</td>
                    <td><strong>${escapeHtml(sim.titulo)}</strong> <span class="muted">(${escapeHtml(sim.banca)})</span></td>
                    <td>${sim.acertos}/${sim.questoes} (${pct}%)</td>
                    <td>${fmtAr(ar.cm)}</td>
                    <td>${fmtAr(ar.cir)}</td>
                    <td>${fmtAr(ar.go)}</td>
                    <td>${fmtAr(ar.ped)}</td>
                    <td>${fmtAr(ar.prev)}</td>
                    <td>${sim.minutos} min</td>
                    <td>${rit} min/Q</td>
                    <td>${escapeHtml(corteRef)}</td>
                    <td><button type="button" class="btn-sm btn-perigo" data-excluir-simulado="${escapeHtml(sim.id)}">Excluir</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  const previewEstadoEl = document.getElementById("preview-estado");
  if (previewEstadoEl) {
    previewEstadoEl.textContent = JSON.stringify({
      formatoBackup: "medplanner-json-v2 (.json)",
      versaoStorage: STORAGE_KEY,
      temaVisual: obterTemaVisual(),
      totalTemas: estado.temas.length,
      temasConcluidos: totalConcluidos,
      totalSessoes: estado.sessoes.length,
      totalSimulados: estado.simulados.length,
      bufferAtivo: estado.bufferAtivo,
      horasSemana: estado.horasSemana,
      pesosBancas: estado.pesosBancas,
      metaConfig: estado.metaConfig,
      ultimoRebalanceamento: estado.ultimoRebalanceamento
    }, null, 2);
  }
}

function formatarHorasMin(minutos) {
  const h = Math.floor(Number(minutos || 0) / 60);
  const m = Math.round(Number(minutos || 0) % 60);
  return `${h}h ${m}m`;
}

function renderizarHistoricoTimeline() {
  const listaHost = document.getElementById("hist-lista-timeline");
  const kpisHost = document.getElementById("hist-kpis");
  if (!listaHost || !kpisHost) return;

  const busca = normalizarTexto(document.getElementById("hist-busca")?.value || "");
  const mapaTemas = new Map();
  estado.temas.forEach(t => mapaTemas.set(normalizarTexto(t.tema), t));

  const porPeriodo = filtrarSessoesPorPeriodo(estado.sessoes, histPeriodo);
  const filtradas = porPeriodo.filter(s => {
    if (!busca) return true;
    const meta = mapaTemas.get(normalizarTexto(s.tema));
    const dtFmt = s.data ? new Date(s.data).toLocaleDateString("pt-BR") : "";
    return (
      normalizarTexto(s.tema).includes(busca) ||
      normalizarTexto(meta?.area).includes(busca) ||
      normalizarTexto(meta?.bloco).includes(busca) ||
      normalizarTexto(s.tipoEstudo).includes(busca) ||
      normalizarTexto(dtFmt).includes(busca)
    );
  }).slice().reverse();

  const totalMin = filtradas.reduce((acc, s) => acc + Number(s.minutos || 0), 0);
  const totalQ = filtradas.reduce((acc, s) => acc + Number(s.questoes || 0), 0);
  const totalA = filtradas.reduce((acc, s) => acc + Number(s.acertos || 0), 0);
  const pct = totalQ > 0 ? Math.round((totalA / totalQ) * 100) : 0;

  const iniCount = filtradas.filter(s => s.tipoEstudo === "Estudo Inicial").length;
  const revCount = filtradas.filter(s => s.tipoEstudo === "Revisão Espaçada").length;
  const qbCount = filtradas.filter(s => s.tipoEstudo === "Bateria QBank" || s.tipoEstudo === "Simulado Direcionado").length;

  const cntEl = document.getElementById("hist-contador-exibidos");
  if (cntEl) cntEl.textContent = `Exibindo ${filtradas.length} de ${estado.sessoes.length} sessões`;

  const tiposEl = document.getElementById("hist-resumo-tipos");
  if (tiposEl) tiposEl.textContent = `${filtradas.length} estudos (Ini/Rev/QBank: ${iniCount}/${revCount}/${qbCount})`;

  document.querySelectorAll("[data-hist-periodo]").forEach(b => {
    b.classList.toggle("ativo-filtro", b.getAttribute("data-hist-periodo") === histPeriodo);
  });

  kpisHost.innerHTML = `
    <div class="kpi-item"><div class="muted">Total de Sessões</div><strong>${filtradas.length} estudos</strong></div>
    <div class="kpi-item"><div class="muted">Tempo Líquido Total</div><strong>${formatarHorasMin(totalMin)}</strong></div>
    <div class="kpi-item"><div class="muted">Questões Resolvidas</div><strong>${totalQ} qts</strong></div>
    <div class="kpi-item"><div class="muted">Acerto Médio Global</div><strong>${pct}%</strong></div>
  `;

  if (!filtradas.length) {
    listaHost.innerHTML = `
      <div class="muted" style="text-align: center; padding: 28px 12px;">
        <strong>Nenhum estudo encontrado ainda.</strong><br/>
        Ao concluir uma sessão pelo Pomodoro ou pelo botão &quot;+ Registrar Sessão&quot;, o histórico dela aparecerá aqui com tempo e métricas.
      </div>
    `;
    return;
  }

  listaHost.innerHTML = filtradas.map(s => {
    const meta = mapaTemas.get(normalizarTexto(s.tema));
    const dtFmt = s.data ? new Date(s.data).toLocaleDateString("pt-BR") : "—";
    const pctSessao = s.questoes > 0 ? Math.round((s.acertos / s.questoes) * 100) : 0;
    const erradas = Array.isArray(s.questoesErradas) ? s.questoesErradas : [];
    const cadernoHtml = erradas.length ? `
      <div class="caderno-lista">
        <strong>Caderno de Erros (${erradas.length})</strong>
        ${erradas.map((qe, idx) => `
          <div>
            ${qe.enunciado ? `<div><strong>#${idx + 1}:</strong> ${escapeHtml(qe.enunciado)}</div>` : ""}
            <div class="muted">
              ${qe.alternativaMarcada ? `Marcada: ${escapeHtml(qe.alternativaMarcada)}` : ""}
              ${qe.alternativaMarcada && qe.alternativaCorreta ? " • " : ""}
              ${qe.alternativaCorreta ? `Gabarito: ${escapeHtml(qe.alternativaCorreta)}` : ""}
              ${qe.mnemonico ? ` • Fixação: ${escapeHtml(qe.mnemonico)}` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    ` : "";

    return `
      <div class="timeline-item">
        <div class="timeline-head">
          <div>
            <strong>${escapeHtml(s.tema)}</strong>
            ${s.tipoEstudo ? `<span class="tag-local" style="margin-left: 6px;">${escapeHtml(s.tipoEstudo)}</span>` : ""}
            <div class="muted" style="margin-top: 4px;">
              ${dtFmt}
              ${meta ? ` • ${escapeHtml(meta.bloco)} · ${escapeHtml(meta.area)}` : ""}
              • ${formatarHorasMin(s.minutos)}
              • ${s.semFiltroQbank || s.questoes === 0 ? "Estudo conceitual" : `${s.acertos}/${s.questoes} (${pctSessao}%)`}
              • FSRS ${s.fsrs}
              ${s.dificuldade ? ` • Dificuldade ${s.dificuldade}/3` : ""}
              ${s.erro ? ` • Motivo: ${escapeHtml(s.erro)}` : ""}
            </div>
          </div>
          <button type="button" class="btn-sm btn-perigo" data-hist-excluir="${escapeHtml(s.id)}">Excluir</button>
        </div>
        ${cadernoHtml}
      </div>
    `;
  }).join("");
}

function renderizarMetaEPrioridade() {
  if (!Array.isArray(estado.temas)) return;
  const bancas = Array.isArray(estado.bancas) ? estado.bancas : [];
  const metaCfg = estado.metaConfig || clonePadrao().metaConfig;
  const pesos = estado.pesosBancas || clonePadrao().pesosBancas;

  const selBanca = document.getElementById("meta-banca-alvo");
  if (selBanca && bancas.length) {
    selBanca.innerHTML = bancas.map(b => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.nome)} (${escapeHtml(b.corte)})</option>`).join("");
    selBanca.value = bancas.some(b => b.id === metaCfg.bancaAlvoId) ? metaCfg.bancaAlvoId : bancas[0].id;
  }

  const p = calcularPacing(estado.sessoes);
  let desempenhoAuto = p.totalQ > 0 ? Number(p.pctAcerto.toFixed(1)) : 60;
  if (estado.simulados.length > 0) {
    const ult = estado.simulados[estado.simulados.length - 1];
    if (ult.questoes > 0) desempenhoAuto = Number(((ult.acertos / ult.questoes) * 100).toFixed(1));
  }

  const inpDes = document.getElementById("meta-desempenho");
  if (inpDes) {
    inpDes.placeholder = `Auto (${desempenhoAuto}%)`;
    if (inpDes.value === "" && metaCfg.desempenhoAtualPontos != null) inpDes.value = String(metaCfg.desempenhoAtualPontos);
  }
  const inpMargem = document.getElementById("meta-margem");
  if (inpMargem) inpMargem.value = String(metaCfg.margemSeguranca ?? 4);
  const inpSem = document.getElementById("meta-semanas");
  if (inpSem) inpSem.value = String(metaCfg.semanasRestantes ?? 16);
  const inpBaseQ = document.getElementById("meta-base-q");
  if (inpBaseQ) inpBaseQ.value = String(metaCfg.questoesBaseSemana ?? 160);

  const diasAtivos = Math.max(1, Object.values(estado.horasSemana || {}).filter(h => Number(h || 0) > 0).length);
  const bancaObj = bancas.find(b => b.id === (selBanca?.value || metaCfg.bancaAlvoId)) || bancas[0];
  const desUsado = metaCfg.desempenhoAtualPontos != null ? Number(metaCfg.desempenhoAtualPontos) : desempenhoAuto;

  const metaRes = calcularMetaVsCorte({
    bancaAlvo: bancaObj ? bancaObj.nome : metaCfg.bancaAlvoId,
    desempenhoAtualPontos: desUsado,
    notaCortePontos: parseNotaCortePontos(bancaObj?.corte),
    margemSeguranca: metaCfg.margemSeguranca,
    semanasRestantes: metaCfg.semanasRestantes,
    questoesBaseSemana: metaCfg.questoesBaseSemana,
    diasAtivosSemana: diasAtivos
  });

  const subEl = document.getElementById("meta-subtitulo");
  if (subEl) {
    subEl.textContent = `Banca Alvo: ${metaRes.bancaAlvo} • Multiplicador: ${metaRes.multiplicador.toFixed(2)}x (${metaRes.status})`;
  }

  const resumoEl = document.getElementById("resumo-meta-corte");
  if (resumoEl) {
    resumoEl.innerHTML = `
      <div class="kpi-item"><div class="muted">Nota Atual vs. Corte</div><strong>${metaRes.desempenhoAtualPontos.toFixed(1)}% / ${metaRes.notaCortePontos.toFixed(1)}%</strong><div class="muted">Meta (+${metaRes.margemSeguranca} pts): ${metaRes.notaMetaPontos.toFixed(1)}%</div></div>
      <div class="kpi-item"><div class="muted">Gap Corte / Meta</div><strong>${metaRes.gapCorte > 0 ? `+${metaRes.gapCorte.toFixed(1)}` : metaRes.gapCorte.toFixed(1)} pts</strong><div class="muted">Gap p/ meta: ${metaRes.gapMeta > 0 ? `+${metaRes.gapMeta.toFixed(1)}` : metaRes.gapMeta.toFixed(1)} pts</div></div>
      <div class="kpi-item"><div class="muted">Questões / Semana</div><strong>${metaRes.metaQuestoesSemana} q/sem</strong><div class="muted">Base: ${metaRes.questoesBaseSemana} · ${metaRes.multiplicador.toFixed(2)}x</div></div>
      <div class="kpi-item"><div class="muted">Ritmo Diário Sugerido</div><strong>${metaRes.metaQuestoesDia} q/dia</strong><div class="muted">${diasAtivos} dias ativos · ${metaRes.semanasRestantes} sem</div></div>
    `;
  }

  const { porArea: areasCron, taxasPorArea } = calcularDesempenhoPorGrandeArea(estado.temas, estado.sessoes);

  const areasHost = document.getElementById("resumo-areas-cronograma");
  if (areasHost) {
    if (areasCron.some(a => a.qTotal > 0)) {
      areasHost.innerHTML = `
        <div class="muted" style="font-size:0.78rem; margin-bottom:6px;">Desempenho por Grande Área (calibra a fila quando o tema ainda não tem histórico próprio)</div>
        <div class="row-5">
          ${areasCron.map(ar => `
            <div class="kpi-item" style="padding:8px 10px;">
              <div class="muted" style="font-size:0.74rem;">${escapeHtml(ar.curto)}</div>
              <strong>${ar.qTotal > 0 ? `${ar.taxa.toFixed(1)}%` : "—"}</strong>
              <div class="muted" style="font-size:0.72rem;">${ar.qTotal > 0 ? `${ar.acTotal}/${ar.qTotal} qts` : "Sem base"}</div>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      areasHost.innerHTML = "";
    }
  }

  const pesosGridEl = document.getElementById("pesos-bancas-grid");
  if (pesosGridEl && bancas.length) {
    pesosGridEl.innerHTML = bancas.map(b => `
      <label>${escapeHtml(b.id)} (%)<input type="number" min="0" max="100" data-peso-banca="${escapeHtml(b.id)}" value="${Number(pesos[b.id] ?? 0)}" /></label>
    `).join("");
  }

  const filaHost = document.getElementById("tabela-fila-prioridade");
  if (filaHost) {
    const pendentes = estado.temas.filter(t => !isTemaConcluido(t));
    const ordenados = calcularFilaPrioridade(pendentes, bancas, pesos, taxasPorArea).slice(0, 20);
    if (!ordenados.length) {
      filaHost.innerHTML = `<p class="muted">Todos os temas do edital estão concluídos.</p>`;
    } else {
      filaHost.innerHTML = `
        <table class="tabela-dados">
          <thead>
            <tr>
              <th>#</th>
              <th>Tema / Bloco</th>
              <th>Incidência</th>
              <th>Taxa de Acerto</th>
              <th>Score</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            ${ordenados.map((t, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><strong>${escapeHtml(t.tema)}</strong><div class="muted">${escapeHtml(t.bloco)} · ${escapeHtml(t.area)}</div></td>
                <td>${(t.incidenciaPonderada * 100).toFixed(0)}%</td>
                <td>${t.semHistorico ? (t.usouMediaArea ? `<span style="color:var(--primary);font-weight:600;">Média da área (${(t.taxaAcerto * 100).toFixed(0)}%)</span>` : `<span class="muted">Sem base de questões (50%)</span>`) : `${(t.taxaAcerto * 100).toFixed(0)}% (${t.acertos}/${t.questoes})`}</td>
                <td><strong>${t.scorePrioridade.toFixed(1)}</strong></td>
                <td><button type="button" class="btn-sm" data-tema-qbank="${encodeURIComponent(t.tema)}">QBank</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    }
  }
}

// =========================================================
// EVENTOS DE NAVEGAÇÃO, FORMULÁRIOS E CONTROLES
// =========================================================

document.querySelectorAll("#nav-abas button[data-aba]").forEach(btn => {
  btn.addEventListener("click", () => ativarAba(btn.dataset.aba));
});

document.getElementById("form-sessao")?.addEventListener("submit", e => {
  e.preventDefault();
  const tema = document.getElementById("sessao-tema")?.value.trim();
  const minutos = Number(document.getElementById("sessao-minutos")?.value || 0);
  const questoes = Number(document.getElementById("sessao-questoes")?.value || 0);
  const acertosRaw = Number(document.getElementById("sessao-acertos")?.value || 0);
  const fsrs = Number(document.getElementById("sessao-fsrs")?.value || 3);
  const erro = document.getElementById("sessao-erro")?.value || "";

  if (!tema || minutos <= 0 || questoes < 0) {
    mostrarBanner("Preencha um tema válido e informe pelo menos 1 minuto de estudo.", "aviso");
    return;
  }

  const acertos = Math.max(0, Math.min(acertosRaw, questoes));
  estado.sessoes.push({
    id: gerarId(),
    data: new Date().toISOString(),
    tema,
    minutos,
    questoes,
    acertos,
    fsrs,
    erro
  });

  const temaMatch = estado.temas.find(t => normalizarTexto(t.tema) === normalizarTexto(tema));
  if (temaMatch) {
    temaMatch.questoes = Number(temaMatch.questoes || 0) + questoes;
    temaMatch.acertos = Number(temaMatch.acertos || 0) + acertos;
    temaMatch.status = "Concluído";
    temaMatch.proxRev = calcularProximaRevisao(fsrs);
  }

  rebalancearTemasEmCascata("Nova sessão registrada");
  salvarEstado();
  mostrarBanner(`Sessão "${tema}" salva com revisão programada (${calcularProximaRevisao(fsrs)}).`, "ok");

  const inpTema = document.getElementById("sessao-tema");
  const inpErro = document.getElementById("sessao-erro");
  if (inpTema) inpTema.value = "";
  if (inpErro) inpErro.value = "";
});

document.getElementById("lista-sessoes")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-excluir-sessao]");
  if (!btn) return;
  const id = btn.getAttribute("data-excluir-sessao");
  estado.sessoes = estado.sessoes.filter(s => String(s.id) !== String(id));
  salvarEstado();
  mostrarBanner("Sessão removida do histórico local.", "ok");
});

document.getElementById("filtro-periodo")?.addEventListener("change", renderizarTudo);
document.getElementById("filtro-busca-tema")?.addEventListener("input", renderizarEditalBlocos);
document.getElementById("filtro-area")?.addEventListener("change", renderizarEditalBlocos);
document.getElementById("filtro-prioridade")?.addEventListener("change", renderizarEditalBlocos);
document.getElementById("select-banca")?.addEventListener("change", renderizarTudo);

document.getElementById("btn-expandir-todos")?.addEventListener("click", () => {
  estado.temas.forEach(t => {
    if (t.bloco) blocosExpandidos.add(String(t.bloco).trim());
  });
  renderizarEditalBlocos();
});

document.getElementById("btn-recolher-todos")?.addEventListener("click", () => {
  blocosExpandidos.clear();
  renderizarEditalBlocos();
});

document.getElementById("blocos-edital-container")?.addEventListener("click", e => {
  const toggleBtn = e.target.closest("[data-bloco-toggle]");
  if (toggleBtn) {
    const nome = toggleBtn.getAttribute("data-bloco-toggle");
    if (blocosExpandidos.has(nome)) blocosExpandidos.delete(nome);
    else blocosExpandidos.add(nome);
    renderizarEditalBlocos();
    return;
  }

  const temaBtn = e.target.closest("[data-tema-toggle]");
  if (temaBtn) {
    alternarConclusaoTema(temaBtn.getAttribute("data-tema-toggle"));
    return;
  }

  const qbankBtn = e.target.closest("[data-tema-qbank]");
  if (qbankBtn) {
    irParaSessaoDoTema(decodeURIComponent(qbankBtn.getAttribute("data-tema-qbank") || ""), true);
    return;
  }

  const estudarBtn = e.target.closest("[data-tema-estudar]");
  if (estudarBtn) {
    irParaSessaoDoTema(decodeURIComponent(estudarBtn.getAttribute("data-tema-estudar") || ""), false);
  }
});

document.getElementById("btn-alocar-buffer")?.addEventListener("click", alocarAtrasosNoBuffer);
document.getElementById("btn-rebalancear-excedentes")?.addEventListener("click", () => {
  rebalancearTemasEmCascata("Rebalanceamento manual de excedentes");
  salvarEstado();
  mostrarBanner(estado.ultimoRebalanceamento, "ok");
});

document.getElementById("btn-salvar-horas")?.addEventListener("click", () => {
  document.querySelectorAll("#grade-dias-semana input[data-dia]").forEach(inp => {
    estado.horasSemana[inp.dataset.dia] = Math.max(0, Number(inp.value || 0));
  });
  estado.bufferAtivo = Boolean(document.getElementById("chk-buffer-semana")?.checked);
  salvarEstado();
  mostrarBanner("Capacidade semanal de horas atualizada.", "ok");
});

// Modal Simulado
const modalSim = document.getElementById("modal-simulado");
document.getElementById("btn-abrir-modal-simulado")?.addEventListener("click", () => modalSim?.showModal());
document.getElementById("btn-fechar-modal-simulado")?.addEventListener("click", () => modalSim?.close());

document.getElementById("form-simulado")?.addEventListener("submit", e => {
  e.preventDefault();
  const banca = document.getElementById("sim-banca")?.value || "PSU-MG";
  const titulo = document.getElementById("sim-titulo")?.value.trim() || "Simulado";
  const questoes = Math.max(1, Number(document.getElementById("sim-questoes")?.value || 100));
  const acertos = Math.max(0, Math.min(questoes, Number(document.getElementById("sim-acertos")?.value || 0)));
  const minutos = Math.max(1, Number(document.getElementById("sim-minutos")?.value || 180));

  const lerPct = id => {
    const val = document.getElementById(id)?.value;
    return val === "" || val == null ? "" : Math.max(0, Math.min(100, Number(val)));
  };

  estado.simulados.push({
    id: gerarId(),
    data: new Date().toISOString(),
    banca,
    titulo,
    questoes,
    acertos,
    minutos,
    areas: {
      cm: lerPct("sim-pct-cm"),
      cir: lerPct("sim-pct-cir"),
      go: lerPct("sim-pct-go"),
      ped: lerPct("sim-pct-ped"),
      prev: lerPct("sim-pct-prev")
    }
  });
  rebalancearTemasEmCascata(`Simulado ${banca}`);
  salvarEstado();
  modalSim?.close();
  e.target.reset();
  mostrarBanner(`Simulado "${titulo}" registrado e fila rebalanceada em cascata.`, "ok");
});

document.getElementById("lista-simulados")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-excluir-simulado]");
  if (!btn) return;
  const id = btn.getAttribute("data-excluir-simulado");
  estado.simulados = estado.simulados.filter(s => String(s.id) !== String(id));
  salvarEstado();
  mostrarBanner("Simulado removido do histórico.", "ok");
});

// Mentor IA Offline + Gemini sob demanda + Modal Chave
const modalGeminiKey = document.getElementById("modal-gemini-key");

function abrirModalGeminiKey() {
  const inp = document.getElementById("input-gemini-key");
  if (inp) inp.value = obterChaveGemini();
  const selM = document.getElementById("select-gemini-modelo-modal");
  if (selM) selM.value = document.getElementById("select-gemini-modelo")?.value || obterModeloGemini();
  mostrarStatusModalGemini("");
  modalGeminiKey?.showModal();
}

document.getElementById("btn-config-gemini-1")?.addEventListener("click", abrirModalGeminiKey);
document.getElementById("btn-config-gemini-2")?.addEventListener("click", abrirModalGeminiKey);
document.getElementById("btn-fechar-modal-gemini")?.addEventListener("click", () => modalGeminiKey?.close());
document.getElementById("btn-cancelar-gemini-key")?.addEventListener("click", () => modalGeminiKey?.close());

document.getElementById("btn-auto-calibrar-mentor")?.addEventListener("click", async () => {
  rebalancearTemasEmCascata("Auto-Calibrar Cronograma");
  salvarEstado();
  const m = calcularMetricasMentorCompletas();
  await executarAcaoMentorSobDemanda(
    "Auto-Calibrar Cronograma",
    `Recalibre meu cronograma ao meu ritmo real (${m.p.minPorQ.toFixed(2)} min/Q) priorizando os top temas da fila dinâmica.`
  );
});

document.querySelectorAll("[data-acao-tatica]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const acaoId = btn.getAttribute("data-acao-tatica") || "Prescrição dos 7 Dias";
    const m = calcularMetricasMentorCompletas();
    const promptAuto = construirPromptAutomaticoMentor(acaoId, m, null);
    await executarAcaoMentorSobDemanda(acaoId, promptAuto);
  });
});

document.getElementById("btn-ia-enviar")?.addEventListener("click", async () => {
  const pergunta = document.getElementById("input-pergunta-ia")?.value.trim() || "";
  if (!pergunta) {
    mostrarAvisoGemini("Digite uma pergunta ou clique em uma das ações táticas acima.", "aviso");
    return;
  }
  await executarAcaoMentorSobDemanda("Consultar IA (Perguntar)", pergunta, pergunta);
});

document.getElementById("btn-gemini-foco")?.addEventListener("click", async e => {
  const btn = e.currentTarget;
  btn.disabled = true;
  const orig = btn.textContent;
  btn.textContent = "Gerando foco...";
  const m = calcularMetricasMentorCompletas();
  const promptAuto = construirPromptAutomaticoMentor("Prescrição dos 7 Dias", m, null);
  await executarAcaoMentorSobDemanda("Gerar foco da semana com Gemini", promptAuto);
  btn.textContent = orig;
  btn.disabled = false;
});

document.getElementById("mentor-bancas-grid")?.addEventListener("click", async e => {
  const btn = e.target.closest("[data-consultar-banca]");
  if (!btn) return;
  const bancaId = btn.getAttribute("data-consultar-banca");
  const bancaObj = (estado.bancas || []).find(b => b.id === bancaId);
  if (!bancaObj) return;
  const m = calcularMetricasMentorCompletas();
  const promptAuto = construirPromptAutomaticoMentor(`Tática da Banca ${bancaObj.id}`, m, bancaObj);
  await executarAcaoMentorSobDemanda(`Tática da Banca ${bancaObj.id}`, promptAuto, "", bancaObj);
});

document.getElementById("select-especialidade-bancas")?.addEventListener("change", renderizarMentorCompleto);
document.getElementById("btn-ir-cronograma-bancas")?.addEventListener("click", () => ativarAba("cronograma"));
document.getElementById("btn-mentor-lancar-questoes")?.addEventListener("click", () => {
  document.getElementById("btn-abrir-modal-sessao")?.click();
});

document.getElementById("btn-salvar-gemini-key")?.addEventListener("click", async e => {
  const btn = e.currentTarget;
  const inp = document.getElementById("input-gemini-key");
  const selM = document.getElementById("select-gemini-modelo-modal");
  const selMain = document.getElementById("select-gemini-modelo");
  const modeloEsc = selM?.value || obterModeloGemini();
  salvarModeloGemini(modeloEsc);
  if (selMain) selMain.value = modeloEsc;

  const salva = salvarChaveGemini(inp?.value || "");
  if (!salva) {
    mostrarStatusModalGemini("Cole uma chave válida antes de testar.", "aviso");
    return;
  }

  btn.disabled = true;
  const orig = btn.textContent;
  btn.textContent = "Testando...";
  const { filaPrioridade, resumoMeta } = montarContextoPrioridadeEMeta();
  const teste = await gerarDirecionamentoGemini({
    filaPrioridade,
    resumoMeta,
    modelo: modeloEsc,
    promptCustom: "Responda apenas 'Conexão Gemini validada com sucesso.' em uma linha."
  });
  btn.disabled = false;
  btn.textContent = orig;

  if (teste.ok) {
    mostrarStatusModalGemini("Conexão testada e chave salva no localStorage!", "ok");
    mostrarAvisoGemini(`Gemini conectado (${modeloEsc}).`, "ok");
    setTimeout(() => modalGeminiKey?.close(), 900);
  } else {
    mostrarStatusModalGemini(`Chave salva localmente, mas o teste retornou: ${teste.erro}`, "aviso");
  }
});

document.getElementById("btn-limpar-gemini-key")?.addEventListener("click", () => {
  const inp = document.getElementById("input-gemini-key");
  if (inp) inp.value = "";
  salvarChaveGemini("");
  mostrarStatusModalGemini("Chave removida do navegador. Modo offline ativo.", "aviso");
  mostrarAvisoGemini("Chave removida — operando 100% no modo offline.", "aviso");
});

document.getElementById("select-gemini-modelo")?.addEventListener("change", e => {
  salvarModeloGemini(e.target.value);
  const selM = document.getElementById("select-gemini-modelo-modal");
  if (selM) selM.value = e.target.value;
});

// Pomodoro
let pomSegundos = 25 * 60;
let pomInterval = null;
function renderPomodoro() {
  const min = String(Math.floor(pomSegundos / 60)).padStart(2, "0");
  const seg = String(pomSegundos % 60).padStart(2, "0");
  const disp = document.getElementById("pomodoro-display");
  const btnToggle = document.getElementById("btn-pomodoro-toggle");
  if (disp) disp.textContent = `${min}:${seg}`;
  if (btnToggle) btnToggle.textContent = pomInterval ? "Pausar" : "Iniciar";
}

document.getElementById("btn-pomodoro-toggle")?.addEventListener("click", () => {
  if (pomInterval) {
    clearInterval(pomInterval);
    pomInterval = null;
    renderPomodoro();
    return;
  }
  pomInterval = setInterval(() => {
    if (pomSegundos > 0) {
      pomSegundos -= 1;
      renderPomodoro();
    } else {
      clearInterval(pomInterval);
      pomInterval = null;
      renderPomodoro();
      mostrarBanner("Ciclo Pomodoro de 25 minutos concluído! Faça uma pausa breve.", "ok");
    }
  }, 1000);
  renderPomodoro();
});

document.getElementById("btn-pomodoro-reset")?.addEventListener("click", () => {
  clearInterval(pomInterval);
  pomInterval = null;
  pomSegundos = 25 * 60;
  renderPomodoro();
});

// Command Palette (Ctrl+K)
const modalPalette = document.getElementById("modal-palette");
function abrirPalette() {
  modalPalette?.showModal();
  const inp = document.getElementById("palette-input");
  if (inp) {
    inp.value = "";
    inp.focus();
  }
  renderPalette("");
}

function renderPalette(filtro) {
  const ul = document.getElementById("palette-resultados");
  if (!ul) return;
  const q = normalizarTexto(filtro);

  const acoes = [
    { label: "Ir para Trilha Diária", tipo: "Aba", aba: "trilha" },
    { label: "Ir para Histórico & Linha do Tempo", tipo: "Aba", aba: "historico" },
    { label: "Ir para Cronograma & Pacing", tipo: "Aba", aba: "cronograma" },
    { label: "Ir para Grade do Edital", tipo: "Aba", aba: "grade" },
    { label: "Ir para Simulados & Bancas", tipo: "Aba", aba: "simulados" },
    { label: "Ir para Mentor & Métricas", tipo: "Aba", aba: "mentor" },
    { label: "Ir para Backup JSON", tipo: "Aba", aba: "backup" }
  ].filter(a => !q || normalizarTexto(a.label).includes(q));

  const temas = q
    ? estado.temas
        .filter(t => normalizarTexto(t.tema).includes(q) || normalizarTexto(t.bloco).includes(q))
        .slice(0, 8)
        .map(t => ({ label: t.tema, tipo: t.bloco, tema: t.tema }))
    : [];

  const itens = [...acoes, ...temas];
  ul.innerHTML = itens.map(item => {
    if (item.aba) {
      return `<li><button type="button" data-pal-aba="${item.aba}"><span>${escapeHtml(item.label)}</span><span class="muted">${escapeHtml(item.tipo)}</span></button></li>`;
    }
    return `<li><button type="button" data-pal-tema="${encodeURIComponent(item.tema)}"><span>${escapeHtml(item.label)}</span><span class="muted">${escapeHtml(item.tipo)}</span></button></li>`;
  }).join("") || `<li><span class="muted">Nenhum resultado encontrado.</span></li>`;
}

document.getElementById("palette-resultados")?.addEventListener("click", e => {
  const btnAba = e.target.closest("[data-pal-aba]");
  if (btnAba) {
    ativarAba(btnAba.getAttribute("data-pal-aba"));
    modalPalette?.close();
    return;
  }
  const btnTema = e.target.closest("[data-pal-tema]");
  if (btnTema) {
    const nome = decodeURIComponent(btnTema.getAttribute("data-pal-tema") || "");
    modalPalette?.close();
    irParaSessaoDoTema(nome, false);
  }
});

document.getElementById("btn-palette")?.addEventListener("click", abrirPalette);
document.getElementById("btn-fechar-palette")?.addEventListener("click", () => modalPalette?.close());
document.getElementById("palette-input")?.addEventListener("input", e => renderPalette(e.target.value));

window.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    abrirPalette();
  }
});

// Tour Modal
const modalTour = document.getElementById("modal-tour");
document.getElementById("btn-tour")?.addEventListener("click", () => modalTour?.showModal());
document.getElementById("btn-fechar-tour")?.addEventListener("click", () => modalTour?.close());

// Backup JSON Unificado (PC Local <-> GitHub Pages)
document.getElementById("btn-exportar")?.addEventListener("click", () => {
  const { versaoBackup: _vb, exportadoEm: _ee, ...dadosEstado } = estado;
  const payload = {
    versaoBackup: "medplanner-json-v2",
    exportadoEm: new Date().toISOString(),
    temaVisual: obterTemaVisual(),
    ...dadosEstado
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `medplanner-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  mostrarBanner("Backup .json exportado com sucesso (compatível com PC local e GitHub Pages).", "ok");
});

document.getElementById("input-importar")?.addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".json") && file.type !== "application/json") {
    mostrarBanner("Selecione apenas arquivos no formato .json.", "erro");
    e.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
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
        throw new Error("Estrutura incompatível");
      }

      estado = normalizarEstadoImportado(parsed);
      if (parsed.temaVisual === "claro" || parsed.temaVisual === "escuro") {
        aplicarTemaVisual(parsed.temaVisual);
      }
      salvarEstado();
      mostrarBanner(`Backup "${file.name}" (.json) importado e salvo automaticamente.`, "ok");
    } catch {
      mostrarBanner("Arquivo .json inválido ou incompatível com o MedPlanner.", "erro");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

const PROMPT_NANOBROWSER_QUESTMED = [
  "Você é um agente extrator de dados lendo a minha conta já logada na plataforma Questmed.",
  "",
  "REGRAS CRÍTICAS DE NAVEGAÇÃO (NÃO ENTRE EM LOOP):",
  "1. FILTRO DE PERÍODO: Se o seletor de período já estiver em \"Todo o período\" (ou \"Sempre\" / \"Desde o início\"), NÃO clique nem tente abri-lo.",
  "2. LEIA PRIMEIRO A TELA ATUAL: Extraia total de questões, acertos, erros, aproveitamento geral e \"Desempenho por Área\" (e temas/simulados se visíveis sem travar).",
  "3. Responda EXCLUSIVAMENTE com um objeto JSON válido nesta estrutura:",
  "{",
  "  \"versaoBackup\": \"medplanner-json-v2\",",
  "  \"exportadoEm\": \"2026-12-17T12:00:00.000Z\",",
  "  \"metaConfig\": { \"desempenhoAtualPontos\": 59.7 },",
  "  \"sessoes\": [",
  "    { \"id\": \"qm-s-001\", \"data\": \"2026-12-17T12:00:00.000Z\", \"tema\": \"Nome da Área ou Tema\", \"minutos\": 120, \"questoes\": 100, \"acertos\": 60, \"fsrs\": 2, \"erro\": \"\", \"tipoEstudo\": \"Bateria QBank\" }",
  "  ],",
  "  \"simulados\": []",
  "}"
].join("\n");

function converterEntradaQuestmedParaEstado(textoBruto) {
  const limpo = String(textoBruto || "").trim();
  if (!limpo) throw new Error("Cole um JSON válido ou linhas da tabela do Questmed.");
  const semFence = limpo.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  if (semFence.startsWith("{")) {
    const parsed = JSON.parse(semFence);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("JSON inválido.");
    }
    return parsed;
  }

  const linhas = semFence.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const sessoes = [];
  const agoraIso = new Date().toISOString();
  linhas.forEach((linha, idx) => {
    const partes = linha.includes("\t") ? linha.split("\t") : (linha.includes(";") ? linha.split(";") : linha.split("|"));
    const cols = partes.map(p => p.trim()).filter(Boolean);
    if (cols.length < 3) return;
    const nome = cols[0];
    const q = Number(cols[1].replace(/[^\d]/g, ""));
    const ac = Number(cols[2].replace(/[^\d]/g, ""));
    if (!nome || !Number.isFinite(q) || q <= 0 || !Number.isFinite(ac)) return;
    const acertosVal = Math.max(0, Math.min(q, ac));
    const pct = (acertosVal / q) * 100;
    const fsrs = pct >= 85 ? 4 : pct >= 70 ? 3 : pct >= 55 ? 2 : 1;
    sessoes.push({
      id: `qm-tab-${Date.now()}-${idx}`,
      data: agoraIso,
      tema: nome,
      minutos: Math.max(5, q * 2),
      questoes: q,
      acertos: acertosVal,
      fsrs,
      erro: "",
      tipoEstudo: "Bateria QBank",
      origem: "questmed"
    });
  });

  if (!sessoes.length) {
    throw new Error("Formato não reconhecido. Cole o JSON do Nanobrowser ou linhas com Nome, Questões e Acertos.");
  }
  const totQ = sessoes.reduce((s, x) => s + x.questoes, 0);
  const totAc = sessoes.reduce((s, x) => s + x.acertos, 0);
  return {
    sessoes,
    simulados: [],
    metaConfig: {
      desempenhoAtualPontos: totQ > 0 ? Number(((totAc / totQ) * 100).toFixed(1)) : null
    }
  };
}

function mesclarDadosQuestmedLocal(payload) {
  const isQm = s => s.origem === "questmed" || String(s.id || "").startsWith("qm-");
  const sessoesManuais = estado.sessoes.filter(s => !isQm(s));
  const novasSessoes = (Array.isArray(payload.sessoes) ? payload.sessoes : []).map(s => ({
    ...s,
    origem: s.origem || (String(s.id || "").startsWith("qm-") ? "questmed" : undefined)
  }));

  const simMap = new Map();
  estado.simulados.forEach(sim => simMap.set(sim.id || `${normalizarTexto(sim.titulo)}|${(sim.data || "").slice(0, 10)}`, sim));
  (Array.isArray(payload.simulados) ? payload.simulados : []).forEach(sim => {
    simMap.set(sim.id || `${normalizarTexto(sim.titulo)}|${(sim.data || "").slice(0, 10)}`, sim);
  });

  let temasCasados = 0;
  if (Array.isArray(payload.temas)) {
    payload.temas.forEach(tImp => {
      const qImp = Number(tImp.questoes || 0);
      if (qImp <= 0) return;
      const alvo = encontrarTemaEditalCorrespondente(tImp.tema, estado.temas);
      if (alvo) {
        alvo.questoes = qImp;
        alvo.acertos = tImp.acertos != null ? Number(tImp.acertos) : alvo.acertos;
        alvo.status = tImp.status || "Concluído";
        temasCasados += 1;
      }
    });
  }

  novasSessoes.forEach(s => {
    const q = Number(s.questoes || 0);
    const ac = Number(s.acertos || 0);
    if (q <= 0) return;
    const alvo = encontrarTemaEditalCorrespondente(s.tema, estado.temas);
    if (alvo) {
      alvo.questoes = Math.max(Number(alvo.questoes || 0), q);
      alvo.acertos = Math.max(Number(alvo.acertos || 0), ac);
      alvo.status = "Concluído";
      temasCasados += 1;
    }
  });

  estado.sessoes = [...sessoesManuais, ...novasSessoes];
  estado.simulados = Array.from(simMap.values());
  if (payload.metaConfig?.desempenhoAtualPontos != null) {
    estado.metaConfig = {
      ...(estado.metaConfig || clonePadrao().metaConfig),
      desempenhoAtualPontos: Number(payload.metaConfig.desempenhoAtualPontos)
    };
  }
  if (payload.temaVisual === "claro" || payload.temaVisual === "escuro") {
    aplicarTemaVisual(payload.temaVisual);
  }
  return {
    sessoesCount: novasSessoes.length,
    totalQ: novasSessoes.reduce((acc, s) => acc + Number(s.questoes || 0), 0),
    totalAc: novasSessoes.reduce((acc, s) => acc + Number(s.acertos || 0), 0),
    temasCasados
  };
}

document.getElementById("btn-copiar-prompt-questmed")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(PROMPT_NANOBROWSER_QUESTMED);
    mostrarBanner("Prompt do Nanobrowser copiado! Deixe o Questmed em 'Todo o período' e cole lá.", "ok");
  } catch {
    mostrarBanner("Não foi possível copiar automaticamente neste navegador.", "aviso");
  }
});

document.getElementById("btn-mesclar-questmed")?.addEventListener("click", () => {
  const txtEl = document.getElementById("input-questmed-texto");
  try {
    const payload = converterEntradaQuestmedParaEstado(txtEl?.value || "");
    const res = mesclarDadosQuestmedLocal(payload);
    if (txtEl) txtEl.value = "";
    salvarEstado();
    mostrarBanner(
      `Questmed mesclado: ${res.sessoesCount} registro(s), ${res.totalQ} questões (${res.totalAc} acertos)${res.temasCasados > 0 ? ` e ${res.temasCasados} tema(s) atualizados` : ""}.`,
      "ok"
    );
  } catch (err) {
    mostrarBanner(err?.message || "Erro ao interpretar os dados colados.", "erro");
  }
});

const btnLimpar = document.getElementById("btn-limpar-local");
btnLimpar?.addEventListener("click", () => {
  if (!confirmarReset) {
    confirmarReset = true;
    btnLimpar.textContent = "Confirmar Reset? (Clique de novo)";
    setTimeout(() => {
      confirmarReset = false;
      btnLimpar.textContent = "Resetar Estado Local";
    }, 5000);
    return;
  }
  confirmarReset = false;
  btnLimpar.textContent = "Resetar Estado Local";
  localStorage.removeItem(STORAGE_KEY);
  estado = clonePadrao();
  salvarEstado();
  mostrarBanner("Estado local restaurado para o padrão inicial.", "aviso");
});

// Histórico & Linha do Tempo + Modal Registrar Sessão
document.getElementById("hist-busca")?.addEventListener("input", renderizarHistoricoTimeline);
document.getElementById("hist-periodos")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-hist-periodo]");
  if (!btn) return;
  histPeriodo = btn.getAttribute("data-hist-periodo") || "todos";
  renderizarHistoricoTimeline();
});

document.getElementById("hist-lista-timeline")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-hist-excluir]");
  if (!btn) return;
  const id = btn.getAttribute("data-hist-excluir");
  estado.sessoes = estado.sessoes.filter(s => String(s.id) !== String(id));
  salvarEstado();
  mostrarBanner("Sessão removida da linha do tempo.", "ok");
});

const modalSessao = document.getElementById("modal-sessao");

function hojeInputDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function atualizarFeedbackModalSessao() {
  const semQ = Boolean(document.getElementById("ms-sem-qbank")?.checked);
  const qBox = document.getElementById("ms-qbank-box");
  if (qBox) qBox.style.display = semQ ? "none" : "block";

  const temaVal = document.getElementById("ms-tema")?.value || "";
  const temaObj = estado.temas.find(t => normalizarTexto(t.tema) === normalizarTexto(temaVal));
  const sugEl = document.getElementById("ms-q-sugeridas");
  if (sugEl) sugEl.textContent = temaObj ? `(Sugerido: ${temaObj.qtsSugeridas || 15} qts)` : "";

  const q = Number(document.getElementById("ms-questoes")?.value || 0);
  const a = Math.max(0, Math.min(q, Number(document.getElementById("ms-acertos")?.value || 0)));
  const fb = document.getElementById("ms-pct-feedback");
  if (fb) {
    if (q <= 0) {
      fb.textContent = "Informe questões feitas para calcular o percentual.";
      fb.style.color = "var(--muted)";
    } else {
      const pct = Math.round((a / q) * 100);
      if (pct < 60) {
        fb.textContent = `Falha (<60% de acerto) — FSRS agendará revisão de reforço (${pct}%)`;
        fb.style.color = "var(--danger-text)";
      } else if (pct < 80) {
        fb.textContent = `Atenção (60%–79% de acerto) — Bom progresso (${pct}%)`;
        fb.style.color = "var(--warn-text)";
      } else {
        fb.textContent = `Excelente (≥80% de acerto) — Excelente fixação (${pct}%)`;
        fb.style.color = "var(--ok-text)";
      }
    }
  }

  const tipoVal = document.getElementById("ms-tipo")?.value || "";
  const avisoFsrs = document.getElementById("ms-fsrs-aviso");
  if (avisoFsrs) avisoFsrs.style.display = tipoVal === "Revisão Espaçada" ? "block" : "none";
}

function renderizarListaErradasModal() {
  const host = document.getElementById("ms-lista-erradas");
  if (!host) return;
  if (!msErradas.length) {
    host.innerHTML = `<div class="muted" style="font-size: 0.82rem;">Nenhuma questão errada adicionada nesta sessão.</div>`;
    return;
  }
  host.innerHTML = msErradas.map((item, idx) => `
    <div class="errada-card" data-err-idx="${idx}">
      <div class="cabecalho-bloco sem-margem">
        <strong>Questão Errada #${idx + 1}</strong>
        <button type="button" class="btn-sm btn-perigo" data-rem-err="${idx}">Remover</button>
      </div>
      <textarea rows="2" placeholder="Descreva o caso clínico ou a dúvida da questão..." data-err-campo="enunciado">${escapeHtml(item.enunciado)}</textarea>
      <div class="row-2">
        <input type="text" placeholder="Alternativa marcada (Seu erro)" value="${escapeHtml(item.alternativaMarcada)}" data-err-campo="alternativaMarcada" />
        <input type="text" placeholder="Alternativa correta (Gabarito)" value="${escapeHtml(item.alternativaCorreta)}" data-err-campo="alternativaCorreta" />
      </div>
      <div class="row-2">
        <select data-err-campo="motivo">
          <option value="Pegadinha da Banca / Distrator" ${item.motivo === "Pegadinha da Banca / Distrator" ? "selected" : ""}>Pegadinha da Banca / Distrator</option>
          <option value="Falha Teórica / Desconhecimento" ${item.motivo === "Falha Teórica / Desconhecimento" ? "selected" : ""}>Falha Teórica / Desconhecimento</option>
          <option value="Falta de Atenção / Leitura Rápida" ${item.motivo === "Falta de Atenção / Leitura Rápida" ? "selected" : ""}>Falta de Atenção / Leitura Rápida</option>
          <option value="Lacuna de Memória" ${item.motivo === "Lacuna de Memória" ? "selected" : ""}>Lacuna de Memória</option>
          <option value="Tempo Esgotado / Pressa" ${item.motivo === "Tempo Esgotado / Pressa" ? "selected" : ""}>Tempo Esgotado / Pressa</option>
        </select>
        <input type="text" placeholder="Mnemônico / Anotação de fixação" value="${escapeHtml(item.mnemonico)}" data-err-campo="mnemonico" />
      </div>
    </div>
  `).join("");
}

document.getElementById("btn-abrir-modal-sessao")?.addEventListener("click", () => {
  msDificuldade = 2;
  msFsrs = 3;
  msErradas = [];
  const inpData = document.getElementById("ms-data");
  if (inpData) inpData.value = hojeInputDate();
  const inpTema = document.getElementById("ms-tema");
  if (inpTema && !inpTema.value && estado.temas[0]) inpTema.value = estado.temas[0].tema;
  document.querySelectorAll("[data-ms-diff]").forEach(b => b.classList.toggle("selecionada", Number(b.getAttribute("data-ms-diff")) === 2));
  document.querySelectorAll("[data-ms-fsrs]").forEach(b => b.classList.toggle("selecionada", Number(b.getAttribute("data-ms-fsrs")) === 3));
  const diffLabel = document.getElementById("ms-diff-label");
  if (diffLabel) diffLabel.textContent = "2/3 · Média";
  renderizarListaErradasModal();
  atualizarFeedbackModalSessao();
  modalSessao?.showModal();
});

document.getElementById("btn-fechar-modal-sessao")?.addEventListener("click", () => modalSessao?.close());
document.getElementById("btn-cancelar-modal-sessao")?.addEventListener("click", () => modalSessao?.close());
document.getElementById("ms-tema")?.addEventListener("input", atualizarFeedbackModalSessao);
document.getElementById("ms-tipo")?.addEventListener("change", atualizarFeedbackModalSessao);
document.getElementById("ms-sem-qbank")?.addEventListener("change", atualizarFeedbackModalSessao);
document.getElementById("ms-questoes")?.addEventListener("input", atualizarFeedbackModalSessao);
document.getElementById("ms-acertos")?.addEventListener("input", atualizarFeedbackModalSessao);

document.getElementById("ms-diff-group")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-ms-diff]");
  if (!btn) return;
  msDificuldade = Number(btn.getAttribute("data-ms-diff"));
  document.querySelectorAll("[data-ms-diff]").forEach(b => b.classList.toggle("selecionada", Number(b.getAttribute("data-ms-diff")) === msDificuldade));
  const diffLabel = document.getElementById("ms-diff-label");
  if (diffLabel) diffLabel.textContent = msDificuldade === 1 ? "1/3 · Fácil" : msDificuldade === 2 ? "2/3 · Média" : "3/3 · Difícil";
});

document.getElementById("ms-fsrs-group")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-ms-fsrs]");
  if (!btn) return;
  msFsrs = Number(btn.getAttribute("data-ms-fsrs"));
  document.querySelectorAll("[data-ms-fsrs]").forEach(b => b.classList.toggle("selecionada", Number(b.getAttribute("data-ms-fsrs")) === msFsrs));
});

document.getElementById("btn-add-questao-errada")?.addEventListener("click", () => {
  msErradas.push({
    id: gerarId(),
    enunciado: "",
    alternativaMarcada: "",
    alternativaCorreta: "",
    motivo: "Pegadinha da Banca / Distrator",
    mnemonico: ""
  });
  renderizarListaErradasModal();
});

document.getElementById("ms-lista-erradas")?.addEventListener("click", e => {
  const rem = e.target.closest("[data-rem-err]");
  if (!rem) return;
  const idx = Number(rem.getAttribute("data-rem-err"));
  msErradas.splice(idx, 1);
  renderizarListaErradasModal();
});

document.getElementById("ms-lista-erradas")?.addEventListener("input", e => {
  const card = e.target.closest("[data-err-idx]");
  const campo = e.target.getAttribute("data-err-campo");
  if (!card || !campo) return;
  const idx = Number(card.getAttribute("data-err-idx"));
  if (msErradas[idx]) msErradas[idx][campo] = e.target.value;
});

document.getElementById("ms-lista-erradas")?.addEventListener("change", e => {
  const card = e.target.closest("[data-err-idx]");
  const campo = e.target.getAttribute("data-err-campo");
  if (!card || !campo) return;
  const idx = Number(card.getAttribute("data-err-idx"));
  if (msErradas[idx]) msErradas[idx][campo] = e.target.value;
});

document.getElementById("form-modal-sessao")?.addEventListener("submit", e => {
  e.preventDefault();
  const tema = document.getElementById("ms-tema")?.value.trim();
  const tipoEstudo = document.getElementById("ms-tipo")?.value || "Revisão Espaçada";
  const dataVal = document.getElementById("ms-data")?.value || hojeInputDate();
  const horas = Math.max(0, Number(document.getElementById("ms-horas")?.value || 0));
  const mins = Math.max(0, Number(document.getElementById("ms-min")?.value || 0));
  const minutos = horas * 60 + mins;
  const semFiltroQbank = Boolean(document.getElementById("ms-sem-qbank")?.checked);
  const questoes = semFiltroQbank ? 0 : Math.max(0, Number(document.getElementById("ms-questoes")?.value || 0));
  const acertos = semFiltroQbank ? 0 : Math.max(0, Math.min(questoes, Number(document.getElementById("ms-acertos")?.value || 0)));
  const erro = document.getElementById("ms-erro-geral")?.value || "";

  if (!tema || minutos <= 0) {
    mostrarBanner("Informe um tema válido e pelo menos 1 minuto gasto.", "aviso");
    return;
  }

  let dataIso = new Date().toISOString();
  if (dataVal !== hojeInputDate()) {
    dataIso = `${dataVal}T12:00:00.000Z`;
  }

  const questoesErradas = msErradas.filter(q => q.enunciado.trim() || q.alternativaMarcada.trim() || q.alternativaCorreta.trim() || q.mnemonico.trim());

  estado.sessoes.push({
    id: gerarId(),
    data: dataIso,
    tema,
    minutos,
    questoes,
    acertos,
    fsrs: msFsrs,
    erro,
    tipoEstudo,
    dificuldade: msDificuldade,
    semFiltroQbank,
    questoesErradas
  });

  const temaMatch = estado.temas.find(t => normalizarTexto(t.tema) === normalizarTexto(tema));
  if (temaMatch) {
    temaMatch.questoes = Number(temaMatch.questoes || 0) + questoes;
    temaMatch.acertos = Number(temaMatch.acertos || 0) + acertos;
    temaMatch.status = "Concluído";
    temaMatch.proxRev = calcularProximaRevisao(msFsrs);
  }

  rebalancearTemasEmCascata("Sessão detalhada registrada");
  salvarEstado();
  modalSessao?.close();
  mostrarBanner(`Registro "${tema}" salvo na Linha do Tempo.`, "ok");
});

document.getElementById("btn-salvar-meta-pesos")?.addEventListener("click", () => {
  const novosPesos = { ...(estado.pesosBancas || {}) };
  document.querySelectorAll("#pesos-bancas-grid input[data-peso-banca]").forEach(inp => {
    novosPesos[inp.dataset.pesoBanca] = Math.max(0, Number(inp.value || 0));
  });
  const desRaw = document.getElementById("meta-desempenho")?.value;
  estado.pesosBancas = novosPesos;
  estado.metaConfig = {
    bancaAlvoId: document.getElementById("meta-banca-alvo")?.value || "PSU-MG",
    desempenhoAtualPontos: desRaw === "" || desRaw == null ? null : Math.max(0, Math.min(100, Number(desRaw))),
    margemSeguranca: Math.max(0, Number(document.getElementById("meta-margem")?.value || 4)),
    semanasRestantes: Math.max(1, Number(document.getElementById("meta-semanas")?.value || 1)),
    questoesBaseSemana: Math.max(10, Number(document.getElementById("meta-base-q")?.value || 160))
  };
  salvarEstado();
  mostrarBanner("Meta contra nota de corte e pesos por banca atualizados.", "ok");
});

document.getElementById("tabela-fila-prioridade")?.addEventListener("click", e => {
  const qbankBtn = e.target.closest("[data-tema-qbank]");
  if (qbankBtn) {
    irParaSessaoDoTema(decodeURIComponent(qbankBtn.getAttribute("data-tema-qbank") || ""), true);
  }
});

const THEME_STORAGE_KEY = "medplanner_theme_v1";

function obterTemaVisual() {
  return carregarFonteSegura(() => {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    return val === "escuro" ? "escuro" : "claro";
  }, "claro");
}

function aplicarTemaVisual(tema) {
  const modo = tema === "escuro" ? "escuro" : "claro";
  document.documentElement.setAttribute("data-theme", modo === "escuro" ? "dark" : "light");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, modo);
  } catch {
    // ignora restrição de armazenamento
  }
  const btn = document.getElementById("btn-tema-toggle");
  if (btn) {
    btn.textContent = modo === "escuro" ? "Tema Claro" : "Tema Escuro";
  }
}

document.getElementById("btn-tema-toggle")?.addEventListener("click", () => {
  const atual = obterTemaVisual();
  aplicarTemaVisual(atual === "claro" ? "escuro" : "claro");
});

// Inicialização resiliente para nunca travar em "Carregando base..."
function obterRotuloAmbiente() {
  try {
    const proto = window.location.protocol;
    const host = (window.location.hostname || "").toLowerCase();
    if (proto === "file:") return "PC Local (Offline)";
    if (host.endsWith("github.io")) return "GitHub Pages";
    if (host === "localhost" || host === "127.0.0.1") return "Servidor Local";
    return "Web Local";
  } catch {
    return "Offline Local";
  }
}

function inicializarAplicacao() {
  try {
    const tagAmbiente = document.getElementById("tag-ambiente");
    if (tagAmbiente) tagAmbiente.textContent = obterRotuloAmbiente();

    aplicarTemaVisual(obterTemaVisual());
    if (!Array.isArray(estado.temas)) {
      estado.temas = clonePadrao().temas;
    }
    const inpKey = document.getElementById("input-gemini-key");
    if (inpKey) inpKey.value = obterChaveGemini();
    const selModelo = document.getElementById("select-gemini-modelo");
    if (selModelo) selModelo.value = obterModeloGemini();
    const selModeloModal = document.getElementById("select-gemini-modelo-modal");
    if (selModeloModal) selModeloModal.value = obterModeloGemini();

    renderPomodoro();
    renderizarTudo();
    const outMentor = document.getElementById("saida-mentor-ia");
    if (outMentor && !outMentor.textContent) {
      outMentor.textContent = gerarRespostaMentorIA("Prescrição dos 7 Dias", "");
    }
  } catch (err) {
    mostrarBanner("Base inicializada em modo de recuperação segura.", "aviso");
  } finally {
    const statusBaseEl = document.getElementById("status-base");
    if (statusBaseEl && statusBaseEl.textContent.includes("Carregando")) {
      const concl = Array.isArray(estado.temas) ? estado.temas.filter(isTemaConcluido).length : 0;
      const tot = Array.isArray(estado.temas) ? estado.temas.length : 0;
      statusBaseEl.textContent = `${tot} temas (${concl} concluídos) • ${estado.sessoes.length} sessões`;
    }
  }
}

function inicializarPWA() {
  if (typeof window === "undefined") return;

  if (window.location.protocol !== "file:" && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // segue normalmente se o service worker não estiver disponível
      });
    });
  }

  let deferredInstallPrompt = null;
  const btnInstalar = document.getElementById("btn-instalar-pwa");
  const modalGuia = document.getElementById("modal-pwa-guia");
  const btnFecharGuia = document.getElementById("btn-fechar-pwa-guia");
  const offlineBadge = document.getElementById("pwa-offline-badge");

  const isStandalone =
    window.matchMedia?.("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  const ua = (window.navigator.userAgent || "").toLowerCase();
  const isIOS = /iphone|ipad|ipod/.test(ua);
  const isMobile = isIOS || /android/.test(ua);

  function atualizarBotaoInstalar() {
    if (!btnInstalar) return;
    if (isStandalone) {
      btnInstalar.hidden = true;
      return;
    }
    btnInstalar.hidden = window.location.protocol === "file:";
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    atualizarBotaoInstalar();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (btnInstalar) btnInstalar.hidden = true;
    mostrarBanner("MedPlanner instalado como aplicativo no dispositivo!", "ok");
  });

  btnInstalar?.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      const escolha = await deferredInstallPrompt.userChoice;
      if (escolha?.outcome === "accepted") {
        deferredInstallPrompt = null;
        if (btnInstalar) btnInstalar.hidden = true;
      }
      return;
    }
    modalGuia?.showModal();
  });

  btnFecharGuia?.addEventListener("click", () => modalGuia?.close());

  function atualizarStatusRede() {
    if (!offlineBadge) return;
    offlineBadge.hidden = navigator.onLine !== false;
  }

  window.addEventListener("online", atualizarStatusRede);
  window.addEventListener("offline", atualizarStatusRede);
  atualizarStatusRede();
  atualizarBotaoInstalar();
}

inicializarAplicacao();
inicializarPWA();

