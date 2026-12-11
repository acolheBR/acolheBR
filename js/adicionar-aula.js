// Recebe uma aula escrita em conteudo/novas-aulas.js e a coloca na trilha certa.
// Não é preciso editar este arquivo para criar aulas.

// Nome do bloco no conteúdo → nome da atividade no site.
var TIPOS = { chave: 'chave', ditado: 'ditado', linha: 'linha', gramatica: 'gram', simulacao: 'sim', caca: 'caca',
  flashcards: 'flashcards', escuta: 'escuta', video: 'video',
  leitura: 'leitura', mundo: 'mundo', explica: 'explica', ponta: 'ponta', portfolio: 'portfolio', chegada: 'chegada' };

// Itens novos (js/itens.js) podem aparecer mais de uma vez na mesma aula:
// basta acrescentar um número ao nome do bloco (escuta2, escuta3...).
var ITENS_NOVOS = ['flashcards', 'escuta', 'video', 'leitura', 'mundo', 'explica', 'ponta', 'portfolio', 'chegada'];
// Nome do bloco → nome da atividade, aceitando o número no fim dos itens novos.
function tipoDoBloco(k) {
  if (TIPOS[k]) return TIPOS[k];
  var base = k.replace(/\d+$/, '');
  return base !== k && ITENS_NOVOS.indexOf(base) > -1 ? k : null;
}

// Preenche a Sequência Didática de uma trilha (aparece só no Modo Professor).
function definirSequencia(trilhaId, seq) {
  var tr = TR.find(function (x) { return x.id === trilhaId; });
  if (!tr) throw new Error('Trilha não encontrada: ' + trilhaId);
  tr.sequencia = seq;
}

function adicionarAula(trilhaId, a) {
  var tr = TR.find(function (x) { return x.id === trilhaId; });
  if (!tr) throw new Error('Trilha não encontrada: ' + trilhaId);
  if (MODS.some(function (m) { return m.id === a.id; })) throw new Error('Já existe uma aula com o id: ' + a.id);

  var palavras = a.palavras || [], dialogo = a.dialogo || [], quiz = a.quiz || [];
  MODS.push({
    id: a.id, t: a.titulo, s: tr.d, goal: a.meta,
    w: palavras.map(function (p) { return p.slice(0, 4); }),
    d: dialogo.map(function (f) { return f.slice(0, 2); }),
    q: quiz.map(function (q) { return q.slice(0, 3); })
  });
  palavras.forEach(function (p) { if (p[4]) AR[p[0]] = p[4]; });
  DT[a.id] = dialogo.map(function (f) { return f.slice(2, 6); });
  QT[a.id] = quiz.map(function (q) { return q[3]; });
  // Tema de cada pergunta do quiz (5º elemento, opcional): agrupa os acertos no relatório.
  window.QTEMA = window.QTEMA || {};
  QTEMA[a.id] = quiz.map(function (q) { return q[4] || ''; });

  // Só mostra as atividades preenchidas, na ordem em que foram escritas.
  // Normalmente Palavras-chave e Diálogos vêm no início e o quiz no fim.
  // Com ordemLivre: true, todos seguem a ordem em que foram escritos.
  var livre = !!a.ordemLivre, ativ = [];
  if (!livre && palavras.length) ativ.push('palavras');
  if (!livre && dialogo.length) ativ.push('dialogo');
  ATIV[a.id] = {};
  if (a.plano) ATIV[a.id].plano = a.plano;
  if (a.associacao) ATIV[a.id].associacao = a.associacao;
  if (a.professor) ATIV[a.id].professor = a.professor;
  if (a.metaTrad) ATIV[a.id].metaTrad = a.metaTrad;
  if (a.dialogoSituacao) ATIV[a.id].dialogoSituacao = a.dialogoSituacao;   // situação dos Diálogos, com tradução   // tradução da meta (inglês, espanhol, francês, árabe)
  Object.keys(a).forEach(function (k) {
    if (livre && ((k === 'palavras' && palavras.length) || (k === 'dialogo' && dialogo.length) || (k === 'quiz' && quiz.length))) { ativ.push(k); return; }
    var t = tipoDoBloco(k);
    if (t) { ATIV[a.id][k] = a[k]; ativ.push(t); }
  });
  if (!livre && quiz.length) ativ.push('quiz');

  // A aula ocupa o primeiro lugar "em desenvolvimento" da trilha.
  // Com posicao: 'inicio', entra antes de todas as aulas (por exemplo, a Aula 0).
  // numero: 0 faz a numeração da trilha começar em 0.
  var aula = { id: a.id, t: a.titulo, ativ: ativ };
  if (a.numero === 0) aula.num = 0;
  var vaga = tr.aulas.findIndex(function (l) { return l.dev; });
  if (a.posicao === 'inicio') tr.aulas.unshift(aula);
  else if (vaga > -1) tr.aulas[vaga] = aula; else tr.aulas.push(aula);
  delete tr.dev;
}
