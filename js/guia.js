// Guia do Modo Professor: abertura e 5 passos, que iluminam partes da tela.
// Aparece sozinho na primeira vez que o Modo Professor é escolhido neste aparelho.
// Depois, pode ser aberto de novo pelo link "Guia Modo Professor", no rodapé da página inicial. O texto de cada passo fica em GUIA, abaixo.
// A numeração fica só no contador ("Passo 1 de 5"): não ponha números nos títulos.

IC.aberto = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>';
IC.aparelhos = '<rect x="2" y="5" width="14" height="10" rx="1"/><path d="M6 19h6M9 15v4"/><rect x="17" y="9" width="5" height="11" rx="1"/>';
IC.caminhos = '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>';

// alvo: a parte da tela iluminada no passo. Sem alvo, a janela fica no centro.
// aviso: quadro em destaque abaixo do texto.
var GUIA = [
  { alvo: null, ic: 'sob',
    t: 'Bem-vindo ao Modo Professor do Acolhe!',
    sub: 'Guia rápido',
    d: 'Olá, docente! O Acolhe foi pensado para apoiar suas aulas de Português como Língua de Acolhimento e o seu planejamento. Veja, em 5 passos, como o ambiente funciona.' },
  { alvo: null, ic: 'coracao',
    t: 'Princípios do PLAc',
    d: 'O Português como Língua de Acolhimento parte das necessidades reais de pessoas migrantes e em situação de refúgio. Com base na abordagem comunicativa, a língua é ensinada a partir de situações reais do dia a dia, para que o estudante ganhe autonomia e participe da sociedade brasileira, com respeito à sua cultura e às suas experiências.',
    aviso: '<b>Pré-requisito:</b> o Acolhe é para estudantes que já conhecem o alfabeto latino. O ambiente não trabalha a alfabetização.' },
  { alvo: '.trilhas', ic: 'caminhos',
    t: 'Trilhas independentes e materiais docentes',
    d: 'Nenhuma aula bloqueia outra: o estudante pode ir direto ao que precisa com urgência. Em cada trilha, você encontra a Sequência Didática e pode gerar a declaração de participação de quem concluiu.' },
  { alvo: '.pmodo', ic: 'perfil',
    t: 'Os dois modos: Estudante e Professor',
    d: 'O Acolhe tem o Modo Estudante e o Modo Professor. No modo em que você está, você consegue preparar a aula: consultar a Sequência Didática, o Plano de aula e os materiais docentes, e escolher quais itens a turma vai ver. Ao tocar em "Começar aula", a tela fica pronta para projetar.' },
  { alvo: null, ic: 'aparelhos',
    t: 'No celular, no computador e sem internet',
    d: 'O Acolhe funciona no celular e no computador. Quem tem pouca internet pode baixar uma trilha e estudar sem conexão. Vídeos, links externos e atividades com IA continuam precisando de internet.' },
  { alvo: '.brand', ic: 'aberto',
    t: 'Sem cadastro, com progresso no aparelho',
    d: 'Este ambiente virtual não pede login nem senha. Por isso, o progresso de cada estudante fica salvo só no navegador do aparelho dele. Se ele trocar de aparelho ou apagar os dados do navegador, o progresso não acompanha. Para saber como foi o estudo, peça que ele toque em "Enviar ao professor", na página da trilha.' }
];

var guiaPasso = -1, guiaVoltaFoco = null;

function guiaAbrir() {
  if (!prof() || apres()) return;
  guiaVoltaFoco = document.activeElement;
  var r = document.createElement('div');
  r.id = 'guia';
  r.innerHTML = '<div class="gp"></div><div class="gp"></div><div class="gp"></div><div class="gp"></div><div class="gluz"></div>' +
    '<div class="gcard" role="dialog" aria-modal="true" aria-labelledby="gtit" tabindex="-1"></div>';
  document.body.appendChild(r);
  $('#app').inert = true;
  r.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    e.stopPropagation();
    var g = b.dataset.g;
    if (g === 'prox') guiaIr(guiaPasso + 1);
    else if (g === 'volta') guiaIr(guiaPasso - 1);
    else guiaFechar();
  });
  guiaIr(0);
}

function guiaFechar() {
  var r = $('#guia');
  if (r) r.remove();
  $('#app').inert = false;
  guiaPasso = -1;
  S.guia = true; save();
  var f = guiaVoltaFoco && document.body.contains(guiaVoltaFoco) ? guiaVoltaFoco : $('[data-set-open]');
  if (f) f.focus();
}

function guiaIr(n) {
  var p = GUIA[n], ult = n === GUIA.length - 1;
  guiaPasso = n;
  var c = $('#guia .gcard');
  c.innerHTML =
    (n ? '<p class="gn">Passo ' + n + ' de ' + (GUIA.length - 1) + '</p>' : '') +
    '<div class="gtop"><span class="gic">' + icone(p.ic, 1) + '</span>' +
    '<div>' + '<h2 id="gtit">' + p.t + '</h2>' + (p.sub ? '<p class="gsub">' + p.sub + '</p>' : '') + '</div></div>' +
    '<p class="gd">' + p.d + '</p>' + (p.aviso ? '<p class="gaviso">' + p.aviso + '</p>' : '') +
    '<div class="gbt">' +
      (ult ? '' : '<button class="glnk" data-g="pular">Pular guia</button>') +
      '<span class="gesp"></span>' +
      (n ? '<button class="chip" data-g="volta">Voltar</button>' : '') +
      (ult ? '<button class="go" data-g="fim">' + icone('play') + 'Entendi! Vamos começar</button>'
           : '<button class="go" data-g="prox">' + (n ? 'Próximo' : 'Começar') + '</button>') +
    '</div>';
  var el = p.alvo && $(p.alvo);
  if (el) {
    var topo = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, topo - 90), behavior: 'instant' });
  }
  guiaPosicionar();
  c.focus();
}

// Calcula onde fica a luz e onde fica a janela. Roda de novo ao girar o celular ou rolar a tela.
function guiaPosicionar() {
  if (guiaPasso < 0) return;
  var p = GUIA[guiaPasso], el = p.alvo && $(p.alvo);
  var vw = document.documentElement.clientWidth, vh = window.innerHeight;
  var c = $('#guia .gcard'), cw = Math.min(420, vw - 32);
  c.style.width = cw + 'px';
  var ch = c.offsetHeight, x, y, h = null;
  if (el) {
    var r = el.getBoundingClientRect(), f = 6;
    h = { x: r.left - f, y: r.top - f, w: r.width + f * 2, h: r.height + f * 2 };
    x = Math.min(Math.max(16, r.left + r.width / 2 - cw / 2), vw - cw - 16);
    if (vh - (h.y + h.h) >= ch + 28) y = h.y + h.h + 14;
    else if (h.y >= ch + 28) y = h.y - ch - 14;
    else {
      // A parte iluminada é alta demais: a janela fica embaixo e a luz vai até ela.
      y = vh - ch - 16;
      h.h = Math.max(0, Math.min(h.h, y - 14 - h.y));
    }
    if (h.y < 0) { h.h += h.y; h.y = 0; }
    h.x = Math.max(0, h.x); h.w = Math.min(h.w, vw - h.x);
  } else {
    x = (vw - cw) / 2;
    y = Math.max(16, (vh - ch) / 2);
  }
  var luz = $('#guia .gluz');
  if (!h || h.h <= 0) { h = { x: vw / 2, y: vh / 2, w: 0, h: 0 }; luz.style.opacity = 0; }
  else luz.style.opacity = 1;
  var gp = document.querySelectorAll('#guia .gp');
  guiaRet(gp[0], 0, 0, vw, h.y);
  guiaRet(gp[1], 0, h.y + h.h, vw, vh - h.y - h.h);
  guiaRet(gp[2], 0, h.y, h.x, h.h);
  guiaRet(gp[3], h.x + h.w, h.y, vw - h.x - h.w, h.h);
  guiaRet(luz, h.x, h.y, h.w, h.h);
  c.style.left = x + 'px';
  c.style.top = y + 'px';
}

function guiaRet(e, x, y, w, h) {
  e.style.left = x + 'px'; e.style.top = y + 'px';
  e.style.width = Math.max(0, w) + 'px'; e.style.height = Math.max(0, h) + 'px';
}

window.addEventListener('resize', guiaPosicionar);
window.addEventListener('scroll', guiaPosicionar, { passive: true });
document.addEventListener('keydown', function (e) {
  if (guiaPasso < 0) return;
  if (e.key === 'Escape') { e.stopPropagation(); guiaFechar(); return; }
  if (e.key !== 'Tab') return;
  // Mantém o teclado dentro da janela do guia.
  var bs = document.querySelectorAll('#guia .gcard button');
  if (!bs.length) return;
  var pri = bs[0], ult = bs[bs.length - 1];
  if (e.shiftKey && (document.activeElement === pri || document.activeElement === $('#guia .gcard'))) { e.preventDefault(); ult.focus(); }
  else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
}, true);

// Quem já usava o Modo Professor antes do guia também o vê uma vez.
if (prof() && !apres() && !S.guia) guiaAbrir();
