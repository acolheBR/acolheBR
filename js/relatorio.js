// Relatório da trilha (Modo Estudante) e Declaração de participação (Modo Professor).
// - O estudante envia ao professor um relatório em texto simples (WhatsApp, e-mail...).
//   Ele usa só o que está salvo neste aparelho.
// - O professor gera uma declaração de participação para imprimir ou salvar em PDF.
//   Nada da declaração fica salvo, além do nome do(a) docente e da instituição.
// Carrega antes de js/app.js.

// ══════════════════════════════════════════════════════════════
// 1. GUARDAR OS RESULTADOS DAS ATIVIDADES (só no Modo Estudante)
// Para cada atividade, guarda a primeira e a última tentativa.
// ══════════════════════════════════════════════════════════════
function relChave(item) { return 'res:' + S.mod + ':' + item; }
function relTentativa(item, dados) {
  if (prof() || !S.mod) return;
  var v = itLer(relChave(item)) || {};
  if (!v.p) v.p = dados;
  v.u = dados;
  itGravar(relChave(item), v);
}
// Uma resposta de pergunta (Na ponta da língua, quiz, Do livro para a rua, Gramaticando).
function relResp(item, tema, ok) {
  S.rres = S.rres || {};
  (S.rres[item] = S.rres[item] || []).push({ t: tema || '', ok: !!ok });
}
// Fim de uma tentativa: guarda as respostas dadas.
function relFim(item) {
  var r = (S.rres || {})[item] || [];
  if (r.length) relTentativa(item, r);
  if (S.rres) S.rres[item] = [];
}
// Ditado inverso: palavras da frase que o reconhecimento de fala não entendeu.
function relDitado(i, frase, miss) {
  var orig = String(frase || '').split(/[\s,.!?;:¿¡"“”]+/).filter(Boolean);
  var falt = orig.filter(function (w) { var n = nz(w)[0]; return n && (miss || []).indexOf(n) > -1; });
  relTentativa('ditado:' + i, { f: frase, m: falt });
}
// Caça-repetições: só as palavras repetidas e quantas vezes. O texto do estudante não é guardado.
function relCaca(texto, rep) {
  relTentativa('caca', rep);
}
// Linha do Tempo: os textos ficam salvos só neste aparelho.
function relTextoLinha(a) { if (!prof() && S.mod) itGravar('txt:' + S.mod + ':linha', a.slice()); }
function relTemTextoLinha() { var t = itLer('txt:' + S.mod + ':linha'); return !!(t && t.some(function (x) { return x; })); }
function relCarregarLinha() {
  var t = itLer('txt:' + S.mod + ':linha');
  if (t && S.tl && S.tl.a) S.tl.a = S.tl.a.map(function (x, i) { return t[i] || ''; });
}
function relApagarLinha() {
  try { var all = JSON.parse(localStorage.getItem(IT_CHAVE)) || {}; delete all['txt:' + S.mod + ':linha']; localStorage.setItem(IT_CHAVE, JSON.stringify(all)); } catch (e) {}
}

// ══════════════════════════════════════════════════════════════
// 2. MONTAR O RELATÓRIO (texto simples, fácil de ler no WhatsApp)
// ══════════════════════════════════════════════════════════════
function relData(d) { return (d || new Date()).toLocaleDateString('pt-BR'); }
function relNomeItem(a) { var A = ACT[actTipo(a)]; return A ? A.t : a; }
// Acertos por tema: "formal e informal: 1 de 4".
function relTemas(lista, padrao) {
  var g = {}, ordem = [];
  (lista || []).forEach(function (r) { var t = r.t || padrao; if (!g[t]) { g[t] = { a: 0, n: 0 }; ordem.push(t); } g[t].n++; if (r.ok) g[t].a++; });
  return ordem.map(function (t) { return { t: t, a: g[t].a, n: g[t].n }; });
}
function relPrimeiraUltima(v, padrao) {
  if (!v) return [];
  var p = relTemas(v.p, padrao), u = relTemas(v.u, padrao), igual = JSON.stringify(v.p) === JSON.stringify(v.u);
  return u.map(function (x) {
    var y = p.find(function (z) { return z.t === x.t; });
    return x.t + ': ' + (igual || !y ? x.a + ' de ' + x.n : y.a + ' de ' + y.n + ' na primeira vez → ' + x.a + ' de ' + x.n + ' na última');
  });
}
function relAula(tr, l, i) {
  var L = [], feitos = [], pend = [];
  l.ativ.forEach(function (a) { (isDone(l.id, a) ? feitos : pend).push(relNomeItem(a)); });
  L.push('', '*Aula ' + aulaN(tr, i) + (l.t && l.t.indexOf('Aula') !== 0 ? ': ' + l.t : '') + '*' + (lesDone(l) ? ' ✅ concluída' : ''));
  L.push('Concluídos: ' + (feitos.length ? feitos.join(', ') : 'nenhum'));
  if (pend.length) L.push('Pendentes: ' + pend.join(', '));
  var C = ATIV[l.id] || {}, get = function (k) { return itLer(k); };

  l.ativ.forEach(function (a) {
    var tipo = actTipo(a), nome = relNomeItem(a), c = C[a] || {};
    if (tipo === 'chegada') {
      var n = (get(l.id + ':' + a) || {}).n || {}, T = c.tarefas || [];
      if (Object.keys(n).length) {
        L.push(nome + ':');
        T.forEach(function (t, j) {
          if (!n[j]) return;
          var alvos = (typeof t.revisar === 'string' ? [t.revisar] : t.revisar || []).filter(function (x) { return l.ativ.indexOf(x) > -1; }).map(relNomeItem);
          var sug = n[j] <= 2 && alvos.length ? ' → revisar: ' + alvos.join(', ') : n[j] === 3 && alvos.length ? ' → revisão opcional: ' + alvos.join(', ') : '';
          L.push('• ' + t.tarefa + ' — nota ' + n[j] + ' (' + IT_ESCALA[n[j] - 1][0] + ')' + sug);
        });
      }
    } else if (tipo === 'flashcards') {
      var fc = get(l.id + ':' + a) || {}, cartoes = c.cartoes || [];
      var rev = Object.keys(fc.rev || {}).map(function (k) { return (cartoes[k] || [])[1]; }).filter(Boolean);
      if (rev.length) L.push(nome + ' — quer revisar: ' + rev.join(', '));
    } else if (tipo === 'ponta' || tipo === 'quiz' || tipo === 'chave' || tipo === 'gram') {
      var linhas = relPrimeiraUltima(get('res:' + l.id + ':' + a), nome);
      if (linhas.length) L.push(nome + ' (acertos):', '• ' + linhas.join('\n• '));
    } else if (tipo === 'ditado') {
      var falt = [], vistas = 0;
      for (var k = 0; k < 20; k++) {
        var v = get('res:' + l.id + ':ditado:' + k); if (!v) continue;
        vistas++; (v.u.m || []).forEach(function (w) { if (falt.indexOf(w) < 0) falt.push(w); });
      }
      if (vistas) L.push(nome + ' — palavras que o sistema não entendeu: ' + (falt.length ? falt.join(', ') : 'nenhuma'));
    } else if (tipo === 'caca') {
      var cv = get('res:' + l.id + ':caca');
      if (cv && cv.u) L.push(nome + ' — palavras repetidas: ' + (cv.u.length ? cv.u.map(function (x) { return x[0] + ' (' + x[1] + ' vezes)'; }).join(', ') : 'nenhuma'));
    }
  });

  return L;
}
function relTexto(tr) {
  var c = trCount(tr);
  var L = ['*Relatório do Acolhe*', 'Trilha: ' + tr.t];
  L.push('Data: ' + relData());
  L.push('Situação: ' + (c[1] && c[0] === c[1] ? 'trilha concluída ✅' : 'trilha em andamento (' + c[0] + ' de ' + c[1] + ' aulas concluídas)'));
  tr.aulas.forEach(function (l, i) { if (!l.dev) L = L.concat(relAula(tr, l, i)); });
  L.push('', '_Este relatório mostra só os resultados do que foi feito neste aparelho. Atividades feitas em outro celular ou computador não aparecem. Atividades feitas antes desta versão do Acolhe aparecem sem detalhes._');
  return L.join('\n');
}

// ── Botão "Enviar ao professor" (página da trilha, Modo Estudante) ──
// Para proteger os dados (LGPD), o relatório não leva nome nem textos do estudante:
// só resultados. O professor sabe quem enviou pelo WhatsApp ou pelo e-mail.
function relHtml(tr) {
  var ab = !!S.relAberto, h = '<div class="rel" id="rel"><button class="offb" data-relabrir aria-expanded="' + ab + '">' + icone('fala') + 'Enviar ao professor</button>' +
    '<p class="gl relav">O relatório mostra só os seus resultados. Ele não leva seu nome nem seus textos.</p>';
  if (ab) {
    var pode = !!navigator.share;
    h += '<div class="relp"><p class="gl">Mande para o professor o que você já fez nesta trilha. Pode enviar a qualquer momento.</p>' +
      '<p class="itpor-bt">' + (pode ? '<button class="go" data-relenviar>' + icone('fala') + 'Enviar</button>' : '') + '<button class="' + (pode ? 'chip' : 'go') + '" data-relcopiar>Copiar relatório</button></p>' +
      '<div id="relst" class="fb" role="status" aria-live="polite"></div>' +
      '<details><summary>Ver o relatório</summary><textarea class="ta" id="relpv" readonly rows="14" aria-label="Texto do relatório">' + esc(relTexto(tr)) + '</textarea></details></div>';
  }
  return h + '</div>';
}
function relAtual() {
  var tr = TR.find(function (x) { return x.id === S.tr; });
  return tr ? relTexto(tr) : '';
}
function relAtualizarPrevia() { var p = $('#relpv'); if (p) p.value = relAtual(); }

// ══════════════════════════════════════════════════════════════
// 3. DECLARAÇÃO DE PARTICIPAÇÃO (página da trilha, Modo Professor)
// ══════════════════════════════════════════════════════════════
var CERT_PROF = 'acolhe-professor-nome';
function certProfSalvo() { try { return localStorage.getItem(CERT_PROF) || ''; } catch (e) { return ''; } }
// Instituição (opcional): local onde o estudante teve as aulas. Fica salva no aparelho, como o nome do(a) docente.
var CERT_INST = 'acolhe-instituicao';
function certInstSalva() { try { return localStorage.getItem(CERT_INST) || ''; } catch (e) { return ''; } }
// "6 horas" ou "6h" no Tempo total da Sequência vira a carga horária.
function certHoras(tr) {
  var m = String(((tr && tr.sequencia) || {}).tempo || '').match(/(\d+(?:[.,]\d+)?)\s*(?:h\b|horas?\b)/i);
  return m ? m[1] : '';
}
function certHoje() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function certHtml(tr) {
  var ab = !!S.certAberto, h = '<div class="rel" id="cert"><button class="offb" data-certabrir aria-expanded="' + ab + '">' + itIcone('documento', 'ico') + 'Gerar declaração</button>';
  if (ab) {
    var trs = TR.filter(function (x) { return !fechada(x); }), hs = certHoras(tr);
    h += '<div class="relp"><p class="gl">Confira antes o relatório enviado pelo estudante. O site não verifica a conclusão da trilha.</p>' +
      '<div class="f"><label class="fl" for="cert-est">Nome do estudante</label><input type="text" id="cert-est" maxlength="80" autocomplete="off"></div>' +
      '<div class="f"><label class="fl" for="cert-prof">Nome do(a) docente</label><input type="text" id="cert-prof" maxlength="80" value="' + esc(certProfSalvo()) + '" autocomplete="off"><small class="gl">Fica salvo neste aparelho para as próximas vezes.</small></div>' +
      '<div class="f"><label class="fl" for="cert-inst">Instituição (opcional)</label><small class="gl">Órgão, universidade, organização ou outro local onde o estudante teve as aulas. Fica salva neste aparelho.</small><input type="text" id="cert-inst" maxlength="120" value="' + esc(certInstSalva()) + '" autocomplete="off"></div>' +
      '<div class="f"><label class="fl" for="cert-data">Data de conclusão</label><input type="date" id="cert-data" value="' + certHoje() + '"></div>' +
      '<div class="f"><label class="fl" for="cert-tr">Trilha</label><select id="cert-tr">' + trs.map(function (x) { return '<option value="' + x.id + '"' + (x.id === tr.id ? ' selected' : '') + '>' + esc(x.t) + '</option>'; }).join('') + '</select></div>' +
      '<div class="f"><label class="fl" for="cert-h">Carga horária (em horas)</label><input type="text" inputmode="decimal" id="cert-h" maxlength="6" value="' + hs + '" autocomplete="off">' +
      (hs ? '<small class="gl">Vem do Tempo total da Sequência Didática.</small>' : '<small class="gl">O Tempo total da Sequência Didática não traz as horas. Preencha aqui.</small>') + '</div>' +
      '<p><button class="go" data-certgerar>' + itIcone('documento', 'ico') + 'Gerar declaração</button></p>' +
      '<div id="certst" class="fb" role="status" aria-live="polite"></div><div id="certpv"></div></div>';
  }
  return h + '</div>';
}
// ── Declaração de participação (feita pelo docente) ──
// Folha A4 na horizontal: faixa com a cor e o ícone da trilha à esquerda; texto e assinatura à direita.
// Cores da faixa: as mesmas dos cartões das trilhas (css: .tc-*); a segunda cor é a do texto, com bom contraste.
var DECL_COR = { sob: ['#0F5C5C', '#FFFFFF'], sau: ['#AD4E27', '#FFFFFF'], tra: ['#7A3B52', '#FFFFFF'], bur: ['#EFB84A', '#2C2018'], est: ['#2F5D8A', '#FFFFFF'], cid: ['#5C6B2F', '#FFFFFF'], cel: ['#5B4691', '#FFFFFF'], fin: ['#2F6B4F', '#FFFFFF'] };
function certDoc(est, tr, horas, data, profNome, inst) {
  var dt = new Date(data + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  var cor = DECL_COR[tr.id] || DECL_COR.sob, celpe = tr.id === 'cel';
  // Celpe-Bras: a declaração fala da trilha preparatória e avisa que não substitui o Certificado Celpe-Bras.
  // "Celpe-Bras" não quebra no hífen.
  var nomeFaixa = celpe ? 'Preparatória para o <span class="decl-nq">Celpe-Bras</span>' : esc(tr.t);
  var trilhaTxt = celpe ? 'concluiu a trilha preparatória para o <span class="decl-nq">Celpe-Bras</span>' : 'concluiu a trilha <b>' + esc(tr.t) + '</b>';
  // Ícone do Acolhe em versão clara: quadrado claro e a porta na cor da trilha.
  var logo = '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="30" fill="#FBF4EC"/><svg x="24" y="16.5" width="72" height="87" viewBox="0 0 67 81"><path d="M59 81 V29.5 A25.5 25.5 0 0 0 8 29.5 V69 Q8 77 16 77 H59" fill="none" stroke="' + cor[0] + '" stroke-width="9" stroke-linejoin="round"/><circle cx="46" cy="52" r="5" fill="' + cor[0] + '"/></svg></svg>';
  return '<div class="decl" style="--tc:' + cor[0] + ';--tc-ink:' + cor[1] + '">' +
    '<div class="decl-faixa"><div class="decl-marca">' + logo + '<span>Acolhe</span></div>' +
    '<div class="decl-trilha"><svg class="decl-tic" viewBox="0 0 24 24" aria-hidden="true">' + (IC[tr.id] || '') + '</svg><h2>' + nomeFaixa + '</h2><p>Trilha concluída · ' + esc(horas) + ' horas</p></div></div>' +
    '<div class="decl-corpo"><p class="decl-sup">Português como Língua de Acolhimento</p><h1 class="decl-t">Declaração de participação</h1>' +
    '<p class="decl-txt">Declaro que <b>' + esc(est) + '</b> ' + trilhaTxt + ', com carga horária de ' + esc(horas) + ' horas, em ' + dt + '.</p>' +
    (inst ? '<p class="decl-local">Local de realização: ' + esc(inst) + '</p>' : '') +
    // Espaço para o docente assinar à mão depois de imprimir.
    '<div class="decl-ass"><div class="decl-linha"></div><span class="decl-nome">' + esc(profNome) + '</span><span class="decl-papel">Docente</span>' +
    (celpe ? '<p class="decl-nota">Este documento não substitui o Certificado Celpe-Bras.</p>' : '') + '</div></div></div>';
}
// Na tela, a prévia da declaração aparece reduzida, do tamanho da caixa.
function certAjustarPrevia() {
  var box = document.querySelector('.certpv'), d = box && box.querySelector('.decl'); if (!d) return;
  var k = Math.min(1, box.clientWidth / d.offsetWidth);
  d.style.transform = 'scale(' + k + ')'; box.style.height = Math.ceil(d.offsetHeight * k) + 'px';
}
window.addEventListener('resize', certAjustarPrevia);
function certImprimir(html) {
  var box = document.getElementById('itprint');
  if (!box) { box = document.createElement('div'); box.id = 'itprint'; document.body.appendChild(box); }
  box.innerHTML = html;
  // Sem margem: a faixa colorida vai até a borda da folha.
  var st = document.createElement('style'); st.id = 'certpage'; st.textContent = '@page{size:A4 landscape;margin:0}';
  document.head.appendChild(st);
  document.body.classList.add('itimprime');
  var fim = function () { document.body.classList.remove('itimprime'); box.innerHTML = ''; var s = document.getElementById('certpage'); if (s) s.remove(); window.removeEventListener('afterprint', fim); };
  window.addEventListener('afterprint', fim);
  window.print();
  setTimeout(function () { if (!window.matchMedia || !matchMedia('print').matches) fim(); }, 1000);
}

// ── Cliques e campos ──
document.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('data-relir')) {
    // No Ponto de chegada: vai para a página da trilha, com o envio aberto.
    var f = findLes(S.mod); if (!f) return;
    S.relAberto = true; S.mod = null; S.tr = f.tr.id; S.open = {};
    history.pushState({ tr: S.tr, mod: null }, ''); render();
    var r = $('#rel'); if (r) { r.scrollIntoView({ behavior: 'smooth' }); var n = $('[data-relenviar],[data-relcopiar]'); if (n) n.focus({ preventScroll: true }); }
  } else if (b.hasAttribute('data-relabrir')) {
    S.relAberto = !S.relAberto; var y = window.scrollY; render(); window.scrollTo(0, y);
    var x = $(S.relAberto ? '[data-relenviar],[data-relcopiar]' : '[data-relabrir]'); if (x) x.focus();
  } else if (b.hasAttribute('data-relenviar')) {
    var txt = relAtual(), st = $('#relst');
    navigator.share({ title: 'Relatório do Acolhe', text: txt }).then(function () { st.className = 'fb ok'; st.textContent = 'Relatório enviado.'; })
      .catch(function (er) { if (er && er.name === 'AbortError') return; crClip(txt, '#relst', 'Não deu para abrir o menu de compartilhar. O relatório foi copiado: cole no WhatsApp ou no e-mail.', 'Não foi possível enviar nem copiar. Abra "Ver o relatório" e copie à mão.'); });
  } else if (b.hasAttribute('data-relcopiar')) {
    crClip(relAtual(), '#relst', 'Relatório copiado! Cole no WhatsApp ou no e-mail do professor.', 'Não foi possível copiar. Abra "Ver o relatório" e copie à mão.');
  } else if (b.hasAttribute('data-certabrir')) {
    S.certAberto = !S.certAberto; var y2 = window.scrollY; render(); window.scrollTo(0, y2);
    var x2 = $(S.certAberto ? '#cert-est' : '[data-certabrir]'); if (x2) x2.focus();
  } else if (b.hasAttribute('data-certgerar')) {
    var est = $('#cert-est').value.trim(), pn = $('#cert-prof').value.trim(), dt = $('#cert-data').value, hs = $('#cert-h').value.trim().replace('.', ','),
      trc = TR.find(function (t) { return t.id === $('#cert-tr').value; }), cs = $('#certst'), falta = [];
    if (!est) falta.push('o nome do estudante'); if (!pn) falta.push('o nome do(a) docente'); if (!dt) falta.push('a data');
    if (!/^\d+(,\d+)?$/.test(hs)) falta.push('a carga horária (só o número de horas)');
    if (falta.length) { cs.className = 'fb no'; cs.textContent = 'Preencha ' + falta.join(', ') + '.'; $('#certpv').innerHTML = ''; return; }
    var inst = ($('#cert-inst').value || '').trim();
    try { localStorage.setItem(CERT_PROF, pn); if (inst) localStorage.setItem(CERT_INST, inst); else localStorage.removeItem(CERT_INST); } catch (x) {}
    var doc = certDoc(est, trc, hs, dt, pn, inst);
    cs.className = 'fb ok'; cs.textContent = 'Declaração pronta. Confira e imprima ou salve em PDF.';
    $('#certpv').innerHTML = '<div class="certpv">' + doc + '</div><p class="itpor-bt"><button class="go" data-certimprimir>' + itIcone('documento', 'ico') + 'Imprimir ou salvar em PDF</button></p><p class="gl">Para salvar em PDF, escolha "Salvar como PDF" na janela de impressão. Use o papel A4 na horizontal.</p>';
    S.certDoc = doc; certAjustarPrevia();
  } else if (b.hasAttribute('data-certimprimir')) {
    if (S.certDoc) certImprimir(S.certDoc);
  }
});
// Limpeza (LGPD): apaga do aparelho o nome e os textos do Caça-repetições que versões
// anteriores do relatório guardavam.
(function () {
  try {
    localStorage.removeItem('acolhe-nome');
    var all = JSON.parse(localStorage.getItem(IT_CHAVE) || 'null');
    if (all) {
      var mudou = false;
      Object.keys(all).forEach(function (k) { if (/^txt:.*:caca$/.test(k)) { delete all[k]; mudou = true; } });
      if (mudou) localStorage.setItem(IT_CHAVE, JSON.stringify(all));
    }
  } catch (e) {}
})();