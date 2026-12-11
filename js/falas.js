// Frases que o site lê em voz alta. Não é preciso editar este arquivo.

// "Oi! / Olá!" é lido como "Oi!", e as reticências são ignoradas.
function limparFala(t) {
  return String(t).replace(/…/g, '').replace(/ \/ .*$/, '').trim();
}

// Reúne todas as falas das aulas, para gerar um áudio para cada uma.
function listarFalas() {
  var falas = [];
  function add(t) { if (t) { t = limparFala(t); if (t && falas.indexOf(t) < 0) falas.push(t); } }
  MODS.forEach(function (m) {
    m.w.forEach(function (w) { add(w[0]); });
    m.d.forEach(function (d) { add(d[1]); });
  });
  Object.keys(ATIV).forEach(function (id) {
    var c = ATIV[id];
    // Do livro para a rua: as duas falas de cada situação e o par de exemplo.
    if (c.chave) c.chave.frases.forEach(function (f) { add(f.rua); add(f.livro); (f.opcoes || []).forEach(add); });
    if (c.ditado) c.ditado.frases.forEach(function (f) { add(f.texto); });
    if (c.gramatica) c.gramatica.exemplos.forEach(function (x) { add(x.texto); });
    // Itens novos (js/itens.js). "escuta2", "flashcards3"... também entram.
    Object.keys(c).forEach(function (k) {
      var tipo = k.replace(/\d+$/, ''), b = c[k];
      // **negrito** e *itálico* não entram no áudio.
      // A marca de corte [...] dos textos autênticos também não entra (igual a itPlano, em js/itens2.js).
      var sem = function (t) { return String(t || '').replace(/\*\*?/g, '').replace(/\s*\[\.\.\.\]\s*/g, ' ').replace(/\s*✓/g, '').trim(); };
      if (tipo === 'leitura') {
        (b.paragrafos || []).forEach(add);
        (b.blocos || []).forEach(function (x) {
          // Passos com ícone: o áudio lê o título e o texto juntos (igual a js/itens2.js).
          if (x.texto) add(sem((x.passo != null || x.destaque) && x.titulo ? x.titulo + ' ' + x.texto : x.texto));
          (x.lista || []).forEach(function (y) { add(sem(y.texto)); });
        });
      }
      if (tipo === 'flashcards') (b.cartoes || []).forEach(function (x) { add(x[1]); if (x[6]) add(x[6]); });
      // Escuta aí com gravação própria ("arquivo") não precisa de voz sintética.
      if (tipo === 'escuta' && !b.arquivo) (b.transcricao || []).forEach(function (x) { add(x[1]); });
    });
  });
  return falas;
}
