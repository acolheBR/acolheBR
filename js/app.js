var LN={en:"English",es:"Español",fr:"Français",ar:"العربية"},LI={en:1,es:2,fr:3};
// perfil: "estudante" | "professor". fase (só do professor): "preparacao" | "apresentacao".
// ocultas: atividades escondidas da turma, por aula. emAula: aula em apresentação. Valem só neste aparelho.
var S={level:"ini",lang:"",tema:"claro",perfil:"estudante",fase:"preparacao",ocultas:{},emAula:null,planos:{},mod:null,tab:"w",hide:false,qi:0,sc:0,ans:null,done:false,sim:{},prog:{},dn:{},tr:null};
// Dados salvos no aparelho. A chave antiga só existe para trazer o progresso de quem já usava o site.
var CHAVE="acolhe",CHAVE_ANTIGA="casaaberta";
function migrarDados(){var novo=localStorage.getItem(CHAVE);if(novo)return novo;var antigo=localStorage.getItem(CHAVE_ANTIGA);if(!antigo)return null;JSON.parse(antigo);localStorage.setItem(CHAVE,antigo);if(localStorage.getItem(CHAVE)===antigo)localStorage.removeItem(CHAVE_ANTIGA);return antigo}
try{var sv=JSON.parse(migrarDados()||"null");if(sv){S.prog=sv.prog||{};S.dn=sv.dn||{};S.lang=LN[sv.lang]?sv.lang:"";/* sem idioma salvo: só português */S.level=sv.level||"ini";S.hide=!!sv.hide;S.perfil=sv.perfil==="professor"?"professor":"estudante";S.fase=sv.fase==="apresentacao"?"apresentacao":"preparacao";S.ocultas=sv.ocultas||{};S.emAula=sv.emAula||null;S.tema=sv.tema==="escuro"?"escuro":"claro";S.guia=!!sv.guia}}catch(e){}
// O site abre no fundo claro, mesmo em aparelhos no modo escuro. O fundo escuro é escolhido em Ajustes.
function aplicarTema(){document.documentElement.setAttribute("data-theme",S.tema==="escuro"?"dark":"light")}
aplicarTema();
function save(){try{localStorage.setItem(CHAVE,JSON.stringify({dn:S.dn,prog:S.prog,lang:S.lang,level:S.level,hide:S.hide,tema:S.tema,perfil:S.perfil,fase:S.fase,ocultas:S.ocultas,emAula:S.emAula,guia:!!S.guia}))}catch(e){}}
function prof(){return S.perfil==="professor"}
function apres(){return prof()&&S.fase==="apresentacao"}
function visiveis(l){var o=S.ocultas[l.id]||{};return l.ativ.filter(function(a){return !o[a]})}
// Toca o áudio da frase. Se não houver áudio ou ele falhar, usa a voz do navegador.
var falaAtual=null;
function vozNavegador(t){try{var u=new SpeechSynthesisUtterance(t);u.lang="pt-BR";u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function say(t){t=limparFala(t);if(falaAtual){falaAtual.pause();falaAtual=null}try{speechSynthesis.cancel()}catch(e){}
var arq=window.AUDIOS&&AUDIOS[t];if(!arq){vozNavegador(t);return}
var a=new Audio('audio/'+arq),caiu=false;falaAtual=a;
function reserva(){if(caiu||falaAtual!==a)return;caiu=true;vozNavegador(t)}
a.onerror=reserva;var p=a.play();if(p&&p.catch)p.catch(function(e){if(e.name!=='AbortError')reserva()})}
function $(s){return document.querySelector(s)}
function langChips(){return '<div class="langs" role="group" aria-label="Idioma de apoio">Apoio:'+Object.keys(LN).map(function(k){return '<button class="chip" data-l="'+k+'" aria-pressed="'+(S.lang===k)+'">'+LN[k]+'</button>'}).join("")+'</div>'}
try{MODS.forEach(function(m){if(S.prog[m.id]!=null&&!S.dn[m.id+":quiz"])S.dn[m.id+":quiz"]=true})}catch(e){}
// Ícones desenhados, que acompanham a cor do texto.
var IC={ajustes:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>',perfil:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',idioma:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z"/>',nivel:'<path d="M5 20v-5M12 20V10M19 20V4"/>',aparencia:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>'};
IC.sob='<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>';IC.bur='<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>';IC.coracao='<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>';IC.sau=IC.coracao+'<path d="M7 12h3l1.5-3 2 5 1.5-2h2"/>';IC.tra='<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>';IC.est='<path d="M12 6c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v15"/>';IC.livro=IC.est;IC.cel='<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M7 8h10M7 11h6"/><circle cx="16" cy="16" r="3"/><path d="M14.5 18.5L14 22l2-1 2 1-.5-3.5"/>';IC.fin='<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>';IC.cid='<path d="M3 21h18M5 21V7l6-3v17M11 21V10l8 2v9M8 9v.01M8 13v.01M8 17v.01M15 15v.01M15 18v.01"/>';IC.som='<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>';IC.estrela='<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>';IC.check='<path d="M5 13l4 4L19 7"/>';IC.play='<path d="M7 4l13 8-13 8z" fill="currentColor"/>';IC.pausa='<path d="M8 5v14M16 5v14"/>';IC.passado='<path d="M11 6l-7 6 7 6zM20 6l-7 6 7 6z"/>';IC.futuro='<path d="M13 6l7 6-7 6zM4 6l7 6-7 6z"/>';IC.fala='<path d="M4 5h16v11H9l-5 4z"/>';IC.mic='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';IC.chave='<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>';IC.porta='<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M3 21h18M14 12v.01"/>';IC.ideia='<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>';IC.letras='<path d="M3 18L8 6l5 12M5 14h6M16 6v12M16 12h3a3 3 0 0 1 0 6h-3"/>';IC.lapis='<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>';IC.robo='<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13v2M15 13v2M2 13v3M22 13v3"/>';IC.alvo='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>';IC.lupa='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';IC.copiar='<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/>';IC.recarregar='<path d="M20 11a8 8 0 0 0-14-5L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4"/>';IC.peca='<path d="M4 8h4.5a3 3 0 1 1 6 0H19v4.5a3 3 0 1 1 0 6V21H4z"/>';IC.tempo='<path d="M7 3h10M7 21h10M8 3v4l4 5 4-5V3M8 21v-4l4-5 4 5v4"/>';IC.frasco='<path d="M10 3h4M11 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L13 9V3M8 15h8"/>';
// so: ícone sem espaço à direita, para usar sozinho ou no meio de uma frase.
function icone(n,so){return '<svg class="ico'+(so?' so':'')+'" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>'}
// Logo: a porta faz o papel do "A" de Acolhe.
// Desenho da Opção 1 do logotipo (porta-letra).
var LOGO='<svg class="logo-porta" viewBox="0 0 67 81" aria-hidden="true"><path d="M59 81 V29.5 A25.5 25.5 0 0 0 8 29.5 V69 Q8 77 16 77 H59" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/><circle cx="46" cy="52" r="4" fill="currentColor"/></svg><span aria-hidden="true">colhe</span>';
// Ícone do Acolhe (o mesmo da aba do navegador), usado no rodapé.
var ICONE_ACOLHE='<svg class="foot-ic" viewBox="0 0 120 120" role="img" aria-label="Acolhe"><rect width="120" height="120" rx="30" fill="var(--logo)"/><svg x="24" y="16.5" width="72" height="87" viewBox="0 0 67 81"><path d="M59 81 V29.5 A25.5 25.5 0 0 0 8 29.5 V69 Q8 77 16 77 H59" fill="none" stroke="#FBF4EC" stroke-width="9" stroke-linejoin="round"/><circle cx="46" cy="52" r="5" fill="#FBF4EC"/></svg></svg>';
function head(){var ap=apres();return '<header class="top">'+(ap?'<span class="brand" role="img" aria-label="Acolhe">'+LOGO+'</span>':'<button class="brand" data-home aria-label="Acolhe, início">'+LOGO+'</button>')+'<div class="tbr">'+(prof()&&!ap?pmodoHtml():'')+'<button class="chip ajustes" data-set-open aria-haspopup="dialog">'+icone('ajustes')+'Ajustes</button></div></header>'}
// Botão "Modo Professor ▾" (só na preparação do Modo Professor) e o menu dele.
// No celular estreito, o nome some da tela e fica só para o leitor de tela (aria-label).
function pmodoHtml(){var ab=!!S.pmenu;
return '<div class="pmodo-w"><button class="pmodo" data-pmodo aria-expanded="'+ab+'" aria-controls="pmenu" aria-label="Modo Professor, fase de preparação">'+(window.PROF_IC?'<svg viewBox="0 0 24 24" aria-hidden="true">'+PROF_IC+'</svg>':'')+'<span class="pmodo-t" aria-hidden="true">Modo Professor</span><svg class="pmodo-s" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>'+
(ab?'<div class="pmenu" id="pmenu"><div class="pmenu-f"><b>Fase atual: Preparação</b><span>Preparação: você vê os materiais do professor.</span><span>Apresentação: a tela fica pronta para projetar.</span></div><button class="pmenu-b" data-sairprof>Voltar ao Modo Estudante</button></div>':'')+'</div>'}
var ACT={palavras:{t:'Palavras-chave',manual:1,r:function(m){return wordsView(m)}},dialogo:{t:'Diálogos',manual:1,r:function(m){return dlgView(m)}},chave:{t:'Do livro para a rua',r:function(){return kView()}},ditado:{t:'Ditado inverso',r:function(){return voiceView()}},linha:{t:'Linha do tempo',r:function(){return tlView()}},gram:{t:'Gramaticando',r:function(){return gmView()}},sim:{t:'Simulação',r:function(m){return simView(m)}},caca:{t:'Caça-repetições',r:function(){return crView()}},quiz:{t:'Na ponta da língua',r:function(m){return quiz(m)}}};
function findLes(id){for(var i=0;i<TR.length;i++){var a=TR[i].aulas;for(var j=0;j<a.length;j++)if(a[j].id===id)return{tr:TR[i],les:a[j]}}return null}
function isDone(l,a){return !!S.dn[l+':'+a]}
function lesCount(l){return l.ativ.filter(function(a){return isDone(l.id,a)}).length}
function lesDone(l){return l.ativ.length>0&&lesCount(l)===l.ativ.length}
function trCount(tr){var av=tr.aulas.filter(function(l){return !l.dev});return[av.filter(lesDone).length,av.length]}
// Trilha fechada: "Em breve" (breve) ou ainda sem nenhuma aula (dev). Não abre e não conta no progresso.
function fechada(tr){return !!(tr&&(tr.breve||tr.dev))}
function pct(){var n=0,t=0;TR.forEach(function(tr){if(fechada(tr))return;tr.aulas.forEach(function(l){if(l.dev)return;t+=l.ativ.length;n+=lesCount(l)})});return t?Math.round(n/t*100):0}
function markDone(a){if(!S.mod||prof())return;var k=S.mod+':'+a;if(!S.dn[k]){S.dn[k]=true;save();refreshProg()}}
function ckHtml(l,a){return isDone(l,a)?'✓ Concluída':'Pendente'}
function mkLabel(l,a){return isDone(l,a)?'✓ Feita':'Marcar como feita'}
function progHtml(l){var n=lesCount(l),T=l.ativ.length;return '<div class="bar" role="progressbar" aria-valuenow="'+Math.round(n/T*100)+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+Math.round(n/T*100)+'%"></i></div><small>'+n+'/'+T+' atividades concluídas'+(n===T?' · Aula concluída! '+icone('estrela',1):'')+'</small>'}
function refreshProg(){var f=findLes(S.mod);if(!f)return;var l=f.les,p=$('#lprog');if(p)p.innerHTML=progHtml(l);l.ativ.forEach(function(a){var b=$('[data-ck="'+a+'"]');if(b){b.textContent=ckHtml(l.id,a);b.className='ck'+(isDone(l.id,a)?' on':'')}var k=$('[data-mk="'+a+'"]');if(k){k.textContent=mkLabel(l.id,a);k.setAttribute('aria-pressed',isDone(l.id,a))}})}
function wordsView(m){var h='<div class="tools"><span>Toque em '+icone('som',1)+' para ouvir.</span></div>';m.w.forEach(function(w,i){var tw=S.lang==="ar"?(AR[w[0]]||w[1]):w[LI[S.lang]];/* palavra sem tradução (de propósito): só o português */h+='<div class="w"><button class="say" data-say="'+i+'" aria-label="Ouvir: '+w[0]+'">'+icone('som',1)+'</button><div><div class="pt">'+w[0]+'</div>'+(tw?'<div class="gl'+(S.hide?' hid':'')+'"'+(S.lang==="ar"?' dir="rtl" lang="ar"':'')+'>'+tw+'</div>':'')+'</div></div>'});return h+(window.itAssocHtml?itAssocHtml(m):'')}
var AV={1:'<ellipse cx="20" cy="19" rx="11" ry="13"/><path d="M5 40c1-9 7-13 15-13s14 4 15 13z"/>',2:'<circle cx="20" cy="8" r="4.5"/><circle cx="20" cy="18" r="8.5"/><path d="M5 40c1-9 7-13 15-13s14 4 15 13z"/>'};
function avatar(n){return '<span class="av av'+n+'" aria-hidden="true"><svg viewBox="0 0 40 40">'+AV[n]+'</svg></span>'}
// "Você" fica à direita. Num diálogo sem "Você", vai à direita a segunda pessoa que falar.
// Situação do diálogo (opcional, campo "dialogoSituacao" da aula), com tradução, acima das falas.
function dlgSit(m){var s=(ATIV[m.id]||{}).dialogoSituacao;return s&&window.itTrl?'<div class="goal"><b>Situação:</b> '+itFmt(s[0])+itTrl(s.slice(1,5))+'</div>':''}
function dlgView(m){return dlgSit(m)+dlgView0(m)}
function dlgView0(m){var eu=m.d.some(function(l){return l[0]==="Você"})?"Você":(m.d.find(function(l){return l[0]!==m.d[0][0]})||[])[0];return '<div class="dlg">'+m.d.map(function(l,i){var me=l[0]===eu;return '<div class="fala'+(me?' eu':'')+'">'+avatar(me?2:1)+'<div class="b"><b>'+l[0]+'</b>'+l[1]+'<button data-sayd="'+i+'" aria-label="Ouvir">'+icone('som',1)+'</button>'+trh(DT[m.id]&&DT[m.id][i],'some')+'</div></div>'}).join("")+'</div><p class="gl">Pratique em voz alta: leia as falas de “Você”.</p>'}
// Instrução curta do cartão fechado: igual em todas as aulas.
var ACTD={palavras:'Leia e ouça as palavras da aula.',dialogo:'Leia e ouça a conversa.',chave:'Escolha o jeito certo de falar.',ditado:'Fale e veja o que o sistema entendeu.',linha:'Escreva sobre passado, presente e futuro.',gram:'Aprenda uma regra e pratique.',sim:'Converse com a IA numa situação real.',caca:'Encontre palavras repetidas no seu texto.',quiz:'Responda e veja se acertou.'};
// Itens novos ficam em js/itens.js e entram aqui na lista de atividades.
Object.keys(window.ITENS||{}).forEach(function(k){ACT[k]=ITENS[k];ACTD[k]=ITENS[k].d});
// Atividade "escuta2" usa o mesmo item de "escuta".
function actTipo(a){return ACT[a]?a:a.replace(/\d+$/,'')}
S.open={};S.pvh={};
// Campos de cada cartão: [nome do campo, rótulo, extra]. extra.op: só aparece se preenchido.
// extra.tp: campo com o tempo da etapa. extra.hab: etiquetas de habilidades.
var PLANOS={aula:{t:'Plano de aula',d:'Objetivo, materiais, tempo e as etapas: aquecimento, desenvolvimento e fechamento.',c:[['objetivo','Objetivo'],['prerequisito','Pré-requisito',{op:1}],['materiais','Materiais'],['alertaOnline','Alerta para o on-line',{op:1,alerta:1}],['tempo','Tempo total'],['aquecimento','Aquecimento',{tp:'tempoAquecimento'}],['desenvolvimento','Desenvolvimento',{tp:'tempoDesenvolvimento'}],['fechamento','Fechamento',{tp:'tempoFechamento'}],['conducao','Sugestão de condução',{op:1}]]},trilha:{t:'Sequência Didática',d:'Objetivos, público-alvo, ordem das aulas, tempo e habilidades.',c:[['objetivo','Objetivo geral'],['objetivosComunicativos','Objetivos comunicativos'],['publico','Público-alvo',{fixo:'<span class="prereq">Pré-requisito: conhecer o alfabeto latino (o Acolhe não trabalha a alfabetização).</span>'}],['ordem','Ordem das aulas'],['tempo','Tempo total estimado'],['habilidades','Habilidades trabalhadas',{hab:1}],['habilidadesPorAula','Habilidades por aula',{op:1}]]}};
var HABS=['Compreensão oral','Compreensão escrita','Produção oral','Produção escrita'];
function habNorm(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim()}
function planoCampo(p,c){var x=c[2]||{},v=p[c[0]];
if(x.hab){var lst=(v||[]).map(habNorm),tem=HABS.filter(function(h){return lst.indexOf(habNorm(h))>-1});return tem.length?'<span class="habs">'+tem.map(function(h){return '<span class="hab">'+icone('check',1)+h+'</span>'}).join('')+'</span>':null}
return v?planoRico(v):null}
// Texto do plano: aceita **negrito**, listas (['...','...']), passos com subitens
// ({texto, presencial, online}) e grupos por formato ({presencial:[], online:[], ambos:[]}).
var PFORM=[['presencial','Presencial'],['online','On-line'],['ambos','Nos dois formatos']];
function pmd(s){return String(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*]+?)\*/g,'$1<i>$2</i>')}
function pSub(o){return PFORM.filter(function(f){return o[f[0]]}).map(function(f){var x=o[f[0]];return '<li><b>'+f[1]+':</b> '+(x.join?x.map(pmd).join('; '):pmd(x))+'</li>'}).join('')}
function planoRico(v){if(typeof v==='string')return pmd(v);
if(v.join){var num=v.some(function(x){return typeof x==='object'});return '<'+(num?'ol':'ul')+' class="plist">'+v.map(function(x){if(typeof x==='string')return '<li>'+pmd(x)+'</li>';var s=pSub(x);return '<li>'+pmd(x.texto||'')+(s?'<ul class="psub">'+s+'</ul>':'')+'</li>'}).join('')+'</'+(num?'ol':'ul')+'>'}
return '<ul class="plist">'+pSub(v)+'</ul>'}
// O conteúdo vem do campo "plano" da aula ou "sequencia" da trilha. Sem ele, o cartão mostra o que falta preencher.
function planoCard(tipo,id,p){p=p||{};var P=PLANOS[tipo],k=tipo+':'+id,op=!!S.planos[k];
return '<section class="atv pcard'+(op?' open':'')+'"><div class="ac"><h3 class="ac-h"><button class="ac-main" data-plano="'+k+'" aria-expanded="'+op+'"><span class="ac-t">'+(window.profIc?profIc():'')+P.t+'</span>'+(op?'':'<span class="ac-d">'+P.d+'</span>')+'</button></h3><div class="ac-act"><button class="chip ac-ex" data-plano="'+k+'" tabindex="-1" aria-hidden="true"><span class="ic">'+(op?'⤡':'⤢')+'</span><span class="lb"> '+(op?'Recolher':'Expandir')+'</span></button></div></div>'+(op?'<div class="atv-b plano-b">'+P.c.map(function(c){var x=c[2]||{},v=planoCampo(p,c);if(x.op&&!v)return '';var tp=x.tp&&p[x.tp];if(x.alerta)return '<div class="palerta"><b>'+c[1]+':</b> '+v+'</div>';return (x.tp?'<h4 class="pet">'+c[1]+(tp?' <span class="ptp">'+itIcone('relogio','ico')+tp+'</span>':'')+'</h4><div class="pval">':'<div class="pval"><b>'+c[1]+':</b> ')+(x.fixo||'')+(v||'<span class="gl">a preencher.</span>')+'</div>'}).join('')+'</div>':'')+'</section>'}
// Palavras-chave com associação tem outra instrução.
function actInstr(l,a){if(a==='palavras'&&(ATIV[l.id]||{}).associacao)return 'Ligue as palavras aos significados.';return ACTD[actTipo(a)]||''}
// Dentro do item aberto: o título próprio do item (itens novos) e a descrição própria da aula, se houver.
function actTopo(a){var c=CX[a]||{},A=ACT[actTipo(a)]||{};return (A.novo&&c.titulo?'<h3 class="sh ittit">'+esc(c.titulo)+'</h3>'+(c.tituloTrad?trh(c.tituloTrad,'all'):''):'')+/* tituloTrad (opcional): tradução do título do item */(c.descricao&&c.descricao!==c.titulo?'<p class="itdesc">'+c.descricao+'</p>':'')}
function actCard(l,m,a){var A=ACT[actTipo(a)],op=!!S.open[a],dn=isDone(l.id,a),hid=!!S.pvh[a],pr=prof(),prep=pr&&!apres(),oc=!!(S.ocultas[l.id]||{})[a];
var h='<section class="atv'+(op?' open':'')+(prep&&oc?' oculta':'')+'" id="sec-'+a+'"><div class="ac"><h3 class="ac-h"><button class="ac-main" data-ex="'+a+'" aria-expanded="'+op+'"'+(op?' aria-controls="body-'+a+'"':'')+'><span class="ac-t">'+(window.itIcone&&IT_TIPO_IC[actTipo(a)]?itIcone(IT_TIPO_IC[actTipo(a)],'ico ac-ic'):'')+A.t+'</span>'+(pr?'':'<span class="ck'+(dn?' on':'')+'" data-ck="'+a+'">'+ckHtml(l.id,a)+'</span>')+(!op&&!hid?'<span class="ac-d">'+actInstr(l,a)+'</span>':'')+'</button></h3><div class="ac-act">';

if(prep)h+=(window.profOlho?profOlho(a,oc):'');
h+='<button class="chip ac-ex" data-ex="'+a+'" tabindex="-1" aria-hidden="true"><span class="ic">'+(op?'⤡':'⤢')+'</span><span class="lb"> '+(op?'Recolher':'Expandir')+'</span></button></div></div>';
// Material do professor (barra embaixo do item): ver js/professor.js.
var pextra=prep&&window.profExtras?profExtras(l,a,a==='linha'?'Cada estudante pode fazer esta atividade no próprio aparelho, ou você pode fazer um exemplo na frente da turma.':''):'';
if(op){h+='<div class="atv-b" id="body-'+a+'">'+actTopo(a)+A.r(m,a)+(A.manual&&!pr&&!(a==='palavras'&&(ATIV[l.id]||{}).associacao)?'<p><button class="chip" data-mk="'+a+'" aria-pressed="'+dn+'">'+mkLabel(l.id,a)+'</button></p>':'')+'</div>'}
return h+pextra+'</section>'}
function home(){
var h=head()+'<section class="hero"><h1>Bem-vindo! <em>Vamos aprender português?</em></h1><p>Um lugar pensado para acolher a sua jornada no Brasil. Use as atividades para ir praticando no seu tempo e aprender a língua do dia a dia sem complicações.</p></section>';
h+=(prof()?'':'<div class="bar" role="progressbar" aria-valuenow="'+pct()+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct()+'%"></i></div><small>Seu progresso: '+pct()+'%</small>')+'<div class="grid trilhas">';
TR.forEach(function(tr){var topo='<span class="tc-top"><span class="n">'+icone(tr.id,1)+'</span><h3>'+tr.t+'</h3><small>'+tr.d+'</small></span>';if(fechada(tr)){var ft=tr.breve?'Em breve':'Trilha em desenvolvimento';h+='<div class="tc dev" role="group" aria-label="'+tr.t+' — '+ft.toLowerCase()+'">'+topo+'<span class="tc-bot"><span class="badge dim">'+ft+'</span></span></div>';return}
var c=trCount(tr),ok=c[1]>0&&c[0]===c[1];h+='<button class="tc tc-'+tr.id+'" data-tr="'+tr.id+'">'+topo+(prof()?'':'<span class="tc-bot">'+(c[1]?'<span class="badge'+(ok?'':' prog')+'">'+(ok?'✓ ':'')+c[0]+'/'+c[1]+' concluídas</span>':'<span class="badge dim">Aulas em desenvolvimento</span>')+'</span>')+'</button>'});
h+='</div>';/* O rodapé (marca, links e avisos) fica em js/paginas.js, em todas as páginas. */
return h}
// Número da aula na trilha. Se a primeira aula for a Aula 0, a contagem começa em 0.
function aulaN(tr,i){return i+(tr.aulas[0]&&tr.aulas[0].num===0?0:1)}
function trailPage(){var tr=TR.find(function(x){return x.id===S.tr}),c=trCount(tr),pr=prof();
var h=head()+'<button class="back" data-home>← Todas as trilhas</button><div class="mh"><h2>'+icone(tr.id)+tr.t+'</h2></div><p class="gl">'+tr.d+'</p>'+(pr?planoCard('trilha',tr.id,tr.sequencia):!c[1]?'':'<div class="bar" role="progressbar" aria-valuenow="'+(c[1]?Math.round(c[0]/c[1]*100):0)+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+(c[1]?Math.round(c[0]/c[1]*100):0)+'%"></i></div><small>'+c[0]+'/'+c[1]+' aulas concluídas</small>')+'<div class="grid">';
tr.aulas.forEach(function(l,i){if(l.dev){h+='<div class="card dev" role="group" aria-label="'+l.t+' — em desenvolvimento"><span class="n">'+aulaN(tr,i)+'</span><span><h3>'+l.t+'</h3></span><span class="badge dim">Em desenvolvimento</span></div>';return}
var m=MODS.find(function(x){return x.id===l.id}),n=lesCount(l),T=l.ativ.length,ok=lesDone(l);h+='<button class="card" data-m="'+l.id+'"><span class="n">'+aulaN(tr,i)+'</span><span><h3>'+l.t+'</h3></span>'+(pr?'':'<span class="badge'+(ok?'':' prog')+'">'+(ok?'✓ ':'')+n+'/'+T+'</span>')+'</button>'});
// Botão "Baixar conteúdo" (modo offline, js/offline.js), abaixo de todas as aulas.
// Ao lado: "Enviar ao professor" (estudante) ou "Gerar declaração" (professor). Ver js/relatorio.js.
var ext=c[1]&&!apres()?(pr?(window.certHtml?certHtml(tr):''):(window.relHtml?relHtml(tr):'')):'';
return h+'</div>'+(c[1]&&!apres()?'<div class="tacts">'+(window.offHtml?offHtml(tr):'')+ext+'</div>':'')}
function lessonPage(){var f=findLes(S.mod),tr=f.tr,l=f.les,m=MODS.find(function(x){return x.id===S.mod}),pr=prof(),ap=apres();
var h=head()+(ap?'':'<button class="back" data-back>← '+tr.t+'</button>')+'<div class="mh"><small class="gl">'+icone(tr.id)+tr.t+'</small><h2>'+l.t+'</h2></div><div class="meta"><p>'+m.goal+'</p>'+(window.itTrl?itTrl((ATIV[l.id]||{}).metaTrad):'')+'</div>';
if(!pr)h+='<div id="lprog" class="lpg">'+progHtml(l)+'</div>';
else if(!ap)h+='<p class="comecar"><button class="go" data-comecar>'+icone('play')+'Começar aula</button></p><div id="aulast" class="fb no" role="status" aria-live="polite"></div>'+planoCard('aula',l.id,(ATIV[l.id]||{}).plano)+(window.profTopo?profTopo(l):'');
(ap?visiveis(l):l.ativ).forEach(function(a){h+=actCard(l,m,a)});
if(ap)return h+'<div class="foot"><button data-reabrir>Reabrir preparação</button></div>';
var i=tr.aulas.indexOf(l),nx=tr.aulas[i+1];
h+='<div class="nxt">'+(nx&&!nx.dev?'<button class="go" data-m="'+nx.id+'">Próxima aula: '+nx.t+' →</button>':nx?'<p class="gl" style="margin:0">Próxima aula: '+nx.t+' — em desenvolvimento.</p>':'')+'<button class="chip" data-back>Voltar às aulas da trilha</button></div>';
return h}
function quiz(m){
if(S.done){var good=S.sc===m.q.length;return '<div class="q"><div class="score">'+S.sc+'/'+m.q.length+'</div><p>'+(good?'Muito bem! Você completou esta aula.':'Bom começo! Revise as palavras e tente de novo.')+'</p><button class="go" data-retry>Tentar de novo</button>'+(apres()?'':' <button class="chip" data-back>Voltar às aulas da trilha</button>')+'</div>'}
var q=m.q[S.qi];var h='<div class="q"><small>Pergunta '+(S.qi+1)+' de '+m.q.length+'</small><h3>'+q[0]+'</h3>'+trh(QT[S.mod]&&QT[S.mod][S.qi],'all');
q[1].forEach(function(o,i){var c="";if(S.ans!=null){if(i===q[2])c=" ok";else if(i===S.ans)c=" no"}h+='<button class="opt'+c+'" data-o="'+i+'"'+(S.ans!=null?' disabled':'')+'>'+o+'</button>'});
if(S.ans!=null){var ok=S.ans===q[2];h+='<div class="fb '+(ok?'ok':'no')+'">'+(ok?'Isso mesmo!':'Quase. A resposta certa é: '+q[1][q[2]])+'</div><button class="go" data-next>'+(S.qi+1<m.q.length?'Próxima':'Ver resultado')+'</button>'}
return h+'</div>'}
// Conteúdo das atividades da aula aberta (vem de conteudo/atividades.js e conteudo/novas-aulas.js).
var CX={},KG={},KR=[],KRT=[],VG={},VALT=[],VP=[],VPT=[],VT={},TG={},TLQ=[],TLT=[],GM={},GMEX=[],GMEXH=[],GMNOTA=[],GMOPT=[],GMP={},CRC={},SIMS={},SIMT={};
var TLIC={passado:icone('passado'),presente:icone('pausa'),futuro:icone('futuro')},TLCOD={passado:'P',presente:'R',futuro:'F'};
function carregarAtividades(id){var c=ATIV[id]||{},lista=function(x){return x||[]};
CX={};Object.keys(c).forEach(function(k){var tk=tipoDoBloco(k);if(tk)CX[tk]=c[k]});
KG=c.chave||{};KR=lista(KG.frases).map(function(f){return{b:f.livro,s:f.rua,sit:f.situacao,o:f.opcoes,c:f.certa,formal:f.formal,why:f.porque,tip:f.dica||null}});
KRT=lista(KG.frases).map(function(f){return{b:f.livroTrad,s:f.ruaTrad,sit:f.situacaoTrad,o:f.opcoesTrad||[]}});
VG=c.ditado||{};VP=lista(VG.frases).map(function(f){return f.texto});
// aceitar: outras formas certas da mesma frase (por exemplo "25" no lugar de "vinte e cinco", ou "zê" no lugar de "Z").
VALT=lista(VG.frases).map(function(f){return f.aceitar||[]});VPT=lista(VG.frases).map(function(f){return f.trad});
VT={};Object.keys(VG.dicas||{}).forEach(function(k){VT[nz(k)[0]]=VG.dicas[k]});
TG=c.linha||{};TLQ=lista(TG.perguntas).map(function(q){return{ic:TLIC[q.tempo],n:q.tempo.charAt(0).toUpperCase()+q.tempo.slice(1),q:q.pergunta,ex:q.exemplo,t:TLCOD[q.tempo],h:q.bloco,ini:q.inicio}});
TLT=lista(TG.perguntas).map(function(q){return q.trad});
GM=c.gramatica||{};GMEX=lista(GM.exemplos).map(function(x){return x.texto});
GMEXH=lista(GM.exemplos).map(function(x){return esc(x.texto).replace(esc(x.destaque),'<mark class="vb">'+esc(x.destaque)+'</mark>')});
// Observação do exemplo (por exemplo "o Samir fala"): aparece em itálico e não é lida no áudio.
GMNOTA=lista(GM.exemplos).map(function(x){return x.nota?' <i class="gl">('+esc(x.nota)+')</i>':''});
GMOPT=lista(GM.opcoes).map(function(o){return{t:o.texto,ok:!!o.certa,f:o.retorno}});GMP={1:GM.promptExemplos,2:GM.promptLingua,3:GM.promptTeste};
CRC=c.caca||{};
var s=c.simulacao;if(s){SIMT[id]=s.situacaoTrad;SIMS[id]={aviso:s.aviso,avisoTrad:s.avisoTrad,t:s.titulo,ctx:s.situacao,obj:s.objetivo,objTrad:s.objetivoTrad,expr:s.expressoes,ia:s.papelIA,eu:s.papelAluno,ini:s.quemCumprimenta,f:lista(s.campos).map(function(f,i){return{id:'c'+i,l:f.rotulo,t:f.opcoes?'radio':'text',o:f.opcoes,ex:f.exemplo||''}}).concat([{id:'nivel',l:'Nível de dificuldade',t:'radio',o:['Básico','Intermediário','Avançado']}])}}}
function abrirAula(id){vReset();S.mod=id;carregarAtividades(id);S.sim={};S.gm={ans:null,ok:false,manual:''};S.qi=0;S.sc=0;S.ans=null;S.done=false;S.ky={st:'intro',i:0,flip:false,ans:null,sc:0};S.tl={i:0,a:TLQ.map(function(){return ''}),cur:'',st:'intro'};S.vi=0;S.vt='';S.vres='';S.cr={st:'in',text:'',src:'',cnt:{},lab:{},words:[],sel:null,msg:'',dec:{},fin:''};S.open={};S.pvh={};S.it={};S.rres={};if(window.itParar)itParar();if(window.relCarregarLinha)relCarregarLinha()}
// Uma atividade escrita em conteudo/atividades.js aparece sozinha na aula, antes do quiz.
TR.forEach(function(tr){tr.aulas.forEach(function(l){Object.keys(ATIV[l.id]||{}).forEach(function(k){var a=tipoDoBloco(k);if(!a||l.ativ.indexOf(a)>-1)return;var q=l.ativ.indexOf('quiz');if(q>-1)l.ativ.splice(q,0,a);else l.ativ.push(a)})})});
function render(){if(fechada(TR.find(function(x){return x.id===S.tr}))){S.tr=null;S.mod=null}
$("#app").innerHTML=S.mod?lessonPage():S.tr?trailPage():home();if(window.rodapePintar)rodapePintar()}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var d=t.dataset,m=S.mod&&MODS.find(function(x){return x.id===S.mod}),y0=window.scrollY,nav=false;
if(apres()&&(d.tr||d.m||t.hasAttribute("data-home")||t.hasAttribute("data-back")))return;
// Idioma de apoio: escolha única. data-l="" é "Só português" (sem tradução no site).
if(t.hasAttribute('data-l')){S.lang=LN[d.l]?d.l:'';save();setKeep('[data-l="'+d.l+'"]');return}
else if(d.lv){S.level=d.lv;save();setKeep('[data-lv="'+d.lv+'"]');return}
else if(d.tema){S.tema=d.tema;aplicarTema();save();setKeep('[data-tema="'+d.tema+'"]');return}
else if(d.pf){if(S.perfil!==d.pf){S.perfil=d.pf;S.fase='preparacao';S.emAula=null;save()}
// Fecha os Ajustes. Na primeira vez no Modo Professor, abre o guia.
S.set=false;S.pmenu=false;setPaint();render();if(prof()&&!S.guia){guiaAbrir();return}
var pm=$(prof()?'[data-pmodo]':'[data-set-open]');if(pm)pm.focus();return}
// Apagar progresso (em Ajustes): pede confirmação. Apaga o mesmo que o antigo botão do rodapé (progresso e itens concluídos).
else if(t.hasAttribute('data-apagar')){S.ajApagar=true;S.ajApagou=false;setKeep('[data-apagar-nao]');return}
else if(t.hasAttribute('data-apagar-nao')){S.ajApagar=false;setKeep('[data-apagar]');return}
else if(t.hasAttribute('data-apagar-sim')){S.prog={};S.dn={};save();S.ajApagar=false;S.ajApagou=true;setKeep('[data-apagar]');return}
else if(t.hasAttribute('data-escuro')){S.tema=S.tema==='escuro'?'claro':'escuro';aplicarTema();save();setKeep('[data-escuro]');return}
// Botão "Modo Professor ▾" no topo: abre e fecha o menu do modo.
else if(t.hasAttribute('data-pmodo')){S.pmenu=!S.pmenu;var yq=window.scrollY;render();window.scrollTo(0,yq);var pq=$('[data-pmodo]');if(pq)pq.focus();return}
else if(t.hasAttribute('data-sairprof')){S.perfil='estudante';S.fase='preparacao';S.emAula=null;S.pmenu=false;save();var ys=window.scrollY;render();window.scrollTo(0,ys);var sa=$('[data-set-open]');if(sa)sa.focus();return}
else if(t.hasAttribute("data-guia")){S.set=false;setPaint();guiaAbrir();return}
else if(t.hasAttribute("data-comecar")){if(!visiveis(findLes(S.mod).les).length){$('#aulast').textContent='Deixe pelo menos uma atividade visível para a turma antes de começar a aula.';return}abrirAula(S.mod);S.fase='apresentacao';S.emAula=S.mod;save();nav=true}
else if(t.hasAttribute("data-reabrir")){S.fase='preparacao';S.emAula=null;save();nav=true}
else if(d.oc){var ol=S.ocultas[S.mod]=S.ocultas[S.mod]||{};if(ol[d.oc])delete ol[d.oc];else ol[d.oc]=true;save();var yo=window.scrollY;render();window.scrollTo(0,yo);var of=$('[data-oc="'+d.oc+'"]');if(of)of.focus();return}
else if(d.plano){S.planos[d.plano]=!S.planos[d.plano];var yp=window.scrollY;render();window.scrollTo(0,yp);var pl=$('.ac-main[data-plano="'+d.plano+'"]');if(pl)pl.focus();return}
else if(t.hasAttribute("data-set-open")){S.set=true;S.ajApagar=false;S.ajApagou=false;setPaint();var sc=$('#setroot [data-set-close]');if(sc)sc.focus();return}
else if(t.hasAttribute("data-set-close")){S.set=false;setPaint();var so=$('[data-set-open]');if(so)so.focus();return}
else if(t.hasAttribute("data-copy")){doCopy();return}
else if(t.hasAttribute("data-vmic")){vMic();return}
else if(t.hasAttribute("data-vpause")){vPause();return}
else if(t.hasAttribute("data-vsend")){vSend();return}
else if(t.hasAttribute("data-vcancel")){vReset();vMsg('');return}
else if(t.hasAttribute("data-tls")){S.tl.st='ask'}
else if(t.hasAttribute("data-tlsend")){var tv=(S.tl.cur||'').trim();if(tv.length<3){var te=$('#tlst');te.className='fb no';te.textContent='Escreva sua resposta antes de enviar.';return}S.tl.a[S.tl.i]=tv;S.tl.st='fb';if(window.relTextoLinha)relTextoLinha(S.tl.a)}
else if(t.hasAttribute("data-tlredo")){S.tl.cur=S.tl.a[S.tl.i];S.tl.st='ask'}
else if(t.hasAttribute("data-tlnext")){if(S.tl.i<TLQ.length-1){S.tl.i++;S.tl.cur='';S.tl.st='ask'}else{S.tl.st='end';markDone('linha')}}
else if(t.hasAttribute("data-tlreset")){S.tl={i:0,a:TLQ.map(function(){return ''}),cur:'',st:'intro'}}
else if(d.tlcp!=null){tlCopy(d.tlcp);return}
else if(t.hasAttribute("data-ks")){S.ky.st='card'}
else if(d.kfala!=null){say(KR[S.ky.i].o[+d.kfala]);return}
else if(t.hasAttribute("data-ksay")){say(KR[S.ky.i].s);return}
else if(d.kex){say(KR[S.ky.i][d.kex]);return}
else if(d.ko!=null){S.ky.ans=+d.ko;if(S.ky.ans===KR[S.ky.i].c)S.ky.sc++;if(window.relResp)relResp('chave',((KG.frases||[])[S.ky.i]||{}).tema,S.ky.ans===KR[S.ky.i].c)}
else if(t.hasAttribute("data-knext")){S.ky.ans=null;S.ky.flip=false;if(S.ky.i<KR.length-1){S.ky.i++;S.ky.st='card'}else{S.ky.st='end';markDone('chave');if(window.relFim)relFim('chave')}}
else if(t.hasAttribute("data-kreset")){S.ky={st:'intro',i:0,flip:false,ans:null,sc:0};if(S.rres)S.rres.chave=[]}
else if(t.hasAttribute("data-tlapagar")){if(window.relApagarLinha)relApagarLinha();S.tl={i:0,a:TLQ.map(function(){return ''}),cur:'',st:'intro'}}
else if(d.gsay!=null){say(GMEX[+d.gsay]);return}
else if(d.gopt!=null){S.gm.ans=+d.gopt;if(window.relResp){relResp('gram',GM.tema||GM.titulo,!!(GMOPT[S.gm.ans]||{}).ok);relFim('gram')}gmPaint();return}
else if(t.hasAttribute("data-gno")){S.gm.help=!S.gm.help;gmPaint();var gt=$("#gia-t");if(S.gm.help&&gt)gt.focus();else{var gn=$("[data-gno]");if(gn)gn.focus()}return}else if(t.hasAttribute("data-gok")){S.gm.ok=true;markDone("gram");gmPaint();var gf=$("#gm-fim");if(gf)gf.focus();toast(icone('coracao')+(prof()?'Muito bem!':'Muito bem! Aprendizado registrado.'));return}
else if(d.gp!=null){gmCopy(+d.gp);return}
else if(t.hasAttribute("data-gnext")){var gs=t.closest(".atv"),gn=gs&&gs.nextElementSibling;if(gn&&gn.classList.contains("atv")){var gk=gn.id.slice(4);S.open[gk]=true;render();var ge=$("#sec-"+gk);if(ge)ge.scrollIntoView({behavior:"smooth"})}return}
else if(t.hasAttribute("data-cra")){var cx0=(S.cr.text||'').trim();if(cx0.length<20){S.cr.msg='Escreva ou cole um texto um pouco maior, com pelo menos uma frase completa.';crPaint();return}var cr0=crCounts(cx0);cx0=cx0.normalize("NFC");S.cr.src=cx0;S.cr.cnt=cr0.c;S.cr.lab=cr0.lab;S.cr.words=Object.keys(cr0.c).filter(function(k){return cr0.c[k]>=2&&!cr0.nomes[k]});S.cr.vs=false;S.cr.dica=false;if(window.relCaca)relCaca(cx0,S.cr.words.map(function(k){return[cr0.lab[k],cr0.c[k]]}));S.cr.dec={};S.cr.fin=cx0;S.cr.sel=null;S.cr.msg='';S.cr.st='rev'}
else if(d.crg!=null){var crk=d.crg==="p"?"gp":"ge";S.cr[crk]=!S.cr[crk];crPaint();var crb=$('[data-crg="'+d.crg+'"]');if(crb)crb.focus();return}else if(t.hasAttribute("data-crsit")){S.cr.vs=!S.cr.vs;crPaint();var crs=$("[data-crsit]");if(crs)crs.focus();return}else if(t.hasAttribute("data-crdica")){S.cr.dica=!S.cr.dica;crPaint();var crd=$("[data-crdica]");if(crd)crd.focus();return}else if(d.crt!=null){S.cr.selI=[].indexOf.call(document.querySelectorAll(".rtx [data-crt]"),t);S.cr.sel=d.crt;crPaint();return}
else if(t.hasAttribute("data-crx")){crFechar();return}
else if(d.cro!=null){S.cr.dec[S.cr.sel]=+d.cro;crPaint();var xo=$('#crm [data-cro="'+d.cro+'"]');if(xo)xo.focus();return}
else if(t.hasAttribute("data-crpr")){crClip(crPrompt(S.cr.sel),'#crps','Prompt copiado! Cole em uma IA externa para receber sugestões.','Não foi possível copiar automaticamente. Tente de novo ou selecione o texto do seu campo manualmente.');return}
else if(t.hasAttribute("data-crcopy")){markDone('caca');crClip(S.cr.fin,'#crst','Texto copiado! Cole na sua redação ou no seu caderno digital.','Não foi possível copiar automaticamente. Selecione o texto do campo e copie manualmente.');return}
else if(t.hasAttribute("data-crnew")){S.cr={st:'in',text:'',src:'',cnt:{},lab:{},words:[],sel:null,msg:'',dec:{},fin:''}}
else if(d.vsay!=null){say(VP[+d.vsay]);return}
else if(t.hasAttribute("data-vtxt")){var vx=$("#vtx").value.trim();if(vx)vShow(vx);return}
else if(t.hasAttribute("data-home")){vReset();S.mod=null;S.tr=null;nav=true}
else if(t.hasAttribute("data-back")){vReset();S.mod=null;nav=true}
else if(d.tr){S.tr=d.tr;S.mod=null;nav=true}
else if(d.m){abrirAula(d.m);nav=true}
else if(d.ex){var ea=d.ex;S.open[ea]=!S.open[ea];if(!S.open[ea]&&ea==='ditado')vReset();var yy=window.scrollY;render();window.scrollTo(0,yy);var ef=$('.atv [data-ex="'+ea+'"]');if(ef)ef.focus();return}
else if(d.pv){var pa=d.pv;S.pvh[pa]=!S.pvh[pa];var y2=window.scrollY;render();window.scrollTo(0,y2);var pf=$('[data-pv="'+pa+'"]');if(pf)pf.focus();return}
else if(d.mk){var mka=d.mk,kk=S.mod+':'+mka;S.dn[kk]=!S.dn[kk];save();if(S.dn[kk]){S.open[mka]=false;var ym=window.scrollY;render();window.scrollTo(0,ym);var me2=$('#sec-'+mka);if(me2&&me2.scrollIntoView)me2.scrollIntoView({block:'nearest',behavior:'smooth'});var mf=$('#sec-'+mka+' .ac-main');if(mf)mf.focus({preventScroll:true})}else refreshProg();return}
else if(t.hasAttribute("data-hide")){S.hide=!S.hide;save();setKeep("[data-hide]");return}
else if(d.say!=null){say(m.w[+d.say][0]);return}
else if(d.sayd!=null){say(m.d[+d.sayd][1]);return}
else if(d.o!=null){S.ans=+d.o;if(S.ans===m.q[S.qi][2])S.sc++;if(window.relResp)relResp('quiz',((window.QTEMA||{})[m.id]||[])[S.qi],S.ans===m.q[S.qi][2])}
else if(t.hasAttribute("data-next")){S.ans=null;if(S.qi+1<m.q.length)S.qi++;else{S.done=true;if(window.relFim)relFim('quiz');if(!prof()){var b=S.prog[m.id];if(b==null||S.sc>b)S.prog[m.id]=S.sc;save();markDone("quiz")}}}
else if(t.hasAttribute("data-retry")){S.qi=0;S.sc=0;S.ans=null;S.done=false;if(S.rres)S.rres.quiz=[]}
else if(t.hasAttribute("data-reset")){S.prog={};S.dn={};save()}
else return;
if(nav)history.pushState({tr:S.tr,mod:S.mod},'');
render();window.scrollTo(0,nav?0:y0)});
// Faz o botão Voltar do celular e do navegador voltar uma tela dentro do site.
// Durante a apresentação, o botão Voltar não sai da aula iniciada.
window.addEventListener('popstate',function(e){if(apres()){history.pushState({tr:S.tr,mod:S.mod},'');return}var st=e.state||{};vReset();if(st.mod&&st.mod!==S.mod)abrirAula(st.mod);S.tr=st.tr||null;S.mod=st.mod||null;S.open={};S.pvh={};render();window.scrollTo(0,0)});
document.addEventListener("click",function(e){var g=e.target.closest(".gl.hid");if(g)g.classList.remove("hid")});
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function buildPrompt(s,v){var L=[],miss=[],g=function(k){return (v[k]||"").trim()};
L.push("Vamos praticar uma conversa em português brasileiro.","","SITUAÇÃO: "+s.ctx,"","PAPÉIS: você é "+s.ia+". Eu sou "+s.eu+".","","OBJETIVO COMUNICATIVO: "+s.obj,"","DADOS FICTÍCIOS PARA A SIMULAÇÃO (não são dados reais):");
s.f.forEach(function(f){if(f.id==="nivel")return;if(g(f.id))L.push("- "+f.l+": "+g(f.id));else miss.push(f.l)});
if(miss.length)L.push("- Não informei: "+miss.join("; ")+". Pergunte essas informações durante a conversa, no momento natural, e não invente nem presuma esses dados.");
var n=g("nivel");
L.push("","NÍVEL DE DIFICULDADE: "+(n||"não informado")+". "+(NIV[n]||NIV[""]),"",
"COMO CONDUZIR A CONVERSA:","- Conduza uma simulação realista. Faça uma pergunta por vez e espere minha resposta antes de continuar. Não responda por mim.","- Reaja ao que eu disser, sem seguir um roteiro fixo. Aceite respostas diferentes, desde que adequadas à situação.","- Dê-me chances de iniciar a conversa, pedir informações, explicar dificuldades, fazer perguntas e encerrar o atendimento.","- Crie oportunidades para eu usar estratégias de comunicação: pedir que você repita, confirmar informações (como o endereço), verificar se entendi uma orientação e reformular uma frase.","- Use português brasileiro natural e adequado ao contexto. Se eu travar, pode sugerir expressões úteis como: "+s.expr.join(" / ")+"","",
"ACOLHIMENTO (Português como Língua de Acolhimento): sou aprendiz de português e posso ser migrante ou refugiado. Trate-me com respeito e escuta, como um adulto capaz. Não presuma nada sobre minha nacionalidade, cultura, sotaque, escolaridade ou trajetória, e não me peça para contar experiências de migração, vulnerabilidade ou trauma. Valorize meus conhecimentos e minhas outras línguas como recursos. Explique de forma simples como a instituição funciona, sem supor que eu conheça os procedimentos.","",
"SOBRE REGRAS E DOCUMENTOS: os procedimentos podem variar entre unidades e cidades. Se me faltar algum documento, explique com gentileza e sugira que eu confirme as orientações diretamente com a unidade. Não invente regras oficiais.","",
"CORREÇÃO: deixe-me terminar minha resposta e não me interrompa a cada erro. Se eu me fizer entender, continue a conversa naturalmente. Se algo impedir a compreensão, peça esclarecimento com respeito. Quando for útil, ofereça uma reformulação mais natural da minha frase, preservando o que eu quis dizer, com uma explicação breve e sem termos gramaticais difíceis. Sotaques e variedades do português não são erros.","",
"ENCERRAMENTO: quando a simulação terminar, dê um retorno breve e construtivo: se consegui cumprir o objetivo comunicativo, se entendi e respondi às perguntas, quais expressões usei bem, quais estratégias me ajudariam (como pedir repetição ou confirmar) e uma ou duas oportunidades de melhoria, com exemplos de reformulação. Destaque três expressões úteis para situações parecidas e sugira uma nova situação para eu praticar. Não reduza meu desempenho a uma nota gramatical.","",
"Comece cumprimentando-me como "+s.ini+" e aguarde minha resposta.");
return L.join("\n")}
function simView(m){var s=SIMS[m.id],v=S.sim;
var h='<h3 class="sh">'+s.t+'</h3><div class="goal"><b>Situação:</b> '+s.ctx+trh(SIMT[m.id],'all')+'</div><div class="goal"><b>Seu objetivo:</b> '+s.obj+(s.objTrad?trh(s.objTrad,'all'):'')+'</div><p><b>Expressões que podem ajudar</b> (apoio, não é roteiro para decorar):</p><div class="hellos">'+s.expr.map(function(x){return '<span>'+x+'</span>'}).join("")+'</div>';
h+='<h3 class="sh" style="margin-top:28px">Meu treino de conversação</h3><p class="gl">Personalize a situação e leve o treino para uma conversa com uma IA de sua preferência. Todos os campos são opcionais: o que ficar em branco, a IA vai perguntar durante a conversa.</p><div class="goal"><b>Atenção:</b> '+(s.aviso?esc(s.aviso)+trh(s.avisoTrad,'all'):'use apenas dados fictícios. Não escreva informações pessoais reais.')+'</div>';
s.f.forEach(function(f){if(f.t==="text"){h+='<div class="f"><label class="fl" for="f_'+f.id+'">'+f.l+'</label><small class="gl">'+f.ex+'</small><input type="text" id="f_'+f.id+'" data-f="'+f.id+'" maxlength="80" autocomplete="off" value="'+esc(v[f.id])+'"></div>'}
else{h+='<fieldset class="f ro"><legend class="fl">'+f.l+'</legend>'+f.o.map(function(o){return '<label><input type="radio" name="r_'+f.id+'" data-f="'+f.id+'" value="'+esc(o)+'"'+(v[f.id]===o?' checked':'')+'>'+o+'</label>'}).join("")+'</fieldset>'}});
h+='<button class="go" data-copy>Copiar prompt de prática</button><div id="cst" class="fb" role="status" aria-live="polite"></div><details id="pvd"><summary>Ver ou copiar o prompt manualmente</summary><textarea id="pv" readonly rows="12" aria-label="Texto do prompt">'+esc(buildPrompt(s,v))+'</textarea></details>';
return h}
function simUpd(e){var t=e.target;if(!t.dataset||!t.dataset.f)return;S.sim[t.dataset.f]=t.value;var pv=$("#pv");if(pv)pv.value=buildPrompt(SIMS[S.mod],S.sim)}
document.addEventListener("input",simUpd);document.addEventListener("change",simUpd);
function doCopy(){var p=buildPrompt(SIMS[S.mod],S.sim),st=$("#cst"),pv=$("#pv"),d=$("#pvd");pv.value=p;
function ok(){st.className="fb ok";st.textContent="Prompt copiado! Agora é só colar em outra conversa com uma IA para começar a praticar.";markDone("sim")}
function fail(){st.className="fb no";st.textContent="Não foi possível copiar automaticamente. Selecione o texto abaixo e copie manualmente.";d.open=true;pv.focus();pv.select()}
function legacy(){var was=d.open;d.open=true;try{pv.focus();pv.select();pv.setSelectionRange(0,999999);if(document.execCommand("copy")){d.open=was;ok()}else fail()}catch(e){fail()}}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(p).then(ok,legacy)}else legacy()}
var NL=String.fromCharCode(10);S.vi=0;S.vt='';S.vres='';
function nz(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean)}
function vAnalyze1(alvo,t){var tg=nz(alvo),sp=nz(t),got={},miss=[];sp.forEach(function(w){got[w]=1});tg.forEach(function(w){if(!got[w]&&miss.indexOf(w)<0)miss.push(w)});var hit=tg.filter(function(w){return got[w]}).length;return{r:tg.length?hit/tg.length:0,miss:miss,tips:miss.filter(function(w){return VT[w]}).map(function(w){return VT[w]})}}
// Compara com a frase e com as outras formas aceitas; fica com o melhor resultado.
function vAnalyze(t){var best=vAnalyze1(VP[S.vi],t);((window.VALT&&VALT[S.vi])||[]).forEach(function(x){var r=vAnalyze1(x,t);if(r.r>best.r)best=r});return best}
function vShow(t){markDone('ditado');S.vt=t;var a=vAnalyze(t);if(window.relDitado)relDitado(S.vi,VP[S.vi],a.miss);var h='<div class="goal"><b>O que o sistema entendeu da sua fala:</b><br>'+icone('fala')+'“'+esc(t)+'”</div>';
h+='<p class="fb '+(a.r>=.6?'ok':'no')+'">'+(a.r>=.85?'Sua mensagem foi muito clara! '+icone('estrela',1)+' Uma pessoa no atendimento entenderia o seu pedido.':a.r>=.6?'Quase lá! A ideia principal foi compreendida, mas algumas palavras ficaram diferentes.':'Vamos tentar de novo? Fale com calma e perto do microfone.')+'</p>';
if(a.tips.length)h+='<p><b>Dica amiga de pronúncia:</b></p><ul>'+a.tips.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
h+='<p class="gl">Quer tentar de novo? É só apertar o microfone!</p>';
S.vres=h;var el=$('#vres');if(el)el.innerHTML=h}
var vR=null,vTm=null;S.vs='idle';S.vbuf='';S.vint='';S.vms=0;S.vt0=0;S.vsend=false;
function vFmt(ms){var s=Math.floor(ms/1000);return ('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
function vEl(){return S.vms+(S.vs==='rec'?Date.now()-S.vt0:0)}
function vCtlHtml(){if(S.vs==='idle')return '<button class="go" data-vmic>'+icone('mic')+'Gravar minha voz</button>';var on=S.vs==='rec';
return '<div class="rec'+(on?' on':'')+'"><span class="dot" aria-hidden="true"></span><b>'+(on?'Gravando…':'Gravação pausada')+'</b><span id="vtm">'+vFmt(vEl())+'</span></div><div class="recb"><button class="chip" data-vpause>'+(on?icone('pausa')+'Pausar':icone('play')+'Continuar')+'</button><button class="go" data-vsend>'+icone('check')+'Enviar</button><button class="chip" data-vcancel>Descartar</button></div>'}
function vCtl(){var c=$('#vctl');if(c)c.innerHTML=vCtlHtml()}
S.tl={i:0,a:['','',''],cur:'',st:'intro'};
var TL={P:'passado',R:'presente',F:'futuro',I:'infinitivo'},INF=[['pra','para'],['pro','para o'],['tô','estou'],['tá','está'],['né','(retire)'],['cê','você'],['vc','você'],['a gente','nós'],['num','em um']];
var VM=Object.create(null);
function ac(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function vadd(f,t){var k=f.length>=4?ac(f):f;VM[k]=VM[k]||[];if(VM[k].indexOf(t)<0)VM[k].push(t)}
function look(w){var l=w.toLowerCase();return VM[l]||(l.length>=4?VM[ac(l)]:null)}
var RG={ar:{R:'o as a amos am',P:'ava avas avam ávamos ei ou amos aram aste',F:'arei ará aremos arão'},er:{R:'o es e emos em',P:'ia ias iam íamos i eu emos eram este',F:'erei erá eremos erão'},ir:{R:'o es e imos em',P:'ia ias iam íamos i iu imos iram',F:'irei irá iremos irão'}};
function reg(k,stems){stems.split(' ').forEach(function(s){for(var c in RG[k])RG[k][c].split(' ').forEach(function(e){vadd(s+e,c)});vadd(s+k,'I')})}
reg('ar','trabalh estud mor ajud cozinh cuid ensin limp organiz plant pint consert costur compr fabric oper gerenci coorden curs procur busc comec termin particip atu planej desej pens us fal gost esper cheg entreg');
reg('er','vend atend aprend entend escrev receb conhec pretend desenvolv respond permanec');reg('ir','abr serv');
var IRG={R:'sou é somos estou está estamos tenho tem temos têm faço faz fazemos posso pode quero quer queria vejo',P:'era eram fui foi fomos estava estavam estive esteve tinha tinham tive teve fazia fazíamos fiz fez fizemos podia pude vi',F:'serei será estarei terei terá vou vai vamos farei poderei gostaria',I:'ser ter ir fazer poder querer ver vir estar dizer'};
for(var ic in IRG)IRG[ic].split(' ').forEach(function(f){vadd(f,ic)});
function formal(t){var FM={pra:'para',pro:'para o','tô':'estou','tá':'está','cê':'você',vc:'você',num:'em um'};return t.replace(/(^|[\s.,;!?])(pra|pro|tô|tá|cê|vc|num)(?=$|[\s.,;!?])/gi,function(m,p,w){return p+FM[w.toLowerCase()]}).replace(/\ba gente\b/gi,'nós')}
function sent(t){t=formal(String(t).trim().replace(/\s+/g,' '));if(!t)return '';t=t.charAt(0).toUpperCase()+t.slice(1);return /[.!?]$/.test(t)?t:t+'.'}
function tlBlocks(){var a=S.tl.a.map(sent);return TLQ.map(function(q,i){return{h:q.h,t:(q.ini?q.ini+' ':'')+(a[i]||'—')}})}
function tlCtx(text){var tO=text.toLowerCase().match(/[a-zà-ÿ0-9]+/g)||[],tN=tO.map(ac),n=' '+tN.join(' ')+' ',out=[],seen={};
function add(d,c){var k=d+c;if(!seen[k]){seen[k]=1;out.push([d,c])}}
var X=[['F',' ano que vem ','ano que vem'],['F',' proximo ano ','próximo ano'],['F',' proximo mes ','próximo mês'],['F',' proxima semana ','próxima semana'],['F',' proximo semestre ','próximo semestre'],['F',' mes que vem ','mês que vem'],['F',' semana que vem ','semana que vem'],['F',' amanha ','amanhã'],['F',' no futuro ','no futuro'],['F',' daqui a ','daqui a'],['F',' em breve ','em breve'],['F',' futuramente ','futuramente'],['F',' mais tarde ','mais tarde'],['F',' nos proximos ','nos próximos'],['P',' ano passado ','ano passado'],['P',' mes passado ','mês passado'],['P',' semana passada ','semana passada'],['P',' antigamente ','antigamente'],['P',' antes ','antes'],['P',' anos atras ','anos atrás'],['P',' naquela epoca ','naquela época'],['R',' hoje ','hoje'],['R',' atualmente ','atualmente'],['R',' agora ','agora'],['R',' no momento ','no momento'],['R',' neste momento ','neste momento'],['R',' todos os dias ','todos os dias'],['R',' todo dia ','todo dia']];
X.forEach(function(x){if(n.indexOf(x[1])>-1)add(x[2],x[0])});
var m=n.match(/ ha [0-9]+ anos? /);if(m)add('há '+m[0].trim().split(' ')[1]+' anos','P');
m=n.match(/ quando eu (era|morava|tinha|trabalhava|estudava) /);if(m)add('quando eu '+m[1],'P');
var TRG=' quero queria pretendo planejo espero desejo gostaria sonho preciso penso vou vamos vai ';
for(var i=0;i<tN.length;i++){if(TRG.indexOf(' '+tN[i]+' ')<0)continue;var j=i+1;if(tN[j]==='em'||tN[j]==='de'||tN[j]==='a')j++;var nx=tN[j];if(nx&&(nx==='ir'||(nx.length>=3&&/(ar|er|ir|or)$/.test(nx))))add(tO.slice(i,j+1).join(' '),'F')}
return out}
function tlCheck(text,exp){var found=[],html=esc(text).replace(/[A-Za-zÀ-ÿ]+/g,function(w){var t=look(w);if(t){found.push([w,t]);return '<mark class="vb">'+w+'</mark>'}return w});
function has(c){return found.some(function(f){return f[1].indexOf(c)>-1})}
var cx=tlCtx(text);function hc(c){return has(c)||cx.some(function(x){return x[1]===c})}var ok=hc(exp);
var M={P:['Muito bem! Você usou verbos no passado para falar do que fazia antes.','Para falar do passado, use verbos como “trabalhava”, “estudei” ou “morei”. Exemplo: Eu trabalhava em uma loja.'],R:['Ótimo! Você usou o presente para falar da sua vida hoje.','Para falar de hoje, use o presente: “estudo”, “trabalho”, “moro”. Exemplo: Eu estudo português.'],F:['Excelente! Você falou dos seus planos.','Para falar do futuro, use “vou + verbo”, “pretendo + verbo” ou “quero + verbo”. Exemplo: Eu vou fazer um curso.']}[exp];
var msg='<p class="fb '+(ok?'ok':'no')+'">'+(found.length||cx.length?(ok?M[0]:'Quase! '+M[1]):'Não encontrei verbos nesta resposta. '+M[1])+'</p>';
if(found.length){var seen={};msg+='<p><b>Verbos que encontrei:</b> '+found.filter(function(f){var k=f[0].toLowerCase();if(seen[k])return false;seen[k]=1;return true}).map(function(f){return '<mark class="vb">'+f[0]+'</mark> ('+f[1].map(function(c){return TL[c]}).join('/')+')'}).join(', ')+'</p>'}
if(cx.length)msg+='<p><b>Pistas de tempo que encontrei:</b> '+cx.map(function(x){return '<mark class="vb">'+esc(x[0])+'</mark> ('+TL[x[1]]+')'}).join(', ')+'</p>';
var lw=' '+text.toLowerCase().replace(/[.,;!?]/g,' ')+' ',inf=INF.filter(function(p){return lw.indexOf(' '+p[0]+' ')>-1});
if(inf.length)msg+='<p><b>Dica de linguagem formal:</b> '+inf.map(function(p){return '“'+p[0]+'” → “'+p[1]+'”'}).join('; ')+'.</p>';
return{html:html,msg:msg}}
function tlCopy(k){var b=tlBlocks(),txt=k==='all'?b.map(function(x){return x.h.toUpperCase()+NL+x.t}).join(NL+NL):b[+k].h.toUpperCase()+NL+b[+k].t,st=$('#tlst');
function ok(){st.className='fb ok';st.textContent='Copiado! Cole no seu '+TG.produto+' e revise o texto.'}
function no(){st.className='fb no';st.textContent='Não foi possível copiar automaticamente. Selecione o texto do bloco e copie manualmente.'}
function fb(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')?ok():no()}catch(x){no()}document.body.removeChild(ta)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fb)}else fb()}
document.addEventListener('input',function(e){if(e.target.id==='tlta')S.tl.cur=e.target.value});
S.ky={st:'intro',i:0,flip:false,ans:null,sc:0};
// Do livro para a rua: um cartão colorido por situação (cores das trilhas, em sequência).
// O estudante toca na fala mais adequada. Depois aparecem ✓/✗, as etiquetas
// "No livro (formal)" e "Na rua (informal)", o Por quê, a Dica e o par de exemplo livro/rua.
// Campo opcional "formal" (0 ou 1): qual opção é a formal. Sem ele, a opção certa é tratada como "Na rua".
var KCOR=['#0F5C5C','#AD4E27','#7A3B52','#2F5D8A','#5C6B2F','#5B4691','#2F6B4F'];
function kCor(i){return KCOR[i%KCOR.length]}
function kFormal(R){return R.formal!=null?R.formal:1-R.c}
function kPontos(K){return '<div class="kpontos" aria-hidden="true">'+KR.map(function(r,i){return '<span class="kp'+(i===K.i&&K.st==='card'?' on':'')+(i<K.i||K.st==='end'?' feito':'')+'" style="--kc:'+kCor(i)+'"></span>'}).join('')+'</div>'}
function kView(){var K=S.ky,R=KR[K.i],T=KRT[K.i]||{},h='';
if(K.st==='intro'){h+='<div class="goal"><b>Objetivo:</b> '+KG.objetivo+'</div><p><b>Como funciona:</b> em cada situação, toque na fala que você acha mais adequada. Depois, veja qual é a do livro (formal) e qual é a da rua (informal).</p><button class="go" data-ks>Começar</button>'}
else if(K.st==='card'){var resp=K.ans!=null,fm=kFormal(R),cor=kCor(K.i);
h+=kPontos(K)+'<p class="gl ksit-n">Situação '+(K.i+1)+' de '+KR.length+'</p>';
h+='<section class="kcard" style="--kc:'+cor+'" aria-label="Situação '+(K.i+1)+'"><p class="kcard-r">Situação</p><p class="kcard-s">'+R.sit+'</p>'+trh(T.sit,'all')+'<p class="kcard-q">'+(resp?'Veja as duas falas:':'Qual fala é mais adequada? Toque nela.')+'</p><div class="kbaloes">';
R.o.forEach(function(o,i){var certa=i===R.c,esc2=K.ans===i,cls='kb'+(i%2?' kb2':'')+(resp?(certa?' ok':' no'):'');
var rot=resp?'<span class="kb-res">'+(certa?icone('check')+'Resposta certa':itIcone('nao','ico')+'Não é a melhor')+(esc2?' · sua escolha':'')+'</span><span class="kb-tag">'+(i===fm?'No livro (formal)':'Na rua (informal)')+'</span>':'';
h+='<div class="'+cls+'"><button class="kb-b" data-ko="'+i+'"'+(resp?' disabled':'')+' aria-label="'+(resp?(certa?'Resposta certa: ':'Não é a melhor: '):'Escolher: ')+esc(o)+'">'+rot+'<span class="kb-t">'+o+'</span>'+trh((T.o||[])[i],'all','span')+'</button><button class="say kb-som" data-kfala="'+i+'" aria-label="Ouvir: '+esc(o)+'">'+icone('som',1)+'</button></div>'});
h+='</div>';
if(resp){h+='<div class="kcard-x" role="status">'+(K.ans===R.c?'<p><b>'+icone('check')+'Isso mesmo!</b></p>':'<p><b>Quase!</b> A fala mais adequada é: “'+R.o[R.c]+'”</p>')+'<p><b>Por quê:</b> '+String(R.why).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')+'</p>'+(R.tip?'<p><b>Dica:</b> '+R.tip+'</p>':'')+
(R.o.indexOf(R.b)>-1&&R.o.indexOf(R.s)>-1?'':'<div class="kex"><b>Outro exemplo:</b><p><span class="kex-r">No livro (formal):</span> “'+R.b+'” <button class="say kb-som" data-kex="b" aria-label="Ouvir: '+esc(R.b)+'">'+icone('som',1)+'</button></p>'+trh(T.b,'all')+'<p><span class="kex-r">Na rua (informal):</span> “'+R.s+'” <button class="say kb-som" data-kex="s" aria-label="Ouvir: '+esc(R.s)+'">'+icone('som',1)+'</button></p>'+trh(T.s,'all')+'</div>')+'</div>'+
'<p class="kcard-bt"><button class="go knext" data-knext>'+(K.i<KR.length-1?'Próxima situação →':'Ver resultado')+'</button></p>'}
h+='</section>'}
else{h+=kPontos(K)+'<div class="q"><div class="score">'+K.sc+'/'+KR.length+'</div><p>Veja de novo o que aprendeu:</p><ul class="kfim">'+KR.map(function(r,i){return '<li style="--kc:'+kCor(i)+'"><span class="kex-r">No livro:</span> '+r.b+'<br><span class="kex-r">Na rua:</span> <b>'+r.s+'</b></li>'}).join('')+'</ul><button class="go" data-kreset>Fazer de novo</button></div>'}
return h}
S.cr={st:'in',text:'',src:'',cnt:{},lab:{},words:[],sel:null,msg:'',dec:{},fin:''};
var CRSTOP={};('a o os as um uma uns umas de do da dos das em no na nos nas num numa que e com para por pra ao aos à às se não nao mas ou como mais já ja é são sao foi era ser ter há ha me te lhe nos seu sua seus suas meu minha meus minhas eu tu ele ela eles elas nós você voce vocês isso isto esse essa este esta esses essas estes estas pelo pela pelos pelas até ate entre sobre também tambem muito muita pois porque quando onde qual quais quem cujo cuja então entao assim logo porém porem contudo todavia entretanto sem sob ante após apos desde mesmo mesma ainda só so já tão tao').split(' ').forEach(function(w){CRSTOP[ac(w)]=1;CRSTOP[w]=1});
var CRNAME={1:'Usar vírgula ou pontuação',2:'Pesquisar um sinônimo',3:'Substituir por um pronome',4:'Modificar a frase',5:'Manter assim'};
// CRNAME fica igual porque vai no prompt de coesão. CRROT são os nomes curtos mostrados no painel.
var CRROT={1:'Usar pontuação',2:'Trocar por um sinônimo',3:'Trocar por um pronome',4:'Mudar a frase',5:'Manter assim'};
var CRTIP={1:'Veja se dá para juntar ou separar as ideias com vírgula ou ponto, sem repetir a palavra.',2:'Procure uma palavra de sentido parecido e confira se ela combina com a frase.',3:'Use ele, ela, este, esse… Confira se fica claro de quem ou do que você fala.',4:'Mude a ordem das ideias, una duas frases ou corte o trecho repetido.',5:'Tudo bem! Às vezes repetir deixa o texto mais claro.'};
var CRRADIO='<svg class="crop-rd" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle class="crop-in" cx="12" cy="12" r="4.5"/></svg>';
// Caça-repetições: palavras (NFC; letras com acento separado também contam) e regra de nomes próprios.
var CRFIM=/[.!?:…\n]/;
function crTok(text){var ps=String(text).normalize('NFC').match(/[\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+/gu)||[],ini=true,out=[];ps.forEach(function(p){if(!/^\p{L}/u.test(p)){out.push({p:p});if(CRFIM.test(p))ini=true;return}var k=ac(p.toLowerCase());out.push({p:p,k:k,cap:p.charAt(0)!==p.charAt(0).toLowerCase(),ini:ini});ini=false});return out}
// Nome próprio: todas as vezes com maiúscula e pelo menos uma no meio da frase. Esses não são marcados.
function crCounts(text){var c={},lab={},minus={},meio={},nomes={};crTok(text).forEach(function(t){var k=t.k;if(!k||k.length<3||CRSTOP[k])return;c[k]=(c[k]||0)+1;if(!lab[k])lab[k]=t.p.toLowerCase();if(!t.cap)minus[k]=1;else if(!t.ini)meio[k]=1});Object.keys(c).forEach(function(k){if(!minus[k]&&meio[k])nomes[k]=1});return{c:c,lab:lab,nomes:nomes}}
function crDone(){return S.cr.words.filter(function(k){return S.cr.dec[k]}).length}
function crTextHtml(){var C=S.cr;return crTok(C.src).map(function(t){if(!t.k||C.words.indexOf(t.k)<0)return esc(t.p);var k=t.k,d=C.dec[k],cl=d===5?'hl kp':d?'hl dn':'hl';return '<button class="'+cl+'" data-crt="'+k+'" aria-label="Palavra repetida: '+esc(t.p)+(d?'. Decisão: '+CRROT[d]:'. Toque para decidir')+'">'+esc(t.p)+'</button>'}).join('')}
function crPrompt(k){var C=S.cr,w=C.lab[k],n=C.cnt[k],d=C.dec[k];return [(CRC.tutor||'Atue como um tutor de redação para estudantes de Português como Língua de Acolhimento (PLAc).')+' Use português brasileiro, linguagem simples, acolhedora e respeitosa, sem tratar o meu texto como "errado".','','MEU TEXTO:','"""',C.src,'"""','','PALAVRA REPETIDA EM DESTAQUE: "'+w+'" (aparece '+n+' vezes no texto).',d?'ESTRATÉGIA QUE ESTOU CONSIDERANDO: '+CRNAME[d]+'.':'','','O QUE EU PRECISO:','1. Mostre em quais frases a palavra aparece e diga se a repetição atrapalha a coesão ou pode ser intencional.','2. Para cada ocorrência, ofereça de 2 a 3 opções adequadas ao contexto (sinônimo, pronome ou retomada, pontuação ou reorganização da frase) e explique brevemente a diferença entre elas.','3. Não reescreva o texto inteiro. Eu quero decidir e escrever a versão final sozinho(a).','4. Se uma troca mudar o sentido ou o registro (mais formal ou mais informal), avise.','5. No fim, me faça uma pergunta para eu refletir sobre a minha escolha.'].filter(function(x,i,a){return !(x===''&&a[i-1]==='')}).join(NL)}
function crClip(txt,id,msg,fail){var st=$(id);function ok(){st.className='fb ok';st.textContent=msg}function no(){st.className='fb no';st.textContent=fail}function fb(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')?ok():no()}catch(x){no()}document.body.removeChild(ta)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fb)}else fb()}
function crModal(){var C=S.cr,k=C.sel;if(!k)return '';var d=C.dec[k];
return '<div class="mdl" id="crm"><div class="mp crmp" role="dialog" aria-modal="true" aria-labelledby="crmk crmt">'+
'<div class="crm-top"><div><p class="crm-k" id="crmk">Palavra repetida</p><h3 id="crmt" class="crm-t" tabindex="-1"><span class="crw">'+esc(C.lab[k])+'</span> <span class="crm-n">'+C.cnt[k]+' vezes no texto</span></h3></div><button class="crm-x" data-crx aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
'<p class="crop-q" id="crop-q">O que você quer fazer?</p><div class="crop" role="radiogroup" aria-labelledby="crop-q">'+
[[1,'pausa'],[2,'letras'],[3,'perfil'],[4,'lapis'],[5,'check']].map(function(o){var n=o[0],on=d===n;return '<div class="crop-li'+(on?' on':'')+'"><button class="crop-op" role="radio" aria-checked="'+on+'" tabindex="'+(on||(!d&&n===1)?0:-1)+'" data-cro="'+n+'"'+(on?' aria-describedby="crop-dc"':'')+'>'+icone(o[1])+'<span>'+CRROT[n]+'</span>'+CRRADIO+'</button>'+
(on?'<div class="crop-dc" id="crop-dc"><p>'+CRTIP[n]+'</p>'+(n===2||n===3?'<button class="crop-ia" data-crpr>'+icone('robo')+'Pedir sugestões à IA</button><div id="crps" class="fb" role="status" aria-live="polite"></div>':'')+'</div>':'')+'</div>'}).join('')+'</div>'+
'<p class="gl crm-dep">Depois, faça a mudança em <b>Seu texto final</b>.</p><button class="go crm-ok" data-crx>Pronto</button></div></div>'}
// Campos opcionais da aula (caca): situacao + situacaoTrad, instrucao + instrucaoTrad, aviso [pt, en, es, fr, ar],
// guia + guiaTitulo e expressoes (dois botões que abrem e fecham acima da caixa de texto)
// e dicaDepois (botão "Dica para este texto", depois de caçar). Aceitam **negrito** e *itálico*.
function crFmt(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*]+?)\*/g,'$1<i>$2</i>')}
if(!IC.lista)IC.lista='<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>';
var CRCHEV='<svg class="crchev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function crQuadro(){var h='<div class="crq" id="crq">';
if(CRC.situacao)h+='<p><b>Situação:</b> '+crFmt(CRC.situacao)+'</p>'+trh(CRC.situacaoTrad,'all')+'<hr>';
h+='<p><b>Sua tarefa:</b> '+crFmt(CRC.instrucao||'Cole ou digite seu texto. O sistema marca as palavras que se repetem, e você decide o que fazer com cada uma.')+'</p>'+trh(CRC.instrucaoTrad,'all');
if(CRC.aviso)h+='<div class="crq-av" role="note">'+itIcone('policia','ico')+'<div><p>'+esc(CRC.aviso[0])+'</p>'+trh(CRC.aviso.slice(1,5),'all')+'</div></div>';
return h+'</div>'}
function crTg(attr,ab,ctl,ic,txt){return '<button class="crtg" '+attr+' aria-expanded="'+ab+'" aria-controls="'+ctl+'">'+itIcone(ic,'ico')+'<span>'+txt+'</span>'+CRCHEV+'</button>'}
function crGuia(){var C=S.cr,b='',p='';
if(CRC.guia){b+=crTg('data-crg="p"',!!C.gp,'crg-p','lista',esc(CRC.guiaTitulo||'Partes do texto'));p+='<div class="crpn" id="crg-p"'+(C.gp?'':' hidden')+'><ol>'+CRC.guia.map(function(g){return '<li>'+crFmt(g)+'</li>'}).join('')+'</ol></div>'}
if(CRC.expressoes){b+=crTg('data-crg="e"',!!C.ge,'crg-e','baloes','Expressões úteis');p+='<div class="crpn" id="crg-e"'+(C.ge?'':' hidden')+'><div class="crtags">'+CRC.expressoes.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div></div>'}
return b?'<div class="crtgs">'+b+'</div>'+p:''}
function crInner(){var C=S.cr,h='';
if(C.st==='in'){h+=crQuadro()+crGuia()+'<div class="crlab"><label class="fl" for="crta">Seu texto</label><span class="crpriv">Fica só nesta tela.</span></div><textarea class="ta" id="crta" maxlength="4000" rows="9">'+esc(C.text)+'</textarea><p><button class="go" data-cra>'+icone('lupa')+'Caçar repetições</button></p>'+(C.msg?'<div class="fb no" role="status">'+C.msg+'</div>':'')}
else{var n=C.words.length,dn=crDone(),sl=CRC.situacao?'situação':'tarefa';
h+='<div class="crct"><div class="crct-l"><b id="crct-t">'+(n?dn+' de '+n+' palavras decididas':'Não encontrei palavras repetidas.')+'</b><button class="crlink" data-crsit aria-expanded="'+!!C.vs+'" aria-controls="crq">'+(C.vs?'Ocultar a ':'Ver a ')+sl+'</button></div>'+
(n?'<div class="crbar" role="progressbar" aria-labelledby="crct-t" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+dn+'"><span style="width:'+Math.round(dn/n*100)+'%"></span></div><p class="gl">Toque nas palavras em amarelo.</p>':'<p class="gl">Se quiser, revise o texto e copie a versão final.</p>')+'</div>'+
(C.vs?crQuadro():'<div id="crq" hidden></div>')+'<div class="rtx">'+crTextHtml()+'</div>'+
(CRC.dicaDepois?crTg('data-crdica',!!C.dica,'crdica','ideia','Dica para este texto')+'<div class="crpn" id="crdica"'+(C.dica?'':' hidden')+'><p>'+crFmt(CRC.dicaDepois)+'</p></div>':'')+
'<label class="fl" for="crfin">Seu texto final</label><p class="gl">Reescreva aqui aplicando as mudanças que você decidiu.</p><textarea class="ta" id="crfin" maxlength="4000" rows="9">'+esc(C.fin)+'</textarea><p><button class="go" data-crcopy>'+icone('copiar')+'Copiar texto final</button> <button class="chip" data-crnew>'+icone('recarregar')+'Analisar outro texto</button></p><div id="crst" class="fb" role="status" aria-live="polite"></div>'+(C.sel?crModal():'')}
return h}
function crView(){return '<div id="crroot">'+crInner()+'</div>'}
function crPaint(){var r=$('#crroot');if(r)r.innerHTML=crInner();var b=$('#crmt');if(b&&S.cr.sel)b.focus()}
// Fecha o painel da palavra e devolve o foco para a palavra tocada no texto.
function crFechar(){var i=S.cr.selI||0;S.cr.sel=null;crPaint();var w=document.querySelectorAll('.rtx [data-crt]')[i];if(w)w.focus()}
document.addEventListener('input',function(e){if(e.target.id==='crta')S.cr.text=e.target.value;if(e.target.id==='crfin')S.cr.fin=e.target.value});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&S.cr.sel){crFechar();return}var o=e.target.closest&&e.target.closest('#crm [data-cro]');if(o&&/^Arrow(Up|Down|Left|Right)$/.test(e.key)){e.preventDefault();var n=+o.dataset.cro+(/Up|Left/.test(e.key)?-1:1);n=n<1?5:n>5?1:n;S.cr.dec[S.cr.sel]=n;crPaint();var x=$('#crm [data-cro="'+n+'"]');if(x)x.focus()}});
document.addEventListener('click',function(e){if(e.target.id==='crm')crFechar()});
S.gm={ans:null,ok:false,manual:''};
function toast(m){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.innerHTML=m;t.className='on';clearTimeout(t._h);t._h=setTimeout(function(){t.className=''},2800)}
var LNP={en:'Inglês',es:'Espanhol',fr:'Francês',ar:'Árabe'};
function gmPrompt(n){var t=GMP[n];if(n===2)t=t.replace(/\{idioma\}/g,LNP[S.lang]||'[ESCREVA AQUI A SUA LÍNGUA MATERNA]');return t}
function gmCopy(n){var txt=gmPrompt(n);function ok(){S.gm.manual='';gmPaint();toast(icone('check')+'Prompt copiado! Cole na sua IA.'+(n===2&&LNP[S.lang]?' Idioma: '+LNP[S.lang]+'.':n===3||n===2?' Troque o texto entre [colchetes].':''))}function no(){S.gm.manual=txt;gmPaint();toast('Não foi possível copiar. Copie o texto abaixo.')}function fb(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')?ok():no()}catch(x){no()}document.body.removeChild(ta)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fb)}else fb()}
function gmInner(){var G=S.gm,h='<h3 class="sh">'+icone('peca')+'Gramaticando: '+GM.titulo+'</h3>';
h+='<section class="gcard"><span class="gstep">Passo 1 · Como funciona</span><p>'+GM.explicacao+'</p>'+(GM.formas?'<p class="gl">'+GM.formas+'</p>':'')+'</section>';
h+='<section class="gcard"><span class="gstep">Passo 2 · '+GM.contexto+'</span>'+GMEXH.map(function(x,i){return '<div class="gex"><button class="say" data-gsay="'+i+'" aria-label="Ouvir: '+esc(GMEX[i])+'">'+icone('som',1)+'</button><span>“'+x+'”'+(GMNOTA[i]||'')+'</span></div>'}).join('')+'</section>';
h+='<section class="gcard"><span class="gstep">Passo 3 · Exercício rápido</span><p><b>'+GM.pergunta+'</b></p>'+GMOPT.map(function(o,i){var c='';if(G.ans!=null){if(o.ok)c=' ok';else if(i===G.ans)c=' no'}return '<button class="opt'+c+'" data-gopt="'+i+'"'+(G.ans!=null&&GMOPT[G.ans].ok?' disabled':'')+'>'+String.fromCharCode(65+i)+') '+o.t+'</button>'}).join('')+(G.ans!=null?'<div class="fb '+(GMOPT[G.ans].ok?'ok':'no')+'" role="status">'+GMOPT[G.ans].f+'</div>'+(GMOPT[G.ans].ok?'':'<p class="gl">Tente de novo: escolha outra frase.</p>'):'')+'</section>';
if(!IC.pergunta&&window.ICV)IC.pergunta=ICV.pergunta;var feito=G.ok||isDone(S.mod,'gram'),ab=!!G.help;h+='<section class="gcard"><span class="gstep">Passo 4 · E agora?</span>';
var fg=findLes(S.mod),lg=apres()?visiveis(fg.les):fg.les.ativ;
if(!feito){if(!ab)h+='<button class="gok" data-gok>'+icone('check')+'Entendi!</button>';h+='<button class="gno" data-gno aria-expanded="'+ab+'" aria-controls="gm-ajuda">'+icone('pergunta')+'Ainda não entendi</button><div id="gm-ajuda"'+(ab?'':' hidden')+'>'+(ab?'<p class="gia-t" id="gia-t" tabindex="-1">'+icone('robo')+'Peça ajuda à IA:</p><div class="gia" role="group" aria-labelledby="gia-t"><button data-gp="1">'+icone('ideia')+'Ver mais exemplos</button><button data-gp="2">'+icone('idioma')+'Comparar com a minha língua</button></div><button class="gok" data-gok>'+icone('check')+'Agora entendi!</button>':'')+'</div>'}
else h+='<div class="gfim"><div class="goal" id="gm-fim" role="status" tabindex="-1">'+GM.sucesso+'</div><p class="gia-t" id="gia-t">'+icone('robo')+'Quer praticar?</p><div class="gia" role="group" aria-labelledby="gia-t"><button data-gp="3">'+icone('lapis')+'Testar uma frase minha</button></div>'+(lg.indexOf('gram')<lg.length-1?'<button class="go" data-gnext>Próxima atividade →</button>':'')+'</div>';
if(G.manual)h+='<label class="fl" for="gmman">Copie este texto manualmente:</label><textarea class="ta" id="gmman" readonly rows="5">'+esc(G.manual)+'</textarea>';
return h+'</section>'}
function gmView(){return '<div id="gmroot">'+gmInner()+'</div>'}
function gmPaint(){var r=$('#gmroot');if(r)r.innerHTML=gmInner()}
var IX={en:0,es:1,fr:2,ar:3};
function trh(a,kind,tag){if(!a)return '';var lv=S.level;if(!(lv==='ini'||(lv==='int'&&kind==='some')))return '';var x=a[IX[S.lang]];if(!x)return '';tag=tag||'div';return '<'+tag+' class="gl tr'+(S.hide?' hid':'')+'"'+(S.lang==='ar'?' dir="rtl" lang="ar"':'')+(tag==='span'?' style="display:block"':'')+'>'+x+'</'+tag+'>'}
S.set=false;
var SX={cfg:['Settings','Configuración','Paramètres','الإعدادات'],lang:['Support language','Idioma de apoyo','Langue de soutien','لغة الدعم'],langd:['Language of the translations.','Idioma de las traducciones.','Langue des traductions.','لغة الترجمات.'],lvl:['Portuguese level','Nivel de portugués','Niveau de portugais','مستوى البرتغالية'],lvld:['The level controls where translations appear.','El nivel controla dónde aparece la traducción.','Le niveau détermine où la traduction apparaît.','المستوى يحدد أين تظهر الترجمة.'],ini:['Beginner','Principiante','Débutant','مبتدئ'],int:['Intermediate','Intermedio','Intermédiaire','متوسط'],adv:['Advanced','Avanzado','Avancé','متقدم'],inid:['Translation in all activities.','Traducción en todas las actividades.','Traduction dans toutes les activités.','الترجمة في جميع الأنشطة.'],intd:['Translation in some parts.','Traducción en algunas partes.','Traduction dans certaines parties.','الترجمة في بعض الأجزاء.'],advd:['Translation only for key words.','Traducción solo en las palabras clave.','Traduction uniquement pour les mots-clés.','الترجمة في الكلمات المفتاحية فقط.'],tr:['Translation','Traducción','Traduction','الترجمة'],blur:['Blur translation','Difuminar traducción','Flouter la traduction','تمويه الترجمة'],blurd:['Click a blurred translation to read only that one.','Haz clic en una traducción difuminada para leer solo esa.','Cliquez sur une traduction floutée pour lire seulement celle-ci.','انقر على ترجمة مموّهة لقراءتها وحدها.'],saved:['Your choices are saved on this device.','Tus elecciones se guardan en este dispositivo.','Vos choix sont enregistrés sur cet appareil.','تُحفظ اختياراتك على هذا الجهاز.'],close:['Close','Cerrar','Fermer','إغلاق'],perfil:['How will you use Acolhe?','¿Cómo vas a usar Acolhe?','Comment allez-vous utiliser Acolhe ?','كيف ستستخدم Acolhe؟'],est:['Student','Estudiante','Étudiant(e)','طالب/ة'],prof:['Teacher','Profesor/a','Enseignant(e)','معلم/ة'],langT:['Class support language','Idioma de apoyo de la clase','Langue de soutien de la classe','لغة الدعم للصف'],lvlT:['Class Portuguese level','Nivel de portugués de la clase','Niveau de portugais de la classe','مستوى البرتغالية للصف'],apar:['Appearance','Apariencia','Apparence','المظهر'],claro:['Light','Claro','Clair','فاتح'],escuro:['Dark','Oscuro','Sombre','داكن']};
function sx(k,cls){var a=SX[k];if(!a)return '';var x=a[IX[S.lang]];if(!x)return '';return '<small class="'+(cls||'gl')+'" style="display:block"'+(S.lang==='ar'?' dir="rtl" lang="ar"':'')+'>'+x+'</small>'}
function sxi(k){var a=SX[k];if(!a)return '';var x=a[IX[S.lang]];if(!x)return '';return '<small class="gl" style="display:block;font-weight:400"'+(S.lang==='ar'?' dir="rtl" lang="ar"':'')+'>'+x+'</small>'}
// ── Painel de Ajustes ──
// Seções: Idioma de apoio · Tradução · Aparência · (Modo Estudante) Sou professor e Dados neste aparelho.
// Opções em botão: a escolhida tem borda e texto na cor de destaque, fundo claro e ✓ à esquerda.
// Os subtítulos seguem o idioma de apoio; com "Português" o painel fica sem subtítulos.
// Tradução: "Em tudo" = nível ini, "Só em algumas partes" = int, "Sem tradução" = adv (o que cada um faz não mudou).
// Os ícones do painel ficam em js/paginas.js (PG_IC). As páginas Sobre e Privacidade usam o mesmo visual.
SX.only=['Portuguese','Portugués','Portugais','البرتغالية'];
SX.tAll=['Translation everywhere','Traducción en todo','Traduction partout','الترجمة في كل مكان'];
SX.tSome=['Only in some parts','Solo en algunas partes','Seulement dans certaines parties','في بعض الأجزاء فقط'];
SX.tNone=['No translation','Sin traducción','Sans traduction','بدون ترجمة'];
SX.esconder=['Hide until tapped','Ocultar hasta tocar','Masquer jusqu’au toucher','إخفاء حتى اللمس'];
SX.escuro2=['Dark mode','Modo oscuro','Mode sombre','الوضع الداكن'];
SX.trT=['Class translation','Traducción de la clase','Traduction de la classe','الترجمة للصف'];
SX.souprof=['I am a teacher','Soy profesor/a','Je suis enseignant(e)','أنا معلم/ة'];
SX.dados=['Data on this device','Datos en este dispositivo','Données sur cet appareil','البيانات على هذا الجهاز'];
SX.apagar=['Delete progress','Borrar progreso','Effacer la progression','حذف التقدم'];
function ajIc(n){var p=(window.PG_IC&&PG_IC[n])||IC[n]||'';return '<svg class="aj-ic" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'}
var AJ_CK='<svg class="aj-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function ajSub(k){var a=SX[k];if(!a||!S.lang)return '';var x=a[IX[S.lang]];if(!x)return '';return '<small class="aj-sub"'+(S.lang==='ar'?' dir="rtl" lang="ar"':'')+'>'+x+'</small>'}
function ajOp(attr,val,on,rot,sub,cls){return '<button class="aj-op'+(cls?' '+cls:'')+'" role="radio" aria-checked="'+on+'" '+attr+'="'+val+'">'+AJ_CK+'<span class="aj-tx">'+rot+(sub||'')+'</span></button>'}
function ajSwitch(attr,on,ic,rot,sub){return '<button class="aj-row" role="switch" aria-checked="'+on+'" '+attr+'>'+ajIc(ic)+'<span class="aj-tx">'+rot+(sub||'')+'</span><span class="aj-tg" aria-hidden="true"></span></button>'}
function ajSec(id,ic,rot,sub){return '<h3 class="aj-sec"'+(id?' id="'+id+'"':'')+'>'+ajIc(ic)+'<span>'+rot+(sub||'')+'</span></h3>'}
function setHtml(){var T=S.perfil==='professor',rl=T?'Idioma de apoio da turma':'Idioma de apoio',rn=T?'Tradução da turma':'Tradução';
var h='<div class="mdl" id="setm"><div class="mp aj" role="dialog" aria-modal="true" aria-labelledby="setmt"><div class="aj-puxa" aria-hidden="true"></div>'+
'<div class="aj-top"><h2 id="setmt" class="aj-t">Ajustes'+ajSub('cfg')+'</h2><button class="aj-x" data-set-close aria-label="Fechar Ajustes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
// Idioma de apoio: Português na linha inteira; os outros em duas colunas. Os nomes ficam escritos nas próprias línguas.
h+=ajSec('aj-sl','globo',rl,ajSub(T?'langT':'lang'))+'<div class="aj-grupo" role="radiogroup" aria-labelledby="aj-sl">'+ajOp('data-l','',S.lang==='','Português',ajSub('only'),'aj-inteira')+
'<div class="aj-2col">'+Object.keys(LN).map(function(k){return ajOp('data-l',k,S.lang===k,'<span'+(k==='ar'?' lang="ar" dir="rtl"':' lang="'+k+'"')+'>'+LN[k]+'</span>','',k==='ar'?'aj-rtl':'')}).join('')+'</div></div>';
// Tradução
h+=ajSec('aj-st','traducao',rn,ajSub(T?'trT':'tr'))+'<div class="aj-grupo" role="radiogroup" aria-labelledby="aj-st">'+
ajOp('data-lv','ini',S.level==='ini','Em tudo',ajSub('tAll'))+
ajOp('data-lv','int',S.level==='int','Só em algumas partes',ajSub('tSome'))+
ajOp('data-lv','adv',S.level==='adv','Sem tradução',ajSub('tNone')+'<small class="aj-nota">As palavras-chave continuam com tradução.</small>')+'</div>'+
ajSwitch('data-hide',!!S.hide,'olhoriscado','Esconder até tocar',ajSub('esconder')+'<small class="aj-nota">Toque numa tradução para ver só ela.</small>');
// Aparência
h+=ajSec('','paleta','Aparência',ajSub('apar'))+ajSwitch('data-escuro',S.tema==='escuro','lua','Modo escuro',ajSub('escuro2')+'<small class="aj-nota">Fundo escuro, letras claras.</small>');
// Fim do painel (só no Modo Estudante): troca de modo e Apagar progresso, com confirmação.
if(!T){h+='<hr class="aj-sep"><button class="aj-row aj-link" data-pf="professor">'+(window.PROF_IC?'<svg class="aj-ic" viewBox="0 0 24 24" aria-hidden="true">'+PROF_IC+'</svg>':'')+'<span class="aj-tx">Sou professor'+ajSub('souprof')+'</span>'+ajIc('seta')+'</button>';
if(S.ajApagar)h+='<div class="aj-conf" role="group" aria-labelledby="aj-conft"><p id="aj-conft">Apagar todo o seu progresso neste aparelho? Isso não pode ser desfeito.</p><div class="aj-conf-b"><button class="chip" data-apagar-nao>Cancelar</button><button class="aj-apagar-ok" data-apagar-sim>Apagar</button></div></div>';
else h+='<button class="aj-row aj-perigo" data-apagar>'+ajIc('lixeira')+'<span class="aj-tx">Apagar progresso<small class="aj-nota">Seu progresso fica salvo neste aparelho.</small></span></button>'+(S.ajApagou?'<p class="aj-feito" role="status">Progresso apagado.</p>':'');}
return h+'</div></div>'}
function setPaint(){var r=$('#setroot');if(!r){r=document.createElement('div');r.id='setroot';document.body.appendChild(r)}r.innerHTML=S.set?setHtml():''}
function setKeep(sel){var y=window.scrollY;render();window.scrollTo(0,y);setPaint();var e=$('#setroot '+sel);if(e)e.focus()}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&S.set){S.set=false;setPaint();var b=$('[data-set-open]');if(b)b.focus()}
else if(e.key==='Escape'&&S.pmenu){S.pmenu=false;var y=window.scrollY;render();window.scrollTo(0,y);var p=$('[data-pmodo]');if(p)p.focus()}
// Setas para cima e para baixo andam entre as opções de uma lista de escolha única.
else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&e.target.closest&&e.target.closest('#setroot [role="radiogroup"]')){var g=[].slice.call(e.target.closest('[role="radiogroup"]').querySelectorAll('[role="radio"]')),i=g.indexOf(e.target.closest('[role="radio"]'));if(i>-1){e.preventDefault();g[(i+(e.key==='ArrowDown'?1:g.length-1))%g.length].focus()}}});
document.addEventListener('click',function(e){if(e.target.id==='setm'){S.set=false;setPaint()}
// Tocar fora do menu do Modo Professor fecha o menu.
if(S.pmenu&&!(e.target.closest&&e.target.closest('.pmodo-w'))){S.pmenu=false;var y=window.scrollY;render();window.scrollTo(0,y)}});
// No celular, arrastar o topo do painel para baixo fecha os Ajustes.
(function(){var ini=null;
document.addEventListener('pointerdown',function(e){var z=e.target.closest&&e.target.closest('#setm .aj-puxa, #setm .aj-top');if(!z||e.target.closest('.aj-x')||window.innerWidth>=700)return;ini={y:e.clientY,p:$('#setm .mp')}});
document.addEventListener('pointermove',function(e){if(!ini||!ini.p)return;var dy=Math.max(0,e.clientY-ini.y);ini.p.style.transform='translateY('+dy+'px)';ini.dy=dy});
document.addEventListener('pointerup',function(){if(!ini)return;var fechar=(ini.dy||0)>90;if(ini.p)ini.p.style.transform='';ini=null;if(fechar){S.set=false;setPaint();var b=$('[data-set-open]');if(b)b.focus()}});
document.addEventListener('pointercancel',function(){if(ini&&ini.p)ini.p.style.transform='';ini=null})})();
// Campos opcionais da Linha do Tempo (aula): aviso [pt, en, es, fr, ar] (sempre visível),
// situacao + situacaoTrad, informacoes [pt, en, es, fr, ar] (por exemplo, os dados fictícios do personagem),
// ficha { titulo, linhas: [[campo, valor], ...] } (tabela antes dos campos de escrita)
// e palavras (palavras úteis). Com aviso próprio, ele substitui a frase "Escreva só o que você se sente confortável...".
function tlFmt(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*]+?)\*/g,'$1<i>$2</i>')}
function tlApoio(T){var h='';
if(TG.aviso)h+='<div class="itpriv" role="note"><b>'+itIcone('policia','ico')+esc(TG.aviso[0])+'</b>'+trh(TG.aviso.slice(1,5),'all')+'</div>';
if(T.st!=='end'){
if(TG.situacao)h+='<div class="goal"><b>Situação:</b> '+tlFmt(TG.situacao)+trh(TG.situacaoTrad,'all')+'</div>';
if(TG.informacoes)h+='<div class="goal"><b>'+esc(TG.informacoesTitulo||'Informações')+':</b> '+tlFmt(TG.informacoes[0])+trh(TG.informacoes.slice(1,5),'all')+'</div>';
if(TG.ficha&&window.itFichaHtml)h+=itFichaHtml(TG.ficha);
if(TG.palavras&&T.st!=='fb')h+='<p><b>Palavras úteis:</b></p><div class="hellos" style="margin-top:4px">'+TG.palavras.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div>'}
return h}
function tlView(){var T=S.tl,Q=TLQ[T.i],h='<h3 class="sh">'+icone('tempo')+TG.titulo+'</h3>';
h+='<div class="hellos">'+TLQ.map(function(q,i){var cur=T.st!=='intro'&&T.st!=='end'&&i===T.i,dn=T.st==='end'||i<T.i||(i===T.i&&T.st==='fb');return '<span style="'+(cur?'outline:3px solid var(--sea);font-weight:700':'')+'">'+(dn?'✓ ':'')+q.ic+' '+q.n+'</span>'}).join('')+'</div>'+tlApoio(T);
if(T.st==='intro'){h+=(TG.objetivo?'<div class="goal"><b>Objetivo:</b> '+TG.objetivo+'</div>':'')+'<p><b>Como funciona:</b> você vai responder a <b>'+TLQ.length+(TLQ.length===1?' pergunta simples':' perguntas simples')+'</b>, uma de cada vez, no campo de texto:</p><ol>'+TLQ.map(function(q,i){return '<li><b>'+q.ic+' '+q.n+':</b> '+q.q+trh(TLT[i],'some')+'</li>'}).join('')+'</ol><div class="goal"><b>Como o sistema vai te ajudar:</b> a cada resposta, ele vai grifar os verbos que você usou e dar dicas sobre o tempo verbal. No final, vai montar os blocos de '+TLQ.map(function(q){return q.h}).filter(function(x,i,a){return a.indexOf(x)===i}).map(function(x,i,a){return (i?(i===a.length-1?' e ':', '):'')+'<b>'+x+'</b>'}).join('')+' para o seu '+TG.produto+'. Lembre-se de usar linguagem formal.</div><p class="gl">Suas respostas ficam salvas só neste aparelho.'+(TG.aviso?'':' Escreva só o que você se sente confortável em compartilhar.')+(window.relTemTextoLinha&&relTemTextoLinha()?' <button class="chip" data-tlapagar>Apagar meus textos</button>':'')+'</p><button class="go" data-tls>'+icone('play')+'Iniciar atividade digitada</button>'}
else if(T.st==='ask'){h+='<p class="gl">Pergunta '+(T.i+1)+' de '+TLQ.length+'</p><h3 class="sh">'+Q.ic+' '+Q.n+': '+Q.q+'</h3>'+trh(TLT[T.i],'some')+'<label class="fl" for="tlta">Digite sua resposta</label><small class="gl">'+Q.ex+'</small><textarea class="ta" id="tlta" maxlength="400">'+esc(T.cur)+'</textarea><p><button class="go" data-tlsend>Enviar resposta</button></p><div id="tlst" class="fb" role="status" aria-live="polite"></div>'}
else if(T.st==='fb'){var r=tlCheck(T.a[T.i],Q.t);h+='<h3 class="sh">'+Q.ic+' '+Q.n+'</h3><div class="ans">'+r.html+'</div>'+r.msg+'<p><button class="chip" data-tlredo>Reescrever</button> <button class="go" data-tlnext>'+(T.i<TLQ.length-1?'Próxima pergunta':'Ver meu '+TG.produto)+'</button></p>'}
else{h+='<div class="goal"><b>Pronto!</b> Aqui estão os blocos para o seu '+TG.produto+'. Revise cada frase: prefira frases curtas e objetivas.</div>'+tlBlocks().map(function(b,i){return '<div class="blk"><h4>'+b.h+'</h4><p>'+esc(b.t)+'</p><button class="chip" data-tlcp="'+i+'">Copiar bloco</button></div>'}).join('')+'<p><button class="go" data-tlcp="all">Copiar tudo</button> <button class="chip" data-tlreset>Recomeçar</button></p><div id="tlst" class="fb" role="status" aria-live="polite"></div>'}
return h}
function vMsg(m){var s=$('#vst');if(s){s.className='fb no';s.textContent=m}}
function vTimer(){clearInterval(vTm);vTm=setInterval(function(){var t=$('#vtm');if(t)t.textContent=vFmt(vEl())},500)}
function vListen(){var SR=window.SpeechRecognition||window.webkitSpeechRecognition;var r=new SR();vR=r;r.lang='pt-BR';r.continuous=true;r.interimResults=true;
r.onresult=function(e){var fin='',it='';for(var i=e.resultIndex;i<e.results.length;i++){var tx=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=tx+' ';else it+=tx}if(fin)S.vbuf+=fin;S.vint=it};
r.onerror=function(e){if(e.error==='not-allowed'||e.error==='service-not-allowed'){vReset();vMsg('Permita o uso do microfone no navegador e tente de novo.')}};
r.onend=function(){if(S.vint){S.vbuf+=S.vint+' ';S.vint=''}if(S.vsend){vFinish();return}if(S.vs==='rec'){try{r.start()}catch(x){}}};
try{r.start()}catch(x){}}
function vMic(){var SR=window.SpeechRecognition||window.webkitSpeechRecognition;vMsg('');if(!SR){vMsg('Este navegador não permite gravar a voz. Tente no Chrome ou no Safari, ou digite abaixo o que você falou.');return}
S.vres='';var el=$('#vres');if(el)el.innerHTML='';S.vbuf='';S.vint='';S.vms=0;S.vt0=Date.now();S.vs='rec';vTimer();vListen();vCtl()}
function vPause(){if(S.vs==='rec'){S.vms+=Date.now()-S.vt0;S.vs='paused';clearInterval(vTm);try{vR.stop()}catch(x){}}else if(S.vs==='paused'){S.vt0=Date.now();S.vs='rec';vTimer();vListen()}vCtl()}
function vSend(){if(S.vs==='idle')return;var was=S.vs;if(was==='rec')S.vms+=Date.now()-S.vt0;clearInterval(vTm);S.vs='idle';S.vsend=true;vCtl();vMsg('Analisando sua fala…');if(was==='rec'){try{vR.stop()}catch(x){}setTimeout(vFinish,1500)}else vFinish()}
function vFinish(){if(!S.vsend)return;S.vsend=false;var t=(S.vbuf+' '+S.vint).replace(/\s+/g,' ').trim();S.vbuf='';S.vint='';S.vms=0;vMsg('');if(!t){vMsg('Não consegui ouvir sua voz. Tente de novo, mais perto do microfone.');return}vShow(t)}
function vReset(){S.vsend=false;S.vs='idle';S.vbuf='';S.vint='';S.vms=0;clearInterval(vTm);vTm=null;if(vR){vR.onend=null;vR.onresult=null;vR.onerror=null;try{vR.abort()}catch(x){}vR=null}vCtl()}
document.addEventListener('change',function(e){var t=e.target;if(t.dataset&&t.dataset.vp!=null){vReset();S.vi=+t.dataset.vp;S.vt='';S.vres='';var el=$('#vres');if(el)el.innerHTML=''}});
function voiceView(){var h='<h3 class="sh">'+icone('mic')+'Ditado inverso</h3>'+(VG.aviso?'<div class="itpriv" role="note"><b>'+itIcone('policia','ico')+esc(VG.aviso[0])+'</b>'+trh(VG.aviso.slice(1,5),'all')+'</div>':'')+'<div class="goal"><b>Objetivo:</b> '+VG.objetivo+trh(VG.objetivoTrad,'all')+'</div><div class="goal"><b>O cenário:</b> '+VG.cenario+trh(VG.cenarioTrad,'all')+'</div><p><b>Sua missão:</b> escolha uma frase, aperte o microfone e fale em voz alta.</p><fieldset class="f ro"><legend class="fl">Escolha uma frase</legend>';
VP.forEach(function(p,i){h+='<div style="display:flex;gap:8px;align-items:center"><label style="flex:1"><input type="radio" name="vp" data-vp="'+i+'"'+(S.vi===i?' checked':'')+'><span>'+p+trh(VPT[i],'some')+'</span></label><button class="say" style="margin-top:8px" data-vsay="'+i+'" aria-label="Ouvir a frase">'+icone('som',1)+'</button></div>'});
h+='</fieldset><p class="gl">Dica: fale no seu ritmo. O sistema mostra exatamente o que entendeu da sua pronúncia.</p><div id="vctl">'+vCtlHtml()+'</div><div id="vst" class="fb" role="status" aria-live="polite"></div><div id="vres">'+S.vres+'</div><details><summary>Não consegue gravar? Digite aqui</summary><div class="f"><input type="text" id="vtx" maxlength="160" autocomplete="off" aria-label="Digite o que você falou"></div><button class="chip" data-vtxt>Analisar</button></details>'+(window.itDitadoIA?itDitadoIA():'');
return h}
// Ao recarregar durante a apresentação, volta para a aula iniciada.
if(apres()){var iniciada=S.emAula&&findLes(S.emAula);if(iniciada&&!iniciada.les.dev&&!fechada(iniciada.tr)){S.tr=iniciada.tr.id;abrirAula(iniciada.les.id);history.replaceState({tr:S.tr,mod:S.mod},'')}else{S.fase='preparacao';S.emAula=null}}
render();
