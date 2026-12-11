// Modo offline do Acolhe.
// Este arquivo roda "por trás" do site e guarda cópias no aparelho do aluno.
// - Páginas, textos e atividades: com internet, busca sempre a versão nova
//   (e atualiza a cópia guardada); sem internet, usa a cópia guardada.
// - Áudios: usa a cópia guardada, se houver; senão, busca na internet.
//   Os áudios só são guardados quando o aluno toca em "Baixar esta trilha".
// Não é preciso mudar nada aqui quando as aulas forem atualizadas.

var CACHE = 'acolhe';

// Arquivos básicos do site, guardados já na primeira visita.
var SITE = [
  './', 'index.html', 'css/estilo.css', 'favicon.svg', 'manifest.json', 'icone-180.png',
  'conteudo/aulas.js', 'conteudo/atividades.js', 'js/adicionar-aula.js',
  'conteudo/novas-aulas.js', 'conteudo/exemplos-itens.js', 'audio/indice.js', 'js/falas.js',
  'js/itens.js', 'js/itens2.js', 'js/professor.js', 'js/relatorio.js', 'js/app.js', 'js/guia.js', 'js/offline.js',
  'js/paginas.js', 'css/fontes.css', 'img/sarah-lyns.jpg',
  // Fontes guardadas dentro do site (mesma lista de js/offline.js).
  'fonts/atkinsonhyperlegible-latin-9bt23c1kxndxmspq1lpyu89-1h6onrlw45g04pio.woff2', 'fonts/atkinsonhyperlegible-latin-9bt73c1kxndxmspq1lpyu89-1h6onrlw45g8wbc9dcwp.woff2', 'fonts/atkinsonhyperlegible-latin-ext-9bt23c1kxndxmspq1lpyu89-1h6onrlw45g07jioswq.woff2', 'fonts/atkinsonhyperlegible-latin-ext-9bt73c1kxndxmspq1lpyu89-1h6onrlw45g8wbc9eiwpvfw.woff2', 'fonts/fraunces-latin-6nu78fylnqoqzanv9byevdiide9ea92uemak_wbq8u_9v0c2wa0kxc9tea.woff2', 'fonts/fraunces-latin-ext-6nu78fylnqoqzanv9byevdiide9ea92uemak_wbq8u_9v0c2wa0kxcfteo-u.woff2', 'fonts/outfit-latin-ext-qgyyz_mvcbenp4njugobqx1xmo1i4deyo4i0exao.woff2', 'fonts/outfit-latin-qgyyz_mvcbenp4njugobqx1xmo1i4deyo4a0ew.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SITE.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});

function ehAudio(url) { return /\/audio\/[^/]+\.mp3$/.test(url.pathname); }
function ehFonte(url) { return url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com'; }

// Com internet, busca a versão nova; se demorar demais ou falhar, usa a cópia.
function redePrimeiro(req) {
  return caches.open(CACHE).then(function (c) {
    var rede = fetch(req).then(function (r) {
      if (r && r.ok) c.put(req, r.clone());
      return r;
    });
    var copia = function () {
      return c.match(req, { ignoreSearch: true }).then(function (m) {
        return m || (req.mode === 'navigate' ? c.match('index.html') : null);
      });
    };
    var espera = new Promise(function (ok) { setTimeout(ok, 6000); }).then(copia);
    return Promise.race([
      rede.catch(function () { return copia().then(function (m) { return m || Response.error(); }); }),
      espera.then(function (m) { return m || rede; })
    ]);
  });
}

// Áudio guardado: responde também a pedidos de "pedaço" do arquivo,
// que alguns celulares (iPhone) fazem para tocar áudio.
function responderAudio(req, guardado) {
  var faixa = req.headers.get('range');
  if (!faixa) return guardado;
  return guardado.blob().then(function (b) {
    var m = /bytes=(\d*)-(\d*)/.exec(faixa) || [];
    var ini = m[1] ? +m[1] : 0, fim = m[2] ? +m[2] : b.size - 1;
    return new Response(b.slice(ini, fim + 1), {
      status: 206,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Range': 'bytes ' + ini + '-' + fim + '/' + b.size,
        'Content-Length': String(fim - ini + 1),
        'Accept-Ranges': 'bytes'
      }
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  if (url.origin === location.origin && ehAudio(url)) {
    e.respondWith(caches.match(url.origin + url.pathname).then(function (g) {
      return g ? responderAudio(req, g) : fetch(req);
    }));
    return;
  }
  if (ehFonte(url)) {
    // Fontes: usa a cópia guardada, se houver; senão busca e guarda.
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(req).then(function (g) {
        return g || fetch(req).then(function (r) { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; });
      });
    }));
    return;
  }
  if (url.origin === location.origin) e.respondWith(redePrimeiro(req));
});
