// Modo offline: o aluno pode baixar uma trilha para estudar sem internet.
// O botão "Baixar esta trilha" aparece na página de cada trilha aberta.
// A lista do que baixar sai das próprias aulas: se uma aula ou um áudio for
// acrescentado, ele entra no download sem precisar mexer neste arquivo.
// Se a trilha mudar depois do download, o site mostra "Atualizar download".
// Quem guarda os arquivos no aparelho é o sw.js, na pasta principal.

var OFF_CHAVE = 'acolhe-offline';   // trilhas baixadas neste aparelho
var OFF_CACHE = 'acolhe';           // o mesmo nome usado no sw.js
var OFF = (function () { try { return JSON.parse(localStorage.getItem(OFF_CHAVE)) || {}; } catch (e) { return {}; } })();
var OFFST = {};   // download em andamento: {n, t} ou 'erro'
var OFFVISTO = {}; // trilhas já conferidas nesta visita

var OFF_IC_BAIXAR = '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>';
var OFF_IC_OK = '<path d="M20 6 9 17l-5-5"/>';
function offIcone(p) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }

// O modo offline só funciona em site publicado (https) ou no teste local.
function offPode() {
  return 'serviceWorker' in navigator && 'caches' in window &&
    (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');
}
if (offPode()) navigator.serviceWorker.register('sw.js').catch(function () {});

function offSalvar() { try { localStorage.setItem(OFF_CHAVE, JSON.stringify(OFF)); } catch (e) {} }
function offTrilha(id) { return TR.find(function (x) { return x.id === id; }); }
function offUrl(u) { return new URL(u, location.href).href; }

// Todo o texto das aulas disponíveis de uma trilha, para achar os áudios dela.
function offTexto(tr) {
  var p = [];
  tr.aulas.forEach(function (l) {
    if (l.dev) return;
    p.push(l, (window.MODS || []).find(function (m) { return m.id === l.id; }), (window.ATIV || {})[l.id]);
  });
  try { return JSON.stringify(p); } catch (e) { return ''; }
}
function offAchou(txt, k) { return txt.indexOf(JSON.stringify(k).slice(1, -1)) > -1; }

// Áudios que não aparecem no texto de nenhuma trilha vão em todos os downloads,
// para nenhuma frase ficar sem som.
var offComunsMemo = null;
function offComuns() {
  if (offComunsMemo) return offComunsMemo;
  var A = window.AUDIOS || {}, txts = TR.map(offTexto);
  offComunsMemo = Object.keys(A).filter(function (k) {
    return !txts.some(function (t) { return offAchou(t, k); });
  }).map(function (k) { return A[k]; });
  return offComunsMemo;
}
function offAudios(tr) {
  var A = window.AUDIOS || {}, t = offTexto(tr), s = {};
  Object.keys(A).forEach(function (k) { if (offAchou(t, k)) s[A[k]] = 1; });
  offComuns().forEach(function (a) { s[a] = 1; });
  // Gravações próprias indicadas nas aulas (campo "arquivo", por exemplo no Escuta aí).
  (t.match(/"arquivo":"[^"]+"/g) || []).forEach(function (x) { s[x.slice(11, -1)] = 1; });
  return Object.keys(s).sort();
}
// "Assinatura" da trilha: muda quando aulas ou áudios mudam.
function offAssin(tr) {
  var s = offAudios(tr).join(',') + '|' + tr.aulas.filter(function (l) { return !l.dev; }).map(function (l) { return l.id; }).join(','), h = 0;
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return String(h);
}

// Fontes guardadas na pasta fonts (veja css/fontes.css). Se trocar as fontes, atualize esta lista e a de sw.js.
var FONTES_SITE = ['fonts/atkinsonhyperlegible-latin-9bt23c1kxndxmspq1lpyu89-1h6onrlw45g04pio.woff2', 'fonts/atkinsonhyperlegible-latin-9bt73c1kxndxmspq1lpyu89-1h6onrlw45g8wbc9dcwp.woff2', 'fonts/atkinsonhyperlegible-latin-ext-9bt23c1kxndxmspq1lpyu89-1h6onrlw45g07jioswq.woff2', 'fonts/atkinsonhyperlegible-latin-ext-9bt73c1kxndxmspq1lpyu89-1h6onrlw45g8wbc9eiwpvfw.woff2', 'fonts/fraunces-latin-6nu78fylnqoqzanv9byevdiide9ea92uemak_wbq8u_9v0c2wa0kxc9tea.woff2', 'fonts/fraunces-latin-ext-6nu78fylnqoqzanv9byevdiide9ea92uemak_wbq8u_9v0c2wa0kxcfteo-u.woff2', 'fonts/outfit-latin-ext-qgyyz_mvcbenp4njugobqx1xmo1i4deyo4i0exao.woff2', 'fonts/outfit-latin-qgyyz_mvcbenp4njugobqx1xmo1i4deyo4a0ew.woff2'];

// Arquivos do próprio site (lidos da página, então acompanham mudanças) e fontes.
function offSite() {
  var l = ['./', 'index.html', 'favicon.svg', 'manifest.json'];
  document.querySelectorAll('script[src]').forEach(function (s) { l.push(s.getAttribute('src')); });
  document.querySelectorAll('link[rel~="stylesheet"],link[rel~="apple-touch-icon"]').forEach(function (s) { l.push(s.getAttribute('href')); });
  // Arquivos das fontes, guardados dentro do site (mesma lista de sw.js).
  l = l.concat(FONTES_SITE);
  try {
    performance.getEntriesByType('resource').forEach(function (r) {
      if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.name)) l.push(r.name);
    });
  } catch (e) {}
  var vistos = {};
  return l.map(offUrl).filter(function (u) { if (vistos[u]) return false; vistos[u] = 1; return true; });
}

function offBaixar(id) {
  var tr = offTrilha(id); if (!tr || OFFST[id] && OFFST[id] !== 'erro') return;
  var lista = offSite().concat(offAudios(tr).map(function (a) { return offUrl('audio/' + a); }));
  var t = lista.length, n = 0, i = 0;
  OFFST[id] = { n: 0, t: t }; offPintar(id);
  caches.open(OFF_CACHE).then(function (c) {
    function proximo() {
      if (i >= lista.length || OFFST[id] === 'erro') return Promise.resolve();
      var u = lista[i++], h = new URL(u).hostname, fonte = /^fonts\.(googleapis|gstatic)\.com$/.test(h);
      // A lista de fontes do Google é pedida como a página pede (no-cors); os arquivos de fonte, com cors.
      var modo = h === 'fonts.googleapis.com' ? 'no-cors' : fonte ? 'cors' : 'same-origin';
      return fetch(u, { cache: 'no-cache', mode: modo })
        .then(function (r) { if (!r.ok && r.type !== 'opaque') throw new Error(u); return c.put(u, r); })
        // Se só uma fonte falhar, o download continua: o texto aparece numa fonte comum.
        .catch(function (e) { if (!fonte) throw e; })
        .then(function () { n++; if (OFFST[id] !== 'erro') { OFFST[id] = { n: n, t: t }; offPintar(id); } })
        .then(proximo);
    }
    return Promise.all([proximo(), proximo(), proximo(), proximo()]);
  }).then(function () {
    if (OFFST[id] === 'erro') return;
    delete OFFST[id]; OFF[id] = offAssin(tr); OFFVISTO[id] = true; offSalvar(); offPintar(id);
  }).catch(function () { OFFST[id] = 'erro'; offPintar(id); });
}

// Remove os áudios da trilha que nenhuma outra trilha baixada usa.
function offRemover(id) {
  var tr = offTrilha(id); if (!tr) return;
  var outros = {};
  Object.keys(OFF).forEach(function (k) { var o = offTrilha(k); if (k !== id && o) offAudios(o).forEach(function (a) { outros[a] = 1; }); });
  var meus = offAudios(tr).filter(function (a) { return !outros[a]; });
  delete OFF[id]; delete OFFVISTO[id]; offSalvar(); offPintar(id);
  caches.open(OFF_CACHE).then(function (c) {
    return Promise.all(meus.map(function (a) { return c.delete(offUrl('audio/' + a)); }));
  }).catch(function () {});
}

// Confere, uma vez por visita, se os arquivos baixados ainda estão no aparelho
// (o celular pode apagá-los para liberar espaço).
function offConferir(tr) {
  var id = tr.id; if (!OFF[id] || OFFVISTO[id] || OFFST[id]) return;
  OFFVISTO[id] = true;
  caches.open(OFF_CACHE).then(function (c) {
    return Promise.all(offAudios(tr).map(function (a) { return c.match(offUrl('audio/' + a)); }));
  }).then(function (r) {
    if (r.some(function (x) { return !x; })) { OFF[id] = 'incompleto'; offSalvar(); offPintar(id); }
  }).catch(function () {});
}

function offMiolo(tr) {
  var id = tr.id, st = OFFST[id];
  if (st === 'erro') return '<p>Não foi possível baixar. Confira a internet e tente de novo.</p><button class="offb" data-off="' + id + '">' + offIcone(OFF_IC_BAIXAR) + 'Tentar de novo</button>';
  if (st) return '<p class="offst">' + offIcone(OFF_IC_BAIXAR) + 'Baixando… ' + Math.round(st.n / st.t * 100) + '%</p>';
  if (OFF[id] && OFF[id] === offAssin(tr)) return '<p class="offok">' + offIcone(OFF_IC_OK) + 'Disponível sem internet neste aparelho</p><button class="offl" data-offrm="' + id + '">Remover do aparelho</button>';
  if (OFF[id]) return '<p>Esta trilha mudou desde o download.</p><button class="offb" data-off="' + id + '">' + offIcone(OFF_IC_BAIXAR) + 'Atualizar download</button>';
  return '<button class="offb" data-off="' + id + '">' + offIcone(OFF_IC_BAIXAR) + 'Baixar conteúdo</button><p class="gl offnota">Para estudar sem internet. Fica guardada só neste aparelho.</p>';
}
// Chamado pela página da trilha (js/app.js).
function offHtml(tr) {
  if (!offPode()) return '';
  offConferir(tr);
  return '<div class="off" id="off-' + tr.id + '" role="status">' + offMiolo(tr) + '</div>';
}
function offPintar(id) {
  var el = document.getElementById('off-' + id), tr = offTrilha(id);
  if (!el || !tr) return;
  var foco = el.contains(document.activeElement);
  el.innerHTML = offMiolo(tr);
  if (foco) { var b = el.querySelector('button') || el; if (b === el) el.tabIndex = -1; b.focus(); }
}

document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-off],[data-offrm]'); if (!b) return;
  if (b.dataset.off) offBaixar(b.dataset.off); else offRemover(b.dataset.offrm);
});
