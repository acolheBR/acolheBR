// Rodapé do site e páginas Sobre o Acolhe e Privacidade.
// - O rodapé aparece em todas as páginas (início, trilha e aula), dentro do <footer id="rodape"> do index.html.
// - Sobre e Privacidade abrem no mesmo formato do painel de Ajustes (no celular, de baixo para cima;
//   no computador, painel lateral), com X para fechar. Fecham também tocando fora, com Esc e,
//   no celular, arrastando o topo para baixo. O foco volta para o link que abriu a página.
// - Os ícones do painel de Ajustes e destas páginas ficam em PG_IC.
// Carrega antes de js/app.js.

// ── Textos ── [português, inglês, espanhol, francês, árabe]
// Por enquanto só em português. Para traduzir, preencha as 4 posições vazias, na ordem do site.
// A tradução aparece embaixo do português, como nos outros textos (segue o idioma de apoio e a Tradução).
var PG_TXT = {
  marca: ['Português como Língua de Acolhimento', '', '', '', ''],
  sobre: ['Sobre o Acolhe', '', '', '', ''],
  contato: ['Contato', '', '', '', ''],
  priv: ['Privacidade', '', '', '', ''],
  guia: ['Guia Modo Professor', '', '', '', ''],
  aviso: ['Seu progresso fica salvo neste aparelho.', '', '', '', ''],
  copy: ['© 2026 Acolhe', '', '', '', ''],
  // Página Sobre
  sobreTexto: ['O Acolhe é um ambiente virtual para aprender o português do dia a dia. Esse projeto foi desenvolvido como parte de uma pesquisa de mestrado em Letras na Universidade Presbiteriana Mackenzie.', '', '', '', ''],
  quemFez: ['Quem fez', '', '', '', ''],
  bio: ['Professora de português, inglês e espanhol e mestranda em Letras (PPGL) na Universidade Presbiteriana Mackenzie.', '', '', '', ''],
  orientacao: ['Orientação: Profa. Dra. Valéria Bussola Martins', '', '', '', ''],
  contatoTexto: ['Tem uma dúvida, uma sugestão ou quer fazer uma parceria? Escreva para mim.', '', '', '', ''],
  email: ['E-mail', '', '', '', ''],
  parcerias: ['Parcerias e sugestões', '', '', '', ''],
  parceriasSub: ['Escolas, ONGs e professores', '', '', '', ''],
  lattes: ['Currículo Lattes', '', '', '', ''],
  linkedin: ['LinkedIn', '', '', '', ''],
  comoFeito: ['Como o Acolhe foi feito', '', '', '', ''],
  comoFeitoTexto: ['O site foi desenvolvido com o apoio do Claude Code, uma ferramenta de inteligência artificial da Anthropic. Os áudios usam voz sintética. As traduções foram feitas com apoio de inteligência artificial e as versões em árabe e francês seguem pendentes de revisão.', '', '', '', ''],
  // Página Privacidade: cada parágrafo começa com uma frase em negrito.
  privTexto: [
    ['**Seus dados ficam no seu aparelho.** O Acolhe não pede cadastro, login nem senha. O seu progresso, as suas escolhas em Ajustes e os textos que você escreve ficam salvos só no navegador deste aparelho. Quando você baixa uma trilha para estudar sem internet, o conteúdo também fica guardado só neste aparelho. Nada disso é enviado para o Acolhe.', '', '', '', ''],
    ['**Você decide o que enviar.** O relatório "Enviar ao professor" mostra só os seus resultados. Ele não leva o seu nome nem os seus textos. Você escolhe se quer enviar e para quem.', '', '', '', ''],
    ['**Sites e IAs de fora do Acolhe.** Algumas atividades abrem sites oficiais ou uma inteligência artificial (ChatGPT, Claude ou Gemini). Esses serviços têm regras próprias de privacidade. Não escreva nem fale seu nome completo, documentos, endereço, telefone ou dados do banco.', '', '', '', ''],
    // O Ditado Inverso usa o reconhecimento de fala do navegador (webkitSpeechRecognition, em js/app.js).
    ['**Ditado Inverso.** Para entender o que você fala, o Ditado Inverso usa o reconhecimento de voz do seu navegador. Em alguns navegadores, o áudio é enviado para a empresa do navegador para virar texto.', '', '', '', ''],
    ['**Para apagar seus dados.** Vá em Ajustes e toque em Apagar progresso. Se você apagar os dados do navegador, o progresso também é apagado.', '', '', '', '']
  ]
};

// Contatos da página Sobre.
var PG_EMAIL = 'sarahlyns.nicolau@gmail.com';
var PG_CONTATOS = [
  { ic: 'email', t: 'email', sub: PG_EMAIL, href: 'mailto:' + PG_EMAIL },
  { ic: 'documento', t: 'lattes', href: 'http://lattes.cnpq.br/7280734179303220', fora: true },
  { ic: 'linkedin', t: 'linkedin', href: 'https://www.linkedin.com/in/sarah-lyns/', fora: true }
];
// Foto da página Sobre (400 × 400 px). Enquanto o arquivo não existir, aparecem as iniciais.
var PG_FOTO = 'img/sarah-lyns.jpg';

// ── Ícones (traço de 24 × 24, no estilo do site) ──
var PG_IC = {
  globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z"/>',
  traducao: '<path d="M4 5h8M8 3v2M5.5 5c.6 3 2.6 5.4 5.5 6.5M10.5 5c-.6 3.2-2.8 5.6-6 7"/><path d="M12.5 21l4.25-10 4.25 10M14 17.5h5.5"/>',
  paleta: '<path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.9 1.3-1.9-.5-1.1 0-2.1 1.3-2.1H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11.5" r="1.1"/><circle cx="9.8" cy="7.3" r="1.1"/><circle cx="14.6" cy="7.3" r="1.1"/>',
  olhoriscado: '<path d="M3 3l18 18"/><path d="M10.6 6.1c.5-.1.9-.1 1.4-.1 6 0 9.5 6 9.5 6a16 16 0 0 1-3 3.6M6.3 7.6A16 16 0 0 0 2.5 12S6 18 12 18c1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  lua: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  lixeira: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  seta: '<path d="M9 6l6 6-6 6"/>',
  externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  celular: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  parceria: '<path d="M2.5 11.5L6 8l3 1.5L12 8l3.5 1 6 2.5"/><path d="M6 8l-3.5 6.5M21.5 11.5L18 15"/><path d="M8 14.5l2 2a1.4 1.4 0 0 0 2-2M10.5 13l2.5 2.5a1.4 1.4 0 0 0 2-2L12 10.6M12.5 16.5l1 1a1.4 1.4 0 0 0 2-2"/>',
  documento: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5a2.8 2.8 0 0 1 5.5 0V17"/>',
  pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  ferramenta: '<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L10.6 19.2a2.1 2.1 0 0 1-3-3l8.8-8.8a4 4 0 0 1-1.9-1.9z"/>',
  escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4.5"/>'
};

function pgEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function pgFmt(s) { return pgEsc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function pgIc(n, cls) { return '<svg class="' + (cls || 'aj-ic') + '" viewBox="0 0 24 24" aria-hidden="true">' + (PG_IC[n] || '') + '</svg>'; }
// Texto em português; a tradução (quando houver) vem embaixo, como nos outros textos.
function pgTr(arr) { return (typeof trh === 'function' && arr && arr.length > 1) ? trh(arr.slice(1, 5), 'all') : ''; }
function pgT(k) { return pgFmt(PG_TXT[k][0]); }
function pgP(arr, cls) { return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + pgFmt(arr[0]) + '</p>' + pgTr(arr); }

// ── Rodapé ──
function rodapeHtml() {
  var ap = typeof apres === 'function' && apres();
  var h = '<div class="rodape-in"><div class="rodape-marca">' + String(window.ICONE_ACOLHE || '').replace('role="img" aria-label="Acolhe"', 'aria-hidden="true"') + '<div><b>Acolhe</b><span>' + pgT('marca') + '</span></div></div>';
  h += '<nav class="rodape-links" aria-label="Links do rodapé">' +
    '<button data-pg="sobre" aria-haspopup="dialog">' + pgT('sobre') + '</button>' +
    '<button data-pg="contato" aria-haspopup="dialog">' + pgT('contato') + '</button>' +
    '<button data-pg="priv" aria-haspopup="dialog">' + pgT('priv') + '</button>' +
    // O Guia do Modo Professor continua no rodapé, só para docentes (e fora da apresentação).
    (typeof prof === 'function' && prof() && !ap ? '<button data-guia>' + pgT('guia') + '</button>' : '') +
    '</nav>';
  // A linha de avisos ("Seu progresso fica salvo neste aparelho. © 2026 Acolhe") foi retirada a pedido da autora (08/12/2026).
  // Os textos continuam em PG_TXT.aviso e PG_TXT.copy, caso ela queira trazer de volta.
  h += '</div>';
  return h;
}
function rodapePintar() { var r = document.getElementById('rodape'); if (r) r.innerHTML = rodapeHtml(); }

// ── Páginas Sobre e Privacidade ──
var PG = { aberta: null, volta: null };
function pgTopo(titulo) {
  return '<div class="aj-puxa" aria-hidden="true"></div><div class="aj-top"><h2 id="pgt" class="aj-t">' + titulo + '</h2>' +
    '<button class="aj-x" data-pg-fechar aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
}
function pgSec(id, ic, k) { return '<h3 class="aj-sec"' + (id ? ' id="' + id + '" tabindex="-1"' : '') + '>' + pgIc(ic) + '<span>' + pgT(k) + '</span></h3>'; }
function sobreHtml() {
  var h = pgTopo(pgT('sobre')) + pgP(PG_TXT.sobreTexto, 'pg-txt');
  h += pgSec('', 'pessoa', 'quemFez') + '<div class="pg-quem"><div class="pg-foto"><span aria-hidden="true">SL</span><img src="' + PG_FOTO + '" alt="Foto de Sarah Lyns" width="400" height="400"></div>' +
    '<div><b class="pg-nome">Sarah Lyns</b>' + pgP(PG_TXT.bio) + pgP(PG_TXT.orientacao, 'pg-ori') + '</div></div>';
  h += pgSec('pg-contato', 'email', 'contato') + pgP(PG_TXT.contatoTexto, 'pg-txt') + '<div class="pg-lista">' +
    PG_CONTATOS.map(function (c) {
      var sub = c.sub ? pgEsc(c.sub) : c.subK ? pgT(c.subK) : '';
      return '<a class="aj-row pg-link" href="' + pgEsc(c.href) + '"' + (c.fora ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + pgIc(c.ic) +
        '<span class="aj-tx">' + pgT(c.t) + (sub ? '<small class="aj-nota">' + sub + '</small>' : '') + (c.fora ? '<span class="sr"> (abre em outra aba)</span>' : '') + '</span>' +
        pgIc(c.fora ? 'externo' : 'seta') + '</a>';
    }).join('') + '</div>';
  h += pgSec('', 'ferramenta', 'comoFeito') + pgP(PG_TXT.comoFeitoTexto, 'pg-txt');
  return h;
}
function privHtml() {
  return pgTopo(pgT('priv')) + '<div class="pg-priv">' + PG_TXT.privTexto.map(function (p) { return pgP(p, 'pg-txt'); }).join('') + '</div>';
}
function pgPintar() {
  var r = document.getElementById('pgroot');
  if (!r) { r = document.createElement('div'); r.id = 'pgroot'; document.body.appendChild(r); }
  if (!PG.aberta) { r.innerHTML = ''; return; }
  var corpo = PG.aberta === 'priv' ? privHtml() : sobreHtml();
  r.innerHTML = '<div class="mdl" id="pgm"><div class="mp aj pg" role="dialog" aria-modal="true" aria-labelledby="pgt">' + corpo + '</div></div>';
  // Foto: se o arquivo ainda não existe, ficam as iniciais.
  var img = r.querySelector('.pg-foto img');
  if (img) {
    var falhou = function () { img.remove(); };
    if (img.complete && !img.naturalWidth) falhou(); else img.addEventListener('error', falhou);
  }
}
function pgAbrir(qual, botao) {
  PG.aberta = qual === 'contato' ? 'sobre' : qual; PG.volta = botao || null;
  pgPintar();
  var alvo = qual === 'contato' ? document.getElementById('pg-contato') : document.querySelector('#pgm .aj-x');
  if (alvo) { if (qual === 'contato') alvo.scrollIntoView({ block: 'start' }); alvo.focus(); }
}
function pgFechar() {
  PG.aberta = null; pgPintar();
  var v = PG.volta && document.body.contains(PG.volta) ? PG.volta : (PG.volta && PG.volta.dataset && document.querySelector('[data-pg="' + PG.volta.dataset.pg + '"]'));
  if (v) v.focus();
  PG.volta = null;
}

document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-pg]');
  if (b) { pgAbrir(b.dataset.pg, b); return; }
  if (e.target.closest && e.target.closest('[data-pg-fechar]')) { pgFechar(); return; }
  if (e.target.id === 'pgm') pgFechar();
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && PG.aberta) pgFechar(); });
// No celular, arrastar o topo da página para baixo fecha.
(function () {
  var ini = null;
  document.addEventListener('pointerdown', function (e) {
    var z = e.target.closest && e.target.closest('#pgm .aj-puxa, #pgm .aj-top');
    if (!z || e.target.closest('.aj-x') || window.innerWidth >= 700) return;
    ini = { y: e.clientY, p: document.querySelector('#pgm .mp') };
  });
  document.addEventListener('pointermove', function (e) { if (!ini || !ini.p) return; var dy = Math.max(0, e.clientY - ini.y); ini.p.style.transform = 'translateY(' + dy + 'px)'; ini.dy = dy; });
  document.addEventListener('pointerup', function () { if (!ini) return; var f = (ini.dy || 0) > 90; if (ini.p) ini.p.style.transform = ''; ini = null; if (f) pgFechar(); });
  document.addEventListener('pointercancel', function () { if (ini && ini.p) ini.p.style.transform = ''; ini = null; });
})();
