// Materiais do professor dentro da aula: Dicas de acolhimento, Guia de uso da IA
// e Respostas comentadas. Aparecem só no Modo Professor, na preparação.
// Na fase de apresentação (tela projetada) e no Modo Estudante, ficam escondidos.
// O conteúdo vem do bloco "professor" da aula (modelo em conteudo/novas-aulas.js).
// Os textos aceitam **negrito** e *itálico*. Carrega antes de js/app.js.
//
// Visual: tudo o que é do professor usa a cor azul-acinzentada e o ícone de professor.
// - No topo da aula: um bloco fechado "Dicas de acolhimento (n)" com as dicas gerais.
// - Embaixo de cada item: a barra "Material do professor", com os botões
//   [Dica] [Guia da IA] [Respostas]. Tudo começa fechado; abre um de cada vez.
// - No cabeçalho do item: o olho (visível / oculto para a turma).

// Itens em que o Guia de uso da IA pode aparecer: os que usam IA e a Leitura
// (por exemplo, quando o texto ensina a conversar com a IA).
var PROF_IA = ['explica', 'gram', 'sim', 'ditado', 'caca', 'leitura'];

// Ícone de professor (pessoa com quadro) e ícones do olho.
var PROF_IC = '<circle cx="8" cy="7" r="3"/><path d="M3 20c.5-4 2.5-6 5-6s4.5 2 5 6"/><rect x="13" y="4" width="8" height="6" rx="1"/><path d="M11 12l4-2"/>';
var PROF_OLHO = '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
function profIc() { return '<svg class="ico pic" viewBox="0 0 24 24" role="img" aria-label="Material do professor">' + PROF_IC + '</svg>'; }

function profBloco(l) { return (ATIV[l.id] || {}).professor || {}; }
// "gramatica" no conteúdo é "gram" na aula; "escuta2" continua "escuta2".
function profId(k) { return (window.tipoDoBloco && tipoDoBloco(k)) || k; }
function profDoItem(obj, a) {
  var r = null;
  Object.keys(obj || {}).forEach(function (k) { if (profId(k) === a) r = obj[k]; });
  return r;
}
function profEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function profFmt(s) { return profEsc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*]+?)\*/g, '$1<i>$2</i>'); }
// {idioma} vira o idioma de apoio escolhido em Ajustes.
function profIdioma(s) { return String(s).replace(/\{idioma\}/g, ((window.LNP && LNP[S.lang]) || 'inglês').toLowerCase()); }
function profLista(x) {
  if (!x) return '';
  if (typeof x === 'string') return '<p>' + profFmt(x) + '</p>';
  return '<ul>' + x.map(function (i) { return '<li>' + profFmt(i) + '</li>'; }).join('') + '</ul>';
}
function profTabela(t) {
  var h = t.titulo ? '<p><b>' + profFmt(t.titulo) + '</b></p>' : '';
  if (t.aviso) h += '<p>' + profFmt(t.aviso) + '</p>';
  h += '<div class="ptab"><table><thead><tr>' + t.colunas.map(function (c) { return '<th scope="col">' + profFmt(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
    t.linhas.map(function (l) { return '<tr>' + l.map(function (c, i) { return i ? '<td>' + profFmt(c) + '</td>' : '<th scope="row">' + profFmt(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  return h;
}

// Estado do que está aberto (só nesta visita): S.pbar, S.pdicas, S.pdica.
// (S é criado em js/app.js, que carrega depois deste arquivo.)
function profChave(a) { if (!S.pbar) S.pbar = {}; return S.mod + ':' + a; }

// ── Olho no cabeçalho do item: visível / oculto para a turma ──
function profOlho(a, oc) {
  var txt = oc ? 'Oculto para a turma' : 'Visível para a turma';
  return '<button class="polho' + (oc ? ' oc' : '') + '" data-oc="' + a + '" aria-pressed="' + oc + '" aria-label="' + txt + '. Tocar para ' + (oc ? 'mostrar' : 'ocultar') + '.">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true">' + PROF_OLHO + (oc ? '<path d="M3 3l18 18"/>' : '') + '</svg><span class="polho-t" aria-hidden="true">' + txt + '</span></button>';
}

// ── Conteúdo de cada botão da barra ──
function profConteudoDica(dicas, extra) {
  var h = '';
  dicas.forEach(function (d) { h += (d.titulo ? '<h4>' + profFmt(d.titulo) + '</h4>' : '') + '<p>' + profFmt(d.texto) + '</p>'; });
  if (extra) h += '<p>' + profFmt(extra) + '</p>';
  return h;
}
function profConteudoIA(ia) {
  var h = '';
  if (ia.vale) h += '<p class="gl">' + profFmt(ia.vale) + '</p>';
  if (ia.orientacao) h += '<p><b>Orientação ao professor</b></p>' + profLista(ia.orientacao);
  if (ia.comandos && ia.comandos.length) {
    h += '<p><b>Comandos alternativos</b>' + (ia.comandosIntro ? '' : ' para sugerir à turma:') + '</p>' + (ia.comandosIntro ? '<p>' + profFmt(ia.comandosIntro) + '</p>' : '');
    ia.comandos.forEach(function (c, i) {
      var txt = profIdioma(typeof c === 'string' ? c : c.texto), tit = typeof c === 'string' ? '' : c.titulo;
      h += '<div class="pcmd">' + (tit ? '<b>' + profFmt(tit) + '</b>' : '') + '<pre>' + profEsc(txt) + '</pre><button class="chip" data-pcp="' + profEsc(ia._item) + '|' + i + '">Copiar comando</button></div>';
    });
    h += '<div id="pcst-' + profEsc(ia._item) + '" class="fb" role="status" aria-live="polite"></div>';
  }
  if (ia.alertas && ia.alertas.length) h += '<div class="palerta"><b>Alertas</b>' + profLista(ia.alertas) + '</div>';
  (ia.secoes || []).forEach(function (s) { h += '<p><b>' + profFmt(s.titulo) + '</b></p>' + profLista(s.itens); });
  if (ia.tabela) h += profTabela(ia.tabela);
  return h;
}
function profConteudoResp(rc) {
  var itens = rc.itens || rc, h = '';
  if (rc.intro) h += '<p>' + profFmt(rc.intro) + '</p>';
  itens.forEach(function (r) {
    h += '<div class="presp">' + (r.tarefa ? '<p><b>' + profEsc(rc.rotuloTarefa || 'Pergunta ou tarefa') + ':</b> ' + profFmt(r.tarefa) + '</p>' : '') +
      (r.resposta ? '<p><b>' + profEsc(rc.rotuloResposta || 'Resposta esperada') + ':</b> ' + profFmt(r.resposta) + '</p>' : '') +
      (r.comentario ? '<p><b>Sobre o uso da língua:</b> ' + profFmt(r.comentario) + '</p>' : '') + '</div>';
  });
  if (rc.nota) h += '<div class="palerta">' + profFmt(rc.nota) + '</div>';
  return h;
}

// ── Barra "Material do professor" embaixo do item ──
// Chamado por actCard (js/app.js), só na preparação do Modo Professor.
// extra: aviso fixo do site para o item (por exemplo, na Linha do tempo), mostrado no botão [Dica].
function profExtras(l, a, extra) {
  var P = profBloco(l), partes = [];
  var dicas = (P.dicas || []).filter(function (d) { return d.item && d.item !== 'geral' && profId(d.item) === a; });
  if (dicas.length || extra) partes.push(['dica', 'Dica', function () { return profConteudoDica(dicas, extra); }]);
  var ia = profDoItem(P.ia, a);
  if (ia && PROF_IA.indexOf(actTipo(a)) > -1) { ia._item = a; partes.push(['ia', 'Guia da IA', function () { return profConteudoIA(ia); }]); }
  var rc = profDoItem(P.respostas, a);
  if (rc && (rc.length || rc.itens)) partes.push(['resp', 'Respostas', function () { return profConteudoResp(rc); }]);
  if (!partes.length) return '';
  var ch = profChave(a), ab = S.pbar[ch];
  var h = '<div class="pbar"><div class="pbar-l"><span class="pbar-t">' + profIc() + 'Material do professor</span>';
  partes.forEach(function (p) {
    h += '<button class="pbt' + (ab === p[0] ? ' on' : '') + '" data-pbar="' + a + '|' + p[0] + '" aria-expanded="' + (ab === p[0]) + '" aria-controls="pbar-' + a + '">' + p[1] + '</button>';
  });
  h += '</div>';
  var aberto = partes.filter(function (p) { return p[0] === ab; })[0];
  if (aberto) h += '<div class="pbar-c" id="pbar-' + a + '" role="region" aria-label="' + aberto[1] + '">' + aberto[2]() + '</div>';
  return h + '</div>';
}

// ── Dicas gerais: um bloco fechado no topo da aula ──
// Dicas gerais (item: 'geral'), sem item, ou com um item que não está na aula.
function profTopo(l) {
  var P = profBloco(l);
  var D = (P.dicas || []).filter(function (d) { return !d.item || d.item === 'geral' || l.ativ.indexOf(profId(d.item)) < 0; });
  if (!D.length) return '';
  S.pdicas = !!S.pdicas;
  var h = '<section class="atv pcard pdicas' + (S.pdicas ? ' open' : '') + '"><div class="ac"><h3 class="ac-h"><button class="ac-main" data-pdicas aria-expanded="' + S.pdicas + '"><span class="ac-t">' + profIc() + 'Dicas de acolhimento (' + D.length + ')</span></button></h3></div>';
  if (S.pdicas) {
    h += '<div class="atv-b pdicas-b">';
    D.forEach(function (d, i) {
      var ab = S.pdica === i;
      h += '<div class="pdica-i"><button class="pdica-t" data-pdica="' + i + '" aria-expanded="' + ab + '">' + profFmt(d.titulo || ('Dica ' + (i + 1))) + '<span aria-hidden="true">' + (ab ? '▾' : '▸') + '</span></button>' +
        (ab ? '<div class="pdica-x">' + profFmt(d.texto) + '</div>' : '') + '</div>';
    });
    h += '</div>';
  }
  return h + '</section>';
}

// Redesenha e devolve o foco ao botão tocado.
function profRedesenhar(sel) {
  var y = window.scrollY; render(); window.scrollTo(0, y);
  var b = document.querySelector(sel); if (b) b.focus();
}

document.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  var d = b.dataset;
  if (d.pcp) {
    var p = d.pcp.split('|'), f = findLes(S.mod), ia = f && profDoItem(profBloco(f.les).ia, p[0]);
    var c = ia && ia.comandos && ia.comandos[+p[1]]; if (!c) return;
    crClip(profIdioma(typeof c === 'string' ? c : c.texto), '#pcst-' + p[0], 'Comando copiado!', 'Não foi possível copiar. Selecione o texto e copie à mão.');
  } else if (d.pbar) {
    var q = d.pbar.split('|'), k = profChave(q[0]);
    S.pbar[k] = S.pbar[k] === q[1] ? null : q[1];
    profRedesenhar('[data-pbar="' + d.pbar + '"]');
  } else if (b.hasAttribute('data-pdicas')) {
    S.pdicas = !S.pdicas; if (!S.pdicas) S.pdica = null;
    profRedesenhar('[data-pdicas]');
  } else if (d.pdica != null) {
    S.pdica = S.pdica === +d.pdica ? null : +d.pdica;
    profRedesenhar('[data-pdica="' + d.pdica + '"]');
  }
});
