// Mais itens das aulas: Leitura, Mundo Real, Explica pra mim, Na ponta da língua,
// Gerador de Portfólio e Ponto de chegada.
// Usa as funções de js/itens.js. Carrega depois dele e antes de js/app.js.
// Não é preciso editar este arquivo para criar aulas: os modelos ficam em
// conteudo/novas-aulas.js.

function itCaixa(a, miolo) { return '<div id="it-' + a + '">' + miolo(a) + '</div>'; }
function itAvisoInternet(txt) { return '<div class="aviso itnet">' + icone('idioma') + (txt || 'Este item precisa de internet.') + '</div>'; }
// Abre outro item da aula e leva a tela até ele.
function itIrPara(a) {
  S.open[a] = true; render();
  var s = document.getElementById('sec-' + a);
  if (s) { s.scrollIntoView({ behavior: 'smooth' }); var b = s.querySelector('.ac-main'); if (b) b.focus({ preventScroll: true }); }
}
function itNomeItem(a) {
  var A = ACT[actTipo(a)], c = itDados(a);
  if (!A) return a;
  return A.t;
}
// O item existe nesta aula? (por exemplo 'dialogo', 'escuta2')
function itNaAula(a) { var f = findLes(S.mod); return !!(a && f && f.les.ativ.indexOf(a) > -1); }
function itCopiar(a, txt, ok) {
  crClip(txt, '#itst-' + a, ok, 'Não foi possível copiar automaticamente. Abra "Ver o prompt" e copie o texto à mão.');
}

// Texto com **negrito** e *itálico*.
function itFmt(s) { return itEsc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'); }
// Para o áudio: sem **negrito**, *itálico* e sem a marca de corte [...] dos textos autênticos.
function itPlano(s) { return String(s || '').replace(/\*\*?/g, '').replace(/\s*\[\.\.\.\]\s*/g, ' ').replace(/\s*✓/g, '').trim(); }
// Tradução abaixo de cada parte: segue o nível, o idioma de apoio e o "Borrar tradução".
function itTrl(arr, tag) {
  if (!arr) return '';
  var lv = S.level; if (!(lv === 'ini' || lv === 'int')) return '';
  var x = arr[{ en: 0, es: 1, fr: 2, ar: 3 }[S.lang]]; if (!x) return '';
  tag = tag || 'p';
  // A tradução fica sempre numa linha própria, abaixo do português.
  return '<' + tag + ' class="gl tr' + (S.hide ? ' hid' : '') + '"' + itAttrLang() + (tag === 'span' ? ' style="display:block"' : '') + '>' + itFmt(x) + '</' + tag + '>';
}

// ══════════════════════════════════════════════════════════════
// LEITURA
// Texto em português, com áudio por parte. A tradução é opcional.
// Concluída quando o estudante toca em "Li e entendi", no fim do texto.
// ══════════════════════════════════════════════════════════════
function itLeiBlocos(D) {
  if (D.blocos) return D.blocos;
  return (D.paragrafos || []).map(function (p) { return { texto: p }; });
}
function itLeiFala(t, rot) {
  return '<button class="say" data-itsay="' + itEsc(itPlano(t)) + '" aria-label="' + rot + '">' + icone('som', 1) + '</button>';
}
function itLeiMiolo(a) {
  var D = itDados(a), B = itLeiBlocos(D), n = 0;
  var h = D.icone ? '<div class="itlei-ic">' + itIcone(D.icone, 'itv itv-g') + '</div>' : '';
  // Orientação antes de ler (opcional), com tradução.
  if (D.orientacao) h += '<div class="goal"><b>Antes de ler:</b> ' + itFmt(D.orientacao) + itTrl(D.orientacaoTrad) + '</div>';
  // Quadro (opcional) antes do texto, com cara de papel: por exemplo, uma receita fictícia.
  // quadro: { titulo: 'Receita', linhas: ['**UBS Centro**', 'Paciente: ...', '', ...], nota: '...' }
  // Uma linha vazia ('') faz um espaço. Fica em português, de propósito (é o documento que o estudante aprende a ler).
  if (D.quadro) {
    h += '<figure class="itpapel"' + (D.quadro.titulo ? ' aria-label="' + itEsc(D.quadro.titulo) + '"' : '') + '><div class="itpapel-f">' +
      D.quadro.linhas.map(function (l) { return l === '' ? '<div class="itpapel-esp"></div>' : '<p>' + itFmt(l) + '</p>'; }).join('') + '</div>' +
      (D.quadro.nota ? '<figcaption class="gl">' + itFmt(D.quadro.nota) + '</figcaption>' : '') + '</figure>';
  }
  h += '<p class="gl">Toque em ' + icone('som', 1) + ' para ouvir cada parte do texto.</p><div class="itlei">';
  B.forEach(function (b) {
    // { corte: true }: marca [...] de um trecho cortado do texto autêntico (sem áudio).
    if (b.corte) h += '<p class="itlei-corte"><span aria-hidden="true">[...]</span><span class="sr">Trecho cortado</span></p>';
    // Passo com ícone grande e número: { passo: 1, icone: 'caminhos', titulo: '...', texto: '...', trad: [...] }.
    // Destaque (fundo suave): { destaque: true, icone: 'robo', texto: '...', trad: [...] }.
    // O ícone vem dos ícones do site (IC, em js/app.js) ou dos de vocabulário (ICV).
    else if (b.passo != null || b.destaque) {
      n++;
      var fala = (b.titulo ? b.titulo + ' ' : '') + b.texto;
      // 'baixarconteudo' = o mesmo desenho do botão "Baixar conteúdo" (js/offline.js).
      var ic = b.icone === 'baixarconteudo' ? (window.OFF_IC_BAIXAR || '') : (window.IC && IC[b.icone]) || (window.ICV && ICV[b.icone]) || '';
      h += '<div class="itlei-passo' + (b.destaque ? ' destaque' : '') + '"><div class="itlei-pic" aria-hidden="true">' + (b.passo != null ? '<span class="itlei-pn">' + b.passo + '</span>' : '') + '<svg viewBox="0 0 24 24">' + ic + '</svg></div>' +
        '<div class="itlei-ptx">' + (b.passo != null ? '<span class="sr">Passo ' + b.passo + ': </span>' : '') + (b.titulo ? '<b>' + itFmt(b.titulo) + '</b>' : '') + '<p>' + itFmt(b.texto) + '</p>' + itTrl(b.trad) + '</div>' + itLeiFala(fala, 'Ouvir a parte ' + n) + '</div>';
    }
    else if (b.titulo) h += '<h4 class="itlei-t">' + itFmt(b.titulo) + '</h4>' + itTrl(b.trad);
    else if (b.lista) {
      h += '<ul class="itlei-l">' + b.lista.map(function (x) {
        n++; return '<li><div class="itlei-p">' + itLeiFala(x.texto, 'Ouvir a parte ' + n) + '<div><p>' + itFmt(x.texto) + '</p>' + itTrl(x.trad) + '</div></div></li>';
      }).join('') + '</ul>';
    } else if (b.texto) {
      n++; h += '<div class="itlei-p">' + itLeiFala(b.texto, 'Ouvir a parte ' + n) + '<div><p>' + itFmt(b.texto) + '</p>' + itTrl(b.trad) + '</div></div>';
    }
  });
  h += '</div>';
  // Crédito da fonte (opcional), abaixo do texto. Fica em português.
  if (D.credito) h += '<p class="itlei-cred"><b>Fonte:</b> ' + itFmt(D.credito) + '</p>';
  var feito = !prof() && isDone(S.mod, a);
  if (!prof()) h += '<p><button class="go" data-itlei-ok="' + a + '" aria-pressed="' + feito + '">' + icone('check') + (feito ? 'Li e entendi ✓' : 'Li e entendi') + '</button></p>';
  return h;
}

// ══════════════════════════════════════════════════════════════
// MUNDO REAL
// Links de sites, vídeos e portais oficiais, com roteiro curto.
// Os links abrem fora do Acolhe, em nova aba.
// ══════════════════════════════════════════════════════════════
function itDominio(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
function itMunMiolo(a) {
  var D = itDados(a), L = D.links || [];
  var h = itAvisoInternet('Este item precisa de internet. Os links abrem fora do Acolhe, em uma nova aba.');
  // Aviso próprio da aula (opcional), sempre visível, com tradução.
  if (D.aviso) h += '<div class="itpriv" role="note"><b>' + itIcone('policia', 'ico') + itFmt(D.aviso[0]) + '</b>' + itTrl(D.aviso.slice(1, 5)) + '</div>';
  if (D.orientacao) h += '<div class="goal"><b>Objetivo:</b> ' + itFmt(D.orientacao) + itTrl(D.orientacaoTrad) + '</div>';
  L.forEach(function (l, i) {
    var dom = itDominio(l.endereco);
    // Cada passo do roteiro pode ser um texto ou [português, inglês, espanhol, francês, árabe].
    var passo = function (r) { return typeof r === 'string' ? itFmt(r) : itFmt(r[0]) + itTrl(r.slice(1, 5)); };
    h += '<div class="itmun"><h4>' + itIcone(l.tipo === 'video' ? 'celular' : 'endereco', 'ico') + itEsc(l.nome) + '</h4>' +
      (dom ? '<p class="gl itdom">Endereço: <b>' + itEsc(dom) + '</b></p>' : '') +
      // Instrução opcional antes das tarefas: texto ou [português, inglês, espanhol, francês, árabe].
      (l.instrucao ? '<p>' + passo(l.instrucao) + '</p>' : '') +
      (l.roteiro && l.roteiro.length ? '<ol>' + l.roteiro.map(function (r) { return '<li>' + passo(r) + '</li>'; }).join('') + '</ol>' : '') +
      (dom ? '<a class="go itlink" href="' + itEsc(l.endereco) + '" target="_blank" rel="noopener noreferrer">Abrir em nova aba<span class="sr"> (abre fora do Acolhe)</span></a>' : '<p class="fb no">Endereço inválido.</p>') + '</div>';
  });
  if (D.depois) h += '<div class="goal"><b>Depois de navegar:</b> ' + itEsc(D.depois) + '</div>';
  return h;
}

// ══════════════════════════════════════════════════════════════
// EXPLICA PRA MIM
// O estudante cola um texto do dia a dia (ou vai enviar uma foto) e o
// Acolhe monta um prompt para uma IA explicar em português simples.
// O aviso sobre dados pessoais aparece antes de copiar.
// ══════════════════════════════════════════════════════════════
function itExpEstado(a) {
  return itEstado(a, function () { return { modo: 'texto', txt: '', lingua: true, lnome: ((window.LNP && LNP[S.lang]) || '').toLowerCase(), apagou: false }; });
}
function itExpPrompt(a) {
  var D = itDados(a), E = itExpEstado(a);
  // Prompt próprio da aula: {texto} é o texto-modelo; {lingua} recebe promptLingua
  // quando o estudante escolhe a explicação também na língua dele; {idioma} é essa língua.
  if (D.prompt) {
    var lng = E.lnome.trim(), extra = E.lingua && lng ? (D.promptLingua || '').replace(/\{idioma\}/g, lng) : '';
    return D.prompt.replace(/\{lingua\}/g, extra).replace(/\{idioma\}/g, lng).replace(/\{texto\}/g, D.textoModelo || E.txt.trim() || '[COLE O TEXTO AQUI]');
  }
  var tipo = D.tipoTexto || 'um texto do dia a dia (como um boleto, uma receita médica ou um formulário)';
  var L = [];
  L.push('Sou aprendiz de português e moro no Brasil. Preciso entender ' + tipo + '.');
  L.push(E.modo === 'foto' ? 'Vou enviar uma foto do texto junto com esta mensagem.' : 'Este é o texto:\n"""\n' + (E.txt.trim() || '[COLE O TEXTO AQUI]') + '\n"""');
  L.push('', 'Por favor:');
  L.push('1. Explique em português simples, com frases curtas, o que este texto diz.');
  L.push('2. Diga o que eu preciso fazer, se houver algo: prazos, valores, documentos, lugares e horários.');
  L.push('3. Faça um pequeno glossário com as palavras difíceis do texto, cada uma com um significado simples.');
  if (E.lingua && E.lnome.trim()) L.push('4. Depois, repita a explicação em ' + E.lnome.trim() + ', que é a minha língua.');
  L.push('', 'Cuidados:');
  L.push('- Se aparecer algum dado pessoal (nome, CPF, RNM, passaporte, endereço, telefone, número de conta), não repita esse dado na resposta.');
  L.push('- Se o texto não estiver claro ou faltar uma parte, diga o que não deu para entender. Não invente informações.');
  L.push('- Regras e prazos podem mudar. Lembre-me de confirmar as informações importantes com o órgão, a empresa ou o serviço de saúde.');
  if (D.pedido) L.push('', D.pedido);
  return L.join('\n');
}
// Com texto-modelo (sem dados pessoais): o estudante só lê o texto, segue o passo a passo
// e copia o prompt. O lembrete sobre dados pessoais fica antes do botão.
function itExpModelo(a) {
  var D = itDados(a), E = itExpEstado(a), ok = !prof() && isDone(S.mod, a);
  var h = itAvisoInternet('A IA precisa de internet. O Acolhe só monta o texto para você copiar.');
  if (D.orientacao) h += '<p>' + itFmt(D.orientacao) + '</p>' + itTrl(D.orientacaoTrad);
  h += '<div class="itmodelo" aria-label="Texto-modelo">' + itEsc(D.textoModelo).replace(/\n/g, '<br>') + '</div>';
  // Observação sempre visível abaixo do texto-modelo: [português, inglês, espanhol, francês, árabe].
  if (D.observacao) h += '<div class="goal" role="note">' + itFmt(D.observacao[0]) + itTrl(D.observacao.slice(1, 5)) + '</div>';
  if (D.passos && D.passos.length) {
    h += '<ol class="itpassos">' + D.passos.map(function (p, i) {
      var extra = '';
      if (i === 1) extra = '<div class="itpasso-x"><label class="itck"><input type="checkbox" data-itexp-lingua="' + a + '"' + (E.lingua ? ' checked' : '') + '> Quero a explicação também em:</label>' +
        '<input type="text" class="itlng" data-itexp-lnome="' + a + '" value="' + itEsc(E.lnome) + '" maxlength="40" aria-label="Minha língua" autocomplete="off"></div>';
      return '<li><p>' + itFmt(p[0]) + '</p>' + itTrl(p.slice(1, 5)) + extra + '</li>';
    }).join('') + '</ol>';
  }
  if (D.lembrete) h += '<div class="itpriv" role="note"><b>' + itIcone('policia', 'ico') + itFmt(D.lembrete[0]) + '</b>' + itTrl(D.lembrete.slice(1, 5)) + '</div>';
  h += '<button class="go" data-itexp-copiar="' + a + '">' + icone('robo') + 'Copiar prompt</button>';
  h += '<div id="itst-' + a + '" class="fb' + (ok ? ' ok' : '') + '" role="status" aria-live="polite">' + (ok ? 'Muito bem! Você usou a IA para entender um texto.' : '') + '</div>';
  if (D.confirmarUso && !prof() && (E.copiou || ok)) h += '<p><button class="go" data-itexp-usei="' + a + '" aria-pressed="' + ok + '">' + icone('check') + (ok ? 'Já usei a IA ✓' : 'Já usei a IA') + '</button></p>';
  h += '<details><summary>Ver o prompt</summary><textarea class="ta" readonly rows="10" id="itexpv-' + a + '" aria-label="Texto do prompt">' + itEsc(itExpPrompt(a)) + '</textarea></details>';
  if (D.convite) h += '<div class="goal">' + itFmt(D.convite) + '</div>';
  return h;
}
function itExpMiolo(a) {
  var D = itDados(a), E = itExpEstado(a);
  if (D.textoModelo) return itExpModelo(a);
  var h = itAvisoInternet('A IA precisa de internet. O Acolhe só monta o texto para você copiar.');
  if (D.orientacao) h += '<p>' + itEsc(D.orientacao) + '</p>';
  h += '<fieldset class="f ro"><legend class="fl">1. Como você vai mostrar o texto?</legend>' +
    '<label><input type="radio" name="itexm-' + a + '" data-itexp-modo="' + a + '" value="texto"' + (E.modo === 'texto' ? ' checked' : '') + '>Vou colar ou digitar o texto aqui</label>' +
    '<label><input type="radio" name="itexm-' + a + '" data-itexp-modo="' + a + '" value="foto"' + (E.modo === 'foto' ? ' checked' : '') + '>Vou enviar uma foto direto para a IA</label></fieldset>';
  if (E.modo === 'texto') h += '<div class="f"><label class="fl" for="itext-' + a + '">2. Cole o texto</label><textarea class="ta" id="itext-' + a + '" data-itexp-txt="' + a + '" rows="6" maxlength="6000">' + itEsc(E.txt) + '</textarea></div>';
  else h += '<div class="goal"><b>2. Prepare a foto:</b> tire a foto com boa luz e corte ou cubra os seus dados pessoais antes de enviar.</div>';
  h += '<div class="f"><label class="itck"><input type="checkbox" data-itexp-lingua="' + a + '"' + (E.lingua ? ' checked' : '') + '> 3. Explicar também na minha língua:</label>' +
    '<input type="text" class="itlng" data-itexp-lnome="' + a + '" value="' + itEsc(E.lnome) + '" maxlength="40" aria-label="Minha língua" autocomplete="off"></div>';
  h += '<div class="itpriv" role="note"><b>' + itIcone('policia', 'ico') + 'Antes de copiar: proteja seus dados.</b><p>Apague ou troque ' + (E.modo === 'foto' ? 'na foto' : 'no texto') + ': CPF, RNM, passaporte, endereço, telefone e número de conta. A IA não precisa deles para explicar o texto.</p>' +
    '<label class="itck"><input type="checkbox" data-itexp-ok="' + a + '"' + (E.apagou ? ' checked' : '') + '> Já apaguei ou troquei meus dados pessoais.</label></div>';
  h += '<button class="go" data-itexp-copiar="' + a + '"' + (E.apagou ? '' : ' disabled aria-disabled="true"') + '>' + icone('robo') + 'Copiar prompt</button>';
  h += '<div id="itst-' + a + '" class="fb" role="status" aria-live="polite">' + (E.apagou ? '' : 'Marque que apagou seus dados para liberar o botão.') + '</div>';
  h += '<p class="gl">Depois de copiar, abra uma IA com versão gratuita (ChatGPT, Claude ou Gemini), cole o texto' + (E.modo === 'foto' ? ' e anexe a foto' : '') + '.</p>';
  h += '<details><summary>Ver o prompt</summary><textarea class="ta" readonly rows="10" id="itexpv-' + a + '" aria-label="Texto do prompt">' + itEsc(itExpPrompt(a)) + '</textarea></details>';
  return h;
}

// ══════════════════════════════════════════════════════════════
// NA PONTA DA LÍNGUA
// Múltipla escolha ou verdadeiro ou falso, com correção na hora.
// Pode ser ligado a outro item da aula ("sobre").
// ══════════════════════════════════════════════════════════════
function itPonQuestoes(a) {
  return (itDados(a).questoes || []).map(function (q) {
    if (q.vf != null) return { p: q.pergunta, tr: q.trad, o: ['Verdadeiro', 'Falso'], c: q.vf ? 0 : 1, ex: q.explicacao, exTr: q.explicacaoTrad, vf: 1, tema: q.tema, sobre: q.sobre };
    return { p: q.pergunta, tr: q.trad, o: q.opcoes || [], c: q.certa || 0, ex: q.explicacao, exTr: q.explicacaoTrad, tema: q.tema, sobre: q.sobre };
  });
}
// Ficha fixa { titulo, linhas: [[campo, valor], ...], nota }. Usada no Na ponta da língua,
// na Linha do Tempo e no Gerador de Portfólio (modo currículo).
function itFichaHtml(F) {
  return '<div class="itficha"><table><caption>' + itFmt(F.titulo || 'Ficha') + '</caption><tbody>' +
    F.linhas.map(function (l) { return '<tr><th scope="row">' + itFmt(l[0]) + '</th><td>' + itFmt(l[1]) + '</td></tr>'; }).join('') + '</tbody></table>' +
    (F.nota ? '<p class="gl">' + itFmt(F.nota) + '</p>' : '') + '</div>';
}
function itPonMiolo(a) {
  var D = itDados(a), Q = itPonQuestoes(a), E = itEstado(a, function () { return { i: 0, r: null, ac: 0, fim: false }; });
  var h = '';
  if (itNaAula(D.sobre)) h += '<p class="itsobre">Sobre: <b>' + itEsc(itNomeItem(D.sobre)) + '</b> <button class="chip" data-itir="' + itEsc(D.sobre) + '">Rever</button></p>';
  // Ficha fixa (opcional), sempre visível acima das perguntas: { titulo, linhas: [[campo, valor], ...] }.
  if (D.ficha) h += itFichaHtml(D.ficha);
  if (!Q.length) return h + '<p class="gl">Este item ainda não tem questões.</p>';
  if (E.fim) {
    var bom = E.ac === Q.length;
    return h + '<div class="q"><div class="score">' + E.ac + '/' + Q.length + '</div><p>' + (bom ? 'Muito bem! Você acertou todas.' : 'Bom trabalho! Reveja o que errou e tente de novo.') + '</p><button class="go" data-itpon-de-novo="' + a + '">Tentar de novo</button></div>';
  }
  var q = Q[E.i];
  // "sobre" de cada pergunta: um item da aula (com botão Rever) ou um texto, como "Formal e informal".
  if (q.sobre) h += '<p class="itsobre">Sobre: <b>' + itEsc(itNaAula(q.sobre) ? itNomeItem(q.sobre) : q.sobre) + '</b>' + (itNaAula(q.sobre) ? ' <button class="chip" data-itir="' + itEsc(q.sobre) + '">Rever</button>' : '') + '</p>';
  h += '<div class="q"><small>' + (q.vf ? 'Verdadeiro ou falso? · ' : '') + 'Questão ' + (E.i + 1) + ' de ' + Q.length + '</small><h3>' + itFmt(q.p) + '</h3>' + (typeof trh === 'function' ? trh(q.tr, 'all') : '');
  h += '<div class="' + (q.vf ? 'itvf' : '') + '">';
  q.o.forEach(function (o, i) {
    var c = '';
    if (E.r != null) { if (i === q.c) c = ' ok'; else if (i === E.r) c = ' no'; }
    h += '<button class="opt' + c + '" data-itpon="' + a + '" data-itpon-o="' + i + '"' + (E.r != null ? ' disabled' : '') + '>' + (q.vf ? itIcone(i === 0 ? 'sim' : 'nao', 'ico') : '') + itEsc(o) + '</button>';
  });
  h += '</div>';
  if (E.r != null) {
    var ok = E.r === q.c;
    h += '<div class="fb ' + (ok ? 'ok' : 'no') + '" role="status">' + (ok ? 'Isso mesmo!' : 'Quase. A resposta certa é: ' + itEsc(q.o[q.c])) + (q.ex ? '<br><span class="itex">' + itFmt(q.ex) + '</span>' + itTrl(q.exTr, 'span') : '') + '</div>' +
      '<button class="go" data-itpon-prox="' + a + '">' + (E.i + 1 < Q.length ? 'Próxima' : 'Ver resultado') + '</button>';
  }
  return h + '</div>';
}

// ══════════════════════════════════════════════════════════════
// GERADOR DE PORTFÓLIO
// Junta o que o estudante preenche (e, se quiser, as respostas da
// Linha do Tempo desta aula) em um documento para imprimir ou copiar.
// Os dados ficam só neste aparelho.
// ══════════════════════════════════════════════════════════════
function itPorChave(a) { return S.mod + ':' + a; }
function itPorEstado(a) {
  return itEstado(a, function () { var s = itLer(itPorChave(a)) || {}; return { v: s.v || {}, tl: s.tl || {}, gerado: false }; });
}
function itPorGuardar(a) { var E = itPorEstado(a); itGravar(itPorChave(a), { v: E.v, tl: E.tl }); }
// Blocos da Linha do Tempo desta aula (título do bloco → texto).
function itPorBlocosTL() {
  var b = {};
  (TLQ || []).forEach(function (q, i) {
    if (!b[q.h]) b[q.h] = '';
    var r = S.tl && S.tl.a && S.tl.a[i];
    if (r) b[q.h] += (b[q.h] ? '\n' : '') + (q.ini ? q.ini + ' ' : '') + r;
  });
  return b;
}
function itPorDoc(a) {
  var D = itDados(a), E = itPorEstado(a), C = D.campos || [], linhas = [], html = '<h2>' + itEsc(D.documento || D.titulo || 'Meu documento') + '</h2>';
  linhas.push((D.documento || D.titulo || 'Meu documento').toUpperCase(), '');
  C.forEach(function (c, i) {
    var v = (E.v[i] || '').trim(); if (!v) return;
    html += '<p><b>' + itEsc(c.rotulo) + ':</b> ' + itEsc(v).replace(/\n/g, '<br>') + '</p>';
    linhas.push(c.rotulo + ': ' + v);
  });
  Object.keys(E.tl).forEach(function (k) {
    var v = (E.tl[k] || '').trim(); if (!v) return;
    html += '<h3>' + itEsc(k) + '</h3><p>' + itEsc(v).replace(/\n/g, '<br>') + '</p>';
    linhas.push('', k.toUpperCase(), v);
  });
  return { html: html, txt: linhas.join('\n') };
}
// Cartão fixo (campo "cartao"): o site não pede nem guarda nenhum dado.
// O cartão tem frases prontas e linhas em branco para preencher à mão depois de imprimir.
// Cada frase vem em português, com a tradução embaixo no idioma de apoio.
function itCartaoTr(arr) {
  var x = arr && arr[{ en: 1, es: 2, fr: 3, ar: 4 }[S.lang]];
  return x ? '<span class="ct-tr"' + itAttrLang() + '>' + itFmt(x) + '</span>' : '';
}
function itCartaoDoc(D) {
  var c = D.cartao, h = '<div class="cartao">';
  h += '<p class="ct-tit">' + itFmt(c.titulo[0]) + itCartaoTr(c.titulo) + '</p>';
  if (c.numeros) h += '<p class="ct-num">' + itFmt(c.numeros) + '</p>';
  (c.frases || []).forEach(function (f) { h += '<p class="ct-fr">' + itFmt(f[0]) + itCartaoTr(f) + '</p>'; });
  (c.linhas || []).forEach(function (f) { h += '<p class="ct-ln"><span>' + itFmt(f[0]) + itCartaoTr(f) + '</span><span class="ct-esp"></span></p>'; });
  return h + '</div>';
}
function itPorCartao(a) {
  var D = itDados(a), E = itPorEstado(a);
  var h = D.aviso ? '<div class="goal">' + itFmt(D.aviso[0]) + itTrl(D.aviso.slice(1, 5)) + '</div>' : '';
  h += '<p class="itpor-bt"><button class="go" data-itpor-gerar="' + a + '">' + itIcone('documento', 'ico') + 'Gerar meu cartão</button></p>';
  h += '<div id="itst-' + a + '" class="fb" role="status" aria-live="polite"></div>';
  if (E.gerado) {
    h += '<div class="cartao-pv">' + itCartaoDoc(D) + '</div>' +
      '<p class="itpor-bt"><button class="go" data-itpor-imprimir="' + a + '">' + itIcone('documento', 'ico') + 'Imprimir ou salvar em PDF</button></p>' +
      '<p class="gl">O cartão sai no tamanho A6. Dobre ao meio para levar na carteira. Para salvar em PDF, escolha "Salvar como PDF" na janela de impressão.</p>';
  }
  return h;
}
function itPorMiolo(a) {
  var D = itDados(a), E = itPorEstado(a), C = D.campos || [];
  if (D.cartao) return itPorCartao(a);
  if (D.modo === 'curriculo') return itCvMiolo(a);
  var h = D.orientacao ? '<p>' + itEsc(D.orientacao) + '</p>' : '';
  h += '<div class="goal"><b>Privacidade:</b> o que você escreve fica salvo só neste aparelho. Em aparelho compartilhado, apague no fim.</div>';
  C.forEach(function (c, i) {
    var id = 'itpf-' + a + '-' + i;
    h += '<div class="f"><label class="fl" for="' + id + '">' + itEsc(c.rotulo) + '</label>' + (c.exemplo ? '<small class="gl">' + itEsc(c.exemplo) + '</small>' : '') +
      (c.linhas > 1 ? '<textarea class="ta" id="' + id + '" rows="' + c.linhas + '" data-itpor="' + a + '" data-itpor-i="' + i + '">' + itEsc(E.v[i]) + '</textarea>'
        : '<input type="text" id="' + id + '" data-itpor="' + a + '" data-itpor-i="' + i + '" value="' + itEsc(E.v[i]) + '" autocomplete="off">') + '</div>';
  });
  if (D.linhaDoTempo && (ATIV[S.mod] || {}).linha) {
    var tem = Object.keys(E.tl).length;
    h += '<h4 class="itsub">Da sua Linha do Tempo</h4><p class="gl">Traga as respostas que você escreveu na Linha do Tempo desta aula. Você pode mudar o texto aqui.</p>' +
      '<button class="chip" data-itpor-tl="' + a + '">' + (tem ? 'Trazer de novo da Linha do Tempo' : 'Trazer da Linha do Tempo') + '</button>';
    Object.keys(E.tl).forEach(function (k, j) {
      var id = 'itpt-' + a + '-' + j;
      h += '<div class="f"><label class="fl" for="' + id + '">' + itEsc(k) + '</label><textarea class="ta" id="' + id + '" rows="3" data-itpor="' + a + '" data-itpor-tl-k="' + itEsc(k) + '">' + itEsc(E.tl[k]) + '</textarea></div>';
    });
  }
  h += '<div id="itst-' + a + '" class="fb" role="status" aria-live="polite"></div>';
  h += '<p class="itpor-bt"><button class="go" data-itpor-gerar="' + a + '">' + itIcone('documento', 'ico') + 'Gerar documento</button><button class="chip" data-itpor-apagar="' + a + '">Apagar meus dados</button></p>';
  if (E.gerado) {
    var doc = itPorDoc(a);
    h += '<div class="itdoc" id="itdoc-' + a + '">' + doc.html + '</div>' +
      '<p class="itpor-bt"><button class="go" data-itpor-imprimir="' + a + '">' + itIcone('documento', 'ico') + 'Imprimir ou salvar em PDF</button><button class="chip" data-itpor-copiar="' + a + '">Copiar texto</button></p>' +
      '<p class="gl">Para salvar em PDF, escolha "Salvar como PDF" na janela de impressão.</p>';
  }
  return h;
}
// Modo "curriculo" (Trabalho, Aula 1): dados fixos travados, campos só na memória da página.
// Nada vai para o aparelho nem para o relatório; só o "concluído" fica salvo.
function itCvEstado(a) { return itEstado(a, function () { return { v: {}, gerado: false }; }); }
function itCvDoc(a) {
  var D = itDados(a), E = itCvEstado(a), h = '<div class="itcv"><h2>' + itEsc(D.nome) + '</h2><p class="itcv-ct">' +
    D.fixos.map(function (f) { return itEsc(f[1]); }).join(' · ') + '</p>';
  D.campos.forEach(function (c, i) { var v = (E.v[i] || '').trim(); if (v) h += '<h3>' + itEsc(c.rotulo) + '</h3><p>' + itEsc(v).replace(/\n/g, '<br>') + '</p>'; });
  return h + '</div>';
}
function itCvMiolo(a) {
  var D = itDados(a), E = itCvEstado(a);
  var h = '<p>' + itFmt(D.orientacao) + '</p>' + itTrl(D.orientacaoTrad) +
    '<div class="itpriv" role="note"><b>' + itIcone('policia', 'ico') + itEsc(D.aviso[0]) + '</b>' + itTrl(D.aviso.slice(1, 5)) + '</div>' + itFichaHtml(D.ficha);
  h += '<div class="f"><label class="fl" for="itcv-' + a + '-n">Nome</label><input type="text" id="itcv-' + a + '-n" value="' + itEsc(D.nome) + '" readonly aria-readonly="true"></div>';
  D.fixos.forEach(function (f, j) { h += '<div class="f"><label class="fl" for="itcv-' + a + '-f' + j + '">' + itEsc(f[0]) + '</label><input type="text" id="itcv-' + a + '-f' + j + '" value="' + itEsc(f[1]) + '" readonly aria-readonly="true"></div>'; });
  D.campos.forEach(function (c, i) {
    var id = 'itcv-' + a + '-' + i;
    h += '<div class="f"><label class="fl" for="' + id + '">' + itEsc(c.rotulo) + '</label>' + itTrl(c.dicaTrad) +
      '<textarea class="ta" id="' + id + '" rows="' + (c.linhas || 2) + '" placeholder="' + itEsc(c.dica) + '" data-itcv="' + a + '" data-itcv-i="' + i + '" autocomplete="off">' + itEsc(E.v[i] || '') + '</textarea></div>';
  });
  h += '<p class="itpor-bt"><button class="go" data-itcv-ver="' + a + '">' + itIcone('documento', 'ico') + 'Ver o currículo do Samir</button></p>';
  if (E.gerado) {
    h += '<div class="itdoc">' + itCvDoc(a) + '</div>' +
      '<p class="itpor-bt"><button class="go" data-itcv-imprimir="' + a + '">' + itIcone('documento', 'ico') + 'Imprimir ou salvar em PDF</button>' +
      '<a class="chip" href="' + itEsc(D.modeloWord) + '" download>' + itIcone('baixar', 'ico') + 'Baixar meu modelo em Word</a></p>' +
      '<p class="gl">' + itEsc(D.modeloTexto) + '</p>' + itTrl(D.modeloTextoTrad);
  }
  return h;
}
document.addEventListener('input', function (e) {
  var t = e.target; if (!t.dataset || t.dataset.itcv == null) return;
  itCvEstado(t.dataset.itcv).v[+t.dataset.itcvI] = t.value;
});
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-itcv-ver],[data-itcv-imprimir]'); if (!b) return;
  if (b.dataset.itcvVer) { var a = b.dataset.itcvVer; itCvEstado(a).gerado = true; markDone(a); itPintar(a, '[data-itcv-imprimir]'); }
  else itImprimir(itCvDoc(b.dataset.itcvImprimir), '@page{size:A4;margin:18mm}');
});

// pagina: regra de @page opcional (por exemplo, A6 para o cartão de emergência). solto: sem a moldura de documento.
function itImprimir(html, pagina, solto) {
  var box = document.getElementById('itprint');
  if (!box) { box = document.createElement('div'); box.id = 'itprint'; document.body.appendChild(box); }
  box.innerHTML = solto ? html : '<div class="itdoc">' + html + '</div>';
  var st = null;
  if (pagina) { st = document.createElement('style'); st.textContent = pagina; document.head.appendChild(st); }
  document.body.classList.add('itimprime');
  var fim = function () { document.body.classList.remove('itimprime'); box.innerHTML = ''; if (st) st.remove(); window.removeEventListener('afterprint', fim); };
  window.addEventListener('afterprint', fim);
  window.print();
  setTimeout(function () { if (!window.matchMedia || !matchMedia('print').matches) fim(); }, 1000);
}

// ══════════════════════════════════════════════════════════════
// PONTO DE CHEGADA
// Autoavaliação de 1 a 5 para cada tarefa.
// Nota 1 ou 2: sugestão de revisar. Nota 3: revisão opcional. Nota 4 ou 5: nada.
// Todas 4 ou 5: mensagem para seguir. Concluído quando todas as frases têm nota.
// As respostas ficam salvas só para o estudante, neste aparelho.
// ══════════════════════════════════════════════════════════════
// Escala: português, inglês, espanhol, francês, árabe (árabe: revisar com falante nativo).
var IT_ESCALA = [
  ['Ainda não consigo', "I can't yet", 'Todavía no puedo', "Je n'y arrive pas encore", 'لا أستطيع بعد'],
  ['Consigo com muita ajuda', 'I can with a lot of help', 'Puedo con mucha ayuda', "J'y arrive avec beaucoup d'aide", 'أستطيع بمساعدة كبيرة'],
  ['Consigo com um pouco de ajuda', 'I can with a little help', 'Puedo con un poco de ayuda', "J'y arrive avec un peu d'aide", 'أستطيع بمساعدة قليلة'],
  ['Consigo bem', 'I can do it well', 'Puedo hacerlo bien', "J'y arrive bien", 'أستطيع جيدًا'],
  ['Consigo muito bem', 'I can do it very well', 'Puedo hacerlo muy bien', "J'y arrive très bien", 'أستطيع جيدًا جدًا']
];
var IT_MSG = {
  rever: ['Que tal rever: {item}? Toque aqui.', 'How about reviewing: {item}? Tap here.', '¿Qué tal repasar: {item}? Toca aquí.', 'Et si vous revoyiez : {item} ? Touchez ici.', 'ما رأيك في مراجعة: {item}؟ اضغط هنا.'],
  quase: ['Você está quase lá! Se quiser, reveja: {item}.', "You're almost there! If you want, review: {item}.", '¡Ya casi! Si quieres, repasa: {item}.', 'Vous y êtes presque ! Si vous voulez, revoyez : {item}.', 'أنت على وشك الوصول! إذا أردت، راجع: {item}.'],
  seguir: ['Muito bem! Você já pode seguir para a próxima aula.', 'Well done! You can now go on to the next lesson.', '¡Muy bien! Ya puedes seguir a la próxima clase.', 'Très bien ! Vous pouvez passer à la leçon suivante.', '']
};
function itCheEstado(a) {
  return itEstado(a, function () { return { n: (itLer(S.mod + ':' + a) || {}).n || {} }; });
}
function itCheAlvos(t) {
  var r = t.revisar; if (!r) return [];
  return (typeof r === 'string' ? [r] : r).filter(itNaAula);
}
// Monta a mensagem com o nome dos itens: em português, como botões; na tradução, como texto.
function itCheMsg(m, alvos, botoes) {
  var nomes = alvos.map(function (x) { return itNomeItem(x); });
  var pt = itEsc(m[0]).replace('{item}', alvos.map(function (x, i) { return botoes ? '<button class="chip itchip" data-itir="' + itEsc(x) + '">' + itEsc(nomes[i]) + '</button>' : itEsc(nomes[i]); }).join(' e '));
  var tr = m.slice(1, 5).map(function (x) { return x ? x.replace('{item}', nomes.join(' / ')) : ''; });
  return '<p class="itmsg">' + pt + '</p>' + itTrl(tr);
}
function itCheMiolo(a) {
  var D = itDados(a), T = D.tarefas || [], E = itCheEstado(a);
  var h = '<p>' + itFmt(D.orientacao || 'Para cada frase, escolha de 1 a 5: quanto você consegue fazer isso?') + '</p>' + itTrl(D.orientacaoTrad);
  T.forEach(function (t, i) {
    var n0 = E.n[i];
    h += '<fieldset class="f itche"><legend class="fl">' + itFmt(t.tarefa) + itTrl(t.trad, 'span') + '</legend><div class="itesca">';
    for (var n = 1; n <= 5; n++) {
      h += '<label title="' + IT_ESCALA[n - 1][0] + '"><input type="radio" name="itch-' + a + '-' + i + '" data-itche="' + a + '" data-itche-i="' + i + '" value="' + n + '"' + (n0 === n ? ' checked' : '') + '><span>' + n + '</span><span class="sr"> – ' + IT_ESCALA[n - 1][0] + '</span></label>';
    }
    h += '</div>';
    if (n0) h += '<p class="itesca-v"><b>' + n0 + ' · ' + IT_ESCALA[n0 - 1][0] + '</b></p>' + itTrl(IT_ESCALA[n0 - 1].slice(1, 5));
    else h += '<p class="gl itesca-l"><span>1 · ' + IT_ESCALA[0][0] + '</span><span>5 · ' + IT_ESCALA[4][0] + '</span></p>';
    var alvos = itCheAlvos(t);
    if (n0 && n0 <= 2 && alvos.length) h += '<div class="itacao no">' + itCheMsg(IT_MSG.rever, alvos, true) + '</div>';
    else if (n0 === 3 && alvos.length) h += '<div class="itacao">' + itCheMsg(IT_MSG.quase, alvos, true) + '</div>';
    h += '</fieldset>';
  });
  var resp = T.filter(function (t, i) { return E.n[i]; }).length;
  h += '<div id="itst-' + a + '" role="status" aria-live="polite">';
  if (T.length && resp === T.length) {
    if (T.every(function (t, i) { return E.n[i] >= 4; })) {
      var s = D.seguir || IT_MSG.seguir;
      h += '<div class="goal"><p class="itmsg"><b>' + itFmt(s[0]) + '</b></p>' + itTrl(s.slice(1, 5)) + '</div>';
    } else h += '<p class="gl">Você avaliou todas as frases. Veja as sugestões acima.</p>';
  } else if (T.length) h += '<p class="gl">' + resp + ' de ' + T.length + ' frases avaliadas.</p>';
  h += '</div>';
  // Link curto para o botão "Enviar ao professor", na página da trilha.
  if (!prof()) h += '<p><button class="chip" data-relir>' + icone('fala') + 'Enviar relatório ao professor</button></p>';
  return h;
}

// ══════════════════════════════════════════════════════════════
// DITADO INVERSO: alternativa com IA externa
// Para quando o navegador não grava a voz, ou para praticar mais.
// Copia um prompt com as frases da aula para usar no modo de voz de uma IA.
// ══════════════════════════════════════════════════════════════
function itDitPrompt() {
  var L = [];
  L.push('Quero praticar a pronúncia em português brasileiro. Sou aprendiz de português e moro no Brasil.');
  if (VG.cenario) L.push('Cenário: ' + VG.cenario);
  L.push('', 'Estas são as frases que vou treinar:');
  VP.forEach(function (p, i) { L.push((i + 1) + '. ' + p); });
  L.push('', 'Como vamos fazer:');
  L.push('- Vou falar uma frase por vez, em voz alta.');
  L.push('- Depois de cada frase, escreva exatamente o que você entendeu da minha fala, palavra por palavra.');
  L.push('- Diga se a frase ficou fácil de entender. Se alguma palavra não ficou clara, diga qual e me dê uma dica simples e curta para melhorar. Uma dica de cada vez.');
  L.push('- Peça para eu repetir a frase, se for útil.');
  L.push('', 'Cuidados:');
  L.push('- O objetivo é ser entendido, não falar sem sotaque. Sotaque não é erro.');
  L.push('- Use frases curtas e português simples. Não use termos difíceis de fonética.');
  L.push('- Seja gentil e me encoraje.');
  L.push('', 'Comece dizendo "Pode falar a primeira frase." e espere a minha fala.');
  return L.join('\n');
}
function itDitadoIA() {
  if (!VP.length) return '';
  return '<div class="itditia"><h4>' + icone('robo') + 'Praticar com uma IA</h4>' +
    '<p>Se o navegador não grava a sua voz, ou se você quer praticar mais, treine as frases com uma IA que conversa por voz.</p>' +
    '<ol><li>Copie o prompt abaixo.</li><li>Abra uma IA com versão gratuita que aceite voz (por exemplo, o modo de voz do ChatGPT ou do Gemini).</li><li>Cole o prompt e envie.</li><li>Ative o modo de voz e fale as frases.</li></ol>' +
    itAvisoInternet('A IA precisa de internet. Não fale seus dados pessoais reais durante o treino.') +
    '<button class="go" data-itdit-copiar>' + icone('robo') + 'Copiar o prompt de pronúncia</button>' +
    '<div id="itst-ditado" class="fb" role="status" aria-live="polite"></div>' +
    '<details><summary>Ver o prompt</summary><textarea class="ta" readonly rows="10" aria-label="Texto do prompt">' + itEsc(itDitPrompt()) + '</textarea></details></div>';
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-itdit-copiar]'); if (!b) return;
  itCopiar('ditado', itDitPrompt(), 'Prompt copiado! Cole em uma IA e ative o modo de voz.');
  markDone('ditado');
});

// ── Entram na lista de itens (js/itens.js → js/app.js) ──
ITENS.leitura = { t: 'Leitura', d: 'Leia e ouça o texto.', novo: 1, miolo: itLeiMiolo, r: function (m, a) { return itCaixa(a, itLeiMiolo); } };
ITENS.mundo = { t: 'Mundo Real', d: 'Visite sites reais do Brasil.', novo: 1, manual: 1, miolo: itMunMiolo, r: function (m, a) { return itCaixa(a, itMunMiolo); } };
ITENS.explica = { t: 'Explica pra mim', d: 'Use a IA para entender um texto.', novo: 1, miolo: itExpMiolo, r: function (m, a) { return itCaixa(a, itExpMiolo); } };
ITENS.ponta = { t: 'Na ponta da língua', d: 'Responda e veja se acertou.', novo: 1, miolo: itPonMiolo, r: function (m, a) { return itCaixa(a, itPonMiolo); } };
ITENS.portfolio = { t: 'Gerador de Portfólio', d: 'Monte um documento para usar no dia a dia.', novo: 1, miolo: itPorMiolo, r: function (m, a) { return itCaixa(a, itPorMiolo); } };
ITENS.chegada = { t: 'Ponto de chegada', d: 'Avalie o que você aprendeu.', novo: 1, miolo: itCheMiolo, r: function (m, a) { return itCaixa(a, itCheMiolo); } };

// ── Cliques ──
document.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  var d = b.dataset, a;
  if (d.itir) { itIrPara(d.itir); }
  else if (d.itleiOk) { markDone(d.itleiOk); itPintar(d.itleiOk, '[data-itlei-ok]'); }
  else if (d.itexpUsei) { markDone(d.itexpUsei); itExpEstado(d.itexpUsei).usou = true; itPintar(d.itexpUsei, '#itst-' + d.itexpUsei); }
  else if (d.itexpCopiar) {
    a = d.itexpCopiar; var E = itExpEstado(a), DX = itDados(a);
    if (DX.textoModelo) {
      // Texto-modelo: copia direto. Com confirmarUso, conclui no botão "Já usei a IA".
      var primeira = !E.copiou; E.copiou = true;
      if (!DX.confirmarUso) markDone(a);
      else if (primeira) itPintar(a, '[data-itexp-copiar]');
      itCopiar(a, itExpPrompt(a), 'Prompt copiado! Abra a IA, cole e envie.' + (DX.confirmarUso ? ' Depois, toque em “Já usei a IA”.' : ''));
      return;
    }
    if (!E.apagou) { itStatus(a, 'Antes, apague seus dados pessoais e marque a caixa acima.', false); return; }
    if (E.modo === 'texto' && E.txt.trim().length < 10) { itStatus(a, 'Cole o texto no campo 2 antes de copiar.', false); return; }
    itCopiar(a, itExpPrompt(a), 'Prompt copiado! Cole em uma IA' + (E.modo === 'foto' ? ' e anexe a foto.' : '.'));
    markDone(a);
  }
  else if (d.itpon) {
    a = d.itpon; var P = S.it[a], q = itPonQuestoes(a)[P.i];
    if (P.r != null) return;
    P.r = +d.itponO; if (P.r === q.c) P.ac++;
    if (window.relResp) relResp(a, q.tema, P.r === q.c);
    itPintar(a, '[data-itpon-prox]');
  }
  else if (d.itponProx) {
    a = d.itponProx; var P2 = S.it[a];
    P2.r = null;
    if (P2.i + 1 < itPonQuestoes(a).length) { P2.i++; itPintar(a, '.opt'); }
    else { P2.fim = true; markDone(a); if (window.relFim) relFim(a); itPintar(a, '[data-itpon-de-novo]'); }
  }
  else if (d.itponDeNovo) { a = d.itponDeNovo; S.it[a] = null; if (S.rres) S.rres[a] = []; itPintar(a, '.opt'); }
  else if (d.itporTl) {
    a = d.itporTl; var E3 = itPorEstado(a), B = itPorBlocosTL(), algum = Object.keys(B).some(function (k) { return B[k]; });
    if (!algum) { itStatus(a, 'Ainda não há respostas da Linha do Tempo. Faça a Linha do Tempo desta aula e volte aqui.', false); return; }
    E3.tl = B; itPorGuardar(a); itPintar(a, '[data-itpor-tl]');
    itStatus(a, 'Respostas trazidas da Linha do Tempo.', true);
  }
  else if (d.itporGerar) {
    a = d.itporGerar; var E4 = itPorEstado(a);
    if (itDados(a).cartao) { E4.gerado = true; markDone(a); itPintar(a, '[data-itpor-imprimir]'); return; }
    var vazio =!Object.keys(E4.v).some(function (k) { return (E4.v[k] || '').trim(); }) && !Object.keys(E4.tl).some(function (k) { return (E4.tl[k] || '').trim(); });
    if (vazio) { itStatus(a, 'Preencha pelo menos um campo antes de gerar.', false); return; }
    E4.gerado = true; markDone(a); itPintar(a, '[data-itpor-imprimir]');
  }
  else if (d.itporImprimir) {
    a = d.itporImprimir;
    if (itDados(a).cartao) itImprimir(itCartaoDoc(itDados(a)), '@page{size:105mm 148mm;margin:6mm}', true);
    else itImprimir(itPorDoc(a).html);
  }
  else if (d.itporCopiar) { itCopiar(d.itporCopiar, itPorDoc(d.itporCopiar).txt, 'Texto copiado! Cole no WhatsApp, no e-mail ou em um editor.'); }
  else if (d.itporApagar) {
    a = d.itporApagar; S.it[a] = { v: {}, tl: {}, gerado: false }; itGravar(itPorChave(a), { v: {}, tl: {} });
    itPintar(a, '[data-itpor-apagar]'); itStatus(a, 'Seus dados deste item foram apagados deste aparelho.', true);
  }
});
// Campos que o estudante preenche.
document.addEventListener('input', function (e) {
  var t = e.target, d = t.dataset;
  if (d.itexpTxt) { itExpEstado(d.itexpTxt).txt = t.value; itExpAtualizar(d.itexpTxt); }
  else if (d.itexpLnome) { itExpEstado(d.itexpLnome).lnome = t.value; itExpAtualizar(d.itexpLnome); }
  else if (d.itpor) {
    var E = itPorEstado(d.itpor);
    if (d.itporI != null) E.v[d.itporI] = t.value; else if (d.itporTlK) E.tl[d.itporTlK] = t.value;
    itPorGuardar(d.itpor);
  }
});
function itExpAtualizar(a) { var p = document.getElementById('itexpv-' + a); if (p) p.value = itExpPrompt(a); }
document.addEventListener('change', function (e) {
  var t = e.target, d = t.dataset;
  // Ao trocar entre texto e foto, o estudante confirma de novo que apagou os dados.
  if (d.itexpModo) { var X = itExpEstado(d.itexpModo); X.modo = t.value; X.apagou = false; itPintar(d.itexpModo, '[data-itexp-modo][value="' + t.value + '"]'); }
  else if (d.itexpLingua) { itExpEstado(d.itexpLingua).lingua = t.checked; itExpAtualizar(d.itexpLingua); }
  else if (d.itexpOk) { itExpEstado(d.itexpOk).apagou = t.checked; itPintar(d.itexpOk, '[data-itexp-ok]'); }
  else if (d.itche) {
    var a = d.itche, E = itCheEstado(a); E.n[d.itcheI] = +t.value; itGravar(S.mod + ':' + a, { n: E.n });
    var T = itDados(a).tarefas || [];
    if (T.length && T.every(function (x, i) { return E.n[i]; })) markDone(a);
    itPintar(a, '[data-itche-i="' + d.itcheI + '"][value="' + t.value + '"]');
  }
});
