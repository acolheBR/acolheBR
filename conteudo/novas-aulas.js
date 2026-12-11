// AQUI VOCÊ CRIA AULAS NOVAS.
//
// REGRA DAS MAIÚSCULAS (vale para todo o site e para os próximos conteúdos):
// Em botões, títulos, rótulos e avisos, só a primeira palavra começa com letra maiúscula,
// como numa frase comum. Ex.: "Copiar texto final", e não "Copiar Texto Final".
// Continuam com maiúscula só:
// - nomes próprios (Rosa, Brasil, Acolhe, YouTube, WhatsApp, Claude, ChatGPT, Gemini…);
// - siglas (IA, CPF, PDF, SUS…);
// - nomes dos tipos de item e dos modos do site (Escuta aí, Linha do Tempo, Modo Professor,
//   Sequência Didática…);
// - a palavra que vem depois de ponto, ponto de exclamação ou ponto de interrogação.
//
// 1. Copie o modelo abaixo e cole no fim deste arquivo.
// 2. Apague as barras // do início de cada linha copiada.
// 3. Troque os textos. Mantenha aspas, vírgulas e colchetes.
// 4. Apague os blocos de atividade que a aula não vai usar.
//
// As atividades aparecem na aula na mesma ordem em que estão escritas aqui.
// Palavras-chave e Diálogos vêm sempre no início, e o bloco "quiz"
// (Na ponta da língua do fim da aula) sempre no fim.
//
// Trilhas: 'sob' Sobrevivência · 'bur' Burocracias · 'sau' Saúde
//          'tra' Trabalho · 'est' Estudos · 'cid' Vida na Cidade
//
// A ordem das traduções é sempre: inglês, espanhol, francês, árabe.
// Sem tradução, deixe '' no lugar dela.
//
// Ícones para Flashcards e associação (escreva só o nome):
//   casa, agua, comida, pao, cafe, onibus, carro, hospital, medico, remedio,
//   farmacia, febre, dinheiro, cartao, documento, nome, telefone, celular,
//   relogio, calendario, escola, trabalho, mercado, roupa, familia, pessoa,
//   cama, ajuda, policia, endereco, pais, oi, obrigado, sim, nao, pergunta,
//   dia, noite, estudar, ouvir, repetir, vozalta, palavranova, caderno, baixar,
//   seminternet, dica, tchau, tudobem, senhor, email, arroba, passaporte,
//   camera, digital, fila, podepassar, desembarque, carimbo, mala, alfandega,
//   saida, viagem, visto, refugio, devagar, entender, explicar, socorro,
//   sirene, viatura, ambulancia, fogo, cpf, crnm, ctps, govbr, senha,
//   aplicativo, orgao
//
// Campos opcionais com tradução ([português, inglês, espanhol, francês, árabe]
// ou só as 4 traduções, como indicado): veja os exemplos na Aula 1 de Documentação.
//   dialogoSituacao (situação dos Diálogos), leitura.orientacao + orientacaoTrad,
//   associacao.instrucaoTrad, pares[].significadoTrad, ponta questoes[].explicacaoTrad,
//   mundo.aviso (sempre visível), mundo.orientacaoTrad e roteiro com tradução.
// Precisa de outro ícone? Peça para incluir em js/itens.js.
//
// ── SEQUÊNCIA DIDÁTICA DE UMA TRILHA ── (aparece só no Modo Professor)
// Copie, apague as barras // e troque os textos. Uma por trilha.
// definirSequencia('sau', {
//   objetivo: 'Usar os serviços de saúde com autonomia.',
//   objetivosComunicativos: 'Marcar consulta, descrever sintomas e entender orientações.',
//   publico: 'Adultos migrantes e refugiados, nível iniciante.',
//   ordem: 'Aula 1: No posto de saúde → Aula 2: Na farmácia',
//   tempo: '4 encontros de 50 minutos',
//   // Habilidades trabalhadas: escreva só as que valem.
//   habilidades: ['compreensão oral', 'compreensão escrita', 'produção oral', 'produção escrita']
// });
//
// Exemplos de todos os itens novos: conteudo/exemplos-itens.js
// (abra o site com ?teste no fim do endereço para vê-los).

// adicionarAula('sau', {
//   id: 'sau2',                     // nome único, sem espaços nem acentos
//   titulo: 'Na farmácia',
//   // Meta: uma frase que apresenta a aula (aparece no início da aula, não na lista da trilha).
//   meta: 'Nesta aula, você vai aprender a pedir um remédio na farmácia.',
//   metaTrad: ['', '', '', ''],         // opcional: tradução da meta, na linha de baixo
//
//   // ── PLANO DE AULA ── (aparece só para o professor; opcional)
//   plano: {
//     objetivo: 'Pedir um remédio e entender as orientações.',
//     materiais: 'Celular ou computador com internet.',
//     tempo: '50 minutos',                  // tempo total da aula
//     aquecimento: 'Pergunte quem já foi a uma farmácia no Brasil.',
//     tempoAquecimento: '10 min',
//     desenvolvimento: 'Ouçam o diálogo e pratiquem as falas em duplas.',
//     tempoDesenvolvimento: '30 min',
//     fechamento: 'Cada estudante diz uma frase para pedir um remédio.',
//     tempoFechamento: '10 min'
//   },
//   // O campo antigo "conducao" (Sugestão de condução) ainda funciona,
//   // mas nas aulas novas use as três etapas acima.
//
//   // ── MATERIAIS DO PROFESSOR ── (aparecem só no Modo Professor, na preparação;
//   // ficam escondidos na apresentação e no Modo Estudante)
//   // "item" é o nome do bloco na aula: palavras, dialogo, leitura, escuta,
//   // escuta2, video, explica, gramatica, simulacao, ditado, caca, linha, quiz...
//   professor: {
//     // Dicas de acolhimento: quadro em destaque.
//     // item: o nome do bloco a que a dica pertence (aparece junto dele),
//     //       ou 'geral' (vale para a aula inteira e aparece no topo da aula).
//     dicas: [
//       { item: 'dialogo', titulo: 'Fale de saúde com cuidado',
//         texto: 'Não peça aos estudantes que contem doenças reais. Use personagens.' },
//       { item: 'geral', titulo: 'Comece com calma',
//         texto: 'Explique que ninguém precisa falar da própria história.' },
//     ],
//     // Guia de uso da IA: só nos itens com IA
//     // (explica, gramatica, simulacao, ditado, caca).
//     ia: {
//       simulacao: {
//         orientacao: 'Mostre como colar o prompt em uma IA gratuita.',
//         comandos: [                     // cada comando ganha um botão de copiar
//           { titulo: 'Conversa mais lenta', texto: 'Fale mais devagar e use frases curtas.' },
//         ],
//         alertas: ['Lembre a turma de não usar dados pessoais reais.'],
//       },
//     },
//     // Respostas comentadas: junto do item a que se referem.
//     respostas: {
//       dialogo: [
//         { tarefa: 'O que a cliente pede?', resposta: 'Um remédio para febre.',
//           comentario: '"Preciso de" é a forma mais comum de fazer o pedido no balcão.' },
//       ],
//     },
//   },
//
//   // ── PALAVRAS-CHAVE ──
//   palavras: [
//     // português, inglês, espanhol, francês, árabe
//     ['farmácia', 'pharmacy', 'farmacia', 'pharmacie', 'صيدلية'],
//   ],
//
//   // ── ASSOCIAÇÃO DAS PALAVRAS-CHAVE ── (opcional)
//   // Aparece abaixo da lista de Palavras-chave. O estudante arrasta cada
//   // palavra até o par certo (ou toca na palavra e depois no par).
//   // Jeito mais simples: associacao: true,
//   //   → liga as palavras-chave às traduções no idioma de apoio.
//   // Ou escolha os pares. Cada par usa UM destes: icone, significado ou traducao.
//   associacao: {
//     instrucao: 'Opcional. Apague esta linha para usar a instrução padrão.',
//     pares: [
//       { palavra: 'farmácia', icone: 'farmacia' },
//       { palavra: '192', icone: 'ambulancia', significado: 'SAMU' },   // ícone e nome juntos
//       { palavra: 'receita', significado: 'papel do médico que indica o remédio' },
//       { palavra: 'remédio', traducao: ['medicine', 'medicamento', 'médicament', 'دواء'] },
//     ]
//   },
//
//   // ── FLASHCARDS ──
//   // Frente: ícone, palavra em português e áudio.
//   // Verso: tradução e frase de exemplo em português (com áudio).
//   // O estudante marca "Já sei" ou "Quero revisar".
//   // Concluído depois de passar por todos os cartões pelo menos uma vez.
//   flashcards: {
//     titulo: 'Opcional: aparece no cartão da atividade.',
//     orientacao: 'Opcional.',
//     cartoes: [
//       // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo (opcional)
//       ['farmacia', 'farmácia', 'pharmacy', 'farmacia', 'pharmacie', 'صيدلية', 'A farmácia abre às oito.'],
//     ]
//   },
//
//   // ── ESCUTA AÍ ──
//   // Áudio com transcrição que o estudante mostra ou esconde.
//   // Sem "arquivo", cada fala usa a voz sintética (rode o GERAR-AUDIOS).
//   escuta: {
//     titulo: 'No balcão da farmácia',
//     orientacao: 'O que a cliente precisa comprar?',
//     arquivo: '',                      // opcional: nome de uma gravação na pasta audio/
//     transcricao: [
//       // quem fala ('' se for narração), o que fala
//       ['Atendente', 'Bom dia! Posso ajudar?'],
//       ['Cliente', 'Preciso de um remédio para febre.'],
//     ]
//   },
//
//   // ── VÍDEO ── (precisa de internet)
//   video: {
//     titulo: 'Como funciona a farmácia popular',
//     youtube: 'https://www.youtube.com/watch?v=CODIGO',   // endereço do vídeo no YouTube
//     orientacao: 'Observe como a pessoa pede o remédio.',
//     observar: ['O que a pessoa leva?', 'O que o atendente pergunta?'],   // opcional
//   },
//
//   // ── LEITURA ── (texto com áudio por parte; tradução opcional)
//   // Concluída quando o estudante toca em "Li e entendi", no fim do texto.
//   // Use **negrito**. A tradução (trad) segue o nível e o "Borrar tradução".
//   leitura: {
//     titulo: 'A farmácia no Brasil',
//     icone: 'farmacia',                // opcional
//     blocos: [
//       { titulo: 'Um subtítulo', trad: ['', '', '', ''] },
//       { texto: 'No Brasil, a farmácia vende remédios.', trad: ['', '', '', ''] },
//       { lista: [
//         { texto: '**Item:** uma parte da lista.', trad: ['', '', '', ''] },
//       ] },
//     ]
//     // Jeito simples, sem tradução: paragrafos: ['Primeiro parágrafo.', 'Segundo.']
//   },
//
//   // ── MUNDO REAL ── (precisa de internet; os links abrem em nova aba)
//   mundo: {
//     titulo: 'Farmácia Popular',
//     orientacao: 'Descubra quais remédios são gratuitos.',
//     links: [
//       {
//         nome: 'Farmácia Popular (gov.br)',
//         endereco: 'https://www.gov.br/...',   // endereço completo, começando com https://
//         tipo: 'site',                         // 'site' ou 'video'
//         roteiro: ['Abra o site.', 'Procure a lista de remédios.', 'Anote um remédio gratuito.'],
//       },
//     ],
//     depois: 'Opcional: o que fazer depois de navegar.'
//   },
//
//   // ── EXPLICA PRA MIM ── (monta um prompt para uma IA externa)
//   explica: {
//     titulo: 'Receita médica',
//     tipoTexto: 'uma receita médica',         // completa a frase "Preciso entender ..."
//     orientacao: 'Recebeu uma receita e não entendeu? Peça ajuda a uma IA.',
//     pedido: 'Opcional: um pedido a mais para a IA. Apague se não usar.'
//   },
//   // Com um texto-modelo (sem dados pessoais), o estudante não cola nada.
//   // Veja o exemplo completo no "explica" da Aula 0, no fim deste arquivo:
//   // textoModelo, passos, lembrete, prompt ({texto}, {lingua}, {idioma}),
//   // promptLingua, confirmarUso (botão "Já usei a IA") e convite.
//
//   // ── NA PONTA DA LÍNGUA ── (múltipla escolha ou verdadeiro ou falso)
//   // Diferente do bloco "quiz" (sempre no fim), este pode ficar em qualquer
//   // lugar da aula e se repetir: ponta2, ponta3...
//   ponta: {
//     titulo: 'Sobre o diálogo',
//     sobre: 'dialogo',                 // opcional: o item da aula a que as questões se referem
//                                       // (dialogo, palavras, leitura, escuta, escuta2, video...)
//     questoes: [
//       { pergunta: 'Onde a conversa acontece?', trad: ['', '', '', ''],
//         opcoes: ['Na farmácia', 'Na escola'], certa: 0,   // 0 = primeira opção
//         explicacao: 'Opcional: aparece depois da resposta.',
//         tema: 'lugares',              // opcional: agrupa os acertos no relatório da trilha
//         sobre: 'dialogo' },           // opcional: item da pergunta (mostra "Sobre" e o botão Rever)
//                                       // ou um texto, como 'Formal e informal'
//       { pergunta: 'A cliente tem receita.', trad: ['', '', '', ''],
//         vf: false },                  // verdadeiro ou falso: true = verdadeiro, false = falso
//     ]
//   },
//
//   // ── GERADOR DE PORTFÓLIO ── (o estudante preenche e gera um documento)
//   portfolio: {
//     titulo: 'Cartão de emergência',
//     documento: 'Meu cartão de emergência',   // título do documento gerado
//     orientacao: 'Preencha e gere o cartão para imprimir ou guardar.',
//     campos: [
//       { rotulo: 'Nome', exemplo: 'Exemplo: Samir Haddad' },
//       { rotulo: 'Alergias', exemplo: 'Exemplo: dipirona', linhas: 3 },   // linhas: campo maior
//     ],
//     linhaDoTempo: true                // opcional: traz as respostas da Linha do Tempo desta aula
//   },
//   // Cartão fixo (sem nenhum campo no site, nada guardado): use "cartao" no lugar de "campos".
//   // Veja o exemplo completo no portfolio da Aula 3 (cartão de emergência, tamanho A6).
//
//   // ── PONTO DE CHEGADA ── (autoavaliação de 1 a 5)
//   // REGRA: no máximo 3 frases por aula. As frases verificam o que o estudante
//   // aprendeu; elas não repetem a meta (que só apresenta a aula).
//   // Nota 1 ou 2: sugere revisar. Nota 3: revisão opcional. 4 ou 5: nada.
//   chegada: {
//     tarefas: [
//       // revisar: opcional, um item ou uma lista de itens da aula
//       { tarefa: 'Eu consigo pedir um remédio na farmácia.', revisar: ['dialogo', 'escuta'],
//         trad: ['', '', '', ''] },
//     ],
//     // Opcional: mensagem quando todas as notas são 4 ou 5 (português e as 4 traduções)
//     seguir: ['Muito bem! Você já pode começar a Aula 3.', '', '', '', '']
//   },
//
//   // Opções da aula (opcionais):
//   // posicao: 'inicio',   entra antes de todas as aulas da trilha
//   // numero: 0,           a trilha começa a contar desta aula como "0"
//   // ordemLivre: true,    todos os itens seguem a ordem escrita (até Palavras-chave e quiz)
//
//   // Para usar o mesmo item de novo na aula, acrescente um número ao nome:
//   // escuta2, escuta3, flashcards2, video2, ponta2...
//
//   // ── DIÁLOGOS ──
//   dialogo: [
//     // quem fala, fala em português, inglês, espanhol, francês, árabe
//     // Use 'Você' para as falas do aluno.
//     ['Atendente', 'Bom dia!', 'Good morning!', '¡Buenos días!', 'Bonjour !', 'صباح الخير!'],
//     ['Você', 'Bom dia!', 'Good morning!', '¡Buenos días!', 'Bonjour !', 'صباح الخير!'],
//   ],
//
//   // ── DO LIVRO PARA A RUA ── (o nome do bloco continua "chave")
//   chave: {
//     objetivo: 'passar do português dos livros para o português da farmácia.',
//     frases: [
//       {
//         livro: 'Eu gostaria de adquirir este medicamento.',
//         livroTrad: ['', '', '', ''],
//         rua: 'Queria levar esse remédio.',
//         ruaTrad: ['', '', '', ''],
//         situacao: 'Você está no balcão da farmácia.',
//         situacaoTrad: ['', '', '', ''],
//         opcoes: ['Queria levar esse remédio.', 'Desejo adquirir tal medicamento.'],
//         opcoesTrad: [['', '', '', ''], ['', '', '', '']],
//         certa: 0,                     // posição da certa: 0 = primeira, 1 = segunda
//         formal: 1,                    // opcional: qual opção é a formal ("No livro")
//                                       // sem ele, a opção certa aparece como "Na rua (informal)"
//         porque: 'No balcão, a fala simples é a mais natural.',
//         tema: 'formal e informal',    // opcional: agrupa os acertos no relatório da trilha
//         dica: 'Opcional. Apague esta linha se não tiver dica.'
//       },
//     ]
//   },
//
//   // ── DITADO INVERSO ──
//   ditado: {
//     objetivo: 'treinar frases para usar na farmácia.',
//     cenario: 'você está na farmácia e precisa de ajuda.',
//     frases: [
//       { texto: 'Preciso deste remédio, por favor.', trad: ['', '', '', ''] },
//     ],
//     // Dicas que aparecem quando o sistema não reconhece a palavra.
//     dicas: {
//       'remédio': '“remédio”: acento no meio → re-MÉ-dio.',
//     }
//   },
//
//   // ── LINHA DO TEMPO ──
//   linha: {
//     titulo: 'Minha saúde na linha do tempo',
//     objetivo: 'praticar verbos no passado, presente e futuro.',
//     produto: 'resumo',                // o que o aluno monta no final
//     descricao: 'Texto curto mostrado no cartão da atividade.',
//     perguntas: [
//       // tempo pode ser: 'passado', 'presente' ou 'futuro'
//       {
//         tempo: 'passado',
//         pergunta: 'Qual remédio você já tomou?',
//         trad: ['', '', '', ''],
//         exemplo: 'Exemplo: Eu tomei um remédio para febre.',
//         bloco: 'Histórico',           // título do bloco no final
//         inicio: 'Antes:'              // começo da frase no bloco
//       },
//     ]
//   },
//
//   // ── GRAMATICANDO ──
//   gramatica: {
//     descricao: 'Texto curto mostrado no cartão da atividade.',
//     titulo: 'Pedindo com educação',
//     tema: 'pedidos educados',         // opcional: nome do tema no relatório (sem ele, usa o título)
//     explicacao: 'Para pedir com educação, usamos <b>GOSTARIA DE + VERBO</b>.',
//     formas: 'Exemplos: comprar → gostaria de <b>comprar</b>',
//     contexto: 'Na farmácia',
//     exemplos: [
//       // "destaque" é o trecho da frase que aparece marcado.
//       { texto: 'Gostaria de comprar este remédio.', destaque: 'Gostaria de comprar',
//         nota: 'o cliente fala' },     // opcional: aparece em itálico e não é lida no áudio
//     ],
//     pergunta: 'Qual frase é um pedido educado?',
//     opcoes: [
//       { texto: 'Gostaria de comprar um remédio.', certa: true, retorno: 'Muito bem!' },
//       { texto: 'Me dá isso.', certa: false, retorno: 'Quase! Tente usar “gostaria de”.' },
//     ],
//     sucesso: '<b>Ótimo!</b> Agora você sabe fazer um pedido educado.',
//     botaoExemplos: 'Preciso de mais exemplos na IA',
//     botaoTeste: 'Testar uma frase minha na IA',
//     promptExemplos: 'Atue como meu tutor de português. Me dê 4 exemplos simples de pedidos educados na farmácia.',
//     // {idioma} é trocado pelo idioma de apoio escolhido pelo aluno.
//     promptLingua: 'Sou imigrante no Brasil. Explique como pedir com educação em português, comparando com o meu idioma nativo {idioma}.',
//     promptTeste: 'Escrevi esta frase: "[DIGITE SUA FRASE AQUI]". Ela está correta e natural? Explique com gentileza.'
//   },
//
//   // ── SIMULAÇÃO ──
//   simulacao: {
//     titulo: 'Comprando na farmácia',
//     situacao: 'Você entra em uma farmácia para comprar um remédio.',
//     situacaoTrad: ['', '', '', ''],
//     aviso: 'Use dados inventados. Não use seus dados reais.',   // opcional: troca o aviso padrão
//     avisoTrad: ['', '', '', ''],
//     objetivo: 'Conseguir explicar o que precisa e entender as orientações.',
//     expressoes: ['Preciso de um remédio para febre.', 'Pode repetir, por favor?'],
//     papelIA: 'um atendente paciente de uma farmácia',
//     papelAluno: 'uma pessoa que precisa comprar um remédio',
//     quemCumprimenta: 'atendente da farmácia',
//     campos: [
//       // Com "exemplo", o aluno digita. Com "opcoes", o aluno escolhe.
//       // O nível de dificuldade é acrescentado sozinho.
//       { rotulo: 'Nome fictício', exemplo: 'Exemplo: Samir Haddad' },
//       { rotulo: 'Tem receita?', opcoes: ['Tenho receita', 'Não tenho receita'] },
//     ]
//   },
//
//   // ── CAÇA-REPETIÇÕES ──
//   caca: {
//     instrucao: 'Cole ou digite seu texto. O sistema marca as palavras que se repetem.',
//     tutor: 'Atue como um tutor de escrita para estudantes de Português como Língua de Acolhimento (PLAc).'
//   },
//
//   // ── QUIZ ──
//   quiz: [
//     // pergunta, [alternativas], posição da certa (0 = primeira), [traduções da pergunta], tema (opcional)
//     ['Onde você compra remédio?', ['Na farmácia', 'Na escola', 'No ônibus'], 0,
//       ['Where do you buy medicine?', '¿Dónde compras medicamentos?', 'Où achetez-vous des médicaments ?', 'أين تشتري الدواء؟']],
//   ],
// });


// ════════════════════════════════════════════════════════════════════
// AULA 0 · Português para Sobrevivência
// Porta de entrada: aprendendo a aprender
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
// ════════════════════════════════════════════════════════════════════

// Guia de uso da IA da Aula 0 (só no Modo Professor).
// Aparece no Explica pra mim e na Leitura. {idioma} vira o idioma de apoio de Ajustes.
var GUIA_IA_AULA0 = {
  vale: 'Vale para o **Explica pra mim** e para o trecho **"Você também pode falar com a IA"**, da Leitura.',
  orientacao: [
    '**Antes da aula:** abra a IA que a turma vai usar e faça você mesmo o Explica pra mim com o aviso de atendimento. Assim você conhece a resposta e sabe onde ficam os botões.',
    '**Na aula:** demonstre primeiro e só depois peça que os estudantes façam. Mostre o caminho completo: copiar o prompt, abrir a IA, colar, enviar e ler.',
    '**Respostas diferentes são normais.** Cada IA, e até a mesma IA em momentos diferentes, responde de um jeito. Use isso para retomar a regra "A IA pode errar": se duas respostas discordarem sobre o horário do aviso, voltem ao texto original para conferir.',
    '**Se a IA responder em outra língua** ou com palavras difíceis, use os comandos alternativos abaixo.'
  ],
  comandosIntro: 'Sugestões para o estudante copiar e colar na conversa com a IA, depois da primeira resposta.',
  comandos: [
    { titulo: 'A explicação ficou difícil', texto: 'Explique de novo com palavras ainda mais simples. Use frases bem curtas.' },
    { titulo: 'Entender na própria língua', texto: 'Explique este texto em {idioma}. Depois, explique de novo em português simples.' },
    { titulo: 'Praticar a compreensão', texto: 'Faça 3 perguntas fáceis sobre o texto para eu responder em português. Depois, corrija minhas respostas com gentileza.' },
    { titulo: 'Treinar a pronúncia (por voz)', texto: 'Leia o texto devagar, frase por frase, e espere eu repetir cada frase.' },
    { titulo: 'Conversar por voz', texto: 'Vamos conversar em português. Fale devagar e com palavras simples. Se eu errar, me corrija com gentileza.' }
  ],
  alertas: [
    '**Dados pessoais:** reforce que a regra vale também para a voz. O estudante não deve falar nem escrever nome completo, CPF, RNM, passaporte, endereço, telefone ou dados do banco.',
    '**Informação errada:** em assuntos de saúde, documentos e dinheiro, a resposta da IA precisa ser conferida com uma pessoa ou num site oficial.',
    '**Cadastro:** algumas IAs pedem conta. Ninguém deve ser obrigado a criar uma (veja a Dica de acolhimento 4).',
    '**Limites das versões gratuitas:** a conversa por voz pode acabar no meio da aula por limite de uso. Tenha uma segunda IA como alternativa.',
    '**Uso das conversas:** as empresas podem usar as conversas para melhorar os seus sistemas. Antes da aula, confira nas configurações de cada IA se é possível desativar isso e mostre aos estudantes, se for o caso.'
  ],
  secoes: [
    { titulo: 'IA indicada para usar a voz', itens: [
      '**Indicação: ChatGPT.** É a única das três em que confirmamos os quatro recursos (escrever, falar no microfone, ouvir a resposta e conversar por voz) na versão gratuita.',
      '**Sugestões: Claude e Gemini.** Podem ser usadas se o estudante preferir ou já tiver uma delas no celular.',
      '**Antes da aula, o professor precisa checar os recursos de cada IA**, inclusive os do ChatGPT. Esses recursos e os limites das versões gratuitas mudam com o tempo.'
    ] }
  ],
  tabela: {
    titulo: 'O que cada IA oferece (conferido em dezembro de 2026)',
    aviso: 'Estes recursos mudam com frequência. **Confira antes de cada turma.**',
    colunas: ['Recurso', 'ChatGPT', 'Gemini', 'Claude'],
    linhas: [
      ['Escrever', 'Sim', 'Sim', 'Sim'],
      ['Falar no microfone (a IA escreve o que você falou)', 'Sim', 'Não confirmado', 'Sim'],
      ['Ouvir a resposta escrita em voz alta', 'Sim, também no gratuito', 'Não confirmado', 'Sem confirmação oficial. Uma fonte recente, não oficial, indica um botão "Ler em voz alta" abaixo de cada resposta; a central de ajuda da Anthropic ainda não descreve o recurso. Confira no aplicativo'],
      ['Conversa por voz, como numa ligação', 'Sim. No gratuito, com limite diário', 'Sim (Gemini Live), em português do Brasil. Gratuito no Android; no iPhone, não confirmado', 'Sim, em todos os planos e em português do Brasil. Conta no limite de uso do plano']
    ]
  }
};

adicionarAula('sob', {
  id: 'sob0',
  titulo: 'Porta de entrada: aprendendo a aprender',
  meta: 'Nesta aula, você vai conhecer o Acolhe, descobrir dicas para estudar e aprender a usar a IA com cuidado.',
  metaTrad: ['In this lesson, you will get to know Acolhe, discover study tips and learn to use AI carefully.',
    'En esta clase, vas a conocer Acolhe, descubrir consejos para estudiar y aprender a usar la IA con cuidado.',
    "Dans cette leçon, vous allez découvrir Acolhe, trouver des conseils pour étudier et apprendre à utiliser l'IA avec prudence.",
    'في هذا الدرس، ستتعرّف على Acolhe، وتكتشف نصائح للدراسة، وتتعلّم استخدام الذكاء الاصطناعي بحذر.'],
  posicao: 'inicio',     // entra antes da Aula 1
  numero: 0,             // a trilha mostra "0" para esta aula
  ordemLivre: true,      // os itens seguem a ordem abaixo (Palavras-chave no meio)

  // ── PLANO DE AULA ── (presencial e on-line síncrona; só no Modo Professor)
  plano: {
    objetivo: 'Capacitar o estudante a navegar no ambiente virtual, utilizar seus recursos tecnológicos e de Inteligência Artificial e adotar estratégias de estudo, desenvolvendo o letramento digital e favorecendo sua autonomia no percurso de aprendizagem do português.',
    prerequisito: 'o estudante **já conhece o alfabeto latino**. O Acolhe não trabalha a alfabetização. (Vale para todo o Acolhe.)',
    materiais: {
      presencial: ['celular ou computador com internet (um por estudante ou um por dupla)', 'fones de ouvido', 'projetor ou tela compartilhada (opcional)', 'caderno'],
      online: ['plataforma de videochamada com compartilhamento de tela e salas separadas', 'um aparelho por estudante basta: o mesmo celular ou computador serve para a chamada, o Acolhe e a IA, alternando entre os aplicativos', 'fones de ouvido', 'caderno'],
      ambos: 'antes da aula, verifique se a IA escolhida (ChatGPT, Claude ou Gemini) pede cadastro e se os estudantes conseguem entrar.'
    },
    alertaOnline: 'quem participa da chamada e usa o Acolhe e a IA no mesmo celular pode perder o áudio da chamada ao trocar de aplicativo. Combine antes um sinal de "voltei" (no chat ou com emoji) e dê um tempo para todos voltarem.',
    tempo: '60 minutos',
    tempoAquecimento: 'cerca de 10 min',
    aquecimento: [
      { texto: 'Apresente-se e convide cada estudante a dizer o nome e, se quiser, de onde vem ou onde mora (veja a Dica de acolhimento 2). Aceite respostas na língua materna, em gestos ou com a ajuda de colegas.',
        online: 'quem preferir pode responder no chat. A câmera é opcional.' },
      { texto: 'Abram juntos a Leitura "Primeiros passos no Acolhe". Leia cada passo em voz alta e mostre, na tela, onde fica cada coisa: as trilhas, uma aula, o alto-falante, Ajustes e "Baixar conteúdo".',
        online: 'compartilhe a tela e mostre cada passo no próprio Acolhe.' },
      { texto: 'Pergunte: "Você estuda pelo celular?" e "Você já usou inteligência artificial?".',
        presencial: 'a turma responde levantando a mão.',
        online: 'a turma responde com o recurso de levantar a mão ou com emojis.' }
    ],
    tempoDesenvolvimento: 'cerca de 40 min',
    desenvolvimento: [
      { texto: '**Entrada no Acolhe:** cada estudante abre a Aula 0 e escolhe a língua de apoio em Ajustes.',
        presencial: 'circule e ajude quem tiver dificuldade. Quem não tiver aparelho faz em dupla.',
        online: 'compartilhe a tela e mostre o caminho devagar. Quem não conseguir entrar acompanha pela sua tela.' },
      { texto: '**Flashcards → Escuta aí:** os estudantes passam pelos cartões no próprio ritmo. Na Escuta aí, todos ouvem uma vez sem o texto. Pergunte: "Quantas dicas a Rosa dá?". Depois, ouvem de novo com o texto visível.',
        online: 'cada um ouve no próprio aparelho, com o microfone da chamada desligado. As respostas vão no chat.' },
      { texto: '**Palavras-chave → Leitura:** depois da associação, façam a leitura das quatro regras juntos. Para cada regra, peça um exemplo da vida real ("Que dados você não envia para a IA?"). Leiam também o trecho "Você também pode falar com a IA".',
        online: 'se a plataforma tiver salas separadas, divida a turma em duplas por alguns minutos, cada dupla com uma regra.' },
      { texto: '**Explica pra mim:** faça primeiro uma demonstração, passo a passo, com o aviso de atendimento. Depois, cada estudante faz sozinho. Se houver tempo, compare as respostas de duas IAs diferentes, para mostrar que "A IA pode errar". Se houver tempo, demonstre também a conversa por voz com a IA.',
        presencial: 'demonstre no projetor.',
        online: 'demonstre compartilhando a tela. Lembre o combinado do sinal de "voltei" antes de os estudantes saírem para a IA. Na demonstração por voz, compartilhe o som do computador.' }
    ],
    tempoFechamento: 'cerca de 10 min',
    fechamento: [
      { texto: 'Cada estudante faz o **Ponto de chegada**.',
        presencial: 'circule e observe quem marcou notas baixas.',
        online: 'peça que cada um conte no chat qual frase teve a nota mais baixa.' },
      'Combine com a turma uma meta simples de estudo, por exemplo dez minutos por dia, retomando a primeira dica da Rosa.',
      'Lembre quem não tem internet em casa de baixar a Aula 1.'
    ]
  },

  // ── MATERIAIS DO PROFESSOR ── (só no Modo Professor, na preparação)
  professor: {
    dicas: [
      { item: 'geral', titulo: '1. Nem todos se sentem à vontade com a tecnologia',
        texto: 'Alguns estudantes podem ter vergonha de não saber usar bem o celular. Evite pedir que alguém mostre a tela para a turma sem antes perguntar. Forme duplas misturando quem tem mais e menos facilidade, e valorize o que cada um já sabe fazer.' },
      { item: 'geral', titulo: '2. "De onde você vem?" pode ser uma pergunta difícil',
        texto: 'Para algumas pessoas, falar do país de origem traz lembranças dolorosas, como guerra, perseguição ou família que ficou para trás. No aquecimento, ofereça alternativas: dizer só o nome, ou dizer onde mora hoje ("Eu moro em…"). Nunca insista.' },
      { item: 'geral', titulo: '3. Errar é parte do caminho',
        texto: 'A primeira aula pode gerar ansiedade. Retome a frase da Rosa, "Errar é normal", sempre que alguém travar. Aceite a língua materna, os gestos e a ajuda entre colegas como formas legítimas de participar.' },
      { item: 'explica', titulo: '4. Desconfiança em relação a dados pessoais é legítima',
        texto: 'Pessoas em situação migratória podem ter receio de informar dados ou criar contas. O Acolhe não pede cadastro, mas algumas IAs pedem. Respeite quem não quiser criar conta: a pessoa pode acompanhar a demonstração ou fazer a atividade em dupla com um colega.' }
    ],
    // O guia vale também para o trecho "Você também pode falar com a IA", da Leitura,
    // mas aparece só no Explica pra mim, para não se repetir.
    ia: { explica: GUIA_IA_AULA0 },
    respostas: {
      escuta: [
        { tarefa: 'Quantas dicas a Rosa dá?', resposta: 'Cinco.',
          comentario: 'A Rosa organiza a fala com **números ordinais**: *primeira, segunda, terceira, quarta, quinta dica*. Como "dica" é palavra feminina, os ordinais também ficam no feminino. Vale mostrar que essas palavras ajudam a acompanhar um áudio, mesmo sem entender tudo.' },
        { tarefa: 'De onde a Rosa é?', resposta: 'Da Venezuela.',
          comentario: '*Eu sou **da** Venezuela* = de + a. Alguns países levam artigo (*da Venezuela, do Haiti*) e outros não (*de Cuba*). Na Aula 1 o tema volta.' },
        { tarefa: 'O que a Rosa faz quando não entende? (ou: o que ela recomenda)', resposta: 'Ouvir de novo ou perguntar à inteligência artificial.',
          comentario: 'Aceite respostas curtas ("ouvir de novo") e na língua materna. O foco é a compreensão, não a produção.' },
        { tarefa: 'Quais são as dicas?', resposta: 'Estudar um pouco todo dia; ouvir e repetir em voz alta; escrever as palavras novas; baixar a aula para estudar sem internet; ouvir de novo ou perguntar à IA.',
          comentario: 'As dicas usam o **imperativo**: *estude, ouça, repita, escreva, baixe*. É a mesma forma das instruções do Acolhe ("Ouça", "Toque", "Escolha"). Também aparece o imperativo negativo: *Não tenha vergonha!* Não é preciso explicar a regra nesta aula, basta chamar a atenção para a forma.' }
      ],
      leitura: {
        intro: 'O Plano pede um exemplo da vida real para cada regra. Estas são respostas possíveis:',
        rotuloTarefa: 'Regra', rotuloResposta: 'Exemplo esperado',
        itens: [
          { tarefa: '1. Proteja seus dados', resposta: 'Não enviar foto do passaporte; apagar o CPF de um boleto antes de colar o texto na IA.',
            comentario: '**Proteja, apague, não escreva**: imperativo, de novo. *Seus dados* (possessivo) = os dados de quem lê; o texto fala direto com o estudante.' },
          { tarefa: '2. A IA pode errar', resposta: 'Conferir o horário de um posto de saúde no site da prefeitura; conferir um prazo de documento no gov.br.',
            comentario: '*Pode errar* = **poder + infinitivo**, para falar de possibilidade. *Uma resposta errada que parece certa*: o par **errado / certo** é útil para o estudante avaliar as próprias respostas.' },
          { tarefa: '3. A IA ajuda, mas não decide por você', resposta: 'Dúvida sobre remédio: perguntar ao médico ou ao farmacêutico, não só à IA.',
            comentario: '**Mas** liga duas ideias opostas: *ajuda, mas não decide*. *Não é médico, advogado **nem** atendente*: o **nem** soma itens numa frase negativa.' },
          { tarefa: '4. A IA é para aprender', resposta: 'Usar a IA para entender um aviso, e não para responder o Ponto de chegada no lugar do estudante.',
            comentario: '*Quem aprende é você!* coloca o **você** em destaque no fim da frase. É uma forma de dar ênfase comum na fala.' }
        ]
      },
      explica: {
        intro: 'Como as IAs respondem de formas diferentes, não há uma resposta única. Uma explicação adequada do aviso deve conter:',
        rotuloTarefa: 'Ponto do aviso', rotuloResposta: 'O que a explicação da IA deve dizer',
        itens: [
          { tarefa: 'Atendimento ao público: segunda a sexta, das 8h às 17h.', resposta: 'O lugar atende as pessoas de segunda-feira a sexta-feira, das 8 horas da manhã às 5 horas da tarde. Não abre no sábado nem no domingo.',
            comentario: 'Em avisos, os dias aparecem sem *-feira* (*segunda a sexta*). **Das 8h às 17h**: *de + as* e *a + as*. No Brasil, horários oficiais usam o relógio de 24 horas (17h = 5 da tarde).' },
          { tarefa: 'Traga um documento com foto.', resposta: 'É preciso levar um documento que tenha foto, como passaporte, RNM, carteira de identidade ou carteira de motorista.',
            comentario: '*Traga* é imperativo de **trazer**. Avisos costumam dar ordens assim, de forma direta, sem *por favor*. Isso não é falta de educação, é o estilo do gênero.' },
          { tarefa: 'As senhas são distribuídas até as 16h.', resposta: 'É preciso chegar antes das 4 da tarde para pegar uma senha. Depois desse horário, não dá mais para ser atendido naquele dia.',
            comentario: '**Atenção ao sentido de "senha"**: aqui é o papel ou número que marca a vez na fila, e não a senha de banco ou de celular. Se a IA não explicar isso, é um bom momento para o professor mostrar que a mesma palavra muda de sentido conforme o contexto. *São distribuídas* = alguém distribui (voz passiva, comum em avisos).' },
          { tarefa: 'Dúvidas: fale com a recepção.', resposta: 'Quem tiver perguntas deve procurar o balcão de entrada, onde ficam os atendentes.',
            comentario: 'Os dois-pontos substituem uma frase inteira (*Se você tiver dúvidas, fale com a recepção*). Avisos e placas encurtam as frases assim.' }
        ],
        nota: '**Se a resposta da IA tiver um erro** (por exemplo, trocar o horário ou dizer que "senha" é senha de banco), aproveite para retomar a regra 2 da Leitura: comparar com o texto original e conferir.'
      }
    }
  },

  // ── 1. LEITURA: PRIMEIROS PASSOS NO ACOLHE ── (passos com ícone; entrou no lugar do Vídeo em 10/12/2026)
  // O nome do bloco é "leitura2" (a Leitura da IA continua "leitura", para não mudar o progresso salvo),
  // mas ela aparece em 1º lugar porque a aula segue a ordem escrita.
  // Os nomes de botões ("Ajustes", "Baixar conteúdo") ficam em português, com a tradução entre parênteses.
  // Áudio: sem arquivo do Azure, usa a voz do navegador; o GERAR-AUDIOS cria os arquivos quando houver chave.
  leitura2: {
    titulo: 'Primeiros passos no Acolhe',
    tituloTrad: ['First steps on Acolhe', 'Primeros pasos en Acolhe', 'Premiers pas sur Acolhe', 'الخطوات الأولى في Acolhe'],
    blocos: [
      { texto: 'Bem-vindo ao Acolhe! Aqui você aprende o português do dia a dia no Brasil. Veja como estudar em 6 passos.',
        trad: ['Welcome to Acolhe! Here you learn everyday Portuguese for life in Brazil. See how to study in 6 steps.',
          '¡Bienvenido a Acolhe! Aquí aprendes el portugués del día a día en Brasil. Mira cómo estudiar en 6 pasos.',
          'Bienvenue sur Acolhe ! Ici, vous apprenez le portugais de tous les jours au Brésil. Voici comment étudier en 6 étapes.',
          'مرحبًا بك في Acolhe! هنا تتعلّم البرتغالية التي تحتاجها في حياتك اليومية في البرازيل. إليك كيف تدرس في 6 خطوات.'] },
      { passo: 1, icone: 'mapa', titulo: 'Escolha uma trilha.', texto: 'Cada trilha é um tema: saúde, trabalho, documentos…',
        trad: ['Choose a learning path. Each path is a topic: health, work, documents…', 'Elige una ruta. Cada ruta es un tema: salud, trabajo, documentos…', 'Choisissez un parcours. Chaque parcours est un thème : santé, travail, documents…', 'اختر مسارًا. كل مسار موضوع: الصحة، العمل، الوثائق…'] },
      { passo: 2, icone: 'estudar', titulo: 'Abra uma aula.', texto: 'Cada trilha tem aulas. No começo da aula, você vê o que vai aprender.',
        trad: ['Open a lesson. Each path has lessons. At the start of the lesson, you see what you will learn.', 'Abre una clase. Cada ruta tiene clases. Al comienzo de la clase, ves lo que vas a aprender.', 'Ouvrez une leçon. Chaque parcours a des leçons. Au début de la leçon, vous voyez ce que vous allez apprendre.', 'افتح درسًا. في كل مسار دروس. في بداية الدرس، ترى ما ستتعلّمه.'] },
      { passo: 3, icone: 'check', titulo: 'Faça as atividades.', texto: 'Cada aula tem atividades. Quando você termina, a atividade fica concluída ✓.',
        trad: ['Do the activities. Each lesson has activities. When you finish, the activity is marked as done ✓.', 'Haz las actividades. Cada clase tiene actividades. Cuando terminas, la actividad queda concluida ✓.', "Faites les activités. Chaque leçon a des activités. Quand vous terminez, l'activité est marquée comme terminée ✓.", 'قم بالأنشطة. في كل درس أنشطة. عندما تنتهي، يظهر النشاط كمكتمل ✓.'] },
      { passo: 4, icone: 'som', titulo: 'Ouça e repita.', texto: 'Toque no alto-falante para ouvir. Depois, repita em voz alta.',
        trad: ['Listen and repeat. Tap the speaker to listen. Then repeat out loud.', 'Escucha y repite. Toca el altavoz para escuchar. Después, repite en voz alta.', 'Écoutez et répétez. Touchez le haut-parleur pour écouter. Ensuite, répétez à voix haute.', 'استمع وكرّر. اضغط على مكبّر الصوت لتستمع. ثم كرّر بصوت عالٍ.'] },
      { passo: 5, icone: 'ajustes', titulo: 'Escolha sua língua.', texto: 'Em Ajustes, você escolhe a sua língua de apoio.',
        trad: ['Choose your language. In "Ajustes" (Settings), you choose your support language.', 'Elige tu idioma. En "Ajustes", eliges tu idioma de apoyo.', "Choisissez votre langue. Dans « Ajustes » (Réglages), vous choisissez votre langue d'appui.", 'اختر لغتك. في «Ajustes» (الإعدادات)، تختار لغة الدعم.'] },
      { passo: 6, icone: 'baixarconteudo', titulo: 'Estude sem internet.', texto: 'Na página da trilha, toque em "Baixar conteúdo".',
        trad: ['Study without internet. On the path page, tap "Baixar conteúdo" (Download content).', 'Estudia sin internet. En la página de la ruta, toca "Baixar conteúdo" (Descargar contenido).', 'Étudiez sans internet. Sur la page du parcours, touchez « Baixar conteúdo » (Télécharger le contenu).', 'ادرس بدون إنترنت. في صفحة المسار، اضغط على «Baixar conteúdo» (تنزيل المحتوى).'] },
      { destaque: true, icone: 'robo', texto: 'Algumas atividades usam inteligência artificial. Nesta aula, você vai aprender a usar com cuidado.',
        trad: ['Some activities use artificial intelligence. In this lesson, you will learn to use it carefully.', 'Algunas actividades usan inteligencia artificial. En esta clase, vas a aprender a usarla con cuidado.', "Certaines activités utilisent l'intelligence artificielle. Dans cette leçon, vous allez apprendre à l'utiliser avec prudence.", 'بعض الأنشطة تستخدم الذكاء الاصطناعي. في هذا الدرس، ستتعلّم استخدامه بحذر.'] },
      { texto: 'Você não precisa entender tudo agora. Estude no seu tempo. Boa aula!',
        trad: ["You don't need to understand everything now. Study at your own pace. Enjoy the lesson!", 'No necesitas entender todo ahora. Estudia a tu ritmo. ¡Buena clase!', 'Vous n’avez pas besoin de tout comprendre maintenant. Étudiez à votre rythme. Bonne leçon !', 'لا تحتاج إلى فهم كل شيء الآن. ادرس على مهلك. درسًا موفقًا!'] }
    ]
  },

  // ── (ANTIGO) VÍDEO: BOAS-VINDAS ── saiu da aula em 10/12/2026 (o vídeo não será gravado agora).
  // Para voltar com ele, descomente o bloco "video" abaixo e coloque-o no lugar da leitura2.
  // Roteiro (base para a legenda), para quando o vídeo for gravado:
  // 1 Professora na câmera: Olá! Bem-vindo, bem-vinda ao Acolhe! Meu nome é [nome]. Eu sou professora de português. O Acolhe é para você aprender o português do dia a dia no Brasil.
  // 2 Tela inicial: Aqui estão as trilhas. Cada trilha é um tema: saúde, trabalho, documentos…
  // 3 Abrindo uma trilha: Em cada trilha tem aulas. Em cada aula tem atividades.
  // 4 Uma atividade com áudio: Toque aqui para ouvir. Ouça e repita. Quando terminar, a atividade fica concluída.
  // 5 Ajustes: Em Ajustes, você escolhe a sua língua de apoio.
  // 6 Botão "Baixar conteúdo": Sem internet? Toque em Baixar e estude sem internet.
  // 7 Tela de uma atividade com IA: Nesta aula, você também vai experimentar a inteligência artificial.
  // 8 Professora na câmera: Você não precisa entender tudo agora. Estude um pouco todo dia, no seu tempo. Vamos juntos? Boa aula!
  // video: {
  //   titulo: 'Boas-vindas',
  //   youtube: '',           // quando o vídeo estiver pronto, coloque o endereço aqui
  //   orientacao: 'Observe: onde ficam as trilhas, como abrir uma aula e onde fica Ajustes.'
  // },

  // ── 2. FLASHCARDS: VOCABULÁRIO DA ESCUTA AÍ ──
  // As frases de exemplo são diferentes das frases da Escuta aí, de propósito.
  flashcards: {
    titulo: 'Vocabulário da Escuta aí',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['estudar', 'estudar', 'to study', 'estudiar', 'étudier', 'يدرس', 'A estudante estuda português.'],
      ['calendario', 'todo dia', 'every day', 'todos los días', 'tous les jours', 'كل يوم', 'Eu tomo café todo dia.'],
      ['ouvir', 'ouvir', 'to listen', 'escuchar', 'écouter', 'يستمع', 'Os alunos ouvem a professora.'],
      ['repetir', 'repetir', 'to repeat', 'repetir', 'répéter', 'يكرر', 'Professor, pode repetir, por favor?'],
      ['vozalta', 'em voz alta', 'out loud', 'en voz alta', 'à voix haute', 'بصوت عالٍ', 'O aluno lê o texto em voz alta.'],
      ['palavranova', 'palavra nova', 'new word', 'palabra nueva', 'nouveau mot', 'كلمة جديدة', '"Obrigado" é uma palavra nova para mim.'],
      ['caderno', 'caderno', 'notebook', 'cuaderno', 'cahier', 'دفتر', 'Meu caderno é azul.'],
      ['baixar', 'baixar', 'to download', 'descargar', 'télécharger', 'يحمّل (ينزّل)', 'Eu baixo o aplicativo no celular.'],
      ['seminternet', 'sem internet', 'without internet', 'sin internet', 'sans internet', 'بدون إنترنت', 'Estou sem internet em casa.'],
      ['dica', 'dica', 'tip', 'consejo', 'conseil', 'نصيحة', 'Você tem uma dica para mim?']
    ]
  },

  // ── 3. ESCUTA AÍ: DICAS DA ROSA ── (voz sintética; texto só em português)
  // A Rosa é uma personagem fictícia.
  escuta: {
    titulo: 'Dicas da Rosa',
    orientacao: 'Primeiro, ouça sem ler. Depois, toque em Mostrar texto e confira o que você entendeu.',
    transcricao: [
      ['', 'Oi! Eu sou a Rosa. Eu sou da Venezuela e moro no Brasil.'],
      ['', 'Eu estudo português no Acolhe. Quero dar algumas dicas para você.'],
      ['', 'Primeira dica: estude um pouco todo dia. Dez minutos já ajudam.'],
      ['', 'Segunda dica: ouça e repita em voz alta. Não tenha vergonha!'],
      ['', 'Terceira dica: escreva as palavras novas no caderno ou no celular.'],
      ['', 'Quarta dica: sem internet? Baixe a aula antes e estude depois.'],
      ['', 'Quinta dica: não entendeu? Ouça de novo. Você também pode perguntar à inteligência artificial.'],
      ['', 'Errar é normal. Eu erro todo dia, e todo dia eu aprendo.'],
      ['', 'Boa sorte e bons estudos!']
    ]
  },

  // ── 4. PALAVRAS-CHAVE: VOCABULÁRIO DA LEITURA ── (lista + associação)
  palavras: [
    // português, inglês, espanhol, francês, árabe
    ['inteligência artificial (IA)', 'artificial intelligence (AI)', 'inteligencia artificial (IA)', 'intelligence artificielle (IA)', 'الذكاء الاصطناعي'],
    ['dados pessoais', 'personal data', 'datos personales', 'données personnelles', 'البيانات الشخصية'],
    ['proteger', 'to protect', 'proteger', 'protéger', 'يحمي'],
    ['apagar', 'to delete', 'borrar', 'effacer', 'يحذف'],
    ['enviar', 'to send', 'enviar', 'envoyer', 'يرسل'],
    ['errar', 'to make a mistake', 'equivocarse', 'se tromper', 'يخطئ'],
    ['confirmar', 'to check, to confirm', 'confirmar', 'vérifier, confirmer', 'يتحقق'],
    ['site oficial', 'official website', 'sitio oficial', 'site officiel', 'موقع رسمي'],
    ['decidir', 'to decide', 'decidir', 'décider', 'يقرر'],
    ['aprender', 'to learn', 'aprender', 'apprendre', 'يتعلم']
  ],
  associacao: true,

  // ── 5. LEITURA: USAR A IA COM RESPONSABILIDADE ── (com tradução: são regras de segurança)
  leitura: {
    titulo: 'Usar a IA com responsabilidade',
    blocos: [
      { texto: 'A inteligência artificial (IA) é um programa que conversa com você. Ela pode explicar palavras, textos e frases em português. A IA é uma boa ajuda para estudar, mas é preciso usar com cuidado.',
        trad: ['Artificial intelligence (AI) is a program that talks with you. It can explain words, texts and sentences in Portuguese. AI is a good help for studying, but you need to use it carefully.',
          'La inteligencia artificial (IA) es un programa que conversa contigo. Puede explicar palabras, textos y frases en portugués. La IA es una buena ayuda para estudiar, pero hay que usarla con cuidado.',
          "L'intelligence artificielle (IA) est un programme qui discute avec vous. Elle peut expliquer des mots, des textes et des phrases en portugais. L'IA est une bonne aide pour étudier, mais il faut l'utiliser avec prudence.",
          'الذكاء الاصطناعي برنامج يتحدث معك. يمكنه أن يشرح الكلمات والنصوص والجمل باللغة البرتغالية. الذكاء الاصطناعي مساعدة جيدة للدراسة، لكن يجب استخدامه بحذر.'] },

      { titulo: '1. Proteja seus dados', trad: ['1. Protect your data', '1. Protege tus datos', '1. Protégez vos données', '1. احمِ بياناتك'] },
      { texto: 'Não escreva para a IA: nome completo, CPF, RNM, passaporte, endereço, telefone e dados do banco. Se um texto tem esses dados, apague antes de enviar.',
        trad: ['Do not write to the AI: your full name, CPF, RNM, passport, address, phone number or bank details. If a text has this information, delete it before sending.',
          'No le escribas a la IA: tu nombre completo, CPF, RNM, pasaporte, dirección, teléfono ni datos bancarios. Si un texto tiene estos datos, bórralos antes de enviarlo.',
          "N'écrivez pas à l'IA : votre nom complet, CPF, RNM, passeport, adresse, téléphone ou coordonnées bancaires. Si un texte contient ces données, effacez-les avant de l'envoyer.",
          'لا تكتب للذكاء الاصطناعي: اسمك الكامل، أو رقم CPF، أو RNM، أو جواز السفر، أو العنوان، أو رقم الهاتف، أو بياناتك المصرفية. إذا كان النص يحتوي على هذه البيانات، فاحذفها قبل الإرسال.'] },

      { titulo: '2. A IA pode errar', trad: ['2. AI can make mistakes', '2. La IA puede equivocarse', "2. L'IA peut se tromper", '2. الذكاء الاصطناعي قد يخطئ'] },
      { texto: 'Às vezes, a IA dá uma resposta errada que parece certa. Em assuntos de saúde, documentos e dinheiro, confirme com uma pessoa ou num site oficial, como o gov.br.',
        trad: ['Sometimes AI gives a wrong answer that looks right. For health, documents and money, check with a person or on an official website, such as gov.br.',
          'A veces la IA da una respuesta equivocada que parece correcta. En temas de salud, documentos y dinero, confírmalo con una persona o en un sitio oficial, como gov.br.',
          "Parfois, l'IA donne une mauvaise réponse qui semble juste. Pour la santé, les documents et l'argent, vérifiez auprès d'une personne ou sur un site officiel, comme gov.br.",
          'أحيانًا يعطي الذكاء الاصطناعي إجابة خاطئة تبدو صحيحة. في مسائل الصحة والوثائق والمال، تحقّق من المعلومة مع شخص أو في موقع رسمي، مثل gov.br.'] },

      { titulo: '3. A IA ajuda, mas não decide por você', trad: ['3. AI helps, but it does not decide for you', '3. La IA ayuda, pero no decide por ti', "3. L'IA aide, mais elle ne décide pas à votre place", '3. الذكاء الاصطناعي يساعد، لكنه لا يقرر عنك'] },
      { texto: 'A IA não é médico, advogado nem atendente de serviço público. Para decisões importantes, procure um serviço ou uma pessoa de confiança.',
        trad: ['AI is not a doctor, a lawyer or a public service worker. For important decisions, go to a service or a person you trust.',
          'La IA no es médico, abogado ni funcionario de un servicio público. Para decisiones importantes, busca un servicio o una persona de confianza.',
          "L'IA n'est pas un médecin, un avocat ni un agent du service public. Pour les décisions importantes, adressez-vous à un service ou à une personne de confiance.",
          'الذكاء الاصطناعي ليس طبيبًا ولا محاميًا ولا موظفًا في خدمة عامة. في القرارات المهمة، توجّه إلى جهة خدمية أو إلى شخص تثق به.'] },

      { titulo: '4. A IA é para aprender', trad: ['4. AI is for learning', '4. La IA es para aprender', "4. L'IA sert à apprendre", '4. الذكاء الاصطناعي للتعلّم'] },
      { texto: 'Use a IA para entender e praticar. Não peça para a IA fazer as atividades por você. Quem aprende é você!',
        trad: ['Use AI to understand and practice. Do not ask AI to do the activities for you. You are the one who learns!',
          'Usa la IA para entender y practicar. No le pidas a la IA que haga las actividades por ti. ¡Quien aprende eres tú!',
          "Utilisez l'IA pour comprendre et pratiquer. Ne demandez pas à l'IA de faire les activités à votre place. C'est vous qui apprenez !",
          'استخدم الذكاء الاصطناعي لتفهم وتتدرّب. لا تطلب من الذكاء الاصطناعي أن يحلّ الأنشطة بدلًا منك. أنت من يتعلّم!'] },

      // Trecho final: "Você também pode falar com a IA". O botão "Li e entendi" vem depois.
      { titulo: 'Você também pode falar com a IA', trad: ['You can also talk to the AI', 'También puedes hablar con la IA', "Vous pouvez aussi parler avec l'IA", 'يمكنك أيضًا أن تتحدث مع الذكاء الاصطناعي'] },
      { texto: 'Você pode usar a IA de quatro jeitos:',
        trad: ['You can use AI in four ways:', 'Puedes usar la IA de cuatro maneras:', "Vous pouvez utiliser l'IA de quatre façons :", 'يمكنك استخدام الذكاء الاصطناعي بأربع طرق:'] },
      { lista: [
        { texto: '**Escrever:** digite a sua pergunta.',
          trad: ['**Write:** type your question.', '**Escribir:** escribe tu pregunta.', '**Écrire :** tapez votre question.', '**الكتابة:** اكتب سؤالك.'] },
        { texto: '**Falar no microfone:** toque no microfone e fale. A IA escreve o que você falou.',
          trad: ['**Speak into the microphone:** tap the microphone and speak. The AI writes what you said.', '**Hablar al micrófono:** toca el micrófono y habla. La IA escribe lo que dijiste.', "**Parler dans le micro :** touchez le micro et parlez. L'IA écrit ce que vous avez dit.", '**التحدث في الميكروفون:** اضغط على الميكروفون وتكلّم. يكتب الذكاء الاصطناعي ما قلته.'] },
        { texto: '**Ouvir a resposta:** em algumas IAs, você toca no alto-falante e ouve a resposta.',
          trad: ['**Listen to the answer:** in some AIs, you tap the speaker and listen to the answer.', '**Escuchar la respuesta:** en algunas IA, tocas el altavoz y escuchas la respuesta.', '**Écouter la réponse :** dans certaines IA, vous touchez le haut-parleur et vous écoutez la réponse.', '**الاستماع إلى الإجابة:** في بعض تطبيقات الذكاء الاصطناعي، تضغط على مكبّر الصوت وتستمع إلى الإجابة.'] },
        { texto: '**Conversar como numa ligação:** toque no ícone de ondas sonoras ou em "Live" e converse com a IA em voz alta.',
          trad: ['**Talk like on a phone call:** tap the sound wave icon or "Live" and talk to the AI out loud.', '**Conversar como en una llamada:** toca el ícono de ondas de sonido o "Live" y conversa con la IA en voz alta.', "**Discuter comme au téléphone :** touchez l'icône d'ondes sonores ou « Live » et parlez avec l'IA à voix haute.", '**المحادثة كأنها مكالمة:** اضغط على أيقونة الموجات الصوتية أو «Live» وتحدّث مع الذكاء الاصطناعي بصوت عالٍ.'] }
      ] },
      // A frase do pedido à IA fica em português em todas as versões.
      { texto: '**Dica:** peça para a IA: "Fale devagar e com palavras simples, por favor."',
        trad: ['**Tip:** ask the AI: "Fale devagar e com palavras simples, por favor." (Speak slowly and use simple words, please.)',
          '**Consejo:** pídele a la IA: "Fale devagar e com palavras simples, por favor." (Habla despacio y con palabras simples, por favor.)',
          '**Conseil :** demandez à l’IA : « Fale devagar e com palavras simples, por favor. » (Parlez lentement et avec des mots simples, s’il vous plaît.)',
          '**نصيحة:** اطلب من الذكاء الاصطناعي: «Fale devagar e com palavras simples, por favor.» (تكلّم ببطء وبكلمات بسيطة، من فضلك.)'] },
      { texto: '**Lembre:** as regras valem também quando você fala. Não diga seus dados pessoais. Nas versões gratuitas, a conversa por voz pode ter limite de tempo.',
        trad: ['**Remember:** the rules also apply when you speak. Do not say your personal data. In free versions, voice conversations may have a time limit.',
          '**Recuerda:** las reglas también valen cuando hablas. No digas tus datos personales. En las versiones gratuitas, la conversación por voz puede tener un límite de tiempo.',
          '**Rappel :** les règles valent aussi quand vous parlez. Ne dites pas vos données personnelles. Dans les versions gratuites, la conversation vocale peut avoir une limite de temps.',
          '**تذكير:** القواعد نفسها تنطبق أيضًا عندما تتحدث. لا تذكر بياناتك الشخصية. في النسخ المجانية، قد تكون المحادثة الصوتية محدودة الوقت.'] }
    ]
  },

  // ── 6. EXPLICA PRA MIM: AVISO DE ATENDIMENTO ── (texto-modelo fictício, sem dados pessoais)
  explica: {
    titulo: 'Aviso de atendimento',
    textoModelo: 'AVISO\nAtendimento ao público: segunda a sexta, das 8h às 17h.\nTraga um documento com foto.\nAs senhas são distribuídas até as 16h.\nDúvidas: fale com a recepção.',
    passos: [
      // português, inglês, espanhol, francês, árabe
      ['Leia o aviso.', 'Read the notice.', 'Lee el aviso.', "Lisez l'avis.", 'اقرأ الإعلان.'],
      ['Escolha se quer a explicação também na sua língua.', 'Choose if you also want the explanation in your language.', 'Elige si también quieres la explicación en tu idioma.', "Choisissez si vous voulez aussi l'explication dans votre langue.", 'اختر إذا كنت تريد الشرح بلغتك أيضًا.'],
      ['Toque em **Copiar prompt**.', 'Tap **Copiar prompt** (Copy prompt).', 'Toca **Copiar prompt**.', 'Touchez **Copiar prompt** (Copier le prompt).', 'اضغط على **Copiar prompt** (نسخ الطلب).'],
      ['Abra o ChatGPT, o Claude ou o Gemini.', 'Open ChatGPT, Claude or Gemini.', 'Abre ChatGPT, Claude o Gemini.', 'Ouvrez ChatGPT, Claude ou Gemini.', 'افتح ChatGPT أو Claude أو Gemini.'],
      ['Cole e envie.', 'Paste and send.', 'Pega y envía.', 'Collez et envoyez.', 'الصق النص وأرسله.'],
      ['Leia a explicação. Se quiser, faça mais perguntas à IA.', 'Read the explanation. If you want, ask the AI more questions.', 'Lee la explicación. Si quieres, hazle más preguntas a la IA.', "Lisez l'explication. Si vous voulez, posez d'autres questions à l'IA.", 'اقرأ الشرح. إذا أردت، اطرح أسئلة أخرى على الذكاء الاصطناعي.']
    ],
    lembrete: ['Lembre: apague seus dados pessoais antes de enviar o texto para a IA.', 'Remember: delete your personal data before sending the text to the AI.', 'Recuerda: borra tus datos personales antes de enviar el texto a la IA.', "Rappel : effacez vos données personnelles avant d'envoyer le texte à l'IA.", 'تذكير: احذف بياناتك الشخصية قبل إرسال النص إلى الذكاء الاصطناعي.'],
    // {lingua} recebe promptLingua quando o estudante escolhe a explicação também na língua dele.
    prompt: 'Sou estudante de português e estou começando a aprender. Explique o texto abaixo em português bem simples, com frases curtas. Depois, faça uma lista com as palavras difíceis e o significado de cada uma.{lingua}\n\nTexto:\n{texto}',
    promptLingua: ' Depois, repita a explicação em {idioma}.',
    confirmarUso: true,    // depois de copiar, aparece "Já usei a IA", que conclui a atividade
    convite: 'Agora você já sabe o caminho! Use o Explica pra mim com outros textos do dia a dia, como avisos, receitas e contas. Lembre: apague seus dados pessoais antes.'
  },

  // ── 7. PONTO DE CHEGADA: AUTOAVALIAÇÃO ──
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo abrir uma trilha, uma aula e uma atividade no Acolhe.', revisar: 'leitura2',
        trad: ['I can open a learning path, a lesson and an activity on Acolhe.', 'Puedo abrir una ruta, una clase y una actividad en Acolhe.', 'Je peux ouvrir un parcours, une leçon et une activité sur Acolhe.', 'أستطيع أن أفتح مسارًا ودرسًا ونشاطًا في Acolhe.'] },
      { tarefa: 'Eu entendo as dicas para estudar português.', revisar: ['flashcards', 'escuta'],
        trad: ['I understand the tips for studying Portuguese.', 'Entiendo los consejos para estudiar portugués.', 'Je comprends les conseils pour étudier le portugais.', 'أفهم النصائح لدراسة اللغة البرتغالية.'] },
      { tarefa: 'Eu sei usar a IA com cuidado para entender um texto.', revisar: ['leitura', 'explica'],
        trad: ['I know how to use AI carefully to understand a text.', 'Sé usar la IA con cuidado para entender un texto.', "Je sais utiliser l'IA avec prudence pour comprendre un texte.", 'أعرف كيف أستخدم الذكاء الاصطناعي بحذر لفهم نص.'] }
    ],
    // Mensagem quando todas as notas são 4 ou 5.
    seguir: ['Muito bem! Você já pode começar a Aula 1.', 'Well done! You can now start Lesson 1.', '¡Muy bien! Ya puedes empezar la Clase 1.', 'Très bien ! Vous pouvez commencer la Leçon 1.', 'أحسنت! يمكنك الآن أن تبدأ الدرس 1.']
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 1 · Português para Sobrevivência
// Primeiro contato: saudações e apresentação pessoal
// Personagens fictícios: Ana (vizinha, brasileira), Samir (Síria) e Rosa (Venezuela).
// Todos os dados (telefones, endereço, e-mail) são fictícios.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
// O conteúdo da Aula 1 antiga está guardado em conteudo/reserva-aula1-antiga.js.
// ════════════════════════════════════════════════════════════════════
adicionarAula('sob', {
  id: 'sob1',
  titulo: 'Primeiro contato: saudações e apresentação pessoal',
  meta: 'Nesta aula, você vai aprender a cumprimentar, agradecer, se apresentar e dizer seu telefone, de modo formal e informal.',
  metaTrad: ['In this lesson, you will learn to greet people, say thank you, introduce yourself and say your phone number, formally and informally.',
    'En esta clase, vas a aprender a saludar, dar las gracias, presentarte y decir tu teléfono, de manera formal e informal.',
    'Dans cette leçon, vous allez apprendre à saluer, remercier, vous présenter et dire votre numéro de téléphone, de façon formelle et informelle.',
    'في هذا الدرس، ستتعلّم أن تحيّي وتشكر وتعرّف بنفسك وتقول رقم هاتفك، بأسلوب رسمي وغير رسمي.'],
  ordemLivre: true,      // os itens seguem a ordem abaixo (Palavras-chave no meio)

  // ── PLANO DE AULA ── (presencial e on-line síncrona; só no Modo Professor)
  plano: {
    objetivo: 'Cumprimentar, despedir-se e apresentar-se, informando dados pessoais e de contato básicos e adequando a linguagem a situações formais e informais.',
    prerequisito: 'o estudante já conhece o alfabeto latino. O Acolhe não trabalha a alfabetização. (Vale para todo o Acolhe.)',
    materiais: {
      presencial: ['celular ou computador com internet (um por estudante ou um por dupla)', 'fones de ouvido', 'projetor ou tela compartilhada (opcional)', 'caderno'],
      online: ['plataforma de videochamada com compartilhamento de tela e salas separadas', 'um aparelho por estudante basta (o mesmo serve para a chamada, o Acolhe e a IA, alternando entre os aplicativos)', 'fones de ouvido', 'caderno'],
      ambos: 'antes da aula, confira se a IA indicada (ChatGPT) está funcionando e quais recursos de voz estão disponíveis.'
    },
    alertaOnline: 'na Simulação, os estudantes saem da chamada para usar a IA. Combine antes o sinal de "voltei" (no chat ou com emoji) e dê um tempo para todos voltarem.',
    tempo: '60 minutos',
    tempoAquecimento: 'cerca de 8 min',
    aquecimento: [
      'Cumprimente a turma de dois jeitos: "Bom dia, turma!" e "E aí, pessoal?". Pergunte, com gestos, qual dos dois parece mais formal. Não é preciso explicar ainda: a diferença volta ao longo da aula.',
      { texto: 'Peça que cada estudante diga "Oi! Meu nome é…". Dizer o país é opcional (veja a Dica de acolhimento 2).',
        online: 'quem preferir escreve no chat.' }
    ],
    tempoDesenvolvimento: 'cerca de 44 min',
    desenvolvimento: [
      '**Flashcards:** cada um passa pelos cartões no próprio ritmo. Chame a atenção para *o senhor / a senhora* e para *arroba*, que volta no e-mail da Rosa.',
      { texto: '**Diálogos:** em duplas, os estudantes leem o diálogo em voz alta, um como Ana e outro como Samir. Depois, trocam os nomes pelos próprios (ou por nomes inventados).',
        online: 'use as salas separadas para as duplas.' },
      '**Palavras-chave → Escuta aí:** na Palavras-chave, os estudantes arrastam a escrita de cada número até o algarismo. Chame a atenção para o **meia** (seis). Depois, todos ouvem a Escuta aí uma vez **sem o texto** e tentam anotar o telefone da Rosa. Pergunte: "Como a Rosa fala o número 6?" (meia). Depois, compare a Ana com a atendente: uma diz "você", a outra diz "a senhora". É o momento de explicitar o formal e o informal.',
      '**Gramaticando:** cada um faz no próprio ritmo. Depois, pergunte à turma: "O Samir diz obrigado ou obrigada? E a Rosa?"',
      { texto: '**Ditado Inverso:** cada um treina a apresentação no microfone.',
        online: 'peça que desliguem o microfone da chamada durante a atividade.' },
      { texto: '**Simulação:** demonstre primeiro, mostrando como preencher o formulário com **dados inventados** e levar o prompt para a IA. Depois, cada um faz a própria conversa.',
        online: 'lembre o sinal de "voltei" antes de os estudantes saírem para a IA.' }
    ],
    tempoFechamento: 'cerca de 8 min',
    fechamento: [
      { texto: 'Cada estudante faz o **Na ponta da língua** e o **Ponto de chegada**.',
        presencial: 'circule e observe quem marcou notas baixas.',
        online: 'peça que cada um conte no chat qual frase do Ponto de chegada teve a nota mais baixa.' },
      'Despeça-se da turma usando o que foi trabalhado: "Tchau, pessoal! Até a próxima aula!".'
    ]
  },

  // ── MATERIAIS DO PROFESSOR ── (só no Modo Professor, na preparação)
  professor: {
    dicas: [
      { item: 'geral', titulo: '1. Dados pessoais reais são sempre opcionais',
        texto: 'Nesta aula, aparecem telefone, endereço e e-mail. Nunca peça os dados reais dos estudantes. Algumas pessoas não têm endereço fixo, vivem em abrigos ou preferem não informar onde moram. Use dados inventados em todas as práticas.' },
      { item: 'geral', titulo: '2. Dizer o país é opcional',
        texto: 'Como na Aula 0, ofereça alternativas na apresentação: dizer só o nome, ou dizer onde mora hoje. Nunca insista.' },
      { item: 'ditado', titulo: '3. Sotaque não é erro',
        texto: 'Não corrija a pronúncia de um estudante na frente da turma. O objetivo é ser compreendido, não falar sem sotaque. Se o sistema não reconhecer uma palavra, isso pode ser uma limitação do próprio reconhecimento de fala, e não um erro do estudante.' }
    ],
    ia: {
      gramatica: {
        orientacao: 'Os botões do item já montam os prompts. Mostre à turma onde ficam e que eles podem ser usados quantas vezes o estudante quiser.',
        comandos: [
          { titulo: 'Praticar com situações', texto: 'Faça um exercício curto: você me diz uma situação e eu respondo se a pessoa diz "obrigado" ou "obrigada". Corrija com gentileza.' },
          { titulo: 'Resposta mais simples', texto: 'Explique de novo com frases bem curtas e palavras simples.' },
          { titulo: 'Aprender a responder', texto: 'Como eu respondo quando alguém me diz "obrigado"? Me dê 3 respostas simples.' }
        ],
        alertas: ['A IA pode dar explicações longas demais para o nível da turma. Nesse caso, use o comando "Explique de novo com frases bem curtas".']
      },
      simulacao: {
        orientacao: 'Demonstre antes. Na primeira resposta, confira se a IA está fazendo o papel do atendente formal, tratando o estudante por "o senhor" ou "a senhora". Se não estiver, use o primeiro comando abaixo.',
        comandos: [
          { titulo: 'Ajustar o papel', texto: 'Você é um atendente formal. Trate-me por "o senhor" ou "a senhora".' },
          { titulo: 'Conversa mais lenta', texto: 'Fale mais devagar e use frases curtas.' },
          { titulo: 'Praticar o informal', texto: 'Agora faça o papel de uma vizinha e fale comigo de modo informal.' },
          { titulo: 'Receber retorno', texto: 'No final, me diga 2 coisas que eu falei bem e 1 coisa que posso melhorar.' }
        ],
        alertas: ['Reforce que os dados do formulário são **inventados**.',
          'Para conversar por voz, a IA indicada é o ChatGPT. Confira antes os recursos e os limites da versão gratuita, que mudam com o tempo.']
      },
      ditado: {
        orientacao: 'Se o navegador do estudante não tiver reconhecimento de fala, ele pode fazer a atividade com uma IA externa, usando o ditado ou a conversa por voz.',
        comandos: [
          { titulo: 'Fazer o ditado com a IA', texto: 'Vou falar uma frase em português. Escreva exatamente o que você entendeu e me diga se a minha fala ficou clara.' }
        ],
        alertas: ['O reconhecimento de fala, da IA ou do navegador, pode errar com sotaques. Retome a Dica de acolhimento 3.']
      }
    },
    respostas: {
      dialogo: [
        { tarefa: 'Como a Ana cumprimenta o Samir?', resposta: '"Oi! Tudo bem?"', comentario: '**Oi** e **Tudo bem?** são cumprimentos informais, comuns entre vizinhos. A resposta mais comum é repetir: "Tudo bem!"' },
        { tarefa: 'Qual é o telefone do Samir?', resposta: '(31) 98765-4321.', comentario: 'O número entre parênteses é o **DDD**, o código da região.' },
        { tarefa: 'Como eles se despedem?', resposta: '"Tchau, Samir. Até logo!" / "Tchau, Ana! Até mais!"', comentario: '**Tchau** é a despedida mais comum. **Até logo** e **até mais** podem vir juntos com ele.' },
        { tarefa: 'O que a Ana quer dizer com "Assim a gente se fala"?', resposta: 'Que ela quer o telefone para conversar com o Samir depois.', comentario: '**A gente** = nós, muito usado na fala informal. O verbo fica como em "ele/ela": a gente **se fala**.' }
      ],
      escuta: [
        { tarefa: 'Qual é a nacionalidade da Rosa?', resposta: 'Venezuelana.', comentario: 'A nacionalidade muda conforme a pessoa: **venezuelano** (homem), **venezuelana** (mulher).' },
        { tarefa: 'Qual é o telefone da Rosa?', resposta: '(31) 99123-4567.', comentario: 'Ao ditar números de telefone, muitos brasileiros falam **meia** no lugar de **seis** (de "meia dúzia"). Também é comum ditar o número em grupos curtos.' },
        { tarefa: 'Qual é o e-mail da Rosa?', resposta: 'rosa.martinez@email.com', comentario: '**@** = **arroba**; **.** = **ponto**.' },
        { tarefa: 'Como a atendente trata a Rosa?', resposta: '"A senhora" e "dona Rosa".', comentario: '**O senhor / a senhora** é o tratamento formal. **Dona** + primeiro nome é uma forma respeitosa e comum de chamar mulheres em atendimentos.' },
        { tarefa: 'Como a atendente começa o atendimento?', resposta: '"Bom dia! Em que posso ajudar?"', comentario: 'É uma fórmula fixa de atendimento. Ajuda o estudante a reconhecer que está numa situação formal.' }
      ],
      gramatica: [
        { tarefa: 'A Rosa termina o cadastro. O que ela diz?', resposta: '"Obrigada! Até logo."', comentario: '**Obrigado** e **obrigada** combinam com quem agradece. Um erro comum é concordar com quem ouve. Para responder, o mais comum é **De nada!**' }
      ],
      simulacao: {
        intro: 'Como cada conversa com a IA é diferente, não há uma resposta única. Espera-se que o estudante consiga:',
        rotuloTarefa: 'Etapa', rotuloResposta: 'Exemplo de fala esperada',
        itens: [
          { tarefa: 'Cumprimentar', resposta: '"Bom dia!"', comentario: 'Num atendimento, **bom dia / boa tarde** é mais adequado que **oi**.' },
          { tarefa: 'Dizer o que quer', resposta: '"Eu quero fazer um cadastro, por favor."', comentario: '**Eu queria** soa ainda mais educado que **eu quero**. Se surgir, vale comentar, mas os dois são adequados.' },
          { tarefa: 'Informar os dados', resposta: '"Meu nome é…", "Eu sou da…", "Meu telefone é…"', comentario: 'Retome **da / do / de** com o nome dos países (*da Venezuela, do Haiti, de Cuba*).' },
          { tarefa: 'Despedir-se', resposta: '"Obrigado! Até logo." / "Obrigada! Até logo."', comentario: 'Retome o Gramaticando.' }
        ]
      }
    }
  },

  // ── 1. FLASHCARDS: CUMPRIMENTOS E DADOS DE CONTATO ──
  flashcards: {
    titulo: 'Cumprimentos e dados de contato',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['oi', 'oi', 'hi', 'hola', 'salut', 'مرحبًا', 'Oi, Ana! Tudo bem?'],
      ['dia', 'bom dia', 'good morning', 'buenos días', 'bonjour', 'صباح الخير', 'Bom dia! De tarde, boa tarde. De noite, boa noite.'],
      ['tudobem', 'tudo bem?', 'how are you?', '¿todo bien?', 'ça va ?', 'كيف حالك؟', 'Tudo bem? — Tudo bem, e você?'],
      ['tchau', 'tchau', 'bye', 'chao', 'au revoir', 'مع السلامة', 'Tchau! Até logo!'],
      ['senhor', 'o senhor / a senhora', 'sir / ma\'am (formal "you")', 'el señor / la señora (usted)', 'monsieur / madame (vous)', 'حضرتك (للرجل / للمرأة)', 'A senhora mora aqui?'],
      ['nome', 'nome', 'name', 'nombre', 'nom', 'الاسم', 'Qual é o seu nome?'],
      ['telefone', 'telefone', 'phone number', 'teléfono', 'téléphone', 'رقم الهاتف', 'Qual é o seu telefone?'],
      ['endereco', 'endereço', 'address', 'dirección', 'adresse', 'العنوان', 'Qual é o seu endereço?'],
      ['email', 'e-mail', 'e-mail', 'correo electrónico', 'e-mail', 'البريد الإلكتروني', 'Meu e-mail é ana@email.com.'],
      ['arroba', 'arroba (@)', 'at sign (@)', 'arroba (@)', 'arobase (@)', 'علامة @', 'O símbolo @ se chama arroba.']
    ]
  },

  // ── 2. DIÁLOGOS: O NOVO VIZINHO (informal) ──
  // A Ana encontra o Samir no portão do prédio. As falas do Samir aparecem como "Você".
  dialogo: [
    // quem fala, português, inglês, espanhol, francês, árabe
    ['Ana', 'Oi! Tudo bem? Você é o novo vizinho?', 'Hi! How are you? Are you the new neighbor?', '¡Hola! ¿Todo bien? ¿Eres el nuevo vecino?', 'Salut ! Ça va ? Tu es le nouveau voisin ?', 'مرحبًا! كيف حالك؟ هل أنت الجار الجديد؟'],
    ['Você', 'Oi! Tudo bem. Sou, sim. Meu nome é Samir. E o seu?', "Hi! I'm fine. Yes, I am. My name is Samir. And yours?", '¡Hola! Todo bien. Sí, soy yo. Me llamo Samir. ¿Y tú?', "Salut ! Ça va. Oui, c'est moi. Je m'appelle Samir. Et toi ?", 'مرحبًا! بخير. نعم، أنا هو. اسمي سمير. وأنتِ؟'],
    ['Ana', 'Meu nome é Ana. Muito prazer!', 'My name is Ana. Nice to meet you!', 'Me llamo Ana. ¡Mucho gusto!', "Je m'appelle Ana. Enchantée !", 'اسمي آنا. تشرفت بمعرفتك!'],
    ['Você', 'Muito prazer! Eu sou da Síria.', "Nice to meet you! I'm from Syria.", '¡Mucho gusto! Soy de Siria.', 'Enchanté ! Je viens de Syrie.', 'تشرفت! أنا من سوريا.'],
    ['Ana', 'Que legal! Você mora no apartamento 12?', 'How nice! Do you live in apartment 12?', '¡Qué bien! ¿Vives en el apartamento 12?', "Super ! Tu habites dans l'appartement 12 ?", 'رائع! هل تسكن في الشقة 12؟'],
    ['Você', 'Moro, sim. Eu moro aqui com a minha família.', 'Yes, I do. I live here with my family.', 'Sí. Vivo aquí con mi familia.', "Oui. J'habite ici avec ma famille.", 'نعم. أسكن هنا مع عائلتي.'],
    ['Ana', 'Qual é o seu telefone? Assim a gente se fala.', "What's your phone number? That way we can talk.", '¿Cuál es tu teléfono? Así hablamos.', "C'est quoi ton numéro ? Comme ça, on pourra se parler.", 'ما رقم هاتفك؟ هكذا نتواصل.'],
    ['Você', 'É (31) 98765-4321.', "It's (31) 98765-4321.", 'Es el (31) 98765-4321.', "C'est le (31) 98765-4321.", 'إنه (31) 98765-4321.'],
    ['Ana', 'Anotado! Tchau, Samir. Até logo!', 'Got it! Bye, Samir. See you later!', '¡Anotado! Chao, Samir. ¡Hasta luego!', "C'est noté ! Salut, Samir. À plus tard !", 'سجّلته! مع السلامة يا سمير. إلى اللقاء!'],
    ['Você', 'Tchau, Ana! Até mais!', 'Bye, Ana! See you!', '¡Chao, Ana! ¡Hasta pronto!', 'Salut, Ana ! À bientôt !', 'مع السلامة يا آنا! أراكِ لاحقًا!']
  ],

  // ── 3. PALAVRAS-CHAVE: NÚMEROS DE 0 A 9 ── (lista + associação)
  // Sem tradução, de propósito: a associação é entre a palavra e o algarismo.
  // Na lista, o algarismo aparece no lugar da tradução.
  palavras: [
    ['zero', '0', '0', '0', '0'], ['um', '1', '1', '1', '1'], ['dois', '2', '2', '2', '2'],
    ['três', '3', '3', '3', '3'], ['quatro', '4', '4', '4', '4'], ['cinco', '5', '5', '5', '5'],
    ['seis (meia)', '6', '6', '6', '6'], ['sete', '7', '7', '7', '7'], ['oito', '8', '8', '8', '8'],
    ['nove', '9', '9', '9', '9']
  ],
  associacao: {
    instrucao: 'Arraste cada palavra até o número certo.',
    pares: [
      { palavra: 'zero', significado: '0' }, { palavra: 'um', significado: '1' }, { palavra: 'dois', significado: '2' },
      { palavra: 'três', significado: '3' }, { palavra: 'quatro', significado: '4' }, { palavra: 'cinco', significado: '5' },
      { palavra: 'seis (meia)', significado: '6' }, { palavra: 'sete', significado: '7' }, { palavra: 'oito', significado: '8' },
      { palavra: 'nove', significado: '9' }
    ]
  },

  // ── 4. ESCUTA AÍ: CADASTRO NA RECEPÇÃO (formal) ── (voz sintética; texto só em português)
  // O telefone e o e-mail aparecem escritos como são falados, para treinar a escuta.
  escuta: {
    titulo: 'Cadastro na recepção',
    orientacao: 'Ouça primeiro sem ler. Tente anotar o telefone da Rosa. Depois, toque em Mostrar texto e confira.',
    transcricao: [
      ['Atendente', 'Bom dia! Em que posso ajudar?'],
      ['Rosa', 'Bom dia! Eu quero fazer um cadastro, por favor.'],
      ['Atendente', 'Claro. Qual é o nome da senhora?'],
      ['Rosa', 'Meu nome é Rosa Martínez.'],
      ['Atendente', 'Qual é a sua nacionalidade?'],
      ['Rosa', 'Eu sou venezuelana.'],
      ['Atendente', 'E o endereço da senhora?'],
      ['Rosa', 'Eu moro na Rua das Flores, número vinte e cinco.'],
      ['Atendente', 'Qual é o seu telefone?'],
      ['Rosa', 'É três um, nove nove um dois três, quatro cinco meia sete.'],
      ['Atendente', 'E o e-mail?'],
      ['Rosa', 'É rosa ponto martinez arroba email ponto com.'],
      ['Atendente', 'Obrigada, dona Rosa. O cadastro está feito.'],
      ['Rosa', 'Obrigada! Até logo!'],
      ['Atendente', 'Até logo! Tenha um bom dia.']
    ]
  },

  // ── 5. GRAMATICANDO: OBRIGADO OU OBRIGADA? ──
  // Sem campos de tradução: a explicação na língua do estudante vem pelo botão de IA.
  gramatica: {
    descricao: 'Obrigado ou obrigada?',
    titulo: 'Obrigado ou obrigada?',
    tema: 'obrigado e obrigada',
    explicacao: 'Para agradecer, a palavra muda conforme <b>quem fala</b>. Se quem fala é homem, diz <b>obrigado</b>. Se quem fala é mulher, diz <b>obrigada</b>. A palavra combina com a pessoa que agradece, não com a pessoa que ouve.',
    formas: 'O Samir diz: <b>obrigado</b>. A Rosa diz: <b>obrigada</b>.',
    contexto: 'Depois de um atendimento ou de uma ajuda',
    exemplos: [
      { texto: 'Obrigado, Ana!', destaque: 'Obrigado', nota: 'o Samir fala' },
      { texto: 'Obrigada, dona Rosa.', destaque: 'Obrigada', nota: 'a atendente fala' },
      { texto: 'Muito obrigado pela ajuda!', destaque: 'Muito obrigado' },
      { texto: 'Obrigada! — De nada!', destaque: 'De nada' }
    ],
    pergunta: 'A Rosa termina o cadastro. O que ela diz?',
    opcoes: [
      { texto: '"Obrigada! Até logo."', certa: true, retorno: 'Isso! Quem fala é a Rosa, então ela diz "obrigada".' },
      { texto: '"Obrigado! Até logo."', certa: false, retorno: 'Quase! Quem fala é a Rosa. Ela diz "obrigada".' }
    ],
    sucesso: '<b>Muito bem!</b> Agora você sabe agradecer.',
    botaoExemplos: 'Preciso de mais exemplos na IA',
    botaoTeste: 'Testar uma frase minha na IA',
    promptExemplos: 'Atue como meu tutor de português. Me dê 4 exemplos simples de como agradecer em português, usando "obrigado" e "obrigada", e de como responder com "de nada".',
    promptLingua: 'Sou imigrante no Brasil. Explique quando usar "obrigado" e "obrigada" em português, comparando com o meu idioma nativo {idioma}.',
    promptTeste: 'Escrevi esta frase: "[DIGITE SUA FRASE AQUI]". Ela está correta e natural? Explique com gentileza.'
  },

  // ── 6. DITADO INVERSO: MINHA APRESENTAÇÃO ──
  ditado: {
    objetivo: 'treinar a pronúncia da sua apresentação.',
    cenario: 'você conhece uma pessoa nova no bairro e se apresenta.',
    frases: [
      { texto: 'Bom dia! Tudo bem?', trad: ['Good morning! How are you?', '¡Buenos días! ¿Todo bien?', 'Bonjour ! Ça va ?', 'صباح الخير! كيف حالك؟'] },
      { texto: 'Meu nome é Samir.', trad: ['My name is Samir.', 'Me llamo Samir.', "Je m'appelle Samir.", 'اسمي سمير.'] },
      { texto: 'Eu sou da Síria.', trad: ["I'm from Syria.", 'Soy de Siria.', 'Je viens de Syrie.', 'أنا من سوريا.'] },
      { texto: 'Eu moro no bairro Centro.', trad: ['I live in the Centro neighborhood.', 'Vivo en el barrio Centro.', "J'habite dans le quartier Centro.", 'أسكن في حي سنترو.'] },
      { texto: 'Muito prazer!', trad: ['Nice to meet you!', '¡Mucho gusto!', 'Enchanté(e) !', 'تشرفت بمعرفتك!'] }
    ],
    // Dicas que aparecem quando o sistema não reconhece a palavra.
    dicas: {
      'prazer': '“prazer”: acento no final → pra-ZER.',
      'bairro': '“bairro”: o “rr” soa forte, parecido com um H → BAI-hu.',
      'tudo': '“tudo”: o “o” final soa como “u” → TU-du.',
      'moro': '“moro”: o “o” final soa como “u” → MO-ru.'
    }
  },

  // ── 7. SIMULAÇÃO: CADASTRO NA RECEPÇÃO ──
  simulacao: {
    titulo: 'Cadastro na recepção',
    situacao: 'Você está na recepção de um serviço público e precisa fazer um cadastro.',
    situacaoTrad: ['You are at the reception desk of a public service and need to register.', 'Estás en la recepción de un servicio público y necesitas hacer un registro.', "Vous êtes à l'accueil d'un service public et vous devez vous inscrire.", 'أنت في مكتب الاستقبال في خدمة عامة وتحتاج إلى التسجيل.'],
    aviso: 'Use dados inventados. Não use seus dados reais.',
    avisoTrad: ['Use made-up information. Do not use your real data.', 'Usa datos inventados. No uses tus datos reales.', "Utilisez des informations inventées. N'utilisez pas vos vraies données.", 'استخدم بيانات مخترعة. لا تستخدم بياناتك الحقيقية.'],
    objetivo: 'Cumprimentar, informar seus dados e se despedir.',
    expressoes: ['Bom dia!', 'Meu nome é…', 'Eu sou da/do/de…', 'Eu moro na rua…', 'Meu telefone é…', 'Obrigado/Obrigada. Até logo!'],
    papelIA: 'um atendente educado e paciente de um serviço público, que fala de modo formal',
    papelAluno: 'uma pessoa que quer fazer um cadastro',
    quemCumprimenta: 'atendente',
    campos: [
      { rotulo: 'Nome fictício', exemplo: 'Exemplo: Samir Haddad' },
      { rotulo: 'País de origem', exemplo: 'Exemplo: Síria' },
      { rotulo: 'Telefone fictício', exemplo: 'Exemplo: (31) 98765-4321' }
    ]
  },

  // ── 8. NA PONTA DA LÍNGUA ── (as opções ficam em português: são o que está sendo avaliado)
  ponta: {
    questoes: [
      { sobre: 'dialogo', tema: 'Diálogo', vf: true, pergunta: 'O Samir é da Síria.',
        trad: ['Samir is from Syria.', 'Samir es de Siria.', 'Samir vient de Syrie.', 'سمير من سوريا.'] },
      { sobre: 'dialogo', tema: 'Diálogo', pergunta: 'Como a Ana se despede?',
        trad: ['How does Ana say goodbye?', '¿Cómo se despide Ana?', 'Comment Ana dit-elle au revoir ?', 'كيف تودّع آنا؟'],
        opcoes: ['"Tchau, Samir. Até logo!"', '"Bom dia!"', '"Muito prazer!"'], certa: 0 },
      { sobre: 'escuta', tema: 'Escuta aí', pergunta: 'Qual é a nacionalidade da Rosa?',
        trad: ["What is Rosa's nationality?", '¿Cuál es la nacionalidad de Rosa?', 'Quelle est la nationalité de Rosa ?', 'ما جنسية روزا؟'],
        opcoes: ['venezuelana', 'cubana', 'haitiana'], certa: 0 },
      { sobre: 'escuta', tema: 'Escuta aí', pergunta: 'Qual é o telefone da Rosa?',
        trad: ["What is Rosa's phone number?", '¿Cuál es el teléfono de Rosa?', 'Quel est le numéro de téléphone de Rosa ?', 'ما رقم هاتف روزا؟'],
        opcoes: ['(31) 99123-4567', '(31) 99123-4667', '(13) 99123-4567'], certa: 0 },
      { sobre: 'escuta', tema: 'Escuta aí', vf: false, pergunta: 'A atendente chama a Rosa de "você".',
        trad: ['The receptionist calls Rosa "você".', 'La recepcionista trata a Rosa de "você".', 'La réceptionniste appelle Rosa « você ».', 'الموظفة تخاطب روزا بكلمة «você».'] },
      { sobre: 'Formal e informal', tema: 'formal e informal', pergunta: 'Você fala com uma atendente mais velha. O que você diz?',
        trad: ['You are talking to an older receptionist. What do you say?', 'Hablas con una recepcionista mayor. ¿Qué dices?', 'Vous parlez à une réceptionniste plus âgée. Que dites-vous ?', 'تتحدث مع موظفة استقبال أكبر سنًا. ماذا تقول؟'],
        opcoes: ['"A senhora pode me ajudar?"', '"E aí, beleza?"'], certa: 0 }
    ]
  },

  // ── 9. PONTO DE CHEGADA ── (escala e mensagens: as mesmas da Aula 0)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo cumprimentar, agradecer e me despedir.', revisar: ['flashcards', 'dialogo', 'gram'],
        trad: ['I can greet people, say thank you and say goodbye.', 'Puedo saludar, dar las gracias y despedirme.', 'Je peux saluer, remercier et dire au revoir.', 'أستطيع أن أحيّي وأشكر وأودّع.'] },
      { tarefa: 'Eu consigo me apresentar e dizer meu telefone e meu e-mail.', revisar: ['palavras', 'escuta', 'ditado'],
        trad: ['I can introduce myself and say my phone number and my e-mail.', 'Puedo presentarme y decir mi teléfono y mi correo electrónico.', 'Je peux me présenter et dire mon numéro de téléphone et mon e-mail.', 'أستطيع أن أعرّف بنفسي وأقول رقم هاتفي وبريدي الإلكتروني.'] },
      { tarefa: 'Eu consigo falar de modo formal e informal.', revisar: ['escuta', 'sim'],
        trad: ['I can speak formally and informally.', 'Puedo hablar de manera formal e informal.', 'Je peux parler de façon formelle et informelle.', 'أستطيع أن أتحدث بأسلوب رسمي وغير رسمي.'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 2 · Português para Sobrevivência
// Chegada ao Brasil: fronteira e aeroporto
// Personagens fictícios: Samir (Síria) e um agente da Polícia Federal. Todos os dados são fictícios.
// Cuidado com o tema: a chegada é tratada de forma prática e neutra, sempre com personagens.
// O estudante não precisa contar a própria chegada.
// Base: não há lista oficial das perguntas do controle migratório. O Decreto nº 9.199/2017
// fala dos "objetivos da viagem declarados" (motivo da viagem). As outras perguntas e
// orientações são apresentadas como possíveis, não como roteiro oficial.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
// ════════════════════════════════════════════════════════════════════
adicionarAula('sob', {
  id: 'sob2',
  titulo: 'Chegada ao Brasil: fronteira e aeroporto',
  meta: 'Nesta aula, você vai aprender a entender e responder às perguntas na chegada ao Brasil.',
  metaTrad: ['In this lesson, you will learn to understand and answer the questions you are asked when you arrive in Brazil.',
    'En esta clase, vas a aprender a entender y responder las preguntas al llegar a Brasil.',
    "Dans cette leçon, vous allez apprendre à comprendre et à répondre aux questions à l'arrivée au Brésil.",
    'في هذا الدرس، ستتعلّم أن تفهم الأسئلة عند الوصول إلى البرازيل وأن تجيب عنها.'],
  ordemLivre: true,

  // ── PLANO DE AULA ── (presencial e on-line síncrona; só no Modo Professor)
  plano: {
    objetivo: 'Compreender as perguntas e orientações mais frequentes na fronteira ou aeroporto, principalmente no controle migratório e respondê-las, fornecendo as informações solicitadas na entrada no país.',
    prerequisito: 'o estudante já conhece o alfabeto latino. O Acolhe não trabalha a alfabetização. (Vale para todo o Acolhe.)',
    materiais: {
      presencial: ['celular ou computador com internet (um por estudante ou um por dupla)', 'fones de ouvido', 'projetor ou tela compartilhada (opcional)', 'caderno'],
      online: ['plataforma de videochamada com compartilhamento de tela e salas separadas', 'um aparelho por estudante basta (o mesmo serve para a chamada, o Acolhe e a IA, alternando entre os aplicativos)', 'fones de ouvido', 'caderno'],
      ambos: 'antes da aula, confira se a IA indicada (ChatGPT) está funcionando e quais recursos de voz estão disponíveis.'
    },
    alertaOnline: 'na Simulação, os estudantes saem da chamada para usar a IA. Combine antes o sinal de "voltei" (no chat ou com emoji) e dê um tempo para todos voltarem.',
    tempo: '60 minutos',
    tempoAquecimento: 'cerca de 8 min',
    aquecimento: [
      'Pergunte à turma: "O que tem num aeroporto?". Anote as palavras que surgirem, em português ou na língua materna, e mostre o equivalente em português.',
      { texto: 'Não peça que ninguém conte a própria chegada ao Brasil (veja a Dica de acolhimento 1).',
        online: 'as palavras podem ser escritas no chat.' }
    ],
    tempoDesenvolvimento: 'cerca de 44 min',
    desenvolvimento: [
      '**Flashcards:** cada um passa pelos cartões no próprio ritmo.',
      { texto: '**Palavras-chave:** antes da associação, diga cada orientação em voz alta fazendo o gesto correspondente (mostrar um documento, olhar para a câmera, apontar o dedo). A turma repete o gesto. Depois, apresente as placas. Se puder, mostre fotos de placas reais do aeroporto da sua região. Então, cada um faz a associação.',
        online: 'faça os gestos com a câmera ligada.' },
      '**Escuta aí:** todos ouvem uma vez **sem o texto**. Pergunte: "De onde o Samir vem? Onde ele vai ficar?". Na segunda escuta, com o texto, peça que encontrem **as perguntas do agente**.',
      '**Gramaticando:** cada um faz no próprio ritmo. Depois, retome as perguntas do agente e pergunte à turma qual palavra de pergunta cada uma usa.',
      { texto: '**Simulação:**',
        presencial: 'antes da IA, uma dupla voluntária encena a conversa na frente da turma, um como agente e outro como viajante, com dados inventados. Depois, cada um faz a Simulação com a IA.',
        online: 'faça a encenação com um estudante voluntário. Depois, cada um faz a Simulação com a IA. Lembre o sinal de "voltei".' }
    ],
    tempoFechamento: 'cerca de 8 min',
    fechamento: [
      { texto: 'Cada estudante faz o **Na ponta da língua** e o **Ponto de chegada**.',
        presencial: 'circule e observe quem marcou notas baixas.',
        online: 'peça que cada um conte no chat qual frase do Ponto de chegada teve a nota mais baixa.' },
      'Encerre retomando a última fala do agente: "Pode passar. Bem-vindo ao Brasil!".'
    ]
  },

  // ── MATERIAIS DO PROFESSOR ── (só no Modo Professor, na preparação)
  professor: {
    dicas: [
      { item: 'geral', titulo: '1. A chegada pode trazer lembranças difíceis',
        texto: 'Para muitas pessoas, a chegada ao Brasil foi um momento de medo ou de cansaço. Trabalhe sempre com os personagens e nunca peça que o estudante conte a própria chegada. Se alguém quiser contar, escute com respeito, sem fazer perguntas sobre documentos ou sobre a situação migratória.' },
      { item: 'geral', titulo: '2. O professor não dá orientação jurídica',
        texto: 'Se surgirem dúvidas sobre documentos, vistos ou refúgio de casos reais, não oriente o caso. Indique serviços especializados, como a Defensoria Pública da União, a Polícia Federal ou organizações de apoio a pessoas migrantes e em situação de refúgio da sua região.' },
      { item: 'simulacao', titulo: '3. O motivo "refúgio" não está nas opções, de propósito',
        texto: 'As opções de motivo da viagem (turismo, trabalho, estudo, morar com a família) deixam a Simulação leve. Se algum estudante quiser praticar uma conversa sobre refúgio, ele pode fazer isso com dados inventados. As dúvidas reais devem ir para os serviços indicados na Dica 2.' }
    ],
    ia: {
      gramatica: {
        orientacao: 'Os botões do item já montam os prompts. Mostre à turma onde ficam.',
        comandos: [
          { titulo: 'Praticar', texto: 'Faça 5 perguntas curtas de viagem para eu responder, usando "qual", "onde" e "quanto tempo". Corrija com gentileza.' },
          { titulo: 'Resposta mais simples', texto: 'Explique de novo com frases bem curtas e palavras simples.' }
        ]
      },
      simulacao: {
        orientacao: 'Demonstre antes. Na primeira resposta, confira se a IA está fazendo o papel do agente de forma calma e formal. Se não estiver, use o primeiro comando abaixo.',
        comandos: [
          { titulo: 'Ajustar o papel', texto: 'Você é um agente calmo e educado. Fale de modo formal, com frases curtas, e faça uma pergunta de cada vez.' },
          { titulo: 'Conversa mais lenta', texto: 'Fale mais devagar e use frases curtas.' },
          { titulo: 'Entender a pergunta', texto: 'Repita a pergunta com outras palavras, por favor.' },
          { titulo: 'Praticar o informal', texto: 'Agora faça o papel do irmão do Samir, que me recebe em casa, e fale comigo de modo informal.' },
          { titulo: 'Receber retorno', texto: 'No final, me diga 2 coisas que eu falei bem e 1 coisa que posso melhorar.' }
        ],
        alertas: ['**A IA pode dar informações erradas sobre documentos e regras de entrada no Brasil.** Reforce que a Simulação é só um treino de conversa. Tudo o que for sobre documentos reais deve ser conferido no gov.br ou na Polícia Federal.',
          'Reforce que os dados do formulário são **inventados**.',
          'Para conversar por voz, a IA indicada é o ChatGPT. Confira antes os recursos e os limites da versão gratuita, que mudam com o tempo.']
      }
    },
    respostas: {
      palavras: {
        rotuloTarefa: 'Frase ou placa', rotuloResposta: 'O que significa',
        itens: [
          { tarefa: 'Mostre o passaporte. / Olhe para a câmera. / Coloque o dedo aqui. / Espere na fila.', resposta: 'Instruções do agente.', comentario: 'Todas usam o **imperativo**, como as instruções do Acolhe vistas na Aula 0. No atendimento, é comum o agente acrescentar **por favor**.' },
          { tarefa: 'Pode passar.', resposta: 'O estudante está liberado para seguir.', comentario: '**Poder + verbo** para dar permissão.' },
          { tarefa: 'Desembarque', resposta: 'Área de chegada dos passageiros.', comentario: 'O contrário é **embarque** (saída dos passageiros). As duas palavras aparecem nas placas de aeroporto.' },
          { tarefa: 'Controle migratório', resposta: 'Onde a Polícia Federal confere o passaporte.', comentario: 'Em algumas placas aparece também **Imigração**.' },
          { tarefa: 'Bagagem', resposta: 'Onde se pegam as malas.', comentario: '**Bagagem** é o conjunto das malas. Uma unidade é **mala**.' },
          { tarefa: 'Alfândega', resposta: 'Onde se confere o que a pessoa traz na bagagem.', comentario: 'Em algumas placas aparece também **Receita Federal**.' },
          { tarefa: 'Saída', resposta: 'Por onde se sai.', comentario: 'O contrário é **entrada**.' }
        ]
      },
      escuta: [
        { tarefa: 'De onde o Samir vem?', resposta: 'Da Síria.', comentario: 'O agente pergunta **"O senhor vem de onde?"**, com a palavra de pergunta no fim, muito comum na fala. Na escrita, o mais comum é **"De onde o senhor vem?"**.' },
        { tarefa: 'Qual é o motivo da viagem?', resposta: 'Morar com a família.', comentario: '**Eu vim + morar**: *vim* é o passado de *vir*. Nesta aula, basta reconhecer a forma, sem estudar o passado.' },
        { tarefa: 'Onde o Samir vai ficar?', resposta: 'Na casa do irmão, em Belo Horizonte.', comentario: '**Na casa de** + pessoa (*na casa do meu irmão*). **Vai ficar** = **ir + verbo**, para falar do futuro.' },
        { tarefa: 'Quais são as perguntas do agente?', resposta: 'O senhor vem de onde? · Qual é o motivo da viagem? · O senhor tem visto? · Onde o senhor vai ficar?', comentario: 'O agente usa **o senhor** do começo ao fim, como na recepção da Aula 1.' },
        { tarefa: 'Quais orientações o agente dá?', resposta: 'Olhe para a câmera. · Coloque o dedo aqui. · Pode passar.', comentario: 'Ligue com as Palavras-chave.' },
        { tarefa: 'Como o agente se despede?', resposta: '"Bem-vindo ao Brasil!"', comentario: '**Bem-vindo** (para homem) e **bem-vinda** (para mulher): a palavra combina com quem chega, como *obrigado/obrigada* na Aula 1.' }
      ],
      gramatica: [
        { tarefa: 'O agente quer saber o lugar onde você vai ficar. Qual pergunta ele faz?', resposta: '"Onde o senhor vai ficar?"', comentario: '**Onde** = lugar; **quanto tempo** = duração; **qual** = uma informação entre várias. **De onde** pergunta pela origem.' }
      ],
      simulacao: {
        intro: 'Como cada conversa com a IA é diferente, não há uma resposta única. Espera-se que o estudante consiga:',
        rotuloTarefa: 'Etapa', rotuloResposta: 'Exemplo de fala esperada',
        itens: [
          { tarefa: 'Entregar o documento', resposta: '"Aqui está o meu passaporte."', comentario: '**Aqui está** acompanha o gesto de entregar algo.' },
          { tarefa: 'Dizer de onde vem', resposta: '"Eu venho de…" / "Eu venho da Síria."', comentario: 'Retome **da / do / de** com os países, como na Aula 1.' },
          { tarefa: 'Dizer o motivo', resposta: '"Eu vim para trabalhar." / "Eu vim morar com a minha família."', comentario: 'O estudante pode usar só a palavra (*Trabalho.*, *Estudo.*): respostas curtas são adequadas no controle migratório.' },
          { tarefa: 'Dizer onde vai ficar', resposta: '"Vou ficar na casa de um amigo." / "Vou ficar num hotel."', comentario: '**Num** = em + um.' },
          { tarefa: 'Despedir-se', resposta: '"Obrigado!" / "Obrigada!"', comentario: 'Retome o Gramaticando da Aula 1.' }
        ]
      }
    }
  },

  // ── 1. FLASHCARDS: NA CHEGADA ──
  // As frases de exemplo são diferentes das falas da Escuta aí, de propósito.
  flashcards: {
    titulo: 'Na chegada',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['passaporte', 'passaporte', 'passport', 'pasaporte', 'passeport', 'جواز السفر', 'Meu passaporte está na bolsa.'],
      ['documento', 'documento', 'document', 'documento', 'document', 'وثيقة', 'Você tem um documento com foto?'],
      ['policia', 'Polícia Federal', 'Federal Police', 'Policía Federal', 'Police fédérale', 'الشرطة الفيدرالية', 'A Polícia Federal fica no aeroporto.'],
      ['fila', 'fila', 'line (queue)', 'fila', "file d'attente", 'طابور', 'A fila está grande hoje.'],
      ['viagem', 'viagem', 'trip', 'viaje', 'voyage', 'رحلة', 'A viagem foi longa.'],
      ['pergunta', 'motivo', 'reason', 'motivo', 'motif', 'سبب', 'O motivo é trabalho.'],
      ['visto', 'visto', 'visa', 'visa', 'visa', 'تأشيرة', 'Ela tem visto de estudante.'],
      ['refugio', 'refúgio', 'refuge (asylum)', 'refugio', 'refuge (asile)', 'اللجوء', 'Ele quer pedir refúgio no Brasil.'],
      ['camera', 'foto', 'photo', 'foto', 'photo', 'صورة', 'A foto do documento é antiga.'],
      ['digital', 'digital', 'fingerprint', 'huella digital', 'empreinte digitale', 'بصمة الإصبع', 'O agente registra a digital.']
    ]
  },

  // ── 2. PALAVRAS-CHAVE: ORIENTAÇÕES DO AGENTE E PLACAS DO AEROPORTO ── (lista + associação com ícones)
  // Os textos das placas mudam de aeroporto para aeroporto. Aqui estão os termos mais comuns.
  palavras: [
    // português, inglês, espanhol, francês, árabe
    ['Mostre o passaporte.', 'Show your passport.', 'Muestre el pasaporte.', 'Montrez votre passeport.', 'أظهر جواز السفر.'],
    ['Olhe para a câmera.', 'Look at the camera.', 'Mire a la cámara.', 'Regardez la caméra.', 'انظر إلى الكاميرا.'],
    ['Coloque o dedo aqui.', 'Put your finger here.', 'Ponga el dedo aquí.', 'Mettez votre doigt ici.', 'ضع إصبعك هنا.'],
    ['Espere na fila.', 'Wait in line.', 'Espere en la fila.', 'Attendez dans la file.', 'انتظر في الطابور.'],
    ['Pode passar.', 'You may go through.', 'Puede pasar.', 'Vous pouvez passer.', 'يمكنك المرور.'],
    ['Desembarque', 'Arrivals', 'Llegadas', 'Arrivées', 'الوصول'],
    ['Controle migratório', 'Immigration control', 'Control migratorio', "Contrôle de l'immigration", 'مراقبة الهجرة'],
    ['Bagagem', 'Baggage', 'Equipaje', 'Bagages', 'الأمتعة'],
    ['Alfândega', 'Customs', 'Aduana', 'Douane', 'الجمارك'],
    ['Saída', 'Exit', 'Salida', 'Sortie', 'مخرج']
  ],
  associacao: {
    instrucao: 'Arraste cada frase até a imagem certa.',
    pares: [
      { palavra: 'Mostre o passaporte.', icone: 'passaporte' },
      { palavra: 'Olhe para a câmera.', icone: 'camera' },
      { palavra: 'Coloque o dedo aqui.', icone: 'digital' },
      { palavra: 'Espere na fila.', icone: 'fila' },
      { palavra: 'Pode passar.', icone: 'podepassar' },
      { palavra: 'Desembarque', icone: 'desembarque' },
      { palavra: 'Controle migratório', icone: 'carimbo' },
      { palavra: 'Bagagem', icone: 'mala' },
      { palavra: 'Alfândega', icone: 'alfandega' },
      { palavra: 'Saída', icone: 'saida' }
    ]
  },

  // ── 3. ESCUTA AÍ: SAMIR NO AEROPORTO ── (voz sintética; texto só em português)
  escuta: {
    titulo: 'Samir no aeroporto',
    orientacao: 'Ouça primeiro sem ler. Tente descobrir de onde o Samir vem e onde ele vai ficar. Depois, toque em Mostrar texto e confira.',
    transcricao: [
      ['Agente', 'Boa tarde. O passaporte, por favor.'],
      ['Samir', 'Boa tarde. Aqui está.'],
      ['Agente', 'O senhor vem de onde?'],
      ['Samir', 'Eu venho da Síria.'],
      ['Agente', 'Qual é o motivo da viagem?'],
      ['Samir', 'Eu vim morar com a minha família.'],
      ['Agente', 'O senhor tem visto?'],
      ['Samir', 'Tenho, sim. Está aqui no passaporte.'],
      ['Agente', 'Onde o senhor vai ficar?'],
      ['Samir', 'Na casa do meu irmão, em Belo Horizonte.'],
      ['Agente', 'Certo. Olhe para a câmera, por favor.'],
      ['Samir', 'Assim?'],
      ['Agente', 'Isso. Agora coloque o dedo aqui.'],
      ['Agente', 'Pronto. Pode passar. Bem-vindo ao Brasil!'],
      ['Samir', 'Obrigado!']
    ]
  },

  // ── 4. GRAMATICANDO: QUAL, ONDE, QUANTO TEMPO ──
  gramatica: {
    descricao: 'Perguntas para pedir informações',
    titulo: 'Qual, onde, quanto tempo',
    tema: 'qual, onde, quanto tempo',
    explicacao: 'Para pedir uma informação, a pergunta começa com uma palavra de pergunta. <b>Qual</b> pede uma informação de uma lista (nome, motivo, telefone). <b>Onde</b> pergunta sobre um lugar. <b>Quanto tempo</b> pergunta sobre a duração.',
    formas: 'Qual é o motivo? · Onde você vai ficar? · Quanto tempo você vai ficar?',
    contexto: 'No controle migratório',
    exemplos: [
      { texto: 'Qual é o motivo da viagem?', destaque: 'Qual' },
      { texto: 'Onde o senhor vai ficar?', destaque: 'Onde' },
      { texto: 'Quanto tempo o senhor vai ficar no Brasil?', destaque: 'Quanto tempo' },
      { texto: 'De onde o senhor vem?', destaque: 'De onde' }
    ],
    pergunta: 'O agente quer saber o lugar onde você vai ficar. Qual pergunta ele faz?',
    opcoes: [
      { texto: '"Onde o senhor vai ficar?"', certa: true, retorno: 'Isso! "Onde" pergunta sobre um lugar.' },
      { texto: '"Quanto tempo o senhor vai ficar?"', certa: false, retorno: 'Quase! "Quanto tempo" pergunta sobre a duração. Para perguntar sobre um lugar, use "onde".' }
    ],
    sucesso: '<b>Muito bem!</b> Agora você reconhece as perguntas mais comuns na chegada.',
    botaoExemplos: 'Preciso de mais exemplos na IA',
    botaoTeste: 'Testar uma frase minha na IA',
    promptExemplos: 'Atue como meu tutor de português. Me dê 4 exemplos simples de perguntas com "qual", "onde" e "quanto tempo", em situações de viagem.',
    promptLingua: 'Sou imigrante no Brasil. Explique quando usar "qual", "onde" e "quanto tempo" em perguntas em português, comparando com o meu idioma nativo {idioma}.',
    promptTeste: 'Escrevi esta frase: "[DIGITE SUA FRASE AQUI]". Ela está correta e natural? Explique com gentileza.'
  },

  // ── 5. SIMULAÇÃO: NO CONTROLE MIGRATÓRIO ──
  simulacao: {
    titulo: 'No controle migratório',
    situacao: 'Você chegou ao aeroporto e está no guichê da Polícia Federal.',
    situacaoTrad: ['You have arrived at the airport and are at the Federal Police counter.', 'Llegaste al aeropuerto y estás en la ventanilla de la Policía Federal.', "Vous êtes arrivé à l'aéroport et vous êtes au guichet de la Police fédérale.", 'وصلت إلى المطار وأنت الآن عند شبّاك الشرطة الفيدرالية.'],
    aviso: 'Use dados inventados. Não use seus dados reais.',
    avisoTrad: ['Use made-up information. Do not use your real data.', 'Usa datos inventados. No uses tus datos reales.', "Utilisez des informations inventées. N'utilisez pas vos vraies données.", 'استخدم بيانات مخترعة. لا تستخدم بياناتك الحقيقية.'],
    objetivo: 'Entender as perguntas do agente e responder com calma.',
    expressoes: ['Aqui está o meu passaporte.', 'Eu venho de…', 'Eu vim para… (trabalhar / estudar / morar com a minha família / visitar)', 'Vou ficar na casa de… / num hotel', 'Obrigado/Obrigada.'],
    papelIA: 'um agente da Polícia Federal no controle migratório, calmo e educado, que fala de modo formal e com frases curtas. Você não dá orientações legais: é só um treino de conversa',
    papelAluno: 'uma pessoa que está chegando ao Brasil',
    quemCumprimenta: 'agente da Polícia Federal',
    campos: [
      { rotulo: 'Nome fictício', exemplo: 'Exemplo: Samir Haddad' },
      { rotulo: 'País de onde vem', exemplo: 'Exemplo: Síria' },
      { rotulo: 'Motivo da viagem', opcoes: ['Turismo', 'Trabalho', 'Estudo', 'Morar com a família'] },
      { rotulo: 'Onde vai ficar', exemplo: 'Exemplo: Na casa de um amigo' }
    ]
  },

  // ── 6. NA PONTA DA LÍNGUA ── (as opções ficam em português: são o que está sendo avaliado)
  ponta: {
    questoes: [
      { sobre: 'escuta', tema: 'Escuta aí', pergunta: 'De onde o Samir vem?',
        trad: ['Where is Samir coming from?', '¿De dónde viene Samir?', "D'où vient Samir ?", 'من أين يأتي سمير؟'],
        opcoes: ['Da Síria', 'Da Venezuela', 'Do Haiti'], certa: 0 },
      { sobre: 'escuta', tema: 'Escuta aí', pergunta: 'Qual é o motivo da viagem do Samir?',
        trad: ["What is the reason for Samir's trip?", '¿Cuál es el motivo del viaje de Samir?', 'Quel est le motif du voyage de Samir ?', 'ما سبب رحلة سمير؟'],
        opcoes: ['Morar com a família', 'Turismo', 'Trabalho'], certa: 0 },
      { sobre: 'escuta', tema: 'Escuta aí', pergunta: 'Onde o Samir vai ficar?',
        trad: ['Where is Samir going to stay?', '¿Dónde se va a quedar Samir?', 'Où Samir va-t-il loger ?', 'أين سيقيم سمير؟'],
        opcoes: ['Na casa do irmão', 'Num hotel', 'Na casa de um amigo'], certa: 0 },
      { sobre: 'escuta', tema: 'Escuta aí', vf: true, pergunta: 'O agente pede para o Samir olhar para a câmera.',
        trad: ['The officer asks Samir to look at the camera.', 'El agente le pide a Samir que mire a la cámara.', "L'agent demande à Samir de regarder la caméra.", 'يطلب الموظف من سمير أن ينظر إلى الكاميرا.'] },
      { sobre: 'palavras', tema: 'Orientações', pergunta: 'O agente diz "Pode passar". O que você faz?',
        trad: ['The officer says "Pode passar". What do you do?', 'El agente dice "Pode passar". ¿Qué haces?', "L'agent dit « Pode passar ». Que faites-vous ?", 'يقول الموظف «Pode passar». ماذا تفعل؟'],
        opcoes: ['Sigo em frente', 'Volto para a fila', 'Mostro o passaporte de novo'], certa: 0 },
      { sobre: 'gram', tema: 'Gramaticando', pergunta: 'Para perguntar sobre um lugar, usamos:',
        trad: ['To ask about a place, we use:', 'Para preguntar por un lugar, usamos:', 'Pour poser une question sur un lieu, on utilise :', 'للسؤال عن مكان، نستخدم:'],
        opcoes: ['Onde', 'Quanto tempo', 'Qual'], certa: 0 }
    ]
  },

  // ── 7. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das Aulas 0 e 1)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo responder às perguntas do controle migratório.', revisar: ['flashcards', 'escuta', 'sim'],
        trad: ['I can answer the questions at immigration control.', 'Puedo responder las preguntas del control migratorio.', "Je peux répondre aux questions du contrôle de l'immigration.", 'أستطيع أن أجيب عن أسئلة مراقبة الهجرة.'] },
      { tarefa: 'Eu consigo entender as orientações do agente e as placas do aeroporto.', revisar: ['palavras', 'escuta'],
        trad: ["I can understand the officer's instructions and the airport signs.", 'Puedo entender las indicaciones del agente y los carteles del aeropuerto.', "Je peux comprendre les instructions de l'agent et les panneaux de l'aéroport.", 'أستطيع أن أفهم تعليمات الموظف ولافتات المطار.'] },
      { tarefa: 'Eu consigo fazer perguntas com "qual", "onde" e "quanto tempo".', revisar: 'gram',
        trad: ['I can ask questions with "qual", "onde" and "quanto tempo".', 'Puedo hacer preguntas con "qual", "onde" y "quanto tempo".', 'Je peux poser des questions avec « qual », « onde » et « quanto tempo ».', 'أستطيع أن أطرح أسئلة باستخدام «qual» و«onde» و«quanto tempo».'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 3 · Português para Sobrevivência (última aula da trilha)
// Estratégias de comunicação e pedidos de ajuda
// Personagens fictícios: Rosa (Venezuela) e uma atendente de farmácia. Todos os dados são fictícios.
// Números de emergência: 190 (Polícia), 192 (SAMU, ambulância) e 193 (Bombeiros).
// Fonte: Luna, Bica e Santos (2024), Revista Contexto & Saúde, v. 24, n. 48, e14835.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
// ════════════════════════════════════════════════════════════════════
adicionarAula('sob', {
  id: 'sob3',
  titulo: 'Estratégias de comunicação e pedidos de ajuda',
  meta: 'Nesta aula, você vai aprender a pedir para repetir, pedir ajuda e ligar para os números de emergência.',
  metaTrad: ['In this lesson, you will learn to ask people to repeat, ask for help and call the emergency numbers.',
    'En esta clase, vas a aprender a pedir que repitan, pedir ayuda y llamar a los números de emergencia.',
    "Dans cette leçon, vous allez apprendre à demander de répéter, à demander de l'aide et à appeler les numéros d'urgence.",
    'في هذا الدرس، ستتعلّم أن تطلب الإعادة، وأن تطلب المساعدة، وأن تتصل بأرقام الطوارئ.'],
  ordemLivre: true,

  // ── PLANO DE AULA ── (presencial e on-line síncrona; só no Modo Professor)
  plano: {
    objetivo: 'Utilizar estratégias para pedir repetição, esclarecimento e ajuda quando não compreender algo, em situações cotidianas e de urgência.',
    prerequisito: 'o estudante já conhece o alfabeto latino. O Acolhe não trabalha a alfabetização. (Vale para todo o Acolhe.)',
    materiais: {
      presencial: ['celular ou computador com internet (um por estudante ou um por dupla)', 'fones de ouvido', 'projetor ou tela compartilhada (opcional)', 'caderno', 'impressora (opcional, para o cartão de emergência)'],
      online: ['plataforma de videochamada com compartilhamento de tela e salas separadas', 'um aparelho por estudante basta (o mesmo serve para a chamada, o Acolhe e a IA, alternando entre os aplicativos)', 'fones de ouvido', 'caderno'],
      ambos: 'antes da aula, confira se a IA indicada (ChatGPT) está funcionando e quais recursos de voz estão disponíveis.'
    },
    alertaOnline: 'na Simulação, os estudantes saem da chamada para usar a IA. Combine antes o sinal de "voltei" (no chat ou com emoji) e dê um tempo para todos voltarem.',
    tempo: '60 minutos',
    tempoAquecimento: 'cerca de 8 min',
    aquecimento: [
      { texto: 'Fale uma frase rápido, de propósito, e espere a reação da turma. Depois pergunte: "O que vocês fazem quando não entendem uma pessoa?". Aceite respostas em qualquer língua e anote as estratégias que aparecerem (pedir para repetir, usar o tradutor, fazer gestos…).',
        online: 'as respostas podem ir no chat.' }
    ],
    tempoDesenvolvimento: 'cerca de 40 min',
    desenvolvimento: [
      '**Flashcards:** cada um passa pelos cartões no próprio ritmo.',
      '**Palavras-chave:** depois da associação, pergunte: "Qual é o número da ambulância? E dos bombeiros?". Retome os números da Aula 1: *um, nove, dois*.',
      '**Escuta aí:** todos ouvem uma vez **sem o texto**. Pergunte: "Quais frases a Rosa usa quando não entende?". Na segunda escuta, com o texto, a turma confere e anota as frases.',
      '**Do livro para a rua:** cada um faz no próprio ritmo. Depois, comente com a turma o "Oi?" usado para pedir que a pessoa repita, que costuma surpreender quem chega ao Brasil.',
      { texto: '**Ditado Inverso:** cada um treina as frases no microfone.',
        online: 'peça que desliguem o microfone da chamada durante a atividade.' },
      { texto: '**Simulação:** demonstre primeiro e reforce que é só um treino, com endereço inventado. Depois, cada um faz a própria ligação com a IA.',
        online: 'lembre o sinal de "voltei" antes de os estudantes saírem para a IA.' }
    ],
    tempoFechamento: 'cerca de 12 min',
    fechamento: [
      { texto: '**Gerador de Portfólio:** cada um gera o próprio cartão de emergência.',
        presencial: 'se houver impressora, imprima os cartões. Os estudantes preenchem à mão o nome e os contatos.',
        online: 'cada um salva o cartão em PDF no celular.' },
      { texto: 'Cada estudante faz o **Ponto de chegada**.',
        presencial: 'circule e observe quem marcou notas baixas.',
        online: 'peça que cada um conte no chat qual frase do Ponto de chegada teve a nota mais baixa.' },
      'Esta é a última aula da trilha. Lembre que o estudante pode tocar em **"Enviar ao professor"**, na página da trilha, para mandar o relatório. Com ele, o professor pode gerar a **declaração de participação** da trilha.'
    ]
  },

  // ── MATERIAIS DO PROFESSOR ── (só no Modo Professor, na preparação)
  professor: {
    dicas: [
      { item: 'geral', titulo: '1. Pedir para repetir é uma habilidade, não uma falha',
        texto: 'Muitos estudantes têm vergonha de dizer que não entenderam. Valorize cada vez que alguém pedir para repetir. Você também pode pedir que um estudante repita algo, para mostrar que isso é normal em qualquer conversa.' },
      { item: 'geral', titulo: '2. Emergências podem lembrar experiências difíceis',
        texto: 'A Simulação usa uma situação leve (uma pessoa que machucou a perna). Mesmo assim, o tema pode ser sensível para quem já viveu uma emergência real. Se alguém preferir, pode só observar a demonstração.' },
      { item: 'portfolio', titulo: '3. O cartão é pessoal',
        texto: 'O cartão não guarda nenhum dado no site. Os estudantes preenchem nome, endereço e contatos à mão. Não peça que mostrem o cartão preenchido para a turma.' }
    ],
    ia: {
      simulacao: {
        orientacao: 'Demonstre antes. Na primeira resposta, confira se a IA está fazendo o papel do atendente do SAMU de forma calma, com uma pergunta de cada vez. Se não estiver, use o primeiro comando abaixo.',
        comandos: [
          { titulo: 'Ajustar o papel', texto: 'Você é um atendente do SAMU, calmo. Fale devagar e faça uma pergunta de cada vez.' },
          { titulo: 'Conversa mais lenta', texto: 'Fale mais devagar e use frases curtas.' },
          { titulo: 'Entender a pergunta', texto: 'Repita a pergunta com outras palavras, por favor.' },
          { titulo: 'Receber retorno', texto: 'No final, me diga 2 coisas que eu falei bem e 1 coisa que posso melhorar.' }
        ],
        alertas: ['**É só um treino.** Numa emergência real, o estudante deve ligar para o 192.',
          '**A IA pode dar orientações de primeiros socorros erradas.** A Simulação não serve para aprender o que fazer numa emergência médica, só para treinar a conversa.',
          'Reforce que o endereço é **inventado**.',
          'Para conversar por voz, a IA indicada é o ChatGPT. Confira antes os recursos e os limites da versão gratuita, que mudam com o tempo.']
      },
      ditado: {
        orientacao: 'Se o navegador do estudante não tiver reconhecimento de fala, ele pode fazer a atividade com uma IA externa, usando o ditado ou a conversa por voz.',
        comandos: [
          { titulo: 'Fazer o ditado com a IA', texto: 'Vou falar uma frase em português. Escreva exatamente o que você entendeu e me diga se a minha fala ficou clara.' }
        ],
        alertas: ['O reconhecimento de fala, da IA ou do navegador, pode errar com sotaques. Isso não é um erro do estudante.']
      }
    },
    respostas: {
      escuta: [
        { tarefa: 'Quais frases a Rosa usa quando não entende?', resposta: 'Desculpe, não entendi. · Pode repetir, por favor? · Pode falar mais devagar, por favor? · O que significa…? · Pode escrever, por favor?', comentario: '**Desculpe** abre o pedido com educação. **Pode + verbo** é a forma mais comum de fazer um pedido educado. **O que significa…?** pede o sentido de uma palavra ou expressão. **Pode escrever?** é uma estratégia útil quando a escuta está difícil.' },
        { tarefa: 'Como a atendente começa o atendimento?', resposta: '"Boa tarde! Pois não?"', comentario: '**Pois não?** é uma fórmula de atendimento que quer dizer "Em que posso ajudar?". Pode confundir, porque parece uma negação.' },
        { tarefa: 'O que significa "de oito em oito horas"?', resposta: 'A cada oito horas.', comentario: 'Expressão muito comum em receitas e bulas.' },
        { tarefa: 'O que a atendente quer dizer com "tá?"', resposta: 'Ela confirma se a Rosa entendeu.', comentario: '**Tá?** (de *está bem?*) é muito comum no fim das frases, na fala rápida.' }
      ],
      chave: {
        rotuloTarefa: 'Situação',
        itens: [
          { tarefa: 'Recepção do posto / telefone com o banco', comentario: 'Em atendimentos, **desculpe**, **o senhor / a senhora** e **por favor** deixam o pedido educado.' },
          { tarefa: 'Amigo usa uma palavra desconhecida', comentario: '**Como assim?** é a forma informal de pedir uma explicação.' },
          { tarefa: 'Vizinha diz algo e você não ouviu', comentario: '**Oi?** com entonação de pergunta pede que a pessoa repita. É usado entre conhecidos e pode surpreender, porque *oi* também é um cumprimento.' }
        ]
      },
      simulacao: {
        intro: 'Como cada conversa com a IA é diferente, não há uma resposta única. Espera-se que o estudante consiga:',
        rotuloTarefa: 'Etapa', rotuloResposta: 'Exemplo de fala esperada',
        itens: [
          { tarefa: 'Dizer o que precisa', resposta: '"Alô, preciso de uma ambulância."', comentario: '**Alô** é o cumprimento de quem atende ou faz uma ligação.' },
          { tarefa: 'Dizer o que aconteceu', resposta: '"Uma pessoa caiu e machucou a perna."', comentario: '**Caiu** e **machucou** estão no passado. Nesta aula, basta reconhecer e usar como frase pronta.' },
          { tarefa: 'Dizer onde está', resposta: '"Eu estou na Rua das Flores, número 25, perto da padaria."', comentario: 'No Brasil, é muito comum dar um **ponto de referência** (*perto de…*) junto com o endereço.' },
          { tarefa: 'Pedir repetição', resposta: '"Pode repetir, por favor?" / "Pode falar mais devagar?"', comentario: 'Retome as estratégias da Escuta aí.' }
        ]
      }
    }
  },

  // ── 1. FLASHCARDS: ENTENDER E PEDIR AJUDA ──
  flashcards: {
    titulo: 'Entender e pedir ajuda',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['repetir', 'repetir', 'to repeat', 'repetir', 'répéter', 'يعيد', 'A professora repete a frase.'],
      ['devagar', 'devagar', 'slowly', 'despacio', 'lentement', 'ببطء', 'Eu falo devagar em português.'],
      ['entender', 'entender', 'to understand', 'entender', 'comprendre', 'يفهم', 'Eu não entendo esta palavra.'],
      ['explicar', 'explicar', 'to explain', 'explicar', 'expliquer', 'يشرح', 'O médico explica o remédio.'],
      ['ajuda', 'ajuda', 'help', 'ayuda', 'aide', 'مساعدة', 'Eu preciso de ajuda.'],
      ['socorro', 'socorro', 'help! (emergency)', '¡socorro!', 'au secours !', 'النجدة!', 'Ela grita: "Socorro!"'],
      ['sirene', 'emergência', 'emergency', 'emergencia', 'urgence', 'حالة طوارئ', 'Em caso de emergência, ligue 192.'],
      ['viatura', 'polícia', 'police', 'policía', 'police', 'الشرطة', 'A polícia chegou rápido.'],
      ['ambulancia', 'ambulância', 'ambulance', 'ambulancia', 'ambulance', 'سيارة الإسعاف', 'A ambulância leva a pessoa ao hospital.'],
      ['fogo', 'bombeiros', 'firefighters', 'bomberos', 'pompiers', 'رجال الإطفاء', 'Os bombeiros apagam o fogo.']
    ]
  },

  // ── 2. PALAVRAS-CHAVE: NÚMEROS DE EMERGÊNCIA ── (lista + associação: número → serviço)
  // Os números (190, 192, 193) ficam sem áudio: a voz leria "cento e noventa",
  // e na aula a proposta é dizer "um, nove, zero".
  palavras: [
    // português, inglês, espanhol, francês, árabe
    ['Polícia', 'Police', 'Policía', 'Police', 'الشرطة'],
    ['SAMU (ambulância)', 'SAMU (ambulance)', 'SAMU (ambulancia)', 'SAMU (ambulance)', 'SAMU (الإسعاف)'],
    ['Bombeiros', 'Firefighters', 'Bomberos', 'Pompiers', 'رجال الإطفاء']
  ],
  associacao: {
    instrucao: 'Arraste cada número até o serviço certo.',
    pares: [
      { palavra: '190', icone: 'viatura', significado: 'Polícia' },
      { palavra: '192', icone: 'ambulancia', significado: 'SAMU (ambulância)' },
      { palavra: '193', icone: 'fogo', significado: 'Bombeiros' }
    ]
  },

  // ── 3. ESCUTA AÍ: ROSA NA FARMÁCIA ── (voz sintética; texto só em português)
  // A atendente fala rápido no começo.
  escuta: {
    titulo: 'Rosa na farmácia',
    orientacao: 'Ouça primeiro sem ler. Tente descobrir: quais frases a Rosa usa quando não entende? Depois, toque em Mostrar texto e confira.',
    transcricao: [
      ['Atendente', 'Boa tarde! Pois não?'],
      ['Rosa', 'Boa tarde. Eu preciso deste remédio.'],
      ['Atendente', 'Esse aqui é só com receita, tá? E é de oito em oito horas, depois de comer.'],
      ['Rosa', 'Desculpe, não entendi. Pode repetir, por favor?'],
      ['Atendente', 'Claro. Este remédio precisa de receita.'],
      ['Rosa', 'Pode falar mais devagar, por favor? Eu estou aprendendo português.'],
      ['Atendente', 'Tudo bem. A senhora toma um comprimido de oito em oito horas.'],
      ['Rosa', 'O que significa "de oito em oito horas"?'],
      ['Atendente', 'Significa a cada oito horas. Por exemplo: às oito da manhã, às quatro da tarde e à meia-noite.'],
      ['Rosa', 'Ah, entendi! Pode escrever, por favor?'],
      ['Atendente', 'Claro, eu escrevo aqui na caixa.'],
      ['Rosa', 'Muito obrigada!']
    ]
  },

  // ── 4. DO LIVRO PARA A RUA: PEDIR PARA REPETIR ──
  // Em cada situação: livro = a fala formal; rua = a fala informal.
  // Opções e explicações sem tradução, de propósito (são o que está sendo avaliado).
  chave: {
    objetivo: 'escolher o jeito certo de pedir para repetir ou explicar, em cada situação.',
    frases: [
      { situacao: 'Você está na recepção do posto de saúde e não entendeu o que a atendente disse.',
        situacaoTrad: ["You are at the health center reception and didn't understand what the receptionist said.", 'Estás en la recepción del centro de salud y no entendiste lo que dijo la recepcionista.', "Vous êtes à l'accueil du centre de santé et vous n'avez pas compris ce que la réceptionniste a dit.", 'أنت في استقبال المركز الصحي ولم تفهم ما قالته موظفة الاستقبال.'],
        livro: 'Desculpe, a senhora pode repetir, por favor?', rua: 'Hã? Fala de novo!',
        opcoes: ['Desculpe, a senhora pode repetir, por favor?', 'Hã? Fala de novo!'], certa: 0, formal: 0,
        tema: 'formal e informal',
        porque: 'Num atendimento, pedir com "desculpe" e "por favor" é o mais educado.' },
      { situacao: 'Um amigo usa uma palavra que você não conhece.',
        situacaoTrad: ["A friend uses a word you don't know.", 'Un amigo usa una palabra que no conoces.', 'Un ami utilise un mot que vous ne connaissez pas.', 'يستخدم صديقك كلمة لا تعرفها.'],
        livro: 'Poderia explicar o significado desta palavra?', rua: 'Como assim? O que é isso?',
        opcoes: ['Como assim? O que é isso?', 'Poderia explicar o significado desta palavra?'], certa: 0, formal: 1,
        tema: 'formal e informal',
        porque: 'Entre amigos, "Como assim?" é o jeito natural de pedir uma explicação. A outra frase parece de uma aula.' },
      { situacao: 'Ao telefone, o atendente do banco fala muito rápido.',
        situacaoTrad: ['On the phone, the bank agent speaks very fast.', 'Por teléfono, el empleado del banco habla muy rápido.', "Au téléphone, l'employé de la banque parle très vite.", 'على الهاتف، يتحدث موظف البنك بسرعة كبيرة.'],
        livro: 'O senhor pode falar mais devagar, por favor?', rua: 'Fala devagar aí!',
        opcoes: ['O senhor pode falar mais devagar, por favor?', 'Fala devagar aí!'], certa: 0, formal: 0,
        tema: 'formal e informal',
        porque: 'Com atendentes, "o senhor / a senhora" e "por favor" mostram respeito.' },
      { situacao: 'Na rua, uma vizinha diz alguma coisa e você não ouviu.',
        situacaoTrad: ["On the street, a neighbor says something and you didn't hear it.", 'En la calle, una vecina dice algo y no lo oíste.', "Dans la rue, une voisine dit quelque chose et vous n'avez pas entendu.", 'في الشارع، تقول جارتك شيئًا ولم تسمعه.'],
        livro: 'Perdão, a senhora poderia repetir o que disse?', rua: 'Oi? Não ouvi.',
        opcoes: ['Oi? Não ouvi.', 'Perdão, a senhora poderia repetir o que disse?'], certa: 0, formal: 1,
        tema: 'formal e informal',
        porque: 'No Brasil, entre conhecidos, "Oi?" também serve para pedir que a pessoa repita.' }
    ]
  },

  // ── 5. DITADO INVERSO: FRASES PARA PEDIR AJUDA ──
  // As dicas aproveitam as do Ditado da Aula 1 antiga (conteudo/reserva-aula1-antiga.js).
  ditado: {
    objetivo: 'treinar frases para quando você não entende ou precisa de ajuda.',
    cenario: 'você está num atendimento e não entendeu, ou precisa de ajuda rápido.',
    frases: [
      { texto: 'Com licença, sou imigrante e ainda estou aprendendo português.', trad: ["Excuse me, I'm an immigrant and I'm still learning Portuguese.", 'Disculpe, soy inmigrante y todavía estoy aprendiendo portugués.', "Excusez-moi, je suis immigrant(e) et j'apprends encore le portugais.", 'عذرًا، أنا مهاجر وما زلت أتعلم البرتغالية.'] },
      { texto: 'Pode falar mais devagar, por favor?', trad: ['Can you speak more slowly, please?', '¿Puede hablar más despacio, por favor?', "Pouvez-vous parler plus lentement, s'il vous plaît ?", 'هل يمكنك أن تتكلم ببطء أكثر من فضلك؟'] },
      { texto: 'Por favor, espere um momento. Vou abrir o tradutor.', trad: ["Please wait a moment. I'm going to open the translator.", 'Por favor, espere un momento. Voy a abrir el traductor.', "Attendez un instant, s'il vous plaît. Je vais ouvrir le traducteur.", 'من فضلك، انتظر لحظة. سأفتح المترجم.'] },
      { texto: 'Socorro! Preciso de ajuda!', trad: ['Help! I need help!', '¡Socorro! ¡Necesito ayuda!', "Au secours ! J'ai besoin d'aide !", 'النجدة! أحتاج إلى مساعدة!'] }
    ],
    dicas: {
      'licença': '“licença”: o ç soa como S → li-SEN-sa.',
      'imigrante': '“imigrante”: no final, o e soa como i suave → i-mi-GRAN-tchi.',
      'aprendendo': '“aprendendo”: fale com calma → a-pren-DEN-do.',
      'português': '“português”: termina em “guês”, com u curtinho → por-tu-GUÊS.',
      'devagar': '“devagar”: acento no final → de-va-GAR.',
      'tradutor': '“tradutor”: acento no final → tra-du-TOR.',
      'momento': '“momento”: acento no meio → mo-MEN-to.',
      'espere': '“espere”: acento no meio → es-PE-ri.',
      'pode': '“pode”: faça o O bem arredondado → PO-di.',
      'socorro': '“socorro”: o “rr” soa forte, parecido com um H → so-CO-hu.',
      'ajuda': '“ajuda”: acento no meio → a-JU-da.'
    }
  },

  // ── 6. SIMULAÇÃO: LIGAÇÃO PARA O 192 ──
  simulacao: {
    titulo: 'Ligação para o 192',
    situacao: 'Uma pessoa caiu na rua e machucou a perna. Você liga para o 192.',
    situacaoTrad: ['A person fell in the street and hurt their leg. You call 192.', 'Una persona se cayó en la calle y se lastimó la pierna. Llamas al 192.', "Une personne est tombée dans la rue et s'est blessée à la jambe. Vous appelez le 192.", 'سقط شخص في الشارع وأصيبت ساقه. أنت تتصل بالرقم 192.'],
    aviso: 'Este é só um treino. Numa emergência real, ligue 192. Use um endereço inventado.',
    avisoTrad: ['This is only practice. In a real emergency, call 192. Use a made-up address.', 'Esto es solo una práctica. En una emergencia real, llama al 192. Usa una dirección inventada.', "Ce n'est qu'un exercice. En cas d'urgence réelle, appelez le 192. Utilisez une adresse inventée.", 'هذا مجرد تدريب. في حالة طوارئ حقيقية، اتصل بالرقم 192. استخدم عنوانًا مخترعًا.'],
    objetivo: 'Dizer o que aconteceu e onde você está.',
    expressoes: ['Alô, preciso de uma ambulância.', 'Uma pessoa caiu e machucou a perna.', 'Eu estou na rua…, número…', 'Perto de…', 'Pode repetir, por favor?', 'Pode falar mais devagar?'],
    papelIA: 'um atendente do SAMU, calmo, que fala devagar e faz uma pergunta de cada vez. É só um treino de conversa: você não dá orientação médica',
    papelAluno: 'uma pessoa que liga para pedir ajuda',
    quemCumprimenta: 'atendente do SAMU',
    campos: [
      { rotulo: 'Endereço inventado', exemplo: 'Exemplo: Rua das Flores, 25' },
      { rotulo: 'Ponto de referência', exemplo: 'Exemplo: perto da padaria' },
      { rotulo: 'Quem se machucou?', opcoes: ['uma vizinha', 'um colega', 'uma pessoa na rua'] }
    ]
  },

  // ── 7. GERADOR DE PORTFÓLIO: MEU CARTÃO DE EMERGÊNCIA ──
  // Cartão fixo: nenhum campo no site, nenhum dado guardado.
  // As linhas em branco são preenchidas à mão, depois de imprimir. O cartão sai no tamanho A6.
  portfolio: {
    titulo: 'Meu cartão de emergência',
    aviso: ['O cartão não guarda nenhum dado. Escreva seu nome e seus contatos à mão, depois de imprimir, ou anote no seu celular.',
      'The card does not save any data. Write your name and contacts by hand after printing, or note them on your phone.',
      'La tarjeta no guarda ningún dato. Escribe tu nombre y tus contactos a mano después de imprimir, o anótalos en tu celular.',
      "La carte n'enregistre aucune donnée. Écrivez votre nom et vos contacts à la main après l'impression, ou notez-les sur votre téléphone.",
      'البطاقة لا تحفظ أي بيانات. اكتب اسمك وجهات اتصالك بخط اليد بعد الطباعة، أو دوّنها في هاتفك.'],
    cartao: {
      // português, inglês, espanhol, francês, árabe
      titulo: ['Cartão de emergência', 'Emergency card', 'Tarjeta de emergencia', "Carte d'urgence", 'بطاقة الطوارئ'],
      numeros: '**190** Polícia · **192** SAMU (ambulância) · **193** Bombeiros',
      frases: [
        ['Eu não falo bem português.', "I don't speak Portuguese well.", 'No hablo bien portugués.', 'Je ne parle pas bien portugais.', 'لا أتكلم البرتغالية جيدًا.'],
        ['Preciso de ajuda.', 'I need help.', 'Necesito ayuda.', "J'ai besoin d'aide.", 'أحتاج إلى مساعدة.'],
        ['Pode falar mais devagar, por favor?', 'Can you speak more slowly, please?', '¿Puede hablar más despacio, por favor?', "Pouvez-vous parler plus lentement, s'il vous plaît ?", 'هل يمكنك أن تتكلم ببطء أكثر من فضلك؟'],
        ['Pode repetir, por favor?', 'Can you repeat, please?', '¿Puede repetir, por favor?', "Pouvez-vous répéter, s'il vous plaît ?", 'هل يمكنك أن تعيد من فضلك؟']
      ],
      linhas: [
        ['Meu nome:', 'My name:', 'Mi nombre:', 'Mon nom :', 'اسمي:'],
        ['Meu endereço é:', 'My address is:', 'Mi dirección es:', 'Mon adresse est :', 'عنواني هو:'],
        ['Contato de emergência:', 'Emergency contact:', 'Contacto de emergencia:', "Contact d'urgence :", 'جهة اتصال للطوارئ:'],
        ['Telefone:', 'Phone:', 'Teléfono:', 'Téléphone :', 'الهاتف:']
      ]
    }
  },

  // ── 8. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo pedir para a pessoa repetir ou falar mais devagar.', revisar: ['flashcards', 'escuta', 'chave'],
        trad: ['I can ask someone to repeat or to speak more slowly.', 'Puedo pedirle a alguien que repita o que hable más despacio.', "Je peux demander à quelqu'un de répéter ou de parler plus lentement.", 'أستطيع أن أطلب من شخص أن يعيد كلامه أو أن يتكلم ببطء أكثر.'] },
      { tarefa: 'Eu consigo pedir ajuda numa emergência.', revisar: ['ditado', 'sim'],
        trad: ['I can ask for help in an emergency.', 'Puedo pedir ayuda en una emergencia.', "Je peux demander de l'aide en cas d'urgence.", 'أستطيع أن أطلب المساعدة في حالة طوارئ.'] },
      { tarefa: 'Eu sei os números de emergência do Brasil.', revisar: ['palavras', 'portfolio'],
        trad: ['I know the emergency numbers in Brazil.', 'Conozco los números de emergencia de Brasil.', 'Je connais les numéros d\'urgence du Brésil.', 'أعرف أرقام الطوارئ في البرازيل.'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 1 · Documentação
// Meus documentos no Brasil: conhecendo os principais documentos
// Substitui a Aula 1 antiga ("m2", "Burocracias"), guardada em conteudo/reserva-documentacao-m2.js
// para a Aula 2 (agendamento e atendimento).
// Personagens fictícios: Samir (Síria) e Ana (brasileira, vizinha do Samir). Todos os dados são fictícios.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
//
// Fontes (consultadas em 02/12/2026):
// - CPF (banco de dados da Receita Federal; opção "Inscrever Estrangeiro no CPF"):
//   https://www.gov.br/pt-br/servicos/inscrever-no-cpf
// - CPF (número único, permanente, 11 dígitos; o cartão não é documento de identificação): Receita Federal,
//   https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/folheteria/inscricao-no-cpf-portugues-flyer/@@download/file/folder_CPF_pt.pdf
//   https://www.gov.br/receitafederal/pt-br/assuntos/educacao-fiscal/educacao_fiscal/folhetos-orientativos/cadastros-dig.pdf
// - CRNM (registro na Polícia Federal): https://www.gov.br/pt-br/servicos/registrar-se-como-estrangeiro-no-brasil
// - CRNM (antigo RNE, nome usado a partir de 2018): Ministério da Justiça,
//   https://www.gov.br/mj/pt-br/assuntos/seus-direitos/refugio/integracao-local/anexos/220224_folder_crnm_print.pdf
// - Carteira Digital do Migrante: https://www.gov.br/pt-br/apps/carteira-digital-do-migrante
// - Carteira de Trabalho Digital (gratuita; pré-emitida para quem tem CPF): MTE,
//   https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/proteja/arquivos/ctpsdigital-2.pdf
// - Carteira de Trabalho Digital (precisa do CPF e de conta gov.br): https://www.mg.gov.br/servico/obter-carteira-de-trabalho-digital
// - Conta gov.br (estrangeiros com CPF podem criar conta): https://www.mg.gov.br/servico/criar-ou-recuperar-conta-govbr-0
//   e https://www.mg.gov.br/planejamento/servico/criar-ou-recuperar-conta-govbr
// - Níveis da conta gov.br (bronze, prata e ouro): MGI,
//   https://www.gov.br/gestao/pt-br/assuntos/editoria-2013-defeso-eleitoral/aumente-os-niveis-de-sua-conta-gov-br-para-ter-mais-seguranca-e-acesso-a-todos-os-servicos
// - SUS e CPF (pacientes sem CPF continuam a ser atendidos): Agência Gov, 16/09/2025,
//   https://agenciagov.ebc.com.br/noticias/202509/ministerio-da-saude-comeca-a-emitir-cartao-sus-com-base-no-cpf
// Não confirmado em fonte oficial (ficou fora da aula): como uma pessoa migrante sobe a conta gov.br
// para os níveis prata e ouro; em quais outras situações do dia a dia (banco, aluguel etc.) o CPF é exigido.
// ════════════════════════════════════════════════════════════════════
adicionarAula('bur', {
  id: 'bur1',
  titulo: 'Meus documentos no Brasil: conhecendo os principais documentos',
  meta: 'Nesta aula, você vai conhecer os principais documentos do Brasil e aprender para que serve a conta gov.br.',
  metaTrad: ['In this lesson, you will get to know the main documents in Brazil and learn what the gov.br account is for.',
    'En esta clase, vas a conocer los principales documentos de Brasil y aprender para qué sirve la cuenta gov.br.',
    'Dans cette leçon, vous allez découvrir les principaux documents du Brésil et apprendre à quoi sert le compte gov.br.',
    'في هذا الدرس، ستتعرّف على أهم الوثائق في البرازيل وستتعلّم ما فائدة حساب gov.br.'],
  ordemLivre: true,

  // ── PLANO DE AULA ── (presencial e on-line síncrona; só no Modo Professor)
  plano: {
    objetivo: 'Identificar os principais documentos usados no Brasil, como CPF, CRNM e Carteira de Trabalho Digital, compreendendo para que servem e em quais situações são exigidos, e utilizar a conta gov.br para acessar serviços públicos digitais.',
    prerequisito: 'o estudante já conhece o alfabeto latino. O Acolhe não trabalha a alfabetização. (Vale para todo o Acolhe.)',
    materiais: {
      presencial: ['celular ou computador com internet (um por estudante ou um por dupla)', 'fones de ouvido', 'projetor ou tela compartilhada (opcional)', 'quadro', 'caderno'],
      online: ['plataforma de videochamada com compartilhamento de tela e salas separadas', 'um aparelho por estudante basta (o mesmo serve para a chamada e o Acolhe, alternando entre os aplicativos)', 'fones de ouvido', 'caderno'],
      ambos: 'antes da aula, abra os três links do **Mundo Real** e confira se as páginas e os nomes das opções continuam iguais. As páginas do gov.br mudam com o tempo.'
    },
    alertaOnline: 'no Mundo Real, os estudantes abrem o gov.br no navegador e saem da tela da chamada. Combine antes o sinal de "voltei" (no chat ou com emoji) e dê um tempo para todos voltarem.',
    tempo: '60 minutos',
    tempoAquecimento: 'cerca de 8 min',
    aquecimento: [
      { texto: 'Escreva no quadro a palavra **documento** e pergunte: "Quais documentos do Brasil vocês conhecem?". Anote os nomes que aparecerem (CPF, passaporte, carteira de trabalho…). Aceite respostas em qualquer língua. A pergunta é sobre **conhecer** os documentos, não sobre ter. Veja a Dica de acolhimento 1.',
        online: 'as respostas podem ir no chat.' }
    ],
    tempoDesenvolvimento: 'cerca de 40 min',
    desenvolvimento: [
      '**Leitura:** cada um lê e ouve o texto no próprio ritmo. Depois, pergunte: "Quais documentos o Samir precisa conhecer?". Confira as palavras do quadro: quais apareceram no texto?',
      '**Flashcards:** cada um passa pelos cartões no próprio ritmo.',
      { texto: '**Diálogos:** em duplas, um estudante lê as falas da Ana e o outro, as do Samir. Depois, trocam.',
        online: 'use as salas separadas para as duplas.' },
      '**Palavras-chave:** depois da associação, pergunte: "Quem faz a CRNM? E o CPF?".',
      '**Na ponta da língua:** cada um faz no próprio ritmo. Depois, comente a pergunta 5 (o cartão do CPF não é documento de identificação), que costuma surpreender.',
      { texto: '**Mundo Real:** demonstre a primeira tarefa na tela, **sem fazer login**. Depois, cada um faz as outras duas.',
        online: 'lembre o sinal de "voltei" antes de os estudantes saírem para o navegador.' }
    ],
    tempoFechamento: 'cerca de 12 min',
    fechamento: [
      'Corrija o **Mundo Real** com a turma: "O que vocês encontraram em cada página?". Reforce que estas são páginas oficiais e que é nelas que se buscam informações sobre documentos.',
      { texto: 'Cada estudante faz o **Ponto de chegada**.',
        presencial: 'circule e observe quem marcou notas baixas.',
        online: 'peça que cada um conte no chat qual frase do Ponto de chegada teve a nota mais baixa.' }
    ]
  },

  // ── MATERIAIS DO PROFESSOR ── (só no Modo Professor, na preparação)
  // Esta aula não tem item com IA, por isso não tem Guia de uso da IA.
  professor: {
    dicas: [
      { item: 'geral', titulo: '1. Não pergunte sobre a situação documental do estudante',
        texto: 'Documentos são um tema sensível. Não pergunte quais documentos a pessoa tem ou não tem, e não peça que mostre documentos ou números. A aula usa personagens justamente para falar do tema de forma neutra.' },
      { item: 'geral', titulo: '2. Cada pessoa está numa etapa diferente',
        texto: 'Na mesma turma, pode haver quem já tem todos os documentos e quem ainda não tem nenhum. A aula dá informações gerais. Para casos específicos, oriente a pessoa a buscar os canais oficiais (como as páginas do Mundo Real) e não dê orientação jurídica.' },
      { item: 'geral', titulo: '3. CPF e senha são dados pessoais',
        texto: 'Aproveite o Diálogo para reforçar que a senha da conta gov.br não deve ser contada para ninguém, e que o número do CPF não deve ser compartilhado sem necessidade.' },
      { item: 'leitura', titulo: '4. As siglas assustam no começo',
        texto: 'CPF e CRNM são siglas longas e novas. Nesta aula, basta que o estudante reconheça as siglas e saiba para que servem. Não é preciso decorar o nome completo.' },
      { item: 'mundo', titulo: '5. Não use a sua conta na tela compartilhada',
        texto: 'Ao demonstrar, não faça login no gov.br com a sua conta e não digite dados pessoais. O item foi pensado para ser feito sem login.' }
    ],
    respostas: {
      leitura: [
        { tarefa: 'Quais documentos o Samir precisa conhecer?', resposta: 'O CPF, a CRNM e a Carteira de Trabalho Digital. Ele também conhece a conta gov.br.', comentario: 'A conta gov.br não é um documento, mas é o acesso aos serviços digitais. Vale comentar a diferença.' },
        { tarefa: 'Como o texto organiza as explicações da Ana?', resposta: 'Primeiro… / Depois… / Por fim… / Então…', comentario: 'São **conectores de sequência**: mostram a ordem das informações. **Por isso** e **como** (no início da frase) mostram causa; **mas** mostra oposição; **além disso** acrescenta uma informação.' },
        { tarefa: 'Quem faz a CRNM?', resposta: 'A Polícia Federal.', comentario: '**Quem faz…?** é uma pergunta muito útil em atendimentos. O verbo **fazer** também aparece em "fazer o CPF" e "fazer a conta gov.br".' }
      ],
      dialogo: {
        rotuloTarefa: 'Fala',
        itens: [
          { tarefa: '"Que bom!"', comentario: 'Reação positiva, muito comum na conversa.' },
          { tarefa: '"Vamos baixar o aplicativo?" / "Vamos."', comentario: '**Vamos + verbo** faz um convite. **Vamos** sozinho aceita o convite.' },
          { tarefa: '"Pronto, digitei."', comentario: '**Pronto** indica que a ação terminou. **Baixar**, **digitar** e **tocar em** são verbos do mundo digital.' },
          { tarefa: '"Senha forte? Como assim?"', comentario: '**Como assim?** pede uma explicação (retome a Aula 3 da trilha Sobrevivência).' },
          { tarefa: '"Pode, sim!"', comentario: 'No Brasil, é comum responder repetindo o verbo da pergunta, em vez de dizer só "sim".' },
          { tarefa: '"Valeu, Ana!"', comentario: '**Valeu** é um agradecimento informal, usado entre amigos e vizinhos. Num atendimento, o mais adequado é **obrigado** ou **obrigada**.' }
        ]
      },
      palavras: {
        rotuloTarefa: 'Documento', rotuloResposta: 'Órgão',
        itens: [
          { tarefa: 'CPF', resposta: 'Receita Federal', comentario: '**Receita Federal** não tem relação com a receita do médico nem com a receita de bolo. Vale comentar, porque a palavra pode confundir.' },
          { tarefa: 'CRNM', resposta: 'Polícia Federal', comentario: 'É na Polícia Federal que o migrante faz o registro.' },
          { tarefa: 'Carteira de Trabalho Digital', resposta: 'Ministério do Trabalho e Emprego', comentario: '**Ministério** é um órgão do governo federal.' },
          { tarefa: 'conta gov.br', resposta: 'Governo Federal', comentario: '**gov.br** se lê "gov ponto br".' }
        ]
      },
      ponta: {
        rotuloTarefa: 'Pergunta', rotuloResposta: 'Resposta',
        itens: [
          { tarefa: '1', resposta: 'CPF e conta gov.br', comentario: '**Precisar de**: "Do que ele precisa?" / "Ele precisa **do** CPF". A preposição *de* se junta ao artigo (*de + o = do*; *de + a = da*).' },
          { tarefa: '2', resposta: 'Polícia Federal', comentario: 'Retome a pergunta **Quem faz…?** da Leitura.' },
          { tarefa: '3', resposta: 'o CPF e uma senha', comentario: '**Entrar na conta** é o mesmo que fazer login.' },
          { tarefa: '4', resposta: 'Verdadeiro', comentario: '**Só** = apenas: "um número só".' },
          { tarefa: '5', resposta: 'Falso', comentario: '**Documento de identificação** é o documento que mostra quem a pessoa é.' },
          { tarefa: '6', resposta: 'Falso', comentario: '**Pago** e **gratuito** são opostos. Também se diz **de graça**, mais informal.' },
          { tarefa: '7', resposta: 'Falso', comentario: '**Ser atendido**: receber atendimento num serviço, como o SUS.' }
        ]
      },
      mundo: {
        rotuloTarefa: 'Tarefa',
        itens: [
          { tarefa: '1. Encontre a opção Perguntas Frequentes.', resposta: 'A opção aparece na página do tema Carteira de Trabalho Digital.', comentario: '**Perguntas Frequentes** é uma seção comum em sites oficiais e de empresas.' },
          { tarefa: '2. Para que serve este aplicativo?', resposta: 'Para ter a CRNM (ou o DPRNM) no celular.', comentario: '**Para que serve…?** pergunta a função de algo. A resposta começa com **para + verbo** ("para ter…").' },
          { tarefa: '3. Encontre a opção Inscrever Estrangeiro no CPF.', resposta: 'A opção aparece em "Canais de prestação".', comentario: '**Inscrever** = fazer o cadastro. **Canais de prestação** é vocabulário institucional (as formas de pedir o serviço). Esse tipo de vocabulário volta na Aula 3.' }
        ],
        nota: '**As páginas do gov.br mudam.** Confira os links e os nomes das opções antes da aula.'
      }
    }
  },

  // ── 1. LEITURA: OS DOCUMENTOS DO SAMIR ── (com áudio, tradução e botão "Li e entendi")
  leitura: {
    titulo: 'Os documentos do Samir',
    orientacao: 'Leia o texto e descubra: quais documentos o Samir precisa conhecer?',
    orientacaoTrad: ['Read the text and find out: which documents does Samir need to know about?', 'Lee el texto y descubre: ¿qué documentos necesita conocer Samir?', 'Lisez le texte et découvrez : quels documents Samir doit-il connaître ?', 'اقرأ النص واكتشف: ما الوثائق التي يحتاج سمير إلى معرفتها؟'],
    blocos: [
      { texto: 'Samir é da Síria e agora mora em Belo Horizonte com a família. Como chegou há pouco tempo, ele ainda não conhece bem os documentos do Brasil. Por isso, a vizinha dele, Ana, resolve ajudar.',
        trad: ["Samir is from Syria and now lives in Belo Horizonte with his family. Since he arrived only a short time ago, he doesn't know Brazil's documents well yet. That's why his neighbor, Ana, decides to help.",
          'Samir es de Siria y ahora vive en Belo Horizonte con su familia. Como llegó hace poco, todavía no conoce bien los documentos de Brasil. Por eso, su vecina Ana decide ayudarlo.',
          "Samir est syrien et vit maintenant à Belo Horizonte avec sa famille. Comme il est arrivé il y a peu de temps, il ne connaît pas encore bien les documents du Brésil. C'est pourquoi sa voisine, Ana, décide de l'aider.",
          'سمير من سوريا ويعيش الآن في بيلو هوريزونتي مع عائلته. وبما أنه وصل منذ وقت قصير، فهو لا يعرف وثائق البرازيل جيدًا بعد. لذلك، قررت جارته آنا أن تساعده.'] },
      { texto: 'Primeiro, Ana explica o **CPF**. O CPF é um número da Receita Federal, e cada pessoa tem um número só, com 11 dígitos, que não muda. Brasileiros e estrangeiros podem ter CPF, mas ele não é um documento de identificação.',
        trad: ['First, Ana explains the CPF. The CPF is a number from the Federal Revenue Service, and each person has only one number, with 11 digits, which never changes. Brazilians and foreigners can have a CPF, but it is not an identity document.',
          'Primero, Ana le explica el CPF. El CPF es un número de la Receita Federal (la agencia tributaria), y cada persona tiene un solo número, de 11 dígitos, que no cambia. Brasileños y extranjeros pueden tener CPF, pero no es un documento de identificación.',
          "D'abord, Ana explique le CPF. Le CPF est un numéro de la Receita Federal (l'administration fiscale), et chaque personne a un seul numéro, de 11 chiffres, qui ne change pas. Les Brésiliens et les étrangers peuvent avoir un CPF, mais ce n'est pas une pièce d'identité.",
          'أولًا، تشرح آنا رقم CPF. رقم CPF هو رقم من مصلحة الضرائب الفيدرالية (Receita Federal)، ولكل شخص رقم واحد فقط، من 11 خانة، ولا يتغير. يمكن للبرازيليين والأجانب الحصول على رقم CPF، لكنه ليس وثيقة هوية.'] },
      { texto: 'Para se identificar, o migrante usa a **CRNM**, a Carteira de Registro Nacional Migratório. Quem faz esse documento é a Polícia Federal. Além disso, existe um aplicativo para ter a CRNM no celular: a Carteira Digital do Migrante.',
        trad: ["To identify themselves, migrants use the CRNM, the National Migration Registry Card. The Federal Police issues this document. Also, there is an app to keep the CRNM on your phone: the Carteira Digital do Migrante (Migrant's Digital Card).",
          'Para identificarse, el migrante usa la CRNM, la Carteira de Registro Nacional Migratório (tarjeta de registro nacional migratorio). La Policía Federal emite este documento. Además, existe una aplicación para tener la CRNM en el celular: la Carteira Digital do Migrante.',
          "Pour s'identifier, le migrant utilise la CRNM, la Carteira de Registro Nacional Migratório (carte de registre national migratoire). C'est la Police fédérale qui délivre ce document. De plus, il existe une application pour avoir la CRNM sur le téléphone : la Carteira Digital do Migrante.",
          'لإثبات هويته، يستخدم المهاجر بطاقة CRNM، وهي بطاقة السجل الوطني للهجرة. الشرطة الفيدرالية هي التي تصدر هذه الوثيقة. بالإضافة إلى ذلك، يوجد تطبيق لحفظ بطاقة CRNM في الهاتف: Carteira Digital do Migrante.'] },
      { texto: 'Depois, Ana fala da **Carteira de Trabalho Digital**. Ela fica num aplicativo gratuito e mostra os contratos de trabalho da pessoa. Mas, para usar esse aplicativo, é preciso ter o CPF e também uma conta gov.br.',
        trad: ["Then Ana talks about the Digital Work Card. It is in a free app and shows the person's employment contracts. But to use this app, you need a CPF and also a gov.br account.",
          'Después, Ana habla de la Carteira de Trabalho Digital (libreta de trabajo digital). Está en una aplicación gratuita y muestra los contratos de trabajo de la persona. Pero, para usar esta aplicación, hay que tener el CPF y también una cuenta gov.br.',
          'Ensuite, Ana parle de la Carteira de Trabalho Digital (carnet de travail numérique). Elle se trouve dans une application gratuite et montre les contrats de travail de la personne. Mais, pour utiliser cette application, il faut avoir le CPF et aussi un compte gov.br.',
          'بعد ذلك، تتحدث آنا عن بطاقة العمل الرقمية (Carteira de Trabalho Digital). هي موجودة في تطبيق مجاني وتُظهر عقود عمل الشخص. لكن لاستخدام هذا التطبيق، يجب أن يكون لديك رقم CPF وأيضًا حساب gov.br.'] },
      { texto: 'Por fim, Ana explica a **conta gov.br**, que dá acesso aos serviços digitais do governo. Para entrar, a pessoa usa o CPF e uma senha. A conta tem três níveis (bronze, prata e ouro), e cada nível dá acesso a serviços diferentes.',
        trad: ["Finally, Ana explains the gov.br account, which gives access to the government's digital services. To log in, you use your CPF and a password. The account has three levels (bronze, silver and gold), and each level gives access to different services.",
          'Por último, Ana explica la cuenta gov.br, que da acceso a los servicios digitales del gobierno. Para entrar, la persona usa el CPF y una contraseña. La cuenta tiene tres niveles (bronce, plata y oro), y cada nivel da acceso a servicios diferentes.',
          'Enfin, Ana explique le compte gov.br, qui donne accès aux services numériques du gouvernement. Pour se connecter, la personne utilise son CPF et un mot de passe. Le compte a trois niveaux (bronze, argent et or), et chaque niveau donne accès à des services différents.',
          'أخيرًا، تشرح آنا حساب gov.br، الذي يتيح الوصول إلى الخدمات الرقمية للحكومة. للدخول، يستخدم الشخص رقم CPF وكلمة مرور. للحساب ثلاثة مستويات (برونزي وفضي وذهبي)، وكل مستوى يتيح الوصول إلى خدمات مختلفة.'] },
      { texto: 'Então, Samir pensa: "Eu já tenho CPF. Agora, posso criar a minha conta gov.br!"',
        trad: ['So Samir thinks: "I already have a CPF. Now I can create my gov.br account!"',
          'Entonces, Samir piensa: "Ya tengo CPF. ¡Ahora puedo crear mi cuenta gov.br!"',
          "Alors, Samir pense : « J'ai déjà un CPF. Maintenant, je peux créer mon compte gov.br ! »",
          'إذن، يفكر سمير: "لديّ رقم CPF بالفعل. الآن يمكنني إنشاء حسابي في gov.br!"'] }
    ]
  },

  // ── 2. FLASHCARDS: MEUS DOCUMENTOS ── (frases de exemplo diferentes das da Leitura)
  flashcards: {
    titulo: 'Meus documentos',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['documento', 'documento', 'document', 'documento', 'document', 'وثيقة', 'Eu guardo meus documentos numa pasta.'],
      ['cpf', 'CPF', 'CPF (taxpayer number)', 'CPF (número de contribuyente)', 'CPF (numéro de contribuable)', 'رقم CPF (الرقم الضريبي)', 'Qual é o seu CPF?'],
      ['crnm', 'CRNM', 'CRNM (National Migration Registry Card)', 'CRNM (tarjeta de registro nacional migratorio)', 'CRNM (carte de registre national migratoire)', 'بطاقة CRNM (بطاقة السجل الوطني للهجرة)', 'A Rosa mostra a CRNM no atendimento.'],
      ['passaporte', 'passaporte', 'passport', 'pasaporte', 'passeport', 'جواز السفر', 'Meu passaporte está na bolsa.'],
      ['ctps', 'carteira de trabalho', 'work card', 'libreta de trabajo', 'carnet de travail', 'بطاقة العمل', 'O novo emprego aparece na carteira de trabalho.'],
      ['govbr', 'conta gov.br', 'gov.br account', 'cuenta gov.br', 'compte gov.br', 'حساب gov.br', 'Eu entro na conta gov.br pelo celular.'],
      ['senha', 'senha', 'password', 'contraseña', 'mot de passe', 'كلمة المرور', 'Não conte a sua senha para ninguém.'],
      ['aplicativo', 'aplicativo', 'app', 'aplicación', 'application', 'تطبيق', 'Eu baixo o aplicativo na loja do celular.'],
      ['calendario', 'validade', 'validity (expiry date)', 'validez (fecha de vencimiento)', "validité (date d'expiration)", 'الصلاحية (تاريخ الانتهاء)', 'Olhe a data de validade do documento.'],
      ['orgao', 'órgão público', 'public agency', 'organismo público', 'organisme public', 'جهة حكومية', 'A Receita Federal é um órgão público.']
    ]
  },

  // ── 3. DIÁLOGOS: A CONTA GOV.BR DO SAMIR ── (Você = Samir)
  dialogoSituacao: ['Samir já tem CPF. Agora, a Ana ajuda o Samir a criar a conta gov.br no celular.',
    'Samir already has a CPF. Now Ana helps Samir create a gov.br account on his phone.',
    'Samir ya tiene CPF. Ahora, Ana ayuda a Samir a crear la cuenta gov.br en el celular.',
    'Samir a déjà un CPF. Maintenant, Ana aide Samir à créer le compte gov.br sur son téléphone.',
    'لدى سمير رقم CPF بالفعل. الآن تساعد آنا سميرًا على إنشاء حساب gov.br على الهاتف.'],
  dialogo: [
    // quem fala, português, inglês, espanhol, francês, árabe
    ['Ana', 'Oi, Samir! Tudo bem? Você já tem CPF?', 'Hi, Samir! How are you? Do you already have a CPF?', '¡Hola, Samir! ¿Todo bien? ¿Ya tienes CPF?', 'Salut, Samir ! Ça va ? Tu as déjà un CPF ?', 'مرحبًا يا سمير! كيف حالك؟ هل لديك رقم CPF بالفعل؟'],
    ['Você', 'Oi, Ana! Já tenho. Agora quero fazer a conta gov.br.', 'Hi, Ana! I do. Now I want to create a gov.br account.', '¡Hola, Ana! Ya tengo. Ahora quiero hacer la cuenta gov.br.', "Salut, Ana ! Oui, j'en ai un. Maintenant, je veux créer le compte gov.br.", 'مرحبًا يا آنا! نعم، لديّ. الآن أريد أن أنشئ حساب gov.br.'],
    ['Ana', 'Que bom! Você precisa do CPF e do celular. Vamos baixar o aplicativo gov.br?', 'Great! You need your CPF and your phone. Shall we download the gov.br app?', '¡Qué bien! Necesitas el CPF y el celular. ¿Descargamos la aplicación gov.br?', "Super ! Tu as besoin du CPF et du téléphone. On télécharge l'application gov.br ?", 'رائع! تحتاج إلى رقم CPF والهاتف. هل ننزّل تطبيق gov.br؟'],
    ['Você', 'Vamos. Onde eu baixo o aplicativo?', "Let's do it. Where do I download the app?", 'Vamos. ¿Dónde descargo la aplicación?', "D'accord. Où est-ce que je télécharge l'application ?", 'هيا. من أين أنزّل التطبيق؟'],
    ['Ana', 'Na loja oficial do celular. Depois, toque em "Entrar com gov.br" e digite o seu CPF.', 'From the official app store on your phone. Then tap "Entrar com gov.br" (Sign in with gov.br) and type your CPF.', 'En la tienda oficial del celular. Después, toca "Entrar com gov.br" (Entrar con gov.br) y escribe tu CPF.', 'Dans la boutique officielle du téléphone. Ensuite, touche « Entrar com gov.br » (Se connecter avec gov.br) et tape ton CPF.', 'من المتجر الرسمي في الهاتف. بعد ذلك، اضغط على "Entrar com gov.br" (الدخول عبر gov.br) واكتب رقم CPF الخاص بك.'],
    ['Você', 'Pronto, digitei. E agora?', 'Done, I typed it. What now?', 'Listo, ya lo escribí. ¿Y ahora?', "Voilà, je l'ai tapé. Et maintenant ?", 'تم، كتبته. والآن؟'],
    ['Ana', 'Agora, siga os passos da tela e crie uma senha forte.', 'Now follow the steps on the screen and create a strong password.', 'Ahora, sigue los pasos de la pantalla y crea una contraseña segura.', "Maintenant, suis les étapes à l'écran et crée un mot de passe fort.", 'الآن، اتبع الخطوات على الشاشة وأنشئ كلمة مرور قوية.'],
    ['Você', 'Senha forte? Como assim?', 'A strong password? What do you mean?', '¿Contraseña segura? ¿Cómo así?', "Un mot de passe fort ? C'est-à-dire ?", 'كلمة مرور قوية؟ ماذا تقصدين؟'],
    ['Ana', 'Uma senha difícil de adivinhar. E não conte a senha para ninguém!', "A password that is hard to guess. And don't tell anyone your password!", 'Una contraseña difícil de adivinar. ¡Y no le digas la contraseña a nadie!', 'Un mot de passe difficile à deviner. Et ne dis ton mot de passe à personne !', 'كلمة مرور يصعب تخمينها. ولا تخبر أحدًا بكلمة المرور!'],
    ['Você', 'Entendi. Com a conta gov.br, eu também posso usar a Carteira de Trabalho Digital?', 'Got it. With the gov.br account, can I also use the Digital Work Card?', 'Entendí. Con la cuenta gov.br, ¿también puedo usar la Carteira de Trabalho Digital?', 'Compris. Avec le compte gov.br, je peux aussi utiliser la Carteira de Trabalho Digital ?', 'فهمت. بحساب gov.br، هل يمكنني أيضًا استخدام بطاقة العمل الرقمية؟'],
    ['Ana', 'Pode, sim! Com o CPF e a conta gov.br, você entra no aplicativo da Carteira de Trabalho.', 'Yes, you can! With your CPF and your gov.br account, you can log in to the Work Card app.', '¡Sí, puedes! Con el CPF y la cuenta gov.br, entras en la aplicación de la Carteira de Trabalho.', "Oui, tu peux ! Avec le CPF et le compte gov.br, tu entres dans l'application de la Carteira de Trabalho.", 'نعم، يمكنك! برقم CPF وحساب gov.br، تدخل إلى تطبيق بطاقة العمل.'],
    ['Você', 'Valeu, Ana!', 'Thanks, Ana!', '¡Gracias, Ana!', 'Merci, Ana !', 'شكرًا يا آنا!']
  ],

  // ── 4. PALAVRAS-CHAVE: DOCUMENTO E ÓRGÃO ── (lista + associação documento → órgão)
  palavras: [
    // português, inglês, espanhol, francês, árabe
    ['CPF', 'CPF', 'CPF', 'CPF', 'رقم CPF'],
    ['CRNM', 'CRNM', 'CRNM', 'CRNM', 'بطاقة CRNM'],
    ['Carteira de Trabalho Digital', 'Digital Work Card', 'Carteira de Trabalho Digital (libreta de trabajo digital)', 'Carteira de Trabalho Digital (carnet de travail numérique)', 'بطاقة العمل الرقمية'],
    ['conta gov.br', 'gov.br account', 'cuenta gov.br', 'compte gov.br', 'حساب gov.br'],
    ['Receita Federal', 'Federal Revenue Service', 'Receita Federal (agencia tributaria)', 'Receita Federal (administration fiscale)', 'مصلحة الضرائب الفيدرالية'],
    ['Polícia Federal', 'Federal Police', 'Policía Federal', 'Police fédérale', 'الشرطة الفيدرالية'],
    ['Ministério do Trabalho e Emprego', 'Ministry of Labour and Employment', 'Ministerio de Trabajo y Empleo', "Ministère du Travail et de l'Emploi", 'وزارة العمل والتوظيف'],
    ['Governo Federal', 'Federal Government', 'Gobierno Federal', 'Gouvernement fédéral', 'الحكومة الفيدرالية']
  ],
  associacao: {
    instrucao: 'Arraste cada documento até o órgão certo.',
    instrucaoTrad: ['Drag each document to the right agency.', 'Arrastra cada documento hasta el organismo correcto.', 'Faites glisser chaque document vers le bon organisme.', 'اسحب كل وثيقة إلى الجهة الصحيحة.'],
    pares: [
      { palavra: 'CPF', significado: 'Receita Federal', significadoTrad: ['Federal Revenue Service', 'Receita Federal (agencia tributaria)', 'Receita Federal (administration fiscale)', 'مصلحة الضرائب الفيدرالية'] },
      { palavra: 'CRNM', significado: 'Polícia Federal', significadoTrad: ['Federal Police', 'Policía Federal', 'Police fédérale', 'الشرطة الفيدرالية'] },
      { palavra: 'Carteira de Trabalho Digital', significado: 'Ministério do Trabalho e Emprego', significadoTrad: ['Ministry of Labour and Employment', 'Ministerio de Trabajo y Empleo', "Ministère du Travail et de l'Emploi", 'وزارة العمل والتوظيف'] },
      { palavra: 'conta gov.br', significado: 'Governo Federal', significadoTrad: ['Federal Government', 'Gobierno Federal', 'Gouvernement fédéral', 'الحكومة الفيدرالية'] }
    ]
  },

  // ── 5. NA PONTA DA LÍNGUA: QUAL DOCUMENTO EU USO? ── (opções sem tradução, de propósito)
  ponta: {
    titulo: 'Qual documento eu uso?',
    questoes: [
      { tema: 'documentos', pergunta: 'O Samir quer usar a Carteira de Trabalho Digital. Do que ele precisa?',
        trad: ['Samir wants to use the Digital Work Card. What does he need?', 'Samir quiere usar la Carteira de Trabalho Digital. ¿Qué necesita?', 'Samir veut utiliser la Carteira de Trabalho Digital. De quoi a-t-il besoin ?', 'يريد سمير استخدام بطاقة العمل الرقمية. ماذا يحتاج؟'],
        opcoes: ['CPF e conta gov.br', 'Só o passaporte', 'CRNM e uma foto'], certa: 0,
        explicacao: 'Para usar a Carteira de Trabalho Digital, a pessoa precisa do CPF e da conta gov.br.',
        explicacaoTrad: ['To use the Digital Work Card, you need a CPF and a gov.br account.', 'Para usar la Carteira de Trabalho Digital, la persona necesita el CPF y la cuenta gov.br.', 'Pour utiliser la Carteira de Trabalho Digital, il faut le CPF et le compte gov.br.', 'لاستخدام بطاقة العمل الرقمية، يحتاج الشخص إلى رقم CPF وحساب gov.br.'] },
      { tema: 'órgãos', pergunta: 'Qual órgão faz a CRNM?',
        trad: ['Which agency issues the CRNM?', '¿Qué organismo emite la CRNM?', 'Quel organisme délivre la CRNM ?', 'ما الجهة التي تصدر بطاقة CRNM؟'],
        opcoes: ['Polícia Federal', 'Receita Federal', 'Ministério do Trabalho e Emprego'], certa: 0,
        explicacao: 'A CRNM é feita pela Polícia Federal.',
        explicacaoTrad: ['The CRNM is issued by the Federal Police.', 'La CRNM la emite la Policía Federal.', 'La CRNM est délivrée par la Police fédérale.', 'تصدر الشرطة الفيدرالية بطاقة CRNM.'] },
      { tema: 'conta gov.br', pergunta: 'Para entrar na conta gov.br, você usa…',
        trad: ['To log in to your gov.br account, you use…', 'Para entrar en la cuenta gov.br, usas…', 'Pour vous connecter au compte gov.br, vous utilisez…', 'للدخول إلى حساب gov.br، تستخدم…'],
        opcoes: ['o CPF e uma senha', 'o passaporte e uma foto', 'a CRNM e o endereço'], certa: 0,
        explicacao: 'O login da conta gov.br é o número do CPF.',
        explicacaoTrad: ['Your gov.br login is your CPF number.', 'El usuario de la cuenta gov.br es el número de CPF.', "L'identifiant du compte gov.br est le numéro de CPF.", 'اسم المستخدم في حساب gov.br هو رقم CPF.'] },
      { tema: 'documentos', vf: true, pergunta: 'Cada pessoa tem um número de CPF só.',
        trad: ['Each person has only one CPF number.', 'Cada persona tiene un solo número de CPF.', 'Chaque personne a un seul numéro de CPF.', 'لكل شخص رقم CPF واحد فقط.'],
        explicacao: 'O número do CPF é único para cada pessoa e não muda.',
        explicacaoTrad: ['The CPF number is unique to each person and does not change.', 'El número de CPF es único para cada persona y no cambia.', 'Le numéro de CPF est unique pour chaque personne et ne change pas.', 'رقم CPF فريد لكل شخص ولا يتغير.'] },
      { tema: 'documentos', vf: false, pergunta: 'O cartão do CPF é um documento de identificação.',
        trad: ['The CPF card is an identity document.', 'La tarjeta del CPF es un documento de identificación.', "La carte du CPF est une pièce d'identité.", 'بطاقة CPF وثيقة هوية.'],
        explicacao: 'O CPF não é documento de identificação. O documento de identificação do migrante é a CRNM.',
        explicacaoTrad: ['The CPF is not an identity document. The migrant\'s identity document is the CRNM.', 'El CPF no es un documento de identificación. El documento de identificación del migrante es la CRNM.', "Le CPF n'est pas une pièce d'identité. La pièce d'identité du migrant est la CRNM.", 'رقم CPF ليس وثيقة هوية. وثيقة هوية المهاجر هي بطاقة CRNM.'] },
      { tema: 'documentos', vf: false, pergunta: 'A Carteira de Trabalho Digital é paga.',
        trad: ['You have to pay for the Digital Work Card.', 'La Carteira de Trabalho Digital es de pago.', 'La Carteira de Trabalho Digital est payante.', 'بطاقة العمل الرقمية مدفوعة.'],
        explicacao: 'A Carteira de Trabalho Digital é gratuita.',
        explicacaoTrad: ['The Digital Work Card is free.', 'La Carteira de Trabalho Digital es gratuita.', 'La Carteira de Trabalho Digital est gratuite.', 'بطاقة العمل الرقمية مجانية.'] },
      { tema: 'documentos', vf: false, pergunta: 'Quem não tem CPF não é atendido no SUS.',
        trad: ['People without a CPF are not treated in the SUS (public health system).', 'Quien no tiene CPF no es atendido en el SUS (sistema público de salud).', 'Les personnes sans CPF ne sont pas soignées par le SUS (système public de santé).', 'من ليس لديه رقم CPF لا يتلقى العلاج في SUS (نظام الصحة العام).'],
        explicacao: 'Pessoas sem CPF continuam a ser atendidas no SUS.',
        explicacaoTrad: ['People without a CPF are still treated in the SUS.', 'Las personas sin CPF siguen siendo atendidas en el SUS.', 'Les personnes sans CPF continuent d\'être soignées par le SUS.', 'الأشخاص الذين ليس لديهم رقم CPF يستمرون في تلقي العلاج في SUS.'] }
    ]
  },

  // ── 6. MUNDO REAL: EXPLORANDO O GOV.BR ── (os links abrem em outra aba; sem login, sem digitar dados)
  // Os nomes das páginas ficam em português, de propósito: o estudante precisa reconhecê-los na tela.
  mundo: {
    titulo: 'Explorando o gov.br',
    aviso: ['Você não precisa fazer login. Não digite seus dados. Só leia e encontre as informações.',
      "You don't need to log in. Don't type your personal data. Just read and find the information.",
      'No necesitas iniciar sesión. No escribas tus datos. Solo lee y encuentra la información.',
      "Vous n'avez pas besoin de vous connecter. Ne tapez pas vos données. Lisez seulement et trouvez les informations.",
      'لا تحتاج إلى تسجيل الدخول. لا تكتب بياناتك. اقرأ فقط وابحث عن المعلومات.'],
    orientacao: 'Conhecer páginas oficiais do gov.br sobre os documentos da aula.',
    orientacaoTrad: ['Get to know official gov.br pages about the documents in this lesson.', 'Conocer páginas oficiales del gov.br sobre los documentos de la clase.', 'Découvrir des pages officielles du gov.br sur les documents de la leçon.', 'التعرّف على صفحات رسمية في gov.br عن وثائق هذا الدرس.'],
    links: [
      { nome: 'gov.br › Carteira de Trabalho Digital', endereco: 'https://www.gov.br/pt-br/temas/carteira-de-trabalho-digital', tipo: 'site',
        roteiro: [['Encontre a opção **Perguntas Frequentes**.', 'Find the "Perguntas Frequentes" (FAQ) option.', 'Encuentra la opción "Perguntas Frequentes" (preguntas frecuentes).', 'Trouvez l\'option « Perguntas Frequentes » (questions fréquentes).', 'ابحث عن خيار "Perguntas Frequentes" (الأسئلة الشائعة).']] },
      { nome: 'gov.br › Carteira Digital do Migrante', endereco: 'https://www.gov.br/pt-br/apps/carteira-digital-do-migrante', tipo: 'site',
        roteiro: [['Leia: para que serve este aplicativo?', 'Read: what is this app for?', 'Lee: ¿para qué sirve esta aplicación?', 'Lisez : à quoi sert cette application ?', 'اقرأ: ما فائدة هذا التطبيق؟']] },
      { nome: 'gov.br › Inscrever no CPF', endereco: 'https://www.gov.br/pt-br/servicos/inscrever-no-cpf', tipo: 'site',
        roteiro: [['Encontre a opção **Inscrever Estrangeiro no CPF**.', 'Find the "Inscrever Estrangeiro no CPF" (register a foreigner in the CPF) option.', 'Encuentra la opción "Inscrever Estrangeiro no CPF" (inscribir a un extranjero en el CPF).', 'Trouvez l\'option « Inscrever Estrangeiro no CPF » (inscrire un étranger au CPF).', 'ابحث عن خيار "Inscrever Estrangeiro no CPF" (تسجيل أجنبي في CPF).']] }
    ]
  },

  // ── 7. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo dizer para que servem o CPF, a CRNM e a Carteira de Trabalho Digital.', revisar: ['leitura', 'flashcards', 'ponta'],
        trad: ['I can say what the CPF, the CRNM and the Digital Work Card are for.', 'Puedo decir para qué sirven el CPF, la CRNM y la Carteira de Trabalho Digital.', 'Je peux dire à quoi servent le CPF, la CRNM et la Carteira de Trabalho Digital.', 'أستطيع أن أقول ما فائدة رقم CPF وبطاقة CRNM وبطاقة العمل الرقمية.'] },
      { tarefa: 'Eu sei qual órgão cuida de cada documento.', revisar: ['palavras', 'leitura'],
        trad: ['I know which agency is in charge of each document.', 'Sé qué organismo se encarga de cada documento.', "Je sais quel organisme s'occupe de chaque document.", 'أعرف الجهة المسؤولة عن كل وثيقة.'] },
      { tarefa: 'Eu sei o que é a conta gov.br e para que ela serve.', revisar: ['dialogo', 'mundo'],
        trad: ['I know what the gov.br account is and what it is for.', 'Sé qué es la cuenta gov.br y para qué sirve.', "Je sais ce qu'est le compte gov.br et à quoi il sert.", 'أعرف ما هو حساب gov.br وما فائدته.'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 2 · Documentação
// Agendamento e atendimento: serviços públicos de documentação
// Entra no lugar da vaga "bur2". Aproveita vocabulário da antiga "m2" (senha, agendar, comprovante),
// que está guardada em conteudo/reserva-documentacao-m2.js (o site não carrega esse arquivo).
// Personagens fictícios: Rosa Martínez (Venezuela) e um atendente da Polícia Federal. Todos os dados são fictícios.
// Cuidado com o tema: a aula trata só da RETIRADA de um documento pronto. Não fala do pedido de
// residência nem da situação migratória da personagem.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
//
// Fontes (consultadas em 02/12/2026):
// - Etapas do agendamento (agendar, reagendar, consultar e cancelar pela agenda on-line da PF; etapas de
//   agendamento, comparecimento e retirada sem custo; comparecer no dia e no horário marcados; espera de até
//   30 minutos; CRNM em cerca de 30 dias úteis; mensagem "Seu documento foi confeccionado e está pronto para
//   ser retirado"; algumas unidades dispensam o agendamento): gov.br, "Obter Autorização de Residência",
//   https://www.gov.br/pt-br/servicos/obter-autorizacao-de-residencia-e-carteira-de-registro-migratorio
// - Entrega da CRNM na unidade da Polícia Federal: gov.br, "Substituir Carteira de Registro Nacional Migratório",
//   https://www.gov.br/pt-br/servicos/obter-carteira-de-registro-nacional-migratorio
// Não encontrado em fonte oficial (ficou fora da aula): a lista do que levar no dia da retirada da CRNM.
// Por isso, na Escuta aí, a Rosa não recebe essa resposta, e na Simulação fica claro que as respostas da IA são inventadas.
//
// Sem tradução, de propósito: a transcrição da Escuta aí; o Gramaticando; os pares do Palavras-chave
// (palavra e significado, os dois em português; só a instrução é traduzida); os nomes das etapas do gov.br
// no Mundo Real (ficam em português, com explicação entre parênteses).
// ════════════════════════════════════════════════════════════════════
adicionarAula('bur', {
  id: 'bur2',
  titulo: 'Agendamento e atendimento: serviços públicos de documentação',
  meta: 'Nesta aula, você vai aprender a entender as etapas de um agendamento e a tirar dúvidas num atendimento.',
  metaTrad: ['In this lesson, you will learn to understand the steps for booking an appointment and to ask questions to clear up your doubts at a service counter.',
    'En esta clase, vas a aprender a entender las etapas de una cita y a aclarar tus dudas en una atención.',
    "Dans cette leçon, vous allez apprendre à comprendre les étapes d'une prise de rendez-vous et à poser vos questions au guichet.",
    'في هذا الدرس، ستتعلّم أن تفهم خطوات حجز موعد وأن تستفسر عمّا لا تفهمه عند الشبّاك.'],
  ordemLivre: true,

  // ── PLANO DE AULA ── (presencial e on-line síncrona; só no Modo Professor)
  plano: {
    objetivo: 'Compreender informações de sites e sistemas de agendamento de órgãos públicos e interagir em atendimentos presenciais, fornecendo dados pessoais e esclarecendo dúvidas sobre os procedimentos.',
    prerequisito: 'o estudante já conhece o alfabeto latino. O Acolhe não trabalha a alfabetização. (Vale para todo o Acolhe.)',
    materiais: {
      presencial: ['celular ou computador com internet (um por estudante ou um por dupla)', 'fones de ouvido', 'projetor ou tela compartilhada (opcional)', 'quadro', 'caderno'],
      online: ['plataforma de videochamada com compartilhamento de tela e salas separadas', 'um aparelho por estudante basta (o mesmo serve para a chamada, o Acolhe e a IA, alternando entre os aplicativos)', 'fones de ouvido', 'caderno'],
      ambos: 'antes da aula, abra o link do **Mundo Real** e confira se os nomes das etapas e as respostas continuam iguais. As páginas do gov.br mudam com o tempo. Confira também se a IA indicada (ChatGPT) está funcionando e quais recursos de voz estão disponíveis.'
    },
    alertaOnline: 'no Mundo Real e na Simulação, os estudantes saem da tela da chamada. Combine antes o sinal de "voltei" (no chat ou com emoji) e dê um tempo para todos voltarem.',
    tempo: '60 minutos',
    tempoAquecimento: 'cerca de 8 min',
    aquecimento: [
      { texto: 'Pergunte à turma: "Como a gente marca um atendimento? Pelo telefone, pela internet ou indo ao lugar?". Anote no quadro as palavras que aparecerem, em português ou na língua materna, e mostre o equivalente em português. A pergunta é sobre como se marca um atendimento em geral. Não pergunte sobre os agendamentos ou processos de cada estudante (veja a Dica de acolhimento 1).',
        online: 'as respostas podem ir no chat.' }
    ],
    tempoDesenvolvimento: 'cerca de 44 min',
    desenvolvimento: [
      '**Flashcards:** cada um passa pelos cartões no próprio ritmo. Depois, pergunte: "Na Aula 1, o que era a senha? E aqui?". (Na Aula 1, a senha da conta gov.br; aqui, o número de atendimento.)',
      { texto: '**Mundo Real:** demonstre a primeira tarefa na tela, **sem fazer login**. Depois, cada um faz as outras duas.',
        online: 'lembre o sinal de "voltei".' },
      '**Palavras-chave:** cada um faz a associação no próprio ritmo. Depois, pergunte: "Qual palavra do Mundo Real vocês encontraram aqui?".',
      '**Escuta aí:** todos ouvem uma vez **sem o texto**. Pergunte: "Quais perguntas a Rosa faz?". Na segunda escuta, com o texto, peça que encontrem as frases com **preciso**.',
      '**Gramaticando:** cada um faz no próprio ritmo. Depois, retome as frases com **preciso** da Escuta aí e pergunte à turma em quais aparece o **de**.',
      { texto: '**Simulação:** nos dois formatos, reforce que **as respostas da IA são inventadas**.',
        presencial: 'antes da IA, uma dupla voluntária encena a conversa, um como atendente e outro como a pessoa que veio retirar o documento. Depois, cada um faz a Simulação com a IA.',
        online: 'faça a encenação com um estudante voluntário. Depois, cada um faz a Simulação com a IA. Lembre o sinal de "voltei".' }
    ],
    tempoFechamento: 'cerca de 8 min',
    fechamento: [
      'Pergunte: "Qual pergunta vocês fizeram na Simulação?". Anote no quadro duas ou três perguntas da turma.',
      { texto: 'Cada estudante faz o **Ponto de chegada**.',
        presencial: 'circule e observe quem marcou notas baixas.',
        online: 'peça que cada um conte no chat qual frase do Ponto de chegada teve a nota mais baixa.' }
    ]
  },

  // ── MATERIAIS DO PROFESSOR ── (só no Modo Professor, na preparação)
  professor: {
    dicas: [
      { item: 'geral', titulo: '1. Não pergunte sobre os processos dos estudantes',
        texto: 'Agendamentos na Polícia Federal fazem parte de processos que podem ser longos e difíceis. Trabalhe sempre com a personagem e não pergunte se o estudante já agendou, já retirou ou está esperando algum documento.' },
      { item: 'geral', titulo: '2. O professor não dá orientação jurídica',
        texto: 'Se surgirem dúvidas sobre casos reais (prazos, documentos, taxas), não oriente o caso. Indique o site oficial do serviço e serviços especializados, como a Defensoria Pública da União, a Polícia Federal ou organizações de apoio a pessoas migrantes e em situação de refúgio da sua região.' },
      { item: 'mundo', titulo: '3. A página mostra valores de taxas',
        texto: 'A página do serviço mostra os valores das taxas, e isso pode gerar perguntas ou preocupação. A atividade não trata das taxas. Se surgirem dúvidas sobre valores, oriente a conferir na própria página, que é a fonte atualizada.' },
      { item: 'simulacao', titulo: '4. As dúvidas reais não vão para a IA',
        texto: 'A IA pode inventar regras e documentos. Se um estudante quiser usar a Simulação para tirar uma dúvida real, explique que a resposta pode estar errada e indique o site oficial do órgão.' }
    ],
    ia: {
      gramatica: {
        orientacao: 'Os botões do item já montam os prompts. Mostre à turma onde ficam.',
        comandos: [
          { titulo: 'Praticar', texto: 'Me dê 5 situações de atendimento e peça para eu escrever uma pergunta com "preciso" ou "preciso de" para cada uma. Corrija com gentileza.' },
          { titulo: 'Resposta mais simples', texto: 'Explique de novo com frases bem curtas e palavras simples.' }
        ]
      },
      simulacao: {
        orientacao: 'Demonstre antes. Na primeira resposta, confira se a IA está fazendo o papel do atendente de forma educada e formal, e se espera as perguntas do estudante. Se ela responder tudo de uma vez ou fizer as perguntas no lugar do estudante, use o primeiro ou o segundo comando abaixo.',
        comandos: [
          { titulo: 'Ajustar o papel', texto: 'Você é um atendente educado de um balcão de informações. Fale de modo formal, com frases curtas. Responda só ao que eu perguntar.' },
          { titulo: 'Deixar o estudante perguntar', texto: 'Não me dê todas as informações de uma vez. Espere as minhas perguntas.' },
          { titulo: 'Conversa mais lenta', texto: 'Fale mais devagar e use frases curtas.' },
          { titulo: 'Entender a resposta', texto: 'Repita a resposta com outras palavras, por favor.' },
          { titulo: 'Receber retorno', texto: 'No final, me diga 2 coisas que eu falei bem e 1 coisa que posso melhorar.' }
        ],
        alertas: ['**A IA não conhece as regras reais de cada unidade e pode inventar documentos, prazos e taxas.** Reforce que a Simulação é só um treino de conversa. Informações reais devem ser conferidas no gov.br ou na Polícia Federal.',
          'Reforce que os dados do formulário são **inventados**.',
          'Para conversar por voz, a IA indicada é o ChatGPT. Confira antes os recursos e os limites da versão gratuita, que mudam com o tempo.']
      }
    },
    respostas: {
      flashcards: {
        rotuloTarefa: 'Palavra',
        itens: [
          { tarefa: 'senha', comentario: 'Tem dois sentidos: a **senha** de uma conta (Aula 1) e a **senha** de atendimento, o número que a pessoa pega para esperar a vez. O contexto mostra qual é.' },
          { tarefa: 'pronto', comentario: 'Concorda com o documento: **o documento está pronto**, **a carteira está pronta**. "Pronto!" sozinho também quer dizer que algo terminou (Aula 1).' }
        ]
      },
      mundo: {
        rotuloTarefa: 'Tarefa',
        itens: [
          { tarefa: '1. O agendamento custa quanto?', resposta: 'Não tem custo.', comentario: 'No site aparece **Sem custo** e **R$ 0,00**. **Custar** é usado para perguntar o preço.' },
          { tarefa: '2. O que a pessoa precisa fazer?', resposta: 'Ir à unidade da Polícia Federal no dia e no horário marcados.', comentario: '**Comparecer** é uma palavra formal, comum em sites e documentos. Na conversa, usamos **ir**.' },
          { tarefa: '3. Quanto tempo leva, mais ou menos?', resposta: 'Cerca de 30 dias úteis.', comentario: '**Dias úteis** são os dias de trabalho, de segunda a sexta, sem os feriados. É diferente de **dias corridos**, que contam todos os dias.' }
        ],
        nota: '**As páginas do gov.br mudam.** Confira o link, os nomes das etapas e as respostas antes da aula.'
      },
      palavras: {
        rotuloTarefa: 'Palavra', rotuloResposta: 'Significado',
        itens: [
          { tarefa: 'agendar', resposta: 'marcar o dia e o horário', comentario: 'Na conversa, também se diz **marcar**: "Marquei um horário".' },
          { tarefa: 'reagendar', resposta: 'marcar outro dia ou horário', comentario: 'O **re-** no começo indica repetição: agendar de novo. Também se diz **remarcar**.' },
          { tarefa: 'cancelar', resposta: 'desmarcar', comentario: '**Desmarcar** é mais comum na conversa.' },
          { tarefa: 'consultar', resposta: 'ver como está o seu pedido', comentario: 'Não confundir com **consulta** médica. Aqui, é verificar a situação de um pedido.' },
          { tarefa: 'comparecer', resposta: 'ir ao local do atendimento', comentario: 'Palavra formal, típica de sites e documentos.' },
          { tarefa: 'comprovante', resposta: 'papel ou arquivo que mostra que você fez algo', comentario: 'Pode ser de agendamento, de pagamento, de endereço…' },
          { tarefa: 'protocolo', resposta: 'número do seu pedido', comentario: 'O protocolo identifica o pedido. O comprovante mostra que algo foi feito.' },
          { tarefa: 'retirar', resposta: 'buscar um documento pronto', comentario: 'Na conversa, também se diz **buscar** ou **pegar**: "Vou buscar a minha carteira".' }
        ]
      },
      escuta: [
        { tarefa: 'Quais perguntas a Rosa faz?', resposta: 'Preciso de agendamento para retirar? · O que significa "confeccionado"? · E agora, o que eu faço? · Quanto tempo eu preciso esperar? · E onde eu espero?', comentario: 'São perguntas para **tirar dúvidas** sobre o procedimento. **O que significa…?** retoma a Aula 3 da trilha Sobrevivência.' },
        { tarefa: 'A Rosa tem agendamento?', resposta: 'Sim. O comprovante está no celular.', comentario: '**Está aqui no celular**: hoje é comum mostrar o comprovante na tela, sem imprimir.' },
        { tarefa: 'O que significa "confeccionado"?', resposta: 'Feito.', comentario: '**Confeccionado** é uma palavra formal, usada em mensagens de sistemas oficiais. Na conversa, dizemos **feito** ou **pronto**.' },
        { tarefa: 'Como o atendente começa?', resposta: '"Bom dia! Pois não?"', comentario: '**Pois não?** = "Em que posso ajudar?" (Aula 3 da trilha Sobrevivência).' },
        { tarefa: 'O que a Rosa precisa fazer depois?', resposta: 'Pegar uma senha e esperar ser chamada no painel.', comentario: '**Chamada** concorda com a Rosa. Para um homem, seria **chamado**.' },
        { tarefa: 'Como a Rosa diz o que veio fazer?', resposta: '"Eu vim retirar a minha carteira."', comentario: '**Eu vim + verbo**: *vim* é o passado de *vir*. Basta reconhecer a forma, como na Aula 2 da trilha Sobrevivência.' }
      ],
      gramatica: [
        { tarefa: 'A Rosa quer saber se o agendamento é necessário. Qual frase ela diz?', resposta: '"Preciso de agendamento?"', comentario: '**Precisar de** + coisa; **precisar** + verbo, sem *de*. Na fala rápida, às vezes o *de* some, mas a forma com *de* é a mais segura em atendimentos e na escrita.' }
      ],
      simulacao: {
        intro: 'Como cada conversa com a IA é diferente, não há uma resposta única. Espera-se que o estudante consiga:',
        rotuloTarefa: 'Etapa', rotuloResposta: 'Exemplo de fala esperada',
        itens: [
          { tarefa: 'Dizer o que veio fazer', resposta: '"Bom dia. Eu vim retirar um documento."', comentario: 'Retome **Eu vim + verbo** da Escuta aí.' },
          { tarefa: 'Fazer a primeira pergunta', resposta: '"Preciso de agendamento?"', comentario: 'Retome o Gramaticando.' },
          { tarefa: 'Fazer outra pergunta', resposta: '"O que eu preciso levar?" / "Onde eu espero?" / "Quanto tempo demora?"', comentario: '**Demorar** é muito usado para perguntar o tempo de espera.' },
          { tarefa: 'Pedir esclarecimento', resposta: '"Pode repetir, por favor?" / "O que significa…?"', comentario: 'Retome as estratégias da Aula 3 da trilha Sobrevivência.' },
          { tarefa: 'Agradecer', resposta: '"Obrigado!" / "Obrigada!"', comentario: 'Num atendimento, **obrigado/obrigada** é mais adequado do que **valeu** (Aula 1).' }
        ]
      }
    }
  },

  // ── 1. FLASHCARDS: O AGENDAMENTO ── (frases de exemplo diferentes das falas da Escuta aí)
  // A "senha" aqui é a senha de atendimento (o papel com o número), por isso o ícone é outro (senhafila).
  flashcards: {
    titulo: 'O agendamento',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['agendar', 'agendar', 'to book (an appointment)', 'pedir cita', 'prendre rendez-vous', 'يحجز موعدًا', 'Eu vou agendar pelo site.'],
      ['agendamento', 'agendamento', 'appointment (booking)', 'cita', 'rendez-vous', 'حجز الموعد', 'O agendamento é pela internet.'],
      ['calendario', 'data', 'date', 'fecha', 'date', 'التاريخ', 'Qual é a data do atendimento?'],
      ['relogio', 'horário', 'time', 'horario (hora)', 'heure', 'الوقت', 'O meu horário é às dez da manhã.'],
      ['senhafila', 'senha', 'queue number (ticket)', 'turno (número de atención)', "ticket (numéro d'appel)", 'رقم الدور', 'Olhe o número da sua senha no painel.'],
      ['comprovante', 'comprovante', 'proof (receipt)', 'comprobante', 'justificatif (reçu)', 'إيصال', 'Guarde o comprovante no celular.'],
      ['protocolo', 'protocolo', 'request number', 'número de trámite', 'numéro de dossier', 'رقم الطلب', 'Anote o número do protocolo.'],
      ['atendente', 'atendente', 'clerk (attendant)', 'empleado(a) de atención', "agent d'accueil", 'موظف الاستقبال', 'O atendente chama a próxima pessoa.'],
      ['retirar', 'retirar', 'to pick up', 'retirar (recoger)', 'retirer', 'يستلم', 'Eu vou retirar o documento amanhã.'],
      ['pronto', 'pronto', 'ready', 'listo', 'prêt', 'جاهز', 'O documento ainda não está pronto.']
    ]
  },

  // ── 2. MUNDO REAL: AS ETAPAS NO GOV.BR ── (o link abre em outra aba; sem login, sem digitar dados)
  // Os nomes das etapas ficam em português, de propósito: o estudante precisa reconhecê-los na tela.
  mundo: {
    titulo: 'As etapas no gov.br',
    aviso: ['Você não precisa fazer login. Não digite seus dados. Só leia e encontre as informações.',
      "You don't need to log in. Don't type your personal data. Just read and find the information.",
      'No necesitas iniciar sesión. No escribas tus datos. Solo lee y encuentra la información.',
      "Vous n'avez pas besoin de vous connecter. Ne tapez pas vos données. Lisez seulement et trouvez les informations.",
      'لا تحتاج إلى تسجيل الدخول. لا تكتب بياناتك. اقرأ فقط وابحث عن المعلومات.'],
    orientacao: 'Encontrar informações sobre agendamento num site oficial.',
    orientacaoTrad: ['Find information about booking an appointment on an official website.', 'Encontrar información sobre citas en un sitio web oficial.', 'Trouver des informations sur la prise de rendez-vous sur un site officiel.', 'العثور على معلومات عن حجز المواعيد في موقع رسمي.'],
    links: [
      { nome: 'gov.br › Obter Autorização de Residência', endereco: 'https://www.gov.br/pt-br/servicos/obter-autorizacao-de-residencia-e-carteira-de-registro-migratorio', tipo: 'site',
        instrucao: ['Abra a página e procure as **Etapas para a realização deste serviço**.', 'Open the page and look for "Etapas para a realização deste serviço" (steps to use this service).', 'Abre la página y busca "Etapas para a realização deste serviço" (etapas para realizar este servicio).', 'Ouvrez la page et cherchez « Etapas para a realização deste serviço » (étapes pour réaliser ce service).', 'افتح الصفحة وابحث عن "Etapas para a realização deste serviço" (خطوات إنجاز هذه الخدمة).'],
        roteiro: [
          ['Encontre a etapa **Realizar agendamento**. O agendamento custa quanto?', 'Find the step "Realizar agendamento" (book an appointment). How much does the appointment cost?', 'Encuentra la etapa "Realizar agendamento" (hacer la cita). ¿Cuánto cuesta la cita?', 'Trouvez l\'étape « Realizar agendamento » (prendre rendez-vous). Combien coûte la prise de rendez-vous ?', 'ابحث عن خطوة "Realizar agendamento" (حجز موعد). كم تكلفة حجز الموعد؟'],
          ['Encontre a etapa **Comparecer na unidade da Polícia Federal**. O que a pessoa precisa fazer?', 'Find the step "Comparecer na unidade da Polícia Federal" (go to the Federal Police office). What does the person need to do?', 'Encuentra la etapa "Comparecer na unidade da Polícia Federal" (presentarse en la unidad de la Policía Federal). ¿Qué tiene que hacer la persona?', 'Trouvez l\'étape « Comparecer na unidade da Polícia Federal » (se présenter au bureau de la Police fédérale). Que doit faire la personne ?', 'ابحث عن خطوة "Comparecer na unidade da Polícia Federal" (الحضور إلى مكتب الشرطة الفيدرالية). ماذا يجب أن يفعل الشخص؟'],
          ['Encontre a etapa **Receber a Carteira de Registro Nacional Migratório**. Quanto tempo leva, mais ou menos?', 'Find the step "Receber a Carteira de Registro Nacional Migratório" (receive the National Migration Registry Card). About how long does it take?', 'Encuentra la etapa "Receber a Carteira de Registro Nacional Migratório" (recibir la tarjeta de registro nacional migratorio). ¿Cuánto tiempo tarda, más o menos?', 'Trouvez l\'étape « Receber a Carteira de Registro Nacional Migratório » (recevoir la carte de registre national migratoire). Combien de temps cela prend-il, à peu près ?', 'ابحث عن خطوة "Receber a Carteira de Registro Nacional Migratório" (استلام بطاقة السجل الوطني للهجرة). كم يستغرق ذلك تقريبًا؟']
        ] }
    ]
  },

  // ── 3. PALAVRAS-CHAVE: AS PALAVRAS DO AGENDAMENTO ── (lista + associação palavra → significado)
  // Sem tradução, de propósito: a associação é entre a palavra e o significado, os dois em português.
  palavras: [
    ['agendar'], ['reagendar'], ['cancelar'], ['consultar'], ['comparecer'], ['comprovante'], ['protocolo'], ['retirar']
  ],
  associacao: {
    instrucao: 'Arraste cada palavra até o significado certo.',
    instrucaoTrad: ['Drag each word to the right meaning.', 'Arrastra cada palabra hasta el significado correcto.', 'Faites glisser chaque mot vers la bonne définition.', 'اسحب كل كلمة إلى معناها الصحيح.'],
    pares: [
      { palavra: 'agendar', significado: 'marcar o dia e o horário' },
      { palavra: 'reagendar', significado: 'marcar outro dia ou horário' },
      { palavra: 'cancelar', significado: 'desmarcar' },
      { palavra: 'consultar', significado: 'ver como está o seu pedido' },
      { palavra: 'comparecer', significado: 'ir ao local do atendimento' },
      { palavra: 'comprovante', significado: 'papel ou arquivo que mostra que você fez algo' },
      { palavra: 'protocolo', significado: 'número do seu pedido' },
      { palavra: 'retirar', significado: 'buscar um documento pronto' }
    ]
  },

  // ── 4. ESCUTA AÍ: ROSA NO ATENDIMENTO ── (voz sintética; texto só em português)
  escuta: {
    titulo: 'Rosa no atendimento',
    orientacao: 'Ouça primeiro sem ler. Tente descobrir: quais perguntas a Rosa faz? Depois, toque em Mostrar texto e confira.',
    transcricao: [
      ['Atendente', 'Bom dia! Pois não?'],
      ['Rosa', 'Bom dia. Eu vim retirar a minha carteira, a CRNM.'],
      ['Atendente', 'A senhora tem agendamento?'],
      ['Rosa', 'Preciso de agendamento para retirar?'],
      ['Atendente', 'Algumas unidades não pedem, mas aqui precisa, sim.'],
      ['Rosa', 'Ah, então tudo bem. Eu agendei. O comprovante está aqui no celular.'],
      ['Atendente', 'Ótimo. A senhora já consultou no sistema se a carteira está pronta?'],
      ['Rosa', 'Já. A mensagem diz: "Seu documento foi confeccionado e está pronto para ser retirado". O que significa "confeccionado"?'],
      ['Atendente', 'Significa que o documento já foi feito.'],
      ['Rosa', 'Ah, entendi! E agora, o que eu faço?'],
      ['Atendente', 'Pegue uma senha ali e espere ser chamada no painel.'],
      ['Rosa', 'Quanto tempo eu preciso esperar?'],
      ['Atendente', 'Até trinta minutos, mais ou menos.'],
      ['Rosa', 'E onde eu espero?'],
      ['Atendente', 'Nas cadeiras perto do guichê três.'],
      ['Rosa', 'Muito obrigada!']
    ]
  },

  // ── 5. GRAMATICANDO: PRECISO OU PRECISO DE? ──
  gramatica: {
    descricao: 'Para falar do que você precisa',
    titulo: 'Preciso ou preciso de?',
    tema: 'preciso e preciso de',
    explicacao: 'Para falar de uma necessidade, usamos o verbo <b>precisar</b>. Antes de outro verbo, não usamos "de": <b>preciso agendar</b>. Antes de uma coisa, usamos "de": <b>preciso de um comprovante</b>. O "de" se junta com "o" e "a": de + o = <b>do</b>; de + a = <b>da</b>.',
    formas: 'preciso + verbo (preciso agendar) · preciso de + coisa (preciso de agendamento) · preciso do / da (preciso do comprovante, preciso da senha)',
    contexto: 'No atendimento',
    exemplos: [
      { texto: 'Preciso agendar?', destaque: 'Preciso agendar' },
      { texto: 'Preciso de agendamento para retirar?', destaque: 'Preciso de' },
      { texto: 'O que eu preciso levar?', destaque: 'preciso levar' },
      { texto: 'A senhora precisa do comprovante.', destaque: 'precisa do' }
    ],
    pergunta: 'A Rosa quer saber se o agendamento é necessário. Qual frase ela diz?',
    opcoes: [
      { texto: '"Preciso de agendamento?"', certa: true, retorno: 'Isso! "Agendamento" é uma coisa, então usamos "precisar de".' },
      { texto: '"Preciso agendamento?"', certa: false, retorno: 'Quase! Antes de uma coisa, usamos "precisar de": "Preciso de agendamento?".' }
    ],
    sucesso: '<b>Muito bem!</b> Agora você sabe perguntar o que precisa.',
    botaoExemplos: 'Preciso de mais exemplos na IA',
    botaoTeste: 'Testar uma frase minha na IA',
    promptExemplos: 'Atue como meu tutor de português. Me dê 4 exemplos simples com "preciso + verbo" e "preciso de + coisa", em situações de atendimento em órgãos públicos.',
    promptLingua: 'Sou imigrante no Brasil. Explique quando usar "preciso" e quando usar "preciso de" em português, comparando com o meu idioma nativo {idioma}.',
    promptTeste: 'Escrevi esta frase: "[DIGITE SUA FRASE AQUI]". Ela está correta e natural? Explique com gentileza.'
  },

  // ── 6. SIMULAÇÃO: TIRAR DÚVIDAS NO ATENDIMENTO ── (primeiro item com IA da trilha; aviso sempre visível)
  simulacao: {
    titulo: 'Tirar dúvidas no atendimento',
    situacao: 'Você está no balcão de informações de um órgão público. Você veio retirar um documento e tem dúvidas.',
    situacaoTrad: ['You are at the information desk of a public agency. You came to pick up a document and you have some questions.', 'Estás en el mostrador de información de un organismo público. Viniste a retirar un documento y tienes dudas.', "Vous êtes au guichet d'information d'un organisme public. Vous êtes venu(e) retirer un document et vous avez des questions.", 'أنت عند مكتب الاستعلامات في جهة حكومية. جئت لاستلام وثيقة ولديك بعض الأسئلة.'],
    aviso: 'Este é só um treino. As respostas da IA são inventadas. Para informações reais, consulte o site oficial do órgão. Use dados inventados.',
    avisoTrad: ["This is only practice. The AI's answers are made up. For real information, check the agency's official website. Use made-up information.", 'Esto es solo una práctica. Las respuestas de la IA son inventadas. Para información real, consulta el sitio web oficial del organismo. Usa datos inventados.', "Ce n'est qu'un exercice. Les réponses de l'IA sont inventées. Pour des informations réelles, consultez le site officiel de l'organisme. Utilisez des informations inventées.", 'هذا مجرد تدريب. إجابات الذكاء الاصطناعي مخترعة. للحصول على معلومات حقيقية، راجع الموقع الرسمي للجهة. استخدم بيانات مخترعة.'],
    objetivo: 'Fazer pelo menos duas perguntas sobre o atendimento e entender as respostas.',
    objetivoTrad: ['Ask at least two questions about the service and understand the answers.', 'Hacer al menos dos preguntas sobre la atención y entender las respuestas.', 'Poser au moins deux questions sur la démarche et comprendre les réponses.', 'اطرح سؤالين على الأقل عن الخدمة وافهم الإجابات.'],
    expressoes: ['Bom dia. Eu vim retirar…', 'Preciso de agendamento?', 'O que eu preciso levar?', 'Onde eu espero?', 'Quanto tempo demora?', 'Pode repetir, por favor?', 'Obrigado/Obrigada.'],
    papelIA: 'um atendente educado de um balcão de informações, que fala de modo formal e com frases curtas. Você responde às perguntas e, quando eu parar de perguntar, diz: "A senhora / o senhor tem mais alguma dúvida?". Você não dá orientação legal e não conhece as regras reais de cada unidade: é só um treino de conversa',
    papelAluno: 'uma pessoa que veio retirar um documento',
    quemCumprimenta: 'atendente',
    campos: [
      { rotulo: 'Nome fictício', exemplo: 'Exemplo: Rosa Martínez' },
      { rotulo: 'O que você veio fazer', opcoes: ['retirar um documento', 'pedir uma informação', 'remarcar um atendimento'] },
      { rotulo: 'Sua primeira dúvida', opcoes: ['Preciso de agendamento?', 'O que eu preciso levar?', 'Quanto tempo demora?'] }
    ]
  },

  // ── 7. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo entender as etapas de um agendamento num site oficial.', revisar: ['flashcards', 'mundo', 'palavras'],
        trad: ['I can understand the steps for booking an appointment on an official website.', 'Puedo entender las etapas de una cita en un sitio web oficial.', "Je peux comprendre les étapes d'une prise de rendez-vous sur un site officiel.", 'أستطيع أن أفهم خطوات حجز موعد في موقع رسمي.'] },
      { tarefa: 'Eu consigo tirar dúvidas num atendimento.', revisar: ['escuta', 'sim'],
        trad: ['I can ask questions to clear up my doubts at a service counter.', 'Puedo aclarar mis dudas en una atención.', 'Je peux poser mes questions au guichet.', 'أستطيع أن أستفسر عمّا لا أفهمه عند الشبّاك.'] },
      { tarefa: 'Eu consigo usar "preciso" e "preciso de".', revisar: ['gram'],
        trad: ['I can use "preciso" and "preciso de".', 'Puedo usar "preciso" y "preciso de".', 'Je peux utiliser « preciso » et « preciso de ».', 'أستطيع أن أستخدم «preciso» و«preciso de».'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 3 · Documentação (última aula da trilha)
// Formulários e requerimentos: preenchendo dados pessoais
// REGRA DESTA AULA: o estudante não escreve nem fala nenhum dado pessoal dele.
// Todos os itens usam os dados fictícios da Rosa. Nenhum item tem campo para os dados do estudante.
// Personagens fictícios: Rosa Martínez (Venezuela) e uma atendente. Todos os dados são fictícios.
// O CEP 12345-678 foi inventado de propósito, para não corresponder a um endereço real.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
//
// Fontes (consultadas em 02/12/2026):
// - A lista de documentos do Explica pra mim é um exemplo escrito para a aula, e não a lista de um órgão
//   específico. Por isso, não tem citação. Cada órgão define a sua lista, e a aula avisa isso ao estudante.
// - O asterisco para campos obrigatórios e a estrutura do requerimento ("venho requerer",
//   "Nestes termos, peço deferimento") são convenções comuns no Brasil, não regras de um órgão específico.
//
// Sem tradução, de propósito: a ficha da Rosa (os nomes dos campos são o vocabulário da aula);
// as opções e explicações do Do livro para a rua; a lista e o prompt do Explica pra mim;
// as opções do Na ponta da língua; o guia e as expressões do Caça-repetições.
// Material do professor: ainda não recebido.
// ════════════════════════════════════════════════════════════════════
adicionarAula('bur', {
  id: 'bur3',
  titulo: 'Formulários e requerimentos: preenchendo dados pessoais',
  meta: 'Nesta aula, você vai aprender as palavras dos formulários e a escrever um requerimento simples.',
  metaTrad: ['In this lesson, you will learn the words used on forms and how to write a simple formal request.',
    'En esta clase, vas a aprender las palabras de los formularios y a escribir una solicitud sencilla.',
    'Dans cette leçon, vous allez apprendre les mots des formulaires et à écrire une demande officielle simple.',
    'في هذا الدرس، ستتعلّم كلمات الاستمارات وكيف تكتب طلبًا رسميًا بسيطًا.'],
  ordemLivre: true,

  // ── 1. DO LIVRO PARA A RUA: A PALAVRA DO FORMULÁRIO E A PALAVRA DO DIA A DIA ──
  // Nesta aula: livro = a palavra do formulário; rua = a forma do dia a dia.
  // Opções e explicações sem tradução, de propósito (são o que está sendo avaliado). Só as situações são traduzidas.
  chave: {
    objetivo: 'reconhecer a palavra do formulário e a palavra do dia a dia.',
    frases: [
      { situacao: 'Você está preenchendo um formulário. Qual é o nome do campo para a rua onde você mora?',
        situacaoTrad: ['You are filling out a form. What is the name of the field for the street where you live?', 'Estás llenando un formulario. ¿Cómo se llama el campo para la calle donde vives?', "Vous remplissez un formulaire. Comment s'appelle le champ pour la rue où vous habitez ?", 'أنت تملأ استمارة. ما اسم الخانة الخاصة بالشارع الذي تسكن فيه؟'],
        livro: 'Logradouro', rua: 'A rua onde eu moro',
        opcoes: ['Logradouro', 'A rua onde eu moro'], certa: 0, formal: 0, tema: 'palavras de formulário',
        porque: 'Nos formulários, **logradouro** é o nome da rua, da avenida ou da praça. Na conversa, quase ninguém usa essa palavra.' },
      { situacao: 'Na conversa, você quer saber em que cidade a sua vizinha nasceu.',
        situacaoTrad: ['In a conversation, you want to know which city your neighbor was born in.', 'En una conversación, quieres saber en qué ciudad nació tu vecina.', 'Dans une conversation, vous voulez savoir dans quelle ville votre voisine est née.', 'في محادثة، تريد أن تعرف في أي مدينة وُلدت جارتك.'],
        livro: 'Qual é a sua naturalidade?', rua: 'Você nasceu em qual cidade?',
        opcoes: ['Qual é a sua naturalidade?', 'Você nasceu em qual cidade?'], certa: 1, formal: 0, tema: 'palavras de formulário',
        porque: '**Naturalidade** é palavra de formulário. Na conversa, perguntamos de forma direta.' },
      { situacao: 'Num formulário, você vê o campo para o nome do pai e da mãe. Como ele se chama?',
        situacaoTrad: ["On a form, you see the field for your father's and mother's names. What is it called?", 'En un formulario, ves el campo para el nombre del padre y de la madre. ¿Cómo se llama?', "Sur un formulaire, vous voyez le champ pour le nom du père et de la mère. Comment s'appelle-t-il ?", 'في استمارة، ترى الخانة الخاصة باسم الأب والأم. ما اسمها؟'],
        livro: 'Filiação', rua: 'Os nomes dos meus pais',
        opcoes: ['Filiação', 'Os nomes dos meus pais'], certa: 0, formal: 0, tema: 'palavras de formulário',
        porque: '**Filiação** é o nome do campo em muitos formulários. Alguns, como o do CPF, pedem só o **nome da mãe**.' },
      { situacao: 'Uma amiga vai mandar um presente pelo correio e quer saber o seu CEP.',
        situacaoTrad: ['A friend is going to send you a gift by mail and wants to know your postal code (CEP).', 'Una amiga te va a mandar un regalo por correo y quiere saber tu código postal (CEP).', 'Une amie va vous envoyer un cadeau par la poste et veut connaître votre code postal (CEP).', 'صديقتك سترسل لك هدية بالبريد وتريد أن تعرف رمزك البريدي (CEP).'],
        livro: 'Informe o CEP do seu endereço.', rua: 'Qual é o CEP daí?',
        opcoes: ['Informe o CEP do seu endereço.', 'Qual é o CEP daí?'], certa: 1, formal: 0, tema: 'palavras de formulário',
        porque: 'Nos formulários, o campo é só **CEP** e a instrução é "Informe o CEP". Entre amigos, a pergunta é direta. **Daí** = do lugar onde você está.' },
      { situacao: 'Num requerimento, como se chama a pessoa que faz o pedido?',
        situacaoTrad: ['In a formal request, what do you call the person who makes the request?', 'En una solicitud, ¿cómo se llama la persona que hace el pedido?', "Dans une demande officielle, comment s'appelle la personne qui fait la demande ?", 'في الطلب الرسمي، ماذا نسمّي الشخص الذي يقدّم الطلب؟'],
        livro: 'Requerente', rua: 'A pessoa que está pedindo',
        opcoes: ['Requerente', 'A pessoa que está pedindo'], certa: 0, formal: 0, tema: 'palavras de formulário',
        porque: '**Requerente** é a palavra dos documentos oficiais. Vem do verbo **requerer** (pedir oficialmente).' },
      { situacao: 'Uma colega de trabalho quer saber se você é casada.',
        situacaoTrad: ['A coworker wants to know if you are married.', 'Una compañera de trabajo quiere saber si estás casada.', 'Une collègue veut savoir si vous êtes mariée.', 'زميلة في العمل تريد أن تعرف إن كنتِ متزوجة.'],
        livro: 'Qual é o seu estado civil?', rua: 'Você é casada?',
        opcoes: ['Qual é o seu estado civil?', 'Você é casada?'], certa: 1, formal: 0, tema: 'palavras de formulário',
        porque: '**Estado civil** (solteira, casada, divorciada, viúva) é palavra de formulário. Na conversa, a pergunta é direta.' }
    ]
  },

  // ── 2. DIÁLOGOS: A FICHA DA RECEPÇÃO ── (Você = Rosa)
  dialogoSituacao: ['A Rosa está na recepção de um serviço público e precisa preencher uma ficha de papel. Ela tem dúvidas sobre alguns campos.',
    'Rosa is at the reception desk of a public service and needs to fill out a paper form. She has questions about some of the fields.',
    'Rosa está en la recepción de un servicio público y necesita llenar una ficha en papel. Tiene dudas sobre algunos campos.',
    "Rosa est à l'accueil d'un service public et doit remplir une fiche papier. Elle a des questions sur certains champs.",
    'روزا في مكتب الاستقبال في خدمة عامة وتحتاج إلى ملء استمارة ورقية. لديها أسئلة عن بعض الخانات.'],
  dialogo: [
    // quem fala, português, inglês, espanhol, francês, árabe
    ['Atendente', 'Bom dia! A senhora pode preencher esta ficha, por favor?', 'Good morning! Could you fill out this form, please?', '¡Buenos días! ¿Puede llenar esta ficha, por favor?', "Bonjour ! Pouvez-vous remplir cette fiche, s'il vous plaît ?", 'صباح الخير! هل يمكنكِ ملء هذه الاستمارة من فضلك؟'],
    ['Você', 'Claro. Mas posso fazer uma pergunta? O que é "naturalidade"?', 'Of course. But may I ask a question? What is "naturalidade"?', 'Claro. Pero, ¿puedo hacer una pregunta? ¿Qué es "naturalidade"?', "Bien sûr. Mais je peux poser une question ? Qu'est-ce que « naturalidade » ?", 'بالطبع. لكن هل يمكنني أن أسأل سؤالًا؟ ما معنى "naturalidade"؟'],
    ['Atendente', 'É a cidade onde a senhora nasceu.', "It's the city where you were born.", 'Es la ciudad donde usted nació.', "C'est la ville où vous êtes née.", 'إنها المدينة التي وُلدتِ فيها.'],
    ['Você', 'Ah, entendi. E "nacionalidade" é o país, não é?', 'Oh, I see. And "nacionalidade" is the country, right?', 'Ah, entiendo. Y "nacionalidade" es el país, ¿no?', "Ah, je comprends. Et « nacionalidade », c'est le pays, n'est-ce pas ?", 'آه، فهمت. و"nacionalidade" هي البلد، أليس كذلك؟'],
    ['Atendente', 'Isso mesmo.', "That's right.", 'Exactamente.', "C'est ça.", 'بالضبط.'],
    ['Você', 'Aqui está escrito "em letra de forma". O que significa?', 'It says here "em letra de forma". What does that mean?', 'Aquí dice "em letra de forma". ¿Qué significa?', "Ici, c'est écrit « em letra de forma ». Qu'est-ce que ça veut dire ?", 'مكتوب هنا "em letra de forma". ماذا يعني ذلك؟'],
    ['Atendente', 'Significa escrever com as letras separadas, sem letra cursiva. Pode ser com letras maiúsculas, assim: ROSA MARTÍNEZ.', 'It means writing with separate letters, not in cursive. You can use capital letters, like this: ROSA MARTÍNEZ.', 'Significa escribir con las letras separadas, sin letra cursiva. Puede ser en mayúsculas, así: ROSA MARTÍNEZ.', 'Ça veut dire écrire avec des lettres séparées, sans écriture cursive. Vous pouvez écrire en majuscules, comme ça : ROSA MARTÍNEZ.', 'يعني أن تكتبي بحروف منفصلة، وليس بخط متصل. يمكنكِ الكتابة بحروف كبيرة، هكذا: ROSA MARTÍNEZ.'],
    ['Você', 'Certo. E essa estrelinha do lado de alguns campos?', 'Okay. And this little star next to some fields?', 'Bien. ¿Y esa estrellita al lado de algunos campos?', "D'accord. Et cette petite étoile à côté de certains champs ?", 'حسنًا. وهذه النجمة الصغيرة بجانب بعض الخانات؟'],
    ['Atendente', 'É um asterisco. Ele mostra que o campo é obrigatório: a senhora não pode deixar em branco.', "It's an asterisk. It shows that the field is required: you can't leave it blank.", 'Es un asterisco. Muestra que el campo es obligatorio: no puede dejarlo en blanco.', "C'est un astérisque. Il indique que le champ est obligatoire : vous ne pouvez pas le laisser vide.", 'إنها علامة النجمة. تعني أن الخانة إلزامية: لا يمكنكِ تركها فارغة.'],
    ['Você', 'E o campo "complemento"? Eu moro numa casa.', 'And the "complemento" field? I live in a house.', '¿Y el campo "complemento"? Yo vivo en una casa.', "Et le champ « complemento » ? J'habite dans une maison.", 'وخانة "complemento"؟ أنا أسكن في بيت.'],
    ['Atendente', 'Complemento é o número do apartamento ou do bloco. Se a senhora mora numa casa, pode deixar em branco.', '"Complemento" is the apartment or building block number. If you live in a house, you can leave it blank.', 'El complemento es el número del apartamento o del bloque. Si usted vive en una casa, puede dejarlo en blanco.', "Le complément, c'est le numéro de l'appartement ou du bâtiment. Si vous habitez dans une maison, vous pouvez le laisser vide.", '"Complemento" هو رقم الشقة أو المبنى. إذا كنتِ تسكنين في بيت، يمكنكِ تركها فارغة.'],
    ['Você', 'Pronto, está tudo preenchido. Aqui está.', 'Done, everything is filled out. Here you are.', 'Listo, ya está todo lleno. Aquí tiene.', 'Voilà, tout est rempli. Tenez.', 'تم، ملأت كل شيء. تفضّلي.'],
    ['Atendente', 'Obrigada, dona Rosa!', 'Thank you, Ms. Rosa!', '¡Gracias, señora Rosa!', 'Merci, madame Rosa !', 'شكرًا يا سيدة روزا!']
  ],

  // ── 3. EXPLICA PRA MIM: A LISTA DE DOCUMENTOS ── (texto-modelo escrito para a aula, sem dados pessoais)
  // A lista e o prompt ficam em português, de propósito: é esse texto que a IA vai explicar.
  // Na orientação, "Gerar pedido" virou "Copiar prompt", o nome do botão no site (decisão da autora, 02/12/2026).
  explica: {
    titulo: 'A lista de documentos',
    orientacao: 'Muitos formulários e requerimentos vêm com uma lista de documentos para entregar junto. Leia a lista abaixo. Depois, toque em **Copiar prompt**, copie o texto e cole na IA. A IA vai explicar cada documento com palavras simples.',
    orientacaoTrad: ['Many forms and formal requests come with a list of documents to hand in with them. Read the list below. Then tap "Copiar prompt", copy the text and paste it into the AI. The AI will explain each document in simple words.',
      'Muchos formularios y solicitudes vienen con una lista de documentos para entregar junto. Lee la lista de abajo. Después, toca "Copiar prompt", copia el texto y pégalo en la IA. La IA va a explicar cada documento con palabras sencillas.',
      "Beaucoup de formulaires et de demandes officielles sont accompagnés d'une liste de documents à fournir. Lisez la liste ci-dessous. Ensuite, touchez « Copiar prompt », copiez le texte et collez-le dans l'IA. L'IA va expliquer chaque document avec des mots simples.",
      'كثير من الاستمارات والطلبات الرسمية تأتي مع قائمة بالوثائق التي يجب تقديمها معها. اقرأ القائمة أدناه. بعد ذلك، اضغط على "Copiar prompt"، وانسخ النص والصقه في الذكاء الاصطناعي. سيشرح الذكاء الاصطناعي كل وثيقة بكلمات بسيطة.'],
    textoModelo: 'DOCUMENTOS NECESSÁRIOS\nEntregue o requerimento preenchido e assinado, junto com:\n- documento de identidade com foto (original e cópia);\n- CPF;\n- comprovante de endereço recente (por exemplo: conta de água, de luz ou de telefone);\n- declaração de residência, se o comprovante de endereço não estiver no seu nome;\n- certidão de nascimento ou certidão de casamento;\n- cópia simples dos documentos (não precisa ser autenticada).',
    observacao: ['Esta lista é um exemplo. Cada órgão tem a sua própria lista. Confira sempre no site ou no atendimento do órgão.',
      "This list is an example. Each agency has its own list. Always check the agency's website or service desk.",
      'Esta lista es un ejemplo. Cada organismo tiene su propia lista. Consulta siempre en el sitio web o en la atención del organismo.',
      "Cette liste est un exemple. Chaque organisme a sa propre liste. Vérifiez toujours sur le site ou au guichet de l'organisme.",
      'هذه القائمة مجرد مثال. لكل جهة قائمتها الخاصة. تحقّق دائمًا من موقع الجهة أو من مكتب خدمتها.'],
    lembrete: ['Não escreva seus dados pessoais na IA. Copie só o texto da lista.',
      "Don't write your personal data in the AI. Copy only the text of the list.",
      'No escribas tus datos personales en la IA. Copia solo el texto de la lista.',
      "N'écrivez pas vos données personnelles dans l'IA. Copiez seulement le texte de la liste.",
      'لا تكتب بياناتك الشخصية في الذكاء الاصطناعي. انسخ نص القائمة فقط.'],
    prompt: 'Sou imigrante e estou aprendendo português. Abaixo está uma lista de documentos que aparece em formulários e requerimentos no Brasil. Explique, com palavras simples e frases curtas, o que é cada documento e para que ele serve. Explique também o que significam as palavras "original", "cópia simples", "autenticada" e "recente". Não me peça meus dados pessoais. Não dê orientação jurídica sobre um caso real.\n\n{texto}',
    confirmarUso: true    // depois de copiar, aparece "Já usei a IA", que conclui a atividade (como na Aula 0)
  },

  // ── 4. NA PONTA DA LÍNGUA: EM QUAL CAMPO? ── (a ficha da Rosa aparece acima das perguntas)
  // Opções sem tradução, de propósito. Os nomes dos campos nas perguntas também ficam em português.
  ponta: {
    titulo: 'Em qual campo?',
    ficha: {
      titulo: 'Ficha da Rosa (dados fictícios)',
      linhas: [
        ['Nome', 'Rosa Martínez'],
        ['Nascimento', '15/03/1990'],
        ['Naturalidade', 'Caracas'],
        ['Nacionalidade', 'venezuelana'],
        ['Nome da mãe', 'Carmen Martínez'],
        ['Logradouro', 'Rua das Flores'],
        ['Número', '25'],
        ['Complemento', '*(em branco: a Rosa mora numa casa)*'],
        ['Bairro', 'Centro'],
        ['Município', 'Belo Horizonte'],
        ['UF', 'MG'],
        ['CEP', '12345-678 *(número inventado)*']
      ]
    },
    questoes: [
      { tema: 'campos do formulário', pergunta: 'A Rosa nasceu em Caracas. Em qual campo ela escreve "Caracas"?',
        trad: ['Rosa was born in Caracas. In which field does she write "Caracas"?', 'Rosa nació en Caracas. ¿En qué campo escribe "Caracas"?', 'Rosa est née à Caracas. Dans quel champ écrit-elle « Caracas » ?', 'وُلدت روزا في كاراكاس. في أي خانة تكتب "Caracas"؟'],
        opcoes: ['Naturalidade', 'Nacionalidade', 'Município'], certa: 0,
        explicacao: '**Naturalidade** é a cidade onde a pessoa nasceu. **Nacionalidade** é o país.',
        explicacaoTrad: ['"Naturalidade" is the city where the person was born. "Nacionalidade" is the country.', '"Naturalidade" es la ciudad donde nació la persona. "Nacionalidade" es el país.', '« Naturalidade » est la ville où la personne est née. « Nacionalidade » est le pays.', '"Naturalidade" هي المدينة التي وُلد فيها الشخص. "Nacionalidade" هي البلد.'] },
      { tema: 'campos do formulário', pergunta: 'O que a Rosa escreve no campo **UF**?',
        trad: ['What does Rosa write in the "UF" field?', '¿Qué escribe Rosa en el campo "UF"?', 'Qu\'écrit Rosa dans le champ « UF » ?', 'ماذا تكتب روزا في خانة "UF"؟'],
        opcoes: ['MG', 'Belo Horizonte', 'Brasil'], certa: 0,
        explicacao: '**UF** quer dizer Unidade Federativa, ou seja, o estado. No formulário, usamos a sigla: MG = Minas Gerais.',
        explicacaoTrad: ['"UF" means "Unidade Federativa", that is, the state. On forms, we use the abbreviation: MG = Minas Gerais.', '"UF" significa "Unidade Federativa", es decir, el estado. En el formulario, usamos la sigla: MG = Minas Gerais.', '« UF » veut dire « Unidade Federativa », c\'est-à-dire l\'État. Sur le formulaire, on utilise le sigle : MG = Minas Gerais.', '"UF" تعني "Unidade Federativa"، أي الولاية. في الاستمارة نستخدم الاختصار: MG = Minas Gerais.'] },
      { tema: 'campos do formulário', pergunta: 'No campo **Logradouro**, a Rosa escreve…',
        trad: ['In the "Logradouro" field, Rosa writes…', 'En el campo "Logradouro", Rosa escribe…', 'Dans le champ « Logradouro », Rosa écrit…', 'في خانة "Logradouro"، تكتب روزا…'],
        opcoes: ['Rua das Flores', '25', 'Centro'], certa: 0,
        explicacao: 'O número da casa (25) e o bairro (Centro) têm campos próprios.',
        explicacaoTrad: ['The house number (25) and the neighborhood (Centro) have their own fields.', 'El número de la casa (25) y el barrio (Centro) tienen sus propios campos.', 'Le numéro de la maison (25) et le quartier (Centro) ont leurs propres champs.', 'رقم البيت (25) والحي (Centro) لهما خانات خاصة.'] },
      { tema: 'campos do formulário', pergunta: 'O campo **Nascimento** pede…',
        trad: ['The "Nascimento" field asks for…', 'El campo "Nascimento" pide…', 'Le champ « Nascimento » demande…', 'خانة "Nascimento" تطلب…'],
        opcoes: ['a data em que a pessoa nasceu', 'a cidade onde a pessoa nasceu', 'o país onde a pessoa nasceu'], certa: 0,
        explicacao: 'Neste formulário, **Nascimento** é a data: 15/03/1990. No Brasil, a data se escreve dia/mês/ano.',
        explicacaoTrad: ['On this form, "Nascimento" is the date: 15/03/1990. In Brazil, dates are written day/month/year.', 'En este formulario, "Nascimento" es la fecha: 15/03/1990. En Brasil, la fecha se escribe día/mes/año.', 'Sur ce formulaire, « Nascimento » est la date : 15/03/1990. Au Brésil, la date s\'écrit jour/mois/année.', 'في هذه الاستمارة، "Nascimento" هو التاريخ: 15/03/1990. في البرازيل يُكتب التاريخ يوم/شهر/سنة.'] },
      { tema: 'campos do formulário', vf: false, pergunta: 'No campo **Município**, a Rosa escreve "Minas Gerais".',
        trad: ['In the "Município" field, Rosa writes "Minas Gerais".', 'En el campo "Município", Rosa escribe "Minas Gerais".', 'Dans le champ « Município », Rosa écrit « Minas Gerais ».', 'في خانة "Município"، تكتب روزا "Minas Gerais".'],
        explicacao: '**Município** é a cidade: Belo Horizonte. Minas Gerais é o estado (UF).',
        explicacaoTrad: ['"Município" is the city: Belo Horizonte. Minas Gerais is the state (UF).', '"Município" es la ciudad: Belo Horizonte. Minas Gerais es el estado (UF).', '« Município » est la ville : Belo Horizonte. Minas Gerais est l\'État (UF).', '"Município" هي المدينة: Belo Horizonte. أما Minas Gerais فهي الولاية (UF).'] },
      { tema: 'documentos', vf: true, pergunta: 'Na lista do Explica pra mim, uma conta de luz pode servir como comprovante de endereço.',
        trad: ['In the list from "Explica pra mim", an electricity bill can be used as proof of address.', 'En la lista de "Explica pra mim", una factura de luz puede servir como comprobante de domicilio.', 'Dans la liste de « Explica pra mim », une facture d\'électricité peut servir de justificatif de domicile.', 'في قائمة "Explica pra mim"، يمكن أن تُستخدم فاتورة الكهرباء كإثبات للعنوان.'],
        explicacao: 'Contas de água, de luz e de telefone mostram o endereço. Por isso, aparecem como exemplos de **comprovante de endereço**.',
        explicacaoTrad: ["Water, electricity and phone bills show the address. That's why they appear as examples of proof of address.", 'Las facturas de agua, luz y teléfono muestran la dirección. Por eso aparecen como ejemplos de comprobante de domicilio.', "Les factures d'eau, d'électricité et de téléphone montrent l'adresse. C'est pourquoi elles apparaissent comme exemples de justificatif de domicile.", 'فواتير الماء والكهرباء والهاتف تُظهر العنوان، لذلك تظهر كأمثلة على إثبات العنوان.'] },
      { tema: 'campos do formulário', vf: false, pergunta: 'Um campo com asterisco (*) pode ficar em branco.',
        trad: ['A field with an asterisk (*) can be left blank.', 'Un campo con asterisco (*) puede quedar en blanco.', 'Un champ avec un astérisque (*) peut rester vide.', 'يمكن ترك الخانة التي عليها علامة النجمة (*) فارغة.'],
        explicacao: 'O asterisco mostra que o campo é **obrigatório**.',
        explicacaoTrad: ['The asterisk shows that the field is required.', 'El asterisco muestra que el campo es obligatorio.', "L'astérisque indique que le champ est obligatoire.", 'علامة النجمة تعني أن الخانة إلزامية.'] }
    ]
  },

  // ── 5. DITADO INVERSO: DITAR OS DADOS DA ROSA ── (aviso sempre visível)
  // "aceitar": outras formas certas da mesma frase. O reconhecimento de fala costuma escrever
  // números com algarismos ("25", "12345-678") e pode escrever "zê" no lugar de "Z".
  ditado: {
    objetivo: 'treinar como ditar dados num atendimento.',
    objetivoTrad: ['Practice dictating information at a service counter.', 'Practicar cómo dictar datos en una atención.', "S'entraîner à dicter des informations au guichet.", 'التدرّب على إملاء البيانات عند الشبّاك.'],
    cenario: 'a atendente está preenchendo um formulário no computador e pede para a Rosa ditar os dados dela. Você fala no lugar da Rosa.',
    cenarioTrad: ['The clerk is filling out a form on the computer and asks Rosa to dictate her information. You speak for Rosa.', 'La empleada está llenando un formulario en la computadora y le pide a Rosa que dicte sus datos. Tú hablas en lugar de Rosa.', "L'employée remplit un formulaire sur l'ordinateur et demande à Rosa de dicter ses informations. Vous parlez à la place de Rosa.", 'الموظفة تملأ استمارة على الحاسوب وتطلب من روزا أن تملي بياناتها. أنت تتكلم بدلًا من روزا.'],
    aviso: ['Use os dados da Rosa. Não fale os seus dados.', "Use Rosa's information. Don't say your own information.", 'Usa los datos de Rosa. No digas tus datos.', "Utilisez les informations de Rosa. Ne dites pas vos propres informations.", 'استخدم بيانات روزا. لا تقل بياناتك.'],
    frases: [
      { texto: 'Meu nome é Rosa Martínez.', trad: ['My name is Rosa Martínez.', 'Me llamo Rosa Martínez.', "Je m'appelle Rosa Martínez.", 'اسمي روزا مارتينيز.'] },
      { texto: 'Martínez se escreve com Z no final.', trad: ['Martínez is spelled with a Z at the end.', 'Martínez se escribe con Z al final.', "Martínez s'écrit avec un Z à la fin.", 'يُكتب Martínez بحرف Z في آخره.'],
        aceitar: ['Martínez se escreve com zê no final.'] },
      { texto: 'Eu nasci em Caracas, na Venezuela.', trad: ['I was born in Caracas, in Venezuela.', 'Nací en Caracas, en Venezuela.', 'Je suis née à Caracas, au Venezuela.', 'وُلدت في كاراكاس، في فنزويلا.'] },
      { texto: 'Eu moro na Rua das Flores, número vinte e cinco.', trad: ['I live at Rua das Flores, number twenty-five.', 'Vivo en la Rua das Flores, número veinticinco.', "J'habite rue das Flores, numéro vingt-cinq.", 'أسكن في شارع داس فلوريس، رقم خمسة وعشرين.'],
        aceitar: ['Eu moro na Rua das Flores, número 25.'] },
      { texto: 'O CEP é um dois três quatro cinco, traço, seis sete oito.', trad: ['The postal code (CEP) is one two three four five, dash, six seven eight.', 'El código postal (CEP) es uno dos tres cuatro cinco, guion, seis siete ocho.', 'Le code postal (CEP) est un deux trois quatre cinq, tiret, six sept huit.', 'الرمز البريدي (CEP) هو واحد اثنان ثلاثة أربعة خمسة، شرطة، ستة سبعة ثمانية.'],
        aceitar: ['O CEP é 12345-678.', 'O CEP é 12345 traço 678.', 'O CEP é 1 2 3 4 5 traço 6 7 8.', 'O CEP é 1 2 3 4 5 6 7 8.'] }
    ],
    // Dicas que aparecem quando o sistema não reconhece a palavra.
    dicas: {
      'Z': '“Z”: o nome da letra é zê → ZÊ.',
      'CEP': '“CEP”: lê-se como uma palavra → SÉ-pi.',
      'traço': '“traço”: o “ç” soa como “s” → TRA-su.',
      'vinte': '“vinte”: no Brasil, o “te” final costuma soar como “tchi” → VIN-tchi.'
    }
  },

  // ── 6. CAÇA-REPETIÇÕES: O REQUERIMENTO DA ROSA ── (aviso sempre visível)
  // O guia das partes e as expressões úteis ficam em português, de propósito: são o modelo para a escrita.
  caca: {
    situacao: 'No cadastro de um órgão público, o nome da Rosa está escrito errado: **"Rosa Martines"**, em vez de **"Rosa Martínez"**. Para corrigir, a atendente pede que ela faça o pedido por escrito, num requerimento.',
    situacaoTrad: ['In a public agency\'s records, Rosa\'s name is spelled wrong: "Rosa Martines" instead of "Rosa Martínez". To correct it, the clerk asks her to make the request in writing, in a formal request (requerimento).',
      'En el registro de un organismo público, el nombre de Rosa está escrito mal: "Rosa Martines", en lugar de "Rosa Martínez". Para corregirlo, la empleada le pide que haga el pedido por escrito, en una solicitud (requerimento).',
      "Dans le registre d'un organisme public, le nom de Rosa est mal écrit : « Rosa Martines » au lieu de « Rosa Martínez ». Pour le corriger, l'employée lui demande de faire la demande par écrit, dans une demande officielle (requerimento).",
      'في سجل جهة حكومية، اسم روزا مكتوب بشكل خاطئ: "Rosa Martines" بدلًا من "Rosa Martínez". لتصحيحه، تطلب منها الموظفة أن تقدّم الطلب كتابيًا في طلب رسمي (requerimento).'],
    instrucao: 'Escreva o requerimento da Rosa. Depois, toque em **Caçar repetições** e troque ou tire as palavras repetidas.',
    instrucaoTrad: ['Write Rosa\'s formal request. Then tap "Caçar repetições" and replace or remove the repeated words.', 'Escribe la solicitud de Rosa. Después, toca "Caçar repetições" y cambia o quita las palabras repetidas.', 'Écrivez la demande officielle de Rosa. Ensuite, touchez « Caçar repetições » et remplacez ou supprimez les mots répétés.', 'اكتب طلب روزا الرسمي. بعد ذلك، اضغط على "Caçar repetições" واستبدل الكلمات المكررة أو احذفها.'],
    aviso: ['Escreva com os dados da Rosa. Não use seus dados pessoais.', "Write with Rosa's information. Don't use your personal data.", 'Escribe con los datos de Rosa. No uses tus datos personales.', "Écrivez avec les informations de Rosa. N'utilisez pas vos données personnelles.", 'اكتب باستخدام بيانات روزا. لا تستخدم بياناتك الشخصية.'],
    guiaTitulo: 'Partes do requerimento',
    guia: [
      'A quem você escreve: *Ao setor de atendimento,*',
      'Quem pede: *Eu, Rosa Martínez, venezuelana, residente na…*',
      'O pedido: *venho requerer…*',
      'O motivo: *No cadastro, está escrito… O nome correto é…*',
      'O fechamento: *Nestes termos, peço deferimento.*',
      'Local e data: *Belo Horizonte, … de … de …*',
      'Nome de quem pede: *Rosa Martínez*'
    ],
    expressoes: ['venho requerer', 'solicito', 'a correção do nome', 'conforme o documento', 'Nestes termos, peço deferimento.'],
    dicaDepois: 'Se a palavra **nome** ou **cadastro** aparecer muitas vezes, troque ou tire. Por exemplo: "No cadastro, está escrito \'Rosa Martines\'. **O correto** é \'Rosa Martínez\'." Em vez de repetir **eu**, comece pelo verbo: "**Venho** requerer…".',
    tutor: 'Atue como um tutor de escrita para estudantes de Português como Língua de Acolhimento (PLAc).'
  },

  // ── 7. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo entender os campos de um formulário.', revisar: ['chave', 'explica', 'ponta'],
        trad: ['I can understand the fields on a form.', 'Puedo entender los campos de un formulario.', "Je peux comprendre les champs d'un formulaire.", 'أستطيع أن أفهم خانات الاستمارة.'] },
      { tarefa: 'Eu consigo pedir explicações e ditar dados num atendimento.', revisar: ['dialogo', 'ditado'],
        trad: ['I can ask for explanations and dictate information at a service counter.', 'Puedo pedir explicaciones y dictar datos en una atención.', 'Je peux demander des explications et dicter des informations au guichet.', 'أستطيع أن أطلب توضيحات وأن أملي البيانات عند الشبّاك.'] },
      { tarefa: 'Eu consigo escrever um requerimento simples.', revisar: ['caca'],
        trad: ['I can write a simple formal request.', 'Puedo escribir una solicitud sencilla.', 'Je peux écrire une demande officielle simple.', 'أستطيع أن أكتب طلبًا رسميًا بسيطًا.'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 1 · Saúde
// O SUS e seus serviços: UBS, UPA e Cartão SUS
// Substitui a Aula 1 antiga ("m3", "Cadastro no Postinho de Saúde"), guardada em conteudo/reserva-saude-m3.js.
// Personagens fictícios: Samir (Síria) e uma recepcionista. Todos os dados são fictícios.
// Cuidado com o tema: saúde de forma prática e neutra. O estudante NÃO fala da própria saúde.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
//
// Fontes (consultadas em 02 e 03/12/2026):
// - Texto da Leitura (autêntico): PIETSCH, Agnez. UBS ou UPA: saiba quando procurar a unidade mais próxima
//   de você. Agência Gov, Brasília, DF, 28 out. 2025. Disponível em:
//   https://agenciagov.ebc.com.br/noticias/202510/ubs-ou-upa-saiba-quando-procurar-a-unidade-mais-proxima-de-voce
//   Acesso em: 3 dez. 2026. Citação no texto: (Pietsch, 2025). Também publicado em:
//   https://www.gov.br/saude/pt-br/assuntos/noticias/2025/outubro/ubs-ou-upa-saiba-quando-procurar-a-unidade-mais-proxima-de-voce
//   A reprodução é gratuita desde que citada a fonte.
//   Cortes: o primeiro parágrafo (Redes de Atenção à Saúde), os números de estabelecimentos, a lista longa de
//   serviços da UBS e uma frase técnica sobre a UPA. Nenhuma palavra foi alterada; só foram tirados espaços
//   sobrando antes da pontuação. COPIAR EXATAMENTE: não corrigir nada (por exemplo, "Quando ir a UBS?" sem crase).
// - Cartão SUS com o CPF: Agência Gov / Ministério da Saúde, 16/09/2025,
//   https://agenciagov.ebc.com.br/noticias/202509/ministerio-da-saude-comeca-a-emitir-cartao-sus-com-base-no-cpf
// - Cartão SUS para migrantes (documentos aceitos, como RNM, Protocolo de Refúgio e passaporte; comprovante de
//   endereço não obrigatório; atendimento mesmo sem documento): SES-MG, Nota Técnica sobre migrantes,
//   https://www.saude.mg.gov.br/wp-content/uploads/2025/01/Nota-Tecnica-Migrantes-merged.pdf
//   (Regra de Minas Gerais; não foi encontrada uma regra nacional igual. A Escuta aí se passa em Belo Horizonte.)
// - O horário do posto ("fecha às cinco da tarde") e o endereço da UPA são fictícios.
//
// Sem tradução, de propósito: os pares do Palavras-chave; a transcrição da Escuta aí; as opções do
// Do livro para a rua e do Na ponta da língua; o crédito da Leitura.
// Material do professor: ainda não recebido.
// ════════════════════════════════════════════════════════════════════
adicionarAula('sau', {
  id: 'sau1',
  titulo: 'O SUS e seus serviços: UBS, UPA e Cartão SUS',
  meta: 'Nesta aula, você vai conhecer a UBS e a UPA e aprender a fazer o Cartão SUS.',
  metaTrad: ['In this lesson, you will get to know the UBS and the UPA and learn how to get the SUS Card.',
    'En esta clase, vas a conocer la UBS y la UPA y aprender a sacar la Tarjeta SUS.',
    "Dans cette leçon, vous allez découvrir l'UBS et l'UPA et apprendre à faire la carte SUS.",
    'في هذا الدرس، ستتعرّف على الـUBS والـUPA وستتعلّم كيف تستخرج بطاقة SUS.'],
  ordemLivre: true,

  // ── 1. PALAVRAS-CHAVE: AS PALAVRAS DO SUS ── (lista + associação palavra → significado)
  // Vem antes da Leitura: o texto autêntico tem palavras institucionais que o estudante precisa conhecer antes.
  // Sem tradução, de propósito: a associação é entre a palavra e o significado, os dois em português.
  palavras: [
    ['UBS'], ['UPA'], ['consulta de rotina'], ['pré-natal'], ['doença crônica'], ['queixa leve'], ['urgência'], ['classificação de risco'], ['encaminhamento'], ['Cartão SUS']
  ],
  associacao: {
    instrucao: 'Arraste cada palavra até o significado certo.',
    instrucaoTrad: ['Drag each word to the right meaning.', 'Arrastra cada palabra hasta el significado correcto.', 'Faites glisser chaque mot vers la bonne définition.', 'اسحب كل كلمة إلى معناها الصحيح.'],
    pares: [
      { palavra: 'UBS', significado: 'posto de saúde para o cuidado do dia a dia' },
      { palavra: 'UPA', significado: 'lugar que atende urgências, 24 horas por dia' },
      { palavra: 'consulta de rotina', significado: 'consulta para ver se está tudo bem' },
      { palavra: 'pré-natal', significado: 'acompanhamento da gravidez' },
      { palavra: 'doença crônica', significado: 'doença que dura muito tempo, como diabetes' },
      { palavra: 'queixa leve', significado: 'um problema de saúde simples' },
      { palavra: 'urgência', significado: 'problema de saúde que precisa de atendimento rápido' },
      { palavra: 'classificação de risco', significado: 'quem está mais grave é atendido primeiro' },
      { palavra: 'encaminhamento', significado: 'quando a unidade manda o paciente para outro lugar' },
      { palavra: 'Cartão SUS', significado: 'o número da pessoa no SUS' }
    ]
  },

  // ── 2. FLASHCARDS: NO SUS ── (frases de exemplo diferentes das da Leitura e da Escuta aí)
  flashcards: {
    titulo: 'No SUS',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['ubs', 'UBS', 'UBS (basic health unit)', 'UBS (unidad básica de salud)', 'UBS (centre de santé de base)', 'UBS (وحدة الصحة الأساسية)', 'Eu vou à UBS amanhã de manhã.'],
      ['hospital', 'posto de saúde', 'health center', 'centro de salud', 'centre de santé', 'المركز الصحي', 'O posto de saúde fica perto da escola.'],
      ['upa', 'UPA', 'UPA (urgent care unit)', 'UPA (unidad de atención de urgencias)', "UPA (unité de soins d'urgence)", 'UPA (وحدة الرعاية العاجلة)', 'A UPA 24h fica aberta dia e noite.'],
      ['cartaosus', 'Cartão SUS', 'SUS card (public health card)', 'Tarjeta SUS (tarjeta de salud pública)', 'carte SUS (carte de santé publique)', 'بطاقة SUS (بطاقة الصحة العامة)', 'Guarde o número do seu Cartão SUS.'],
      ['medico', 'consulta', 'medical appointment', 'consulta', 'consultation', 'موعد طبي', 'A consulta é às nove horas.'],
      ['vacina', 'vacina', 'vaccine', 'vacuna', 'vaccin', 'لقاح', 'Meu filho tomou vacina hoje.'],
      ['sirene', 'urgência', 'urgent case', 'urgencia', 'urgence', 'حالة عاجلة', 'A UPA é para casos de urgência.'],
      ['atendente', 'recepção', 'reception', 'recepción', 'accueil', 'الاستقبال', 'Espere na recepção, por favor.'],
      ['agendar', 'marcar consulta', 'to book an appointment', 'pedir cita médica', 'prendre rendez-vous', 'حجز موعد طبي', 'Eu quero marcar uma consulta.'],
      ['risco', 'classificação de risco', 'risk classification (triage)', 'clasificación de riesgo', 'classification des risques (triage)', 'تصنيف الخطورة (الفرز)', 'A enfermeira faz a classificação de risco.']
    ]
  },

  // ── 3. LEITURA: UBS OU UPA? ── (texto AUTÊNTICO, copiado exatamente como o original; [...] = trecho cortado)
  leitura: {
    titulo: 'UBS ou UPA?',
    orientacao: 'Este é um trecho de uma notícia do Ministério da Saúde. Você não precisa entender todas as palavras. Leia e descubra: quando a pessoa vai à UBS? E quando vai à UPA?',
    orientacaoTrad: ["This is an excerpt from a Ministry of Health news article. You don't need to understand every word. Read it and find out: when does a person go to the UBS? And when to the UPA?",
      'Este es un fragmento de una noticia del Ministerio de Salud. No necesitas entender todas las palabras. Lee y descubre: ¿cuándo va la persona a la UBS? ¿Y cuándo va a la UPA?',
      "Voici un extrait d'un article du ministère de la Santé. Vous n'avez pas besoin de comprendre tous les mots. Lisez et découvrez : quand faut-il aller à l'UBS ? Et quand faut-il aller à l'UPA ?",
      'هذا مقتطف من خبر نشرته وزارة الصحة. لا تحتاج إلى فهم كل الكلمات. اقرأ واكتشف: متى يذهب الشخص إلى الـUBS؟ ومتى يذهب إلى الـUPA؟'],
    blocos: [
      { titulo: 'UBS ou UPA: saiba quando procurar a unidade mais próxima de você',
        trad: ['UBS or UPA: find out when to go to the unit nearest you', 'UBS o UPA: sepa cuándo buscar la unidad más cercana a usted', "UBS ou UPA : sachez quand vous rendre à l'unité la plus proche de chez vous", 'UBS أم UPA: اعرف متى تقصد الوحدة الأقرب إليك'] },
      { texto: '*Cada serviço é estruturado para garantir o cuidado adequado conforme o tipo de sintoma apresentado*',
        trad: ['Each service is organized to ensure the right care according to the type of symptom', 'Cada servicio está estructurado para garantizar la atención adecuada según el tipo de síntoma presentado', 'Chaque service est organisé pour garantir des soins adaptés selon le type de symptôme présenté', 'كل خدمة منظَّمة لضمان الرعاية المناسبة حسب نوع العَرَض'] },
      { texto: '[...] Para que a população tenha o atendimento adequado para cada tipo de sintomas, as Unidades Básicas de Saúde (UBS) e a Unidades de Pronto Atendimento (UPA 24h) estão disponíveis em todos os estados do país.',
        trad: ['[...] So that the population receives the right care for each type of symptom, Basic Health Units (UBS) and Emergency Care Units (UPA 24h) are available in every state of the country.',
          '[...] Para que la población tenga la atención adecuada para cada tipo de síntoma, las Unidades Básicas de Salud (UBS) y las Unidades de Pronta Atención (UPA 24h) están disponibles en todos los estados del país.',
          "[...] Pour que la population reçoive des soins adaptés à chaque type de symptôme, les Unités de santé de base (UBS) et les Unités de soins d'urgence (UPA 24h) sont présentes dans tous les États du pays.",
          '[...] لكي يحصل السكان على الرعاية المناسبة لكل نوع من الأعراض، تتوفر وحدات الصحة الأساسية (UBS) ووحدات الرعاية العاجلة (UPA 24h) في جميع ولايات البلاد.'] },
      { texto: 'As UBS são responsáveis por cuidar da saúde no dia a dia, com vacinas, pré-natal, consultas de rotina e de controle de doenças crônicas como diabetes e hipertensão. Já a UPA funciona 24h por dia, e atende casos mais graves como febre alta, dor intensa e fraturas leves.',
        trad: ['UBS units are responsible for everyday health care, with vaccines, prenatal care, routine appointments and follow-up of chronic diseases such as diabetes and hypertension. The UPA, on the other hand, is open 24 hours a day and treats more serious cases such as high fever, intense pain and minor fractures.',
          'Las UBS se encargan de cuidar la salud en el día a día, con vacunas, control prenatal, consultas de rutina y de control de enfermedades crónicas como la diabetes y la hipertensión. La UPA, en cambio, funciona las 24 horas del día y atiende casos más graves, como fiebre alta, dolor intenso y fracturas leves.',
          "Les UBS s'occupent de la santé au quotidien : vaccins, suivi prénatal, consultations de routine et suivi des maladies chroniques comme le diabète et l'hypertension. L'UPA, elle, fonctionne 24 h sur 24 et prend en charge les cas plus graves, comme une forte fièvre, une douleur intense et les fractures légères.",
          'تتولى الـUBS رعاية الصحة في الحياة اليومية، من لقاحات ومتابعة الحمل والاستشارات الروتينية ومتابعة الأمراض المزمنة مثل السكري وارتفاع ضغط الدم. أما الـUPA فتعمل 24 ساعة في اليوم وتستقبل الحالات الأخطر، مثل الحمى المرتفعة والألم الشديد والكسور البسيطة.'] },
      { corte: true },
      { texto: 'Saiba em quais situações procurar uma Unidade Básica de Saúde (UBS) e quando recorrer a uma Unidade de Pronto Atendimento (UPA).',
        trad: ['Find out in which situations to go to a Basic Health Unit (UBS) and when to turn to an Emergency Care Unit (UPA).', 'Sepa en qué situaciones buscar una Unidad Básica de Salud (UBS) y cuándo recurrir a una Unidad de Pronta Atención (UPA).', "Découvrez dans quelles situations vous rendre dans une Unité de santé de base (UBS) et quand faire appel à une Unité de soins d'urgence (UPA).", 'اعرف في أي حالات تقصد وحدة الصحة الأساسية (UBS) ومتى تلجأ إلى وحدة الرعاية العاجلة (UPA).'] },
      { titulo: 'Quando ir a UBS?',
        trad: ['When should you go to the UBS?', '¿Cuándo ir a la UBS?', "Quand aller à l'UBS ?", 'متى تذهب إلى الـUBS؟'] },
      { texto: 'A atenção primária é a porta de entrada do SUS, normalmente composta pelas unidades básicas de saúde. Por estarem próximas aos territórios facilitam o acesso da população a rede e ao acompanhamento contínuo.',
        trad: ['Primary care is the entry point to the SUS and is usually made up of the basic health units. Because they are close to where people live, they make it easier for the population to access the network and receive ongoing follow-up.',
          'La atención primaria es la puerta de entrada del SUS y normalmente está compuesta por las unidades básicas de salud. Como están cerca de los barrios, facilitan el acceso de la población a la red y el seguimiento continuo.',
          "Les soins primaires sont la porte d'entrée du SUS et sont généralement assurés par les unités de santé de base. Comme elles sont proches des lieux de vie, elles facilitent l'accès de la population au réseau et le suivi continu.",
          'الرعاية الأولية هي باب الدخول إلى SUS، وتتكوّن عادةً من وحدات الصحة الأساسية. ولأنها قريبة من أماكن السكن، فهي تسهّل وصول السكان إلى الشبكة والمتابعة المستمرة.'] },
      { texto: 'Nas UBS há as equipes de Saúde da Família (eSF), que atuam em diversas áreas. As unidades são responsáveis por realizar atendimentos médicos, de enfermagem e multiprofissionais, voltados para queixas leves e controle de doenças crônicas.',
        trad: ['At the UBS there are Family Health teams (eSF), which work in several areas. The units provide medical, nursing and multidisciplinary care for minor complaints and the management of chronic diseases. [...]',
          'En las UBS están los equipos de Salud de la Familia (eSF), que actúan en diversas áreas. Las unidades realizan atención médica, de enfermería y multiprofesional, dirigida a molestias leves y al control de enfermedades crónicas. [...]',
          'Dans les UBS, il y a les équipes de Santé de la Famille (eSF), qui interviennent dans plusieurs domaines. Les unités assurent des consultations médicales, des soins infirmiers et une prise en charge pluridisciplinaire pour les problèmes légers et le suivi des maladies chroniques. [...]',
          'في الـUBS توجد فرق صحة الأسرة (eSF) التي تعمل في مجالات مختلفة. وتقدّم الوحدات خدمات طبية وتمريضية ومتعددة التخصصات للشكاوى البسيطة ومتابعة الأمراض المزمنة. [...]'] },
      { corte: true },
      { titulo: 'E quando devo ir à UPA?',
        trad: ['And when should I go to the UPA?', '¿Y cuándo debo ir a la UPA?', "Et quand dois-je aller à l'UPA ?", 'ومتى يجب أن أذهب إلى الـUPA؟'] },
      { texto: 'As Unidades de Pronto Atendimento funcionam 24 horas por dia, e são voltadas para casos de urgência clínica, traumática ou psiquiátrica que requerem avaliação imediata, como febre alta (acima de 39 °C), falta de ar, dor intensa, fraturas leves, ferimentos com sangramento sem controle e crises convulsivas.',
        trad: ['Emergency Care Units are open 24 hours a day and are meant for clinical, trauma or psychiatric emergencies that need immediate assessment, such as high fever (above 39 °C), shortness of breath, intense pain, minor fractures, wounds with uncontrolled bleeding and seizures.',
          'Las Unidades de Pronta Atención funcionan las 24 horas del día y están dirigidas a casos de urgencia clínica, traumática o psiquiátrica que requieren evaluación inmediata, como fiebre alta (más de 39 °C), falta de aire, dolor intenso, fracturas leves, heridas con sangrado sin control y crisis convulsivas.',
          "Les Unités de soins d'urgence fonctionnent 24 h sur 24 et sont destinées aux urgences médicales, traumatiques ou psychiatriques qui demandent une évaluation immédiate, comme une forte fièvre (plus de 39 °C), un essoufflement, une douleur intense, des fractures légères, des blessures avec un saignement non contrôlé et des crises convulsives.",
          'تعمل وحدات الرعاية العاجلة 24 ساعة في اليوم، وهي مخصّصة لحالات الطوارئ الطبية أو الإصابات أو الحالات النفسية التي تتطلب تقييمًا فوريًا، مثل الحمى المرتفعة (أكثر من 39 درجة مئوية)، وضيق التنفس، والألم الشديد، والكسور البسيطة، والجروح التي تنزف دون توقف، ونوبات التشنج.'] },
      { texto: 'O atendimento nas UPAs segue o protocolo de classificação de risco, que define a prioridade conforme a gravidade do caso, e não pela ordem de chegada. Isso garante que os pacientes mais graves sejam atendidos de forma rápida e segura. [...]',
        trad: ['Care at the UPAs follows a risk classification protocol, which sets priority according to how serious the case is, not by order of arrival. This ensures that the most serious patients are treated quickly and safely. [...]',
          'La atención en las UPA sigue el protocolo de clasificación de riesgo, que define la prioridad según la gravedad del caso y no por orden de llegada. Así se garantiza que los pacientes más graves sean atendidos de forma rápida y segura. [...]',
          "La prise en charge dans les UPA suit le protocole de classification des risques, qui définit la priorité selon la gravité du cas, et non selon l'ordre d'arrivée. Cela garantit que les patients les plus graves soient soignés rapidement et en toute sécurité. [...]",
          'يتبع العلاج في الـUPA بروتوكول تصنيف الخطورة، الذي يحدد الأولوية حسب خطورة الحالة وليس حسب ترتيب الوصول. وهذا يضمن علاج المرضى الأكثر خطورة بسرعة وأمان. [...]'] },
      { texto: 'Quando necessário, a UPA realiza o encaminhamento seguro para hospitais de referência, garantindo a continuidade do cuidado. Nos casos menos graves, após o atendimento inicial, o paciente é orientado a continuar o acompanhamento na UBS do seu território.',
        trad: ['When necessary, the UPA safely refers the patient to reference hospitals, ensuring continuity of care. In less serious cases, after the initial care, the patient is advised to continue follow-up at the UBS in their area.',
          'Cuando es necesario, la UPA deriva al paciente de forma segura a hospitales de referencia, garantizando la continuidad de la atención. En los casos menos graves, después de la atención inicial, se orienta al paciente a continuar el seguimiento en la UBS de su zona.',
          "Si nécessaire, l'UPA oriente le patient en toute sécurité vers des hôpitaux de référence, pour assurer la continuité des soins. Dans les cas moins graves, après la prise en charge initiale, le patient est invité à poursuivre son suivi à l'UBS de son quartier.",
          'عند الحاجة، تحيل الـUPA المريض بأمان إلى المستشفيات المرجعية لضمان استمرار الرعاية. وفي الحالات الأقل خطورة، وبعد العلاج الأولي، يُنصَح المريض بمتابعة العلاج في الـUBS التابعة لمنطقته.'] }
    ],
    credito: 'Agnez Pietsch, Ministério da Saúde. *UBS ou UPA: saiba quando procurar a unidade mais próxima de você*. Agência Gov, 28 out. 2025. A reprodução é gratuita desde que citada a fonte.'
  },

  // ── 4. ESCUTA AÍ: O CARTÃO SUS DO SAMIR ── (voz sintética; texto só em português)
  escuta: {
    titulo: 'O Cartão SUS do Samir',
    orientacao: 'Ouça primeiro sem ler. Tente descobrir: qual documento o Samir mostra? E aonde ele vai se ficar doente à noite? Depois, toque em Mostrar texto e confira.',
    transcricao: [
      ['Recepcionista', 'Bom dia! Em que posso ajudar?'],
      ['Samir', 'Bom dia. Eu quero fazer o Cartão SUS.'],
      ['Recepcionista', 'Claro. O senhor tem algum documento com foto?'],
      ['Samir', 'Tenho o passaporte. Mas eu ainda não tenho comprovante de endereço.'],
      ['Recepcionista', 'Não tem problema, o passaporte serve. O senhor tem CPF?'],
      ['Samir', 'Tenho, sim. Está aqui.'],
      ['Recepcionista', 'Ótimo. Agora o número do Cartão SUS é o próprio CPF. Qual é o seu endereço?'],
      ['Samir', 'Rua dos Ipês, número quarenta, apartamento doze.'],
      ['Recepcionista', 'Pronto, o cadastro está feito.'],
      ['Samir', 'Obrigado. Uma pergunta: e se eu ficar doente à noite?'],
      ['Recepcionista', 'Este posto fecha às cinco da tarde. À noite, o senhor vai à UPA, que fica aberta vinte e quatro horas.'],
      ['Samir', 'E onde fica a UPA?'],
      ['Recepcionista', 'No centro, perto da praça.'],
      ['Samir', 'Entendi. Muito obrigado!']
    ]
  },

  // ── 5. DO LIVRO PARA A RUA: NO POSTO DE SAÚDE ──
  // Nesta aula: livro = a forma mais formal ou escrita; rua = a forma informal falada.
  // Opções e explicações sem tradução, de propósito. Só as situações são traduzidas.
  chave: {
    objetivo: 'escolher entre a forma escrita ou formal e a forma falada, em cada situação.',
    frases: [
      { situacao: 'Você manda um áudio para um amigo e conta onde está.',
        situacaoTrad: ['You send a voice message to a friend and say where you are.', 'Le mandas un audio a un amigo y le cuentas dónde estás.', 'Vous envoyez un message vocal à un ami pour dire où vous êtes.', 'ترسل رسالة صوتية إلى صديق وتخبره أين أنت.'],
        livro: 'Estou no posto de saúde. Nós conversaremos mais tarde.', rua: 'Tô no posto. A gente se fala depois.',
        opcoes: ['Tô no posto. A gente se fala depois.', 'Estou no posto de saúde. Nós conversaremos mais tarde.'], certa: 0, formal: 1, tema: 'a gente, tô e pra',
        porque: 'Entre amigos, **tô** (estou) e **a gente** (nós) são o mais comum na fala. "Nós conversaremos" parece um texto formal.' },
      { situacao: 'Na ficha do posto, você escreve o motivo da visita.',
        situacaoTrad: ['On the health center form, you write the reason for your visit.', 'En la ficha del centro de salud, escribes el motivo de la visita.', 'Sur la fiche du centre de santé, vous écrivez le motif de votre visite.', 'في استمارة المركز الصحي، تكتب سبب الزيارة.'],
        livro: 'Vim para fazer o Cartão SUS.', rua: 'Vim pra fazer o cartão.',
        opcoes: ['Vim pra fazer o cartão.', 'Vim para fazer o Cartão SUS.'], certa: 1, formal: 1, tema: 'a gente, tô e pra',
        porque: 'Na escrita de uma ficha, usamos **para**. **Pra** é a forma falada.' },
      { situacao: 'Na sala de espera, uma vizinha pergunta se a sua família vai tomar vacina.',
        situacaoTrad: ['In the waiting room, a neighbor asks if your family is going to get vaccinated.', 'En la sala de espera, una vecina pregunta si tu familia se va a vacunar.', 'Dans la salle d\'attente, une voisine demande si votre famille va se faire vacciner.', 'في غرفة الانتظار، تسألك جارة إن كانت عائلتك ستأخذ اللقاح.'],
        livro: 'Nós iremos, sim.', rua: 'A gente vai, sim!',
        opcoes: ['A gente vai, sim!', 'Nós iremos, sim.'], certa: 0, formal: 1, tema: 'a gente, tô e pra',
        porque: 'Numa conversa com vizinhos, **a gente vai** é o natural. "Nós iremos" é muito formal para a situação.' },
      { situacao: 'Você liga para o posto para saber o horário da vacina.',
        situacaoTrad: ['You call the health center to find out the vaccination hours.', 'Llamas al centro de salud para saber el horario de vacunación.', "Vous appelez le centre de santé pour connaître l'horaire de la vaccination.", 'تتصل بالمركز الصحي لتعرف موعد التطعيم.'],
        livro: 'Bom dia. A senhora pode me informar o horário da vacina?', rua: 'Oi, que horas é a vacina aí?',
        opcoes: ['Bom dia. A senhora pode me informar o horário da vacina?', 'Oi, que horas é a vacina aí?'], certa: 0, formal: 0, tema: 'formal e informal',
        porque: 'Ao telefone com um serviço público, **a senhora** e **pode me informar** mostram respeito.' }
    ]
  },

  // ── 6. NA PONTA DA LÍNGUA: PARA ONDE EU VOU? ── (opções sem tradução, de propósito)
  ponta: {
    titulo: 'Para onde eu vou?',
    questoes: [
      { sobre: 'leitura', tema: 'UBS e UPA', pergunta: 'O Samir quer tomar vacina. Para onde ele vai?',
        trad: ['Samir wants to get a vaccine. Where does he go?', 'Samir quiere vacunarse. ¿Adónde va?', 'Samir veut se faire vacciner. Où va-t-il ?', 'يريد سمير أن يأخذ لقاحًا. إلى أين يذهب؟'],
        opcoes: ['UBS', 'UPA'], certa: 0,
        explicacao: 'O texto diz que as UBS cuidam da saúde no dia a dia, com vacinas.',
        explicacaoTrad: ['The text says that UBS units take care of everyday health, with vaccines.', 'El texto dice que las UBS cuidan la salud en el día a día, con vacunas.', "Le texte dit que les UBS s'occupent de la santé au quotidien, avec les vaccins.", 'يقول النص إن الـUBS تهتم بالصحة في الحياة اليومية، ومنها اللقاحات.'] },
      { sobre: 'leitura', tema: 'UBS e UPA', pergunta: 'Uma pessoa está com muita falta de ar. Onde ela procura atendimento?',
        trad: ['A person is very short of breath. Where do they go for care?', 'Una persona tiene mucha falta de aire. ¿Dónde busca atención?', 'Une personne est très essoufflée. Où cherche-t-elle des soins ?', 'شخص يعاني من ضيق شديد في التنفس. أين يطلب العلاج؟'],
        opcoes: ['UPA', 'UBS, para uma consulta de rotina'], certa: 0,
        explicacao: 'O texto cita a falta de ar entre os casos de urgência da UPA.',
        explicacaoTrad: ['The text lists shortness of breath among the urgent cases for the UPA.', 'El texto menciona la falta de aire entre los casos de urgencia de la UPA.', "Le texte cite l'essoufflement parmi les cas d'urgence de l'UPA.", 'يذكر النص ضيق التنفس بين الحالات العاجلة في الـUPA.'] },
      { sobre: 'leitura', tema: 'UBS e UPA', vf: true, pergunta: 'Segundo o texto, existem UBS e UPAs em todos os estados do Brasil.',
        trad: ['According to the text, there are UBS and UPA units in every state in Brazil.', 'Según el texto, hay UBS y UPA en todos los estados de Brasil.', "D'après le texte, il y a des UBS et des UPA dans tous les États du Brésil.", 'حسب النص، توجد وحدات UBS وUPA في جميع ولايات البرازيل.'],
        explicacao: 'O texto diz que elas "estão disponíveis em todos os estados do país".',
        explicacaoTrad: ['The text says they "are available in every state of the country".', 'El texto dice que "están disponibles en todos los estados del país".', "Le texte dit qu'elles « sont présentes dans tous les États du pays ».", 'يقول النص إنها «متوفرة في جميع ولايات البلاد».'] },
      { sobre: 'leitura', tema: 'UBS e UPA', vf: false, pergunta: 'Toda cidade do Brasil tem UPA.',
        trad: ['Every city in Brazil has a UPA.', 'Todas las ciudades de Brasil tienen UPA.', 'Toutes les villes du Brésil ont une UPA.', 'كل مدينة في البرازيل فيها UPA.'],
        explicacao: 'O texto fala dos **estados**, não das cidades. Nem toda cidade tem UPA. Pergunte no seu posto onde é o atendimento de urgência na sua cidade.',
        explicacaoTrad: ['The text talks about states, not cities. Not every city has a UPA. Ask at your health center where urgent care is in your city.', 'El texto habla de los estados, no de las ciudades. No todas las ciudades tienen UPA. Pregunta en tu centro de salud dónde está la atención de urgencias en tu ciudad.', "Le texte parle des États, pas des villes. Toutes les villes n'ont pas d'UPA. Demandez à votre centre de santé où se trouvent les urgences dans votre ville.", 'يتحدث النص عن الولايات لا عن المدن. ليست كل مدينة فيها UPA. اسأل في مركزك الصحي أين تُقدَّم خدمة الطوارئ في مدينتك.'] },
      { sobre: 'leitura', tema: 'UBS e UPA', vf: false, pergunta: 'Na UPA, quem chega primeiro é sempre atendido primeiro.',
        trad: ['At the UPA, whoever arrives first is always seen first.', 'En la UPA, quien llega primero siempre es atendido primero.', "À l'UPA, la première personne arrivée est toujours soignée en premier.", 'في الـUPA، من يصل أولًا يُعالَج أولًا دائمًا.'],
        explicacao: 'Na UPA, há **classificação de risco**: a prioridade depende da gravidade, "e não pela ordem de chegada".',
        explicacaoTrad: ['At the UPA there is risk classification: priority depends on how serious the case is, "not by order of arrival".', 'En la UPA hay clasificación de riesgo: la prioridad depende de la gravedad, "y no del orden de llegada".', "À l'UPA, il y a une classification des risques : la priorité dépend de la gravité, « et non de l'ordre d'arrivée ».", 'في الـUPA يوجد تصنيف للخطورة: الأولوية تعتمد على خطورة الحالة، «وليس على ترتيب الوصول».'] },
      { sobre: 'escuta', tema: 'Cartão SUS', pergunta: 'Qual documento o Samir mostra na recepção?',
        trad: ['Which document does Samir show at reception?', '¿Qué documento muestra Samir en la recepción?', "Quel document Samir montre-t-il à l'accueil ?", 'ما الوثيقة التي يُظهرها سمير في الاستقبال؟'],
        opcoes: ['o passaporte', 'o comprovante de endereço', 'a carteira de trabalho'], certa: 0,
        explicacao: 'O Samir ainda não tem comprovante de endereço, e a recepcionista aceita o passaporte.',
        explicacaoTrad: ["Samir doesn't have proof of address yet, and the receptionist accepts his passport.", 'Samir todavía no tiene comprobante de domicilio, y la recepcionista acepta el pasaporte.', "Samir n'a pas encore de justificatif de domicile, et la réceptionniste accepte son passeport.", 'ليس لدى سمير إثبات عنوان بعد، وتقبل موظفة الاستقبال جواز سفره.'] },
      { sobre: 'escuta', tema: 'Cartão SUS', vf: true, pergunta: 'O número do Cartão SUS do Samir é o CPF dele.',
        trad: ["Samir's SUS Card number is his CPF.", 'El número de la Tarjeta SUS de Samir es su CPF.', 'Le numéro de la carte SUS de Samir est son CPF.', 'رقم بطاقة SUS الخاصة بسمير هو رقم CPF الخاص به.'],
        explicacao: 'O Ministério da Saúde passou a usar o CPF como número do Cartão SUS.',
        explicacaoTrad: ['The Ministry of Health now uses the CPF as the SUS Card number.', 'El Ministerio de Salud pasó a usar el CPF como número de la Tarjeta SUS.', 'Le ministère de la Santé utilise désormais le CPF comme numéro de la carte SUS.', 'أصبحت وزارة الصحة تستخدم رقم CPF كرقم لبطاقة SUS.'] }
    ]
  },

  // ── 7. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu sei a diferença entre a UBS e a UPA.', revisar: ['palavras', 'leitura', 'ponta'],
        trad: ['I know the difference between the UBS and the UPA.', 'Sé la diferencia entre la UBS y la UPA.', "Je connais la différence entre l'UBS et l'UPA.", 'أعرف الفرق بين الـUBS والـUPA.'] },
      { tarefa: 'Eu consigo pedir o Cartão SUS na recepção do posto.', revisar: ['flashcards', 'escuta'],
        trad: ['I can ask for the SUS Card at the health center reception.', 'Puedo pedir la Tarjeta SUS en la recepción del centro de salud.', "Je peux demander la carte SUS à l'accueil du centre de santé.", 'أستطيع أن أطلب بطاقة SUS في استقبال المركز الصحي.'] },
      { tarefa: 'Eu sei quando usar "a gente", "tô" e "pra".', revisar: ['chave'],
        trad: ['I know when to use "a gente", "tô" and "pra".', 'Sé cuándo usar "a gente", "tô" y "pra".', 'Je sais quand utiliser « a gente », « tô » et « pra ».', 'أعرف متى أستخدم «a gente» و«tô» و«pra».'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 2 · Saúde
// Na consulta: comunicando sintomas
// Entra no lugar da vaga "sau2". Aproveita vocabulário da antiga "m3" (febre, dor de cabeça, alergia, "desde quando?").
// Personagens fictícios: Samir (Síria), uma enfermeira e uma médica. Todos os dados e sintomas são fictícios.
// REGRA DESTA AULA: o estudante não escreve nem fala sobre a própria saúde. A Linha do Tempo, o Explica pra mim
// e a Simulação usam só os sintomas fictícios do Samir. Os avisos ficam sempre visíveis.
// Esta aula não traz informações sobre serviços ou regras. Por isso, não tem fontes externas.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
//
// Sem tradução, de propósito: o Gramaticando; os começos de frase e os exemplos da Linha do Tempo;
// o texto e o prompt do Explica pra mim; as expressões e as opções da Simulação.
// Material do professor: ainda não recebido.
// ════════════════════════════════════════════════════════════════════
adicionarAula('sau', {
  id: 'sau2',
  titulo: 'Na consulta: comunicando sintomas',
  meta: 'Nesta aula, você vai aprender a dizer o que está sentindo e a entender as orientações do médico.',
  metaTrad: ["In this lesson, you will learn to say how you are feeling and to understand the doctor's instructions.",
    'En esta clase, vas a aprender a decir lo que sientes y a entender las indicaciones del médico.',
    'Dans cette leçon, vous allez apprendre à dire ce que vous ressentez et à comprendre les consignes du médecin.',
    'في هذا الدرس، ستتعلّم كيف تقول ما تشعر به وكيف تفهم تعليمات الطبيب.'],
  ordemLivre: true,

  // ── 1. FLASHCARDS: O CORPO E OS SINTOMAS ── (frases de exemplo diferentes das falas do Diálogo)
  flashcards: {
    titulo: 'O corpo e os sintomas',
    cartoes: [
      // ícone, português, inglês, espanhol, francês, árabe, frase de exemplo
      ['cabeca', 'cabeça', 'head', 'cabeza', 'tête', 'الرأس', 'Ela colocou o chapéu na cabeça.'],
      ['garganta', 'garganta', 'throat', 'garganta', 'gorge', 'الحلق', 'Chá quente é bom para a garganta.'],
      ['barriga', 'barriga', 'belly', 'barriga', 'ventre', 'البطن', 'O bebê está com a barriga cheia.'],
      ['costas', 'costas', 'back', 'espalda', 'dos', 'الظهر', 'Ele carrega a mochila nas costas.'],
      ['febre', 'febre', 'fever', 'fiebre', 'fièvre', 'الحمى', 'A criança está com febre.'],
      ['tosse', 'tosse', 'cough', 'tos', 'toux', 'السعال', 'A tosse não deixa a vizinha dormir.'],
      ['dor', 'dor', 'pain', 'dolor', 'douleur', 'الألم', 'Ela sente dor no joelho.'],
      ['enjoo', 'enjoo', 'nausea', 'náuseas', 'nausée', 'الغثيان', 'Ele tem enjoo quando anda de ônibus.'],
      ['alergia', 'alergia', 'allergy', 'alergia', 'allergie', 'الحساسية', 'Minha amiga tem alergia a gato.'],
      ['triagem', 'triagem', 'triage', 'triaje', 'triage', 'الفرز', 'Na triagem, a enfermeira mede a temperatura.']
    ]
  },

  // ── 2. DIÁLOGOS: NA TRIAGEM ── (Você = Samir)
  dialogoSituacao: ['O Samir está na UBS. Antes da consulta, uma enfermeira faz a triagem.',
    'Samir is at the UBS. Before the appointment, a nurse does the triage.',
    'Samir está en la UBS. Antes de la consulta, una enfermera hace el triaje.',
    "Samir est à l'UBS. Avant la consultation, une infirmière fait le triage.",
    'سمير في الـUBS. قبل الاستشارة، تقوم ممرضة بالفرز.'],
  dialogo: [
    // quem fala, português, inglês, espanhol, francês, árabe
    ['Enfermeira', 'Bom dia, seu Samir. O que o senhor está sentindo?', 'Good morning, Mr. Samir. What are you feeling?', 'Buenos días, señor Samir. ¿Qué siente?', "Bonjour, monsieur Samir. Qu'est-ce que vous ressentez ?", 'صباح الخير يا سيد سمير. بماذا تشعر؟'],
    ['Você', 'Bom dia. Estou com dor de garganta e tosse.', 'Good morning. I have a sore throat and a cough.', 'Buenos días. Tengo dolor de garganta y tos.', "Bonjour. J'ai mal à la gorge et je tousse.", 'صباح الخير. عندي ألم في الحلق وسعال.'],
    ['Enfermeira', 'Desde quando?', 'Since when?', '¿Desde cuándo?', 'Depuis quand ?', 'منذ متى؟'],
    ['Você', 'Desde sábado.', 'Since Saturday.', 'Desde el sábado.', 'Depuis samedi.', 'منذ يوم السبت.'],
    ['Enfermeira', 'O senhor teve febre?', 'Have you had a fever?', '¿Tuvo fiebre?', 'Vous avez eu de la fièvre ?', 'هل أصابتك حمى؟'],
    ['Você', 'Acho que sim. Ontem à noite eu estava com muito calor.', 'I think so. Last night I felt very hot.', 'Creo que sí. Anoche tenía mucho calor.', "Je crois que oui. Hier soir, j'avais très chaud.", 'أظن ذلك. ليلة أمس كنت أشعر بحرارة شديدة.'],
    ['Enfermeira', 'Vou medir a sua temperatura… Trinta e sete e meio. Tem alergia a algum remédio?', "I'm going to take your temperature… Thirty-seven and a half. Are you allergic to any medicine?", 'Voy a tomarle la temperatura… Treinta y siete y medio. ¿Tiene alergia a algún medicamento?', 'Je vais prendre votre température… Trente-sept et demi. Vous êtes allergique à un médicament ?', 'سأقيس حرارتك… سبعة وثلاثون ونصف. هل عندك حساسية من أي دواء؟'],
    ['Você', 'Não, não tenho.', "No, I'm not.", 'No, no tengo.', 'Non, je ne suis pas allergique.', 'لا، ليست عندي.'],
    ['Enfermeira', 'O senhor toma algum remédio todo dia?', 'Do you take any medicine every day?', '¿Toma algún medicamento todos los días?', 'Vous prenez un médicament tous les jours ?', 'هل تتناول أي دواء كل يوم؟'],
    ['Você', 'Não, nenhum.', 'No, none.', 'No, ninguno.', 'Non, aucun.', 'لا، لا شيء.'],
    ['Enfermeira', 'De zero a dez, quanto dói a sua garganta?', 'From zero to ten, how much does your throat hurt?', 'Del cero al diez, ¿cuánto le duele la garganta?', 'De zéro à dix, à quel point avez-vous mal à la gorge ?', 'من صفر إلى عشرة، كم يؤلمك حلقك؟'],
    ['Você', 'Uns seis.', 'About six.', 'Unos seis.', 'Environ six.', 'حوالي ستة.'],
    ['Enfermeira', 'Certo. Aguarde aqui. A médica vai chamar o senhor.', 'All right. Please wait here. The doctor will call you.', 'Muy bien. Espere aquí. La médica lo va a llamar.', 'D\'accord. Attendez ici. La médecin va vous appeler.', 'حسنًا. انتظر هنا. ستناديك الطبيبة.'],
    ['Você', 'Obrigado.', 'Thank you.', 'Gracias.', 'Merci.', 'شكرًا.']
  ],

  // ── 3. GRAMATICANDO: DÓI OU DOEM? ──
  gramatica: {
    descricao: 'Para dizer onde dói',
    titulo: 'Dói ou doem?',
    tema: 'dói e doem',
    explicacao: 'O verbo <b>doer</b> combina com a <b>parte do corpo</b>, e não com a pessoa. Se é uma parte do corpo, usamos <b>dói</b>. Se são duas ou mais, usamos <b>doem</b>. Atenção: <b>costas</b> é sempre plural, então dizemos <b>minhas costas doem</b>.',
    formas: 'uma parte: minha cabeça <b>dói</b> · duas ou mais: meus pés <b>doem</b> · para perguntar: Onde <b>dói</b>? / O que <b>dói</b>?',
    contexto: 'Na consulta',
    exemplos: [
      { texto: 'Minha cabeça dói.', destaque: 'dói' },
      { texto: 'Minhas costas doem.', destaque: 'doem' },
      { texto: 'Meu joelho dói quando eu ando.', destaque: 'dói' },
      { texto: 'Onde dói? — Dói aqui.', destaque: 'Onde dói' }
    ],
    pergunta: 'O Samir quer dizer que está com dor nas costas. Qual frase ele diz?',
    opcoes: [
      { texto: '"Minhas costas doem."', certa: true, retorno: 'Isso! "Costas" é plural, então o verbo fica no plural: doem.' },
      { texto: '"Minhas costas dói."', certa: false, retorno: 'Quase! "Costas" é plural. O verbo combina com a parte do corpo: "Minhas costas doem."' }
    ],
    sucesso: '<b>Muito bem!</b> Agora você sabe dizer onde dói.',
    botaoExemplos: 'Preciso de mais exemplos na IA',
    botaoTeste: 'Testar uma frase minha na IA',
    promptExemplos: 'Atue como meu tutor de português. Me dê 4 exemplos simples com "dói" e "doem", usando partes do corpo diferentes. Não dê orientação médica.',
    promptLingua: 'Sou imigrante no Brasil. Explique quando usar "dói" e quando usar "doem" em português, comparando com o meu idioma nativo {idioma}.',
    promptTeste: 'Escrevi esta frase: "[DIGITE SUA FRASE AQUI]". Ela está correta e natural? Explique com gentileza.'
  },

  // ── 4. A LINHA DO TEMPO: DESDE QUANDO? ── (aviso sempre visível; só sobre o Samir)
  // Os começos de frase e os exemplos ficam em português, de propósito: são o modelo para a escrita.
  // Blocos do fim ("Antes", "Agora", "Depois") e o nome do texto final ("relato para a médica"): decisão da autora, 04/12/2026.
  linha: {
    titulo: 'Desde quando?',
    produto: 'relato para a médica',
    situacao: 'Na consulta, a médica pergunta ao Samir: "Desde quando o senhor está assim?". Escreva o que aconteceu com o Samir, como ele está e o que ele vai fazer.',
    situacaoTrad: ['At the appointment, the doctor asks Samir: "How long have you been like this?". Write what happened to Samir, how he is now and what he is going to do.',
      'En la consulta, la médica le pregunta a Samir: "¿Desde cuándo está así?". Escribe lo que le pasó a Samir, cómo está y qué va a hacer.',
      'Pendant la consultation, la médecin demande à Samir : « Depuis quand êtes-vous comme ça ? ». Écrivez ce qui est arrivé à Samir, comment il va et ce qu\'il va faire.',
      'في الاستشارة، تسأل الطبيبة سميرًا: «منذ متى وأنت هكذا؟». اكتب ما حدث لسمير، وكيف حاله الآن، وماذا سيفعل.'],
    aviso: ['Escreva sobre o Samir. Não escreva sobre a sua saúde.', "Write about Samir. Don't write about your own health.", 'Escribe sobre Samir. No escribas sobre tu salud.', "Écrivez sur Samir. N'écrivez pas sur votre santé.", 'اكتب عن سمير. لا تكتب عن صحتك.'],
    informacoesTitulo: 'Informações do Samir (fictícias)',
    informacoes: ['sábado: começou a dor de garganta · ontem à noite: muito calor, talvez febre · hoje: tosse e dor de garganta · amanhã: vai ficar em casa e descansar',
      'Saturday: his sore throat started · last night: very hot, maybe a fever · today: cough and sore throat · tomorrow: he will stay home and rest',
      'sábado: empezó el dolor de garganta · anoche: mucho calor, quizás fiebre · hoy: tos y dolor de garganta · mañana: se va a quedar en casa a descansar',
      "samedi : le mal de gorge a commencé · hier soir : très chaud, peut-être de la fièvre · aujourd'hui : toux et mal de gorge · demain : il va rester à la maison et se reposer",
      'السبت: بدأ ألم الحلق · ليلة أمس: حرارة شديدة، ربما حمى · اليوم: سعال وألم في الحلق · غدًا: سيبقى في البيت ويرتاح'],
    palavras: ['começou', 'estava', 'teve', 'está com', 'dói', 'vai ficar', 'vai voltar'],
    perguntas: [
      { tempo: 'passado', pergunta: 'No sábado, o Samir… / Ontem à noite, ele…', exemplo: 'Exemplo: No sábado, o Samir começou a sentir dor de garganta.', bloco: 'Antes' },
      { tempo: 'presente', pergunta: 'Hoje, ele está com… / A garganta dele…', exemplo: 'Exemplo: Hoje, ele está com tosse.', bloco: 'Agora' },
      { tempo: 'futuro', pergunta: 'Amanhã, ele vai…', exemplo: 'Exemplo: Amanhã, ele vai ficar em casa.', bloco: 'Depois' }
    ]
  },

  // ── 5. EXPLICA PRA MIM: AS ORIENTAÇÕES DA MÉDICA ── (texto fictício; aviso sempre visível)
  // O texto e o prompt ficam em português, de propósito: é esse texto que a IA vai explicar.
  // Na orientação, "Gerar pedido" virou "Copiar prompt", o nome do botão no site (como na Aula 3 de Documentação).
  explica: {
    titulo: 'As orientações da médica',
    orientacao: 'Depois da consulta, a médica entregou ao Samir um papel com orientações. Leia o texto. Depois, toque em **Copiar prompt**, copie o texto e cole na IA. A IA vai explicar as palavras com frases simples.',
    orientacaoTrad: ['After the appointment, the doctor gave Samir a paper with instructions. Read the text. Then tap "Copiar prompt", copy the text and paste it into the AI. The AI will explain the words in simple sentences.',
      'Después de la consulta, la médica le dio a Samir un papel con indicaciones. Lee el texto. Después, toca "Copiar prompt", copia el texto y pégalo en la IA. La IA va a explicar las palabras con frases sencillas.',
      'Après la consultation, la médecin a donné à Samir une feuille avec des consignes. Lisez le texte. Ensuite, touchez « Copiar prompt », copiez le texte et collez-le dans l\'IA. L\'IA va expliquer les mots avec des phrases simples.',
      'بعد الاستشارة، أعطت الطبيبة سميرًا ورقة فيها تعليمات. اقرأ النص. بعد ذلك، اضغط على "Copiar prompt"، وانسخ النص والصقه في الذكاء الاصطناعي. سيشرح الذكاء الاصطناعي الكلمات بجمل بسيطة.'],
    textoModelo: 'ORIENTAÇÕES\nPaciente: Samir Haddad\n- Repouso por 3 dias.\n- Beber bastante líquido.\n- Tomar os remédios conforme a receita.\n- Retornar à UBS se a febre não passar em 3 dias.\n- Em caso de falta de ar, procurar atendimento de urgência.\n- Atestado médico: 3 dias.',
    lembrete: ['Este texto é um exemplo inventado. Não cole na IA receitas, exames ou informações sobre a sua saúde. A IA explica as palavras, mas não dá orientação médica.',
      "This text is a made-up example. Don't paste your prescriptions, test results or information about your health into the AI. The AI explains the words, but it does not give medical advice.",
      'Este texto es un ejemplo inventado. No pegues en la IA recetas, exámenes ni información sobre tu salud. La IA explica las palabras, pero no da orientación médica.',
      "Ce texte est un exemple inventé. Ne collez pas dans l'IA vos ordonnances, vos examens ou des informations sur votre santé. L'IA explique les mots, mais ne donne pas de conseils médicaux.",
      'هذا النص مثال مخترع. لا تلصق في الذكاء الاصطناعي وصفاتك الطبية أو فحوصاتك أو معلومات عن صحتك. يشرح الذكاء الاصطناعي الكلمات، لكنه لا يقدّم نصائح طبية.'],
    prompt: 'Sou imigrante e estou aprendendo português. Abaixo estão orientações escritas por uma médica para um personagem inventado. Explique, com palavras simples e frases curtas, o que significa cada palavra e expressão, por exemplo "repouso", "conforme a receita", "retornar" e "atestado médico". Não dê orientação médica e não fale sobre a minha saúde.\n\n{texto}',
    confirmarUso: true    // depois de copiar, aparece "Já usei a IA", que conclui a atividade (como na Aula 0)
  },

  // ── 6. SIMULAÇÃO: NA CONSULTA ── (aviso sempre visível; só os sintomas do Samir)
  simulacao: {
    titulo: 'Na consulta',
    situacao: 'Você está na consulta com a médica da UBS. Você faz o papel do Samir.',
    situacaoTrad: ['You are at an appointment with the UBS doctor. You play Samir.', 'Estás en la consulta con la médica de la UBS. Haces el papel de Samir.', "Vous êtes en consultation avec la médecin de l'UBS. Vous jouez le rôle de Samir.", 'أنت في استشارة مع طبيبة الـUBS. أنت تؤدي دور سمير.'],
    aviso: 'Este é só um treino de conversa. A IA não é médica e não dá orientação de saúde. Use os sintomas do Samir, não os seus.',
    avisoTrad: ['This is only conversation practice. The AI is not a doctor and does not give health advice. Use Samir\'s symptoms, not your own.', 'Esto es solo una práctica de conversación. La IA no es médica y no da orientación de salud. Usa los síntomas de Samir, no los tuyos.', "Ce n'est qu'un exercice de conversation. L'IA n'est pas médecin et ne donne pas de conseils de santé. Utilisez les symptômes de Samir, pas les vôtres.", 'هذا مجرد تدريب على المحادثة. الذكاء الاصطناعي ليس طبيبًا ولا يقدّم نصائح صحية. استخدم أعراض سمير، لا أعراضك.'],
    objetivo: 'Dizer o que está sentindo, responder às perguntas da médica e repetir as orientações com as suas palavras.',
    objetivoTrad: ["Say how you are feeling, answer the doctor's questions and repeat the instructions in your own words.", 'Decir lo que sientes, responder las preguntas de la médica y repetir las indicaciones con tus palabras.', 'Dire ce que vous ressentez, répondre aux questions de la médecin et répéter les consignes avec vos mots.', 'أن تقول ما تشعر به، وتجيب عن أسئلة الطبيبة، وتعيد التعليمات بكلماتك.'],
    expressoes: ['Estou com…', 'Minha… dói / Meus… doem', 'Desde…', 'Não tenho alergia.', 'Pode repetir, por favor?', 'Então eu preciso… ?', 'O que é…?'],
    papelIA: 'uma médica calma e educada da UBS, que fala de modo simples e faz uma pergunta de cada vez. No fim, você dá duas orientações gerais (por exemplo, descansar e voltar se piorar) e pede que o paciente repita as orientações com as próprias palavras. Você não dá diagnóstico nem receita remédios: é só um treino de conversa',
    papelAluno: 'o Samir, um paciente',
    quemCumprimenta: 'médica',
    campos: [
      { rotulo: 'Sintoma do Samir', opcoes: ['dor de garganta', 'dor nas costas', 'tosse'] },
      { rotulo: 'Desde quando', opcoes: ['desde ontem', 'há três dias', 'há uma semana'] },
      { rotulo: 'Alergia', opcoes: ['não tem', 'tem alergia a um remédio'] }
    ]
  },

  // ── 7. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo dizer o que estou sentindo e onde dói.', revisar: ['flashcards', 'gram'],
        trad: ["I can say how I'm feeling and where it hurts.", 'Puedo decir lo que siento y dónde me duele.', "Je peux dire ce que je ressens et où j'ai mal.", 'أستطيع أن أقول ما أشعر به وأين يؤلمني.'] },
      { tarefa: 'Eu consigo responder às perguntas da triagem.', revisar: ['dialogo', 'linha'],
        trad: ['I can answer the triage questions.', 'Puedo responder las preguntas del triaje.', 'Je peux répondre aux questions du triage.', 'أستطيع أن أجيب عن أسئلة الفرز.'] },
      { tarefa: 'Eu consigo entender as orientações do médico.', revisar: ['explica', 'sim'],
        trad: ["I can understand the doctor's instructions.", 'Puedo entender las indicaciones del médico.', 'Je peux comprendre les consignes du médecin.', 'أستطيع أن أفهم تعليمات الطبيب.'] }
    ]
  }
});


// ════════════════════════════════════════════════════════════════════
// AULA 3 · Saúde (última aula da trilha)
// Na farmácia: receitas e medicamentos
// Personagens fictícios: Samir (Síria) e uma atendente de farmácia. A receita e os nomes dos remédios
// (Dorzen, Tossil) são inventados e servem só para treinar a leitura.
// Não repete a Aula 3 da Sobrevivência (Rosa na farmácia, "de oito em oito horas"): aqui o foco é ler a receita
// e pedir produtos.
// Atenção: o árabe foi feito por IA e ainda precisa da revisão de um falante nativo.
//
// Fontes (consultadas em 02/12/2026):
// - Farmácia Popular (farmácia com o selo do programa; levar documento oficial com foto e receita válida;
//   remédios de graça): https://www.gov.br/farmaciapopular
// - Genérico (tarja amarela com a letra G e a frase "Medicamento Genérico Lei nº 9.787, de 1999"; o nome na caixa
//   é o princípio ativo): informações da Anvisa reproduzidas por Idec e Conecta HC/USP,
//   https://idec.org.br/node/27423 e https://conecta.hc.fm.usp.br/conectahc/conteudo/documentos/449-Edicao_33_-_2024.pdf
// - Antibióticos (venda só com receita em duas vias, com uma via retida na farmácia; validade de 10 dias):
//   Anvisa, RDC nº 20/2011, conforme o informe técnico da SES-GO,
//   https://goias.gov.br/saude/wp-content/uploads/sites/34/2012/02/informe-tecnico-rdc-20-de-2011-antimicrobianos-49d.pdf
// Observações: as fontes não concordam sobre qual via fica na farmácia; por isso a aula diz só "uma via".
// Não foi encontrada a lista oficial atualizada dos remédios gratuitos do Farmácia Popular; a aula não lista os remédios.
//
// Sem tradução, de propósito: os pares do Palavras-chave; a receita fictícia (é o documento que o estudante
// aprende a ler); as opções do Na ponta da língua; as expressões e as opções da Simulação.
// Material do professor: ainda não recebido.
// ════════════════════════════════════════════════════════════════════
adicionarAula('sau', {
  id: 'sau3',
  titulo: 'Na farmácia: receitas e medicamentos',
  meta: 'Nesta aula, você vai aprender a ler uma receita e a pedir remédios na farmácia.',
  metaTrad: ['In this lesson, you will learn to read a prescription and to ask for medicine at the pharmacy.',
    'En esta clase, vas a aprender a leer una receta y a pedir medicamentos en la farmacia.',
    'Dans cette leçon, vous allez apprendre à lire une ordonnance et à demander des médicaments à la pharmacie.',
    'في هذا الدرس، ستتعلّم كيف تقرأ وصفة طبية وكيف تطلب الأدوية في الصيدلية.'],
  ordemLivre: true,

  // ── 1. PALAVRAS-CHAVE: AS PALAVRAS DA RECEITA ── (lista + associação palavra → significado)
  palavras: [
    ['comprimido'], ['gotas'], ['xarope'], ['pomada'], ['via oral'], ['posologia'], ['genérico'], ['receita']
  ],
  associacao: {
    instrucao: 'Arraste cada palavra até o significado certo.',
    instrucaoTrad: ['Drag each word to the right meaning.', 'Arrastra cada palabra hasta el significado correcto.', 'Faites glisser chaque mot vers la bonne définition.', 'اسحب كل كلمة إلى معناها الصحيح.'],
    pares: [
      { palavra: 'comprimido', significado: 'remédio pequeno e duro, para engolir' },
      { palavra: 'gotas', significado: 'remédio líquido que a gente conta pingo por pingo' },
      { palavra: 'xarope', significado: 'remédio líquido e grosso, que a gente toma com um copinho' },
      { palavra: 'pomada', significado: 'remédio para passar na pele' },
      { palavra: 'via oral', significado: 'pela boca' },
      { palavra: 'posologia', significado: 'como e quando tomar o remédio' },
      { palavra: 'genérico', significado: 'remédio sem marca, com tarja amarela e a letra G' },
      { palavra: 'receita', significado: 'papel do médico com o nome do remédio e como tomar' }
    ]
  },

  // ── 2. LEITURA: A RECEITA DO SAMIR ── (a receita aparece antes do texto, num quadro com cara de papel)
  leitura: {
    titulo: 'A receita do Samir',
    orientacao: 'Leia a receita e o texto. Descubra: como o Samir deve tomar cada remédio?',
    orientacaoTrad: ['Read the prescription and the text. Find out: how should Samir take each medicine?', 'Lee la receta y el texto. Descubre: ¿cómo debe tomar Samir cada medicamento?', "Lisez l'ordonnance et le texte. Découvrez : comment Samir doit-il prendre chaque médicament ?", 'اقرأ الوصفة والنص. اكتشف: كيف يجب أن يتناول سمير كل دواء؟'],
    quadro: {
      titulo: 'Receita fictícia do Samir',
      linhas: [
        '**UBS Centro**',
        'Paciente: Samir Haddad',
        '',
        '**Uso oral**',
        '1. Dorzen 500 mg — tomar 1 comprimido de 12 em 12 horas, durante 5 dias.',
        '2. Xarope Tossil — tomar 10 mL à noite, durante 7 dias.',
        '',
        'Belo Horizonte, 2 de dezembro de 2026.',
        '*Assinatura e carimbo da médica*'
      ],
      nota: '(Os nomes Dorzen e Tossil são inventados.)'
    },
    blocos: [
      { texto: 'Depois da consulta, o Samir recebeu uma receita. Na parte de cima, está o nome dele. Logo abaixo, está escrito **uso oral**, ou seja, os remédios são tomados pela boca.',
        trad: ['After the appointment, Samir received a prescription. At the top is his name. Just below it says "uso oral" (oral use), which means the medicines are taken by mouth.',
          'Después de la consulta, Samir recibió una receta. En la parte de arriba está su nombre. Justo debajo dice "uso oral", es decir, los medicamentos se toman por la boca.',
          'Après la consultation, Samir a reçu une ordonnance. En haut, il y a son nom. Juste en dessous, il est écrit « uso oral » (voie orale) : les médicaments se prennent par la bouche.',
          'بعد الاستشارة، حصل سمير على وصفة طبية. في الأعلى يوجد اسمه. وتحته مباشرة مكتوب "uso oral" (استعمال عن طريق الفم)، أي أن الأدوية تؤخذ بالفم.'] },
      { texto: 'Cada linha mostra o nome do remédio, a quantidade, como 500 mg, e a **posologia**: quantos comprimidos, de quantas em quantas horas e por quantos dias. No fim, estão a data, a assinatura e o carimbo da médica.',
        trad: ['Each line shows the name of the medicine, the amount, such as 500 mg, and the dosage instructions ("posologia"): how many tablets, how many hours apart and for how many days. At the bottom are the date, the doctor\'s signature and her stamp.',
          'Cada línea muestra el nombre del medicamento, la cantidad, como 500 mg, y la posología: cuántos comprimidos, cada cuántas horas y por cuántos días. Al final están la fecha, la firma y el sello de la médica.',
          'Chaque ligne indique le nom du médicament, la quantité, comme 500 mg, et la posologie : combien de comprimés, toutes les combien d\'heures et pendant combien de jours. À la fin, il y a la date, la signature et le tampon de la médecin.',
          'كل سطر يبيّن اسم الدواء، والكمية مثل 500 ملغ، وطريقة الاستعمال (posologia): كم قرصًا، وكل كم ساعة، ولكم يومًا. وفي الأسفل يوجد التاريخ وتوقيع الطبيبة وختمها.'] },
      { texto: 'Na farmácia, o Samir pode pedir o **genérico**. O genérico não tem marca, e a caixa tem uma tarja amarela com a letra G.',
        trad: ['At the pharmacy, Samir can ask for the generic. The generic has no brand name, and the box has a yellow stripe with the letter G.',
          'En la farmacia, Samir puede pedir el genérico. El genérico no tiene marca, y la caja tiene una franja amarilla con la letra G.',
          'À la pharmacie, Samir peut demander le générique. Le générique n\'a pas de marque, et la boîte a une bande jaune avec la lettre G.',
          'في الصيدلية، يمكن لسمير أن يطلب الدواء الجنيس. الدواء الجنيس ليس له علامة تجارية، وعلى علبته شريط أصفر عليه الحرف G.'] },
      { texto: 'Mas atenção: alguns remédios, como os antibióticos, só são vendidos com receita, e a farmácia fica com uma via. Por isso, a receita desses remédios vem em duas vias. Além disso, a receita de antibiótico vale só por 10 dias.',
        trad: ["But be careful: some medicines, such as antibiotics, are only sold with a prescription, and the pharmacy keeps one copy. That's why the prescription for these medicines comes in two copies. Also, an antibiotic prescription is only valid for 10 days.",
          'Pero atención: algunos medicamentos, como los antibióticos, solo se venden con receta, y la farmacia se queda con una copia. Por eso, la receta de estos medicamentos viene en dos copias. Además, la receta de antibiótico vale solo 10 días.',
          "Mais attention : certains médicaments, comme les antibiotiques, ne sont vendus que sur ordonnance, et la pharmacie garde un exemplaire. C'est pourquoi l'ordonnance de ces médicaments est faite en deux exemplaires. De plus, l'ordonnance d'antibiotique n'est valable que 10 jours.",
          'لكن انتبه: بعض الأدوية، مثل المضادات الحيوية، لا تُباع إلا بوصفة طبية، وتحتفظ الصيدلية بنسخة منها. لذلك تأتي وصفة هذه الأدوية في نسختين. كما أن وصفة المضاد الحيوي صالحة لمدة 10 أيام فقط.'] }
    ]
  },

  // ── 3. NA PONTA DA LÍNGUA: ENTENDI A RECEITA? ── (opções sem tradução, de propósito)
  ponta: {
    titulo: 'Entendi a receita?',
    sobre: 'leitura',
    questoes: [
      { tema: 'receita', pergunta: 'Quantos comprimidos de Dorzen o Samir toma por dia?',
        trad: ['How many Dorzen tablets does Samir take a day?', '¿Cuántos comprimidos de Dorzen toma Samir al día?', 'Combien de comprimés de Dorzen Samir prend-il par jour ?', 'كم قرصًا من Dorzen يتناول سمير في اليوم؟'],
        opcoes: ['2', '1', '12'], certa: 0,
        explicacao: '**De 12 em 12 horas** quer dizer duas vezes por dia. Por exemplo: às 8h da manhã e às 8h da noite.',
        explicacaoTrad: ['"De 12 em 12 horas" (every 12 hours) means twice a day. For example: at 8 a.m. and at 8 p.m.', '"De 12 em 12 horas" (cada 12 horas) quiere decir dos veces al día. Por ejemplo: a las 8 de la mañana y a las 8 de la noche.', '« De 12 em 12 horas » (toutes les 12 heures) veut dire deux fois par jour. Par exemple : à 8 h du matin et à 8 h du soir.', '"De 12 em 12 horas" (كل 12 ساعة) تعني مرتين في اليوم. مثلًا: الساعة 8 صباحًا والساعة 8 مساءً.'] },
      { tema: 'receita', pergunta: 'Por quantos dias o Samir toma o Dorzen?',
        trad: ['For how many days does Samir take Dorzen?', '¿Durante cuántos días toma Samir el Dorzen?', 'Pendant combien de jours Samir prend-il le Dorzen ?', 'لكم يومًا يتناول سمير دواء Dorzen؟'],
        opcoes: ['5', '12', '500'], certa: 0,
        explicacao: '**Durante 5 dias** mostra quanto tempo dura o tratamento. **500 mg** é a quantidade do remédio.',
        explicacaoTrad: ['"Durante 5 dias" (for 5 days) shows how long the treatment lasts. "500 mg" is the amount of medicine.', '"Durante 5 dias" (durante 5 días) muestra cuánto dura el tratamiento. "500 mg" es la cantidad del medicamento.', '« Durante 5 dias » (pendant 5 jours) indique la durée du traitement. « 500 mg » est la quantité du médicament.', '"Durante 5 dias" (لمدة 5 أيام) تبيّن مدة العلاج. و"500 mg" هي كمية الدواء.'] },
      { tema: 'receita', pergunta: 'Quando o Samir toma o xarope?',
        trad: ['When does Samir take the syrup?', '¿Cuándo toma Samir el jarabe?', 'Quand Samir prend-il le sirop ?', 'متى يتناول سمير الشراب؟'],
        opcoes: ['à noite', 'de manhã', 'de 12 em 12 horas'], certa: 0,
        explicacao: 'A receita diz: "tomar 10 mL **à noite**".',
        explicacaoTrad: ['The prescription says: "tomar 10 mL à noite" (take 10 mL at night).', 'La receta dice: "tomar 10 mL à noite" (tomar 10 mL por la noche).', "L'ordonnance dit : « tomar 10 mL à noite » (prendre 10 mL le soir).", 'تقول الوصفة: "tomar 10 mL à noite" (تناول 10 مل في الليل).'] },
      { tema: 'receita', vf: false, pergunta: '"Uso oral" quer dizer que o remédio é para passar na pele.',
        trad: ['"Uso oral" means the medicine is to be applied to the skin.', '"Uso oral" quiere decir que el medicamento es para ponerse en la piel.', "« Uso oral » veut dire que le médicament s'applique sur la peau.", '"Uso oral" تعني أن الدواء يُدهَن على الجلد.'],
        explicacao: '**Uso oral** = pela boca. O remédio para passar na pele é de **uso tópico**, como a pomada.',
        explicacaoTrad: ['"Uso oral" = by mouth. Medicine for the skin is for "uso tópico" (topical use), like an ointment.', '"Uso oral" = por la boca. El medicamento para la piel es de "uso tópico", como la pomada.', '« Uso oral » = par la bouche. Le médicament pour la peau est à « uso tópico » (usage local), comme la pommade.', '"Uso oral" = عن طريق الفم. أما الدواء الذي يُدهَن على الجلد فهو "uso tópico" (استعمال موضعي)، مثل المرهم.'] },
      { tema: 'genérico', vf: true, pergunta: 'A caixa do remédio genérico tem uma tarja amarela com a letra G.',
        trad: ['The box of a generic medicine has a yellow stripe with the letter G.', 'La caja del medicamento genérico tiene una franja amarilla con la letra G.', 'La boîte du médicament générique a une bande jaune avec la lettre G.', 'علبة الدواء الجنيس عليها شريط أصفر عليه الحرف G.'],
        explicacao: 'Assim é fácil reconhecer o genérico na farmácia.',
        explicacaoTrad: ['This makes it easy to recognize the generic at the pharmacy.', 'Así es fácil reconocer el genérico en la farmacia.', "C'est ainsi qu'on reconnaît facilement le générique à la pharmacie.", 'هكذا يسهل التعرّف على الدواء الجنيس في الصيدلية.'] },
      { tema: 'receita', vf: true, pergunta: 'Para comprar antibiótico, a pessoa precisa de receita, e a farmácia fica com uma via.',
        trad: ['To buy an antibiotic, you need a prescription, and the pharmacy keeps one copy.', 'Para comprar un antibiótico, la persona necesita receta, y la farmacia se queda con una copia.', "Pour acheter un antibiotique, il faut une ordonnance, et la pharmacie garde un exemplaire.", 'لشراء مضاد حيوي، يحتاج الشخص إلى وصفة طبية، وتحتفظ الصيدلية بنسخة منها.'],
        explicacao: 'Por isso, a receita de antibiótico vem em duas vias.',
        explicacaoTrad: ["That's why an antibiotic prescription comes in two copies.", 'Por eso, la receta de antibiótico viene en dos copias.', "C'est pourquoi l'ordonnance d'antibiotique est faite en deux exemplaires.", 'لذلك تأتي وصفة المضاد الحيوي في نسختين.'] }
    ]
  },

  // ── 4. MUNDO REAL: O FARMÁCIA POPULAR ── (o link abre em outra aba; sem login, sem digitar dados)
  mundo: {
    titulo: 'O Farmácia Popular',
    aviso: ['Você não precisa fazer login. Não digite seus dados. Só leia e encontre as informações.',
      "You don't need to log in. Don't type your personal data. Just read and find the information.",
      'No necesitas iniciar sesión. No escribas tus datos. Solo lee y encuentra la información.',
      "Vous n'avez pas besoin de vous connecter. Ne tapez pas vos données. Lisez seulement et trouvez les informations.",
      'لا تحتاج إلى تسجيل الدخول. لا تكتب بياناتك. اقرأ فقط وابحث عن المعلومات.'],
    orientacao: 'Conhecer um programa do governo que oferece remédios de graça.',
    orientacaoTrad: ['Get to know a government program that offers free medicine.', 'Conocer un programa del gobierno que ofrece medicamentos gratis.', 'Découvrir un programme du gouvernement qui offre des médicaments gratuits.', 'التعرّف على برنامج حكومي يقدّم أدوية مجانية.'],
    links: [
      { nome: 'gov.br › Farmácia Popular', endereco: 'https://www.gov.br/farmaciapopular', tipo: 'site',
        roteiro: [
          ['O que a pessoa precisa levar para retirar o remédio?', 'What does a person need to bring to get the medicine?', '¿Qué tiene que llevar la persona para retirar el medicamento?', 'Que faut-il apporter pour retirer le médicament ?', 'ماذا يجب أن يحضر الشخص لاستلام الدواء؟'],
          ['Como a pessoa reconhece uma farmácia do programa?', 'How can you recognize a pharmacy that is part of the program?', '¿Cómo reconoce la persona una farmacia del programa?', 'Comment reconnaître une pharmacie qui fait partie du programme ?', 'كيف يتعرّف الشخص على صيدلية تابعة للبرنامج؟']
        ] }
    ]
  },

  // ── 5. DITADO INVERSO: NO BALCÃO DA FARMÁCIA ──
  ditado: {
    objetivo: 'treinar frases para pedir remédios e tirar dúvidas na farmácia.',
    objetivoTrad: ['Practice phrases to ask for medicine and ask questions at the pharmacy.', 'Practicar frases para pedir medicamentos y aclarar dudas en la farmacia.', "S'entraîner à dire des phrases pour demander des médicaments et poser des questions à la pharmacie.", 'التدرّب على عبارات لطلب الأدوية والاستفسار في الصيدلية.'],
    cenario: 'você está no balcão da farmácia com uma receita.',
    cenarioTrad: ['You are at the pharmacy counter with a prescription.', 'Estás en el mostrador de la farmacia con una receta.', 'Vous êtes au comptoir de la pharmacie avec une ordonnance.', 'أنت عند شبّاك الصيدلية ومعك وصفة طبية.'],
    frases: [
      { texto: 'Boa tarde. Eu tenho esta receita.', trad: ['Good afternoon. I have this prescription.', 'Buenas tardes. Tengo esta receta.', "Bonjour. J'ai cette ordonnance.", 'مساء الخير. معي هذه الوصفة.'] },
      { texto: 'Tem o genérico deste remédio?', trad: ['Do you have the generic of this medicine?', '¿Tiene el genérico de este medicamento?', 'Vous avez le générique de ce médicament ?', 'هل يوجد الدواء الجنيس لهذا الدواء؟'] },
      { texto: 'Precisa de receita para comprar este remédio?', trad: ['Do I need a prescription to buy this medicine?', '¿Se necesita receta para comprar este medicamento?', 'Faut-il une ordonnance pour acheter ce médicament ?', 'هل أحتاج إلى وصفة طبية لشراء هذا الدواء؟'] },
      { texto: 'Como eu tomo este xarope?', trad: ['How do I take this syrup?', '¿Cómo tomo este jarabe?', 'Comment je prends ce sirop ?', 'كيف أتناول هذا الشراب؟'] },
      { texto: 'Quanto é esse aqui?', trad: ['How much is this one?', '¿Cuánto cuesta este?', "C'est combien, celui-ci ?", 'بكم هذا؟'] }
    ],
    // Dicas que aparecem quando o sistema não reconhece a palavra.
    dicas: {
      'genérico': '“genérico”: acento no “né” → ge-NÉ-ri-ku.',
      'xarope': '“xarope”: o “x” soa como “ch” → cha-RÓ-pi.',
      'receita': '“receita”: o “r” no começo da palavra soa forte, parecido com um H → he-SEI-ta.',
      'remédio': '“remédio”: o “r” do começo soa como H → he-MÉ-dju.'
    }
  },

  // ── 6. SIMULAÇÃO: NA FARMÁCIA ── (aviso sempre visível)
  simulacao: {
    titulo: 'Na farmácia',
    situacao: 'Você está numa farmácia com uma receita. Você quer comprar os remédios e tem dúvidas.',
    situacaoTrad: ['You are at a pharmacy with a prescription. You want to buy the medicines and you have some questions.', 'Estás en una farmacia con una receta. Quieres comprar los medicamentos y tienes dudas.', 'Vous êtes dans une pharmacie avec une ordonnance. Vous voulez acheter les médicaments et vous avez des questions.', 'أنت في صيدلية ومعك وصفة طبية. تريد شراء الأدوية ولديك بعض الأسئلة.'],
    aviso: 'Este é só um treino de conversa. Os remédios e os preços são inventados. A IA não dá orientação sobre remédios: siga sempre a receita e fale com o farmacêutico.',
    avisoTrad: ['This is only conversation practice. The medicines and prices are made up. The AI does not give advice about medicines: always follow the prescription and talk to the pharmacist.', 'Esto es solo una práctica de conversación. Los medicamentos y los precios son inventados. La IA no da orientación sobre medicamentos: sigue siempre la receta y habla con el farmacéutico.', "Ce n'est qu'un exercice de conversation. Les médicaments et les prix sont inventés. L'IA ne donne pas de conseils sur les médicaments : suivez toujours l'ordonnance et parlez au pharmacien.", 'هذا مجرد تدريب على المحادثة. الأدوية والأسعار مخترعة. الذكاء الاصطناعي لا يقدّم نصائح عن الأدوية: اتبع الوصفة دائمًا وتحدّث مع الصيدلي.'],
    objetivo: 'Pedir os remédios, perguntar pelo genérico e pelo preço, e tirar pelo menos uma dúvida.',
    objetivoTrad: ['Ask for the medicines, ask about the generic and the price, and clear up at least one question.', 'Pedir los medicamentos, preguntar por el genérico y por el precio, y aclarar al menos una duda.', 'Demander les médicaments, poser une question sur le générique et le prix, et éclaircir au moins un doute.', 'أن تطلب الأدوية، وتسأل عن الدواء الجنيس والسعر، وتستفسر عن أمر واحد على الأقل.'],
    expressoes: ['Eu tenho esta receita.', 'Tem o genérico?', 'Quanto custa?', 'Precisa de receita?', 'Como eu tomo…?', 'Pode repetir, por favor?', 'Obrigado/Obrigada.'],
    papelIA: 'um atendente de farmácia educado, que fala de modo simples e faz uma pergunta de cada vez. Você oferece o genérico e diz preços inventados. Se o cliente perguntar como tomar o remédio, você diz que é preciso seguir a receita e falar com o farmacêutico. Você não dá orientação sobre remédios: é só um treino de conversa',
    papelAluno: 'um cliente com uma receita',
    quemCumprimenta: 'atendente',
    campos: [
      { rotulo: 'Remédio da receita', opcoes: ['Dorzen, em comprimidos', 'Xarope Tossil', 'uma pomada'] },
      { rotulo: 'O que você quer saber', opcoes: ['se tem genérico', 'quanto custa', 'se precisa de receita'] }
    ]
  },

  // ── 7. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo ler uma receita: o remédio, como tomar e por quantos dias.', revisar: ['palavras', 'leitura', 'ponta'],
        trad: ['I can read a prescription: the medicine, how to take it and for how many days.', 'Puedo leer una receta: el medicamento, cómo tomarlo y por cuántos días.', 'Je peux lire une ordonnance : le médicament, comment le prendre et pendant combien de jours.', 'أستطيع أن أقرأ وصفة طبية: الدواء، وكيف أتناوله، ولكم يومًا.'] },
      { tarefa: 'Eu consigo pedir um remédio e tirar dúvidas na farmácia.', revisar: ['ditado', 'sim'],
        trad: ['I can ask for a medicine and ask questions at the pharmacy.', 'Puedo pedir un medicamento y aclarar dudas en la farmacia.', 'Je peux demander un médicament et poser mes questions à la pharmacie.', 'أستطيع أن أطلب دواءً وأن أستفسر في الصيدلية.'] },
      { tarefa: 'Eu sei o que levar para retirar remédios no Farmácia Popular.', revisar: ['mundo'],
        trad: ['I know what to bring to get medicine through the Farmácia Popular program.', 'Sé qué llevar para retirar medicamentos en el Farmácia Popular.', 'Je sais quoi apporter pour retirer des médicaments avec le programme Farmácia Popular.', 'أعرف ما يجب أن أحضره لاستلام الأدوية من برنامج Farmácia Popular.'] }
    ]
  }
});



// ════════════════════════════════════════════════════════════════════
// TRABALHO · AULA 1: CURRÍCULO E APRESENTAÇÃO PROFISSIONAL (60 minutos)
// Objetivo específico (Tabela 8): relatar sua trajetória profissional anterior,
// preencher um modelo de currículo brasileiro e apresentar-se profissionalmente.
// Tempos: Palavras-chave 6 · Leitura 8 · Escuta aí 7 · Gramaticando 8 · A Linha do Tempo 9 ·
// Ditado Inverso 6 · Gerador de Portfólio 12 · Ponto de chegada 4 (minutos).
// REGRA DESTA AULA: o estudante não escreve nem fala nenhum dado pessoal dele.
// Todos os itens usam os dados fictícios do Samir e da Rosa (pessoas, empresas e datas inventadas).
// Substitui a Aula 1 antiga ("m4"), guardada em conteudo/reserva-trabalho-m4.js.
// Material do professor: a preencher.
// ════════════════════════════════════════════════════════════════════

// Ficha fictícia do Samir: aparece na Linha do Tempo e no Gerador de Portfólio, antes dos campos de escrita.
// Fica em português, de propósito: é a fonte para a escrita.
var FICHA_SAMIR_CV = {
  titulo: 'Ficha do Samir (dados fictícios)',
  linhas: [
    ['Nome', 'Samir Haddad'],
    ['Contato', '(31) 98765-4321 · samir.haddad@email.com'],
    ['Cidade', 'Belo Horizonte/MG'],
    ['Formação', 'Técnico em Eletrotécnica, Damasco, Síria, 2014–2016'],
    ['Experiência 1', 'Eletricista, Elétrica Sol, Damasco, 2019–2024: instalava tomadas e luminárias e atendia clientes'],
    ['Experiência 2', 'Ajudante de eletricista, Casa da Luz, Damasco, 2016–2019: organizava as ferramentas e ajudava nos consertos'],
    ['Hoje', 'Estuda português e faz um curso de instalações elétricas em casas'],
    ['Planos', 'Trabalhar como eletricista e fazer um curso de segurança elétrica'],
    ['Habilidades', 'Leitura de projetos elétricos, trabalho em equipe, atendimento ao cliente'],
    ['Idiomas', 'Árabe (nativo), inglês (intermediário), português (básico)']
  ]
};

adicionarAula('tra', {
  id: 'tra1',
  titulo: 'Currículo e apresentação profissional',
  meta: 'Nesta aula, você vai aprender a falar da sua experiência de trabalho e a montar um currículo brasileiro.',
  metaTrad: ['In this lesson, you will learn to talk about your work experience and to put together a Brazilian résumé.',
    'En esta clase, vas a aprender a hablar de tu experiencia de trabajo y a armar un currículum brasileño.',
    'Dans cette leçon, vous allez apprendre à parler de votre expérience professionnelle et à faire un CV brésilien.',
    'في هذا الدرس، ستتعلّم كيف تتحدث عن خبرتك في العمل وكيف تُعدّ سيرة ذاتية برازيلية.'],
  ordemLivre: true,

  // ── 1. PALAVRAS-CHAVE: AS PARTES DO CURRÍCULO ── (associação palavra → significado; os pares ficam sem tradução, de propósito)
  palavras: [
    ['dados de contato'], ['objetivo profissional'], ['formação'], ['experiência profissional'],
    ['cargo'], ['cursos complementares'], ['habilidades (ou competências)'], ['idiomas']
  ],
  associacao: {
    instrucao: 'Arraste cada palavra até o significado certo.',
    instrucaoTrad: ['Drag each word to the right meaning.', 'Arrastra cada palabra hasta el significado correcto.', 'Faites glisser chaque mot vers la bonne définition.', 'اسحب كل كلمة إلى معناها الصحيح.'],
    pares: [
      { palavra: 'dados de contato', significado: 'nome, telefone, e-mail e cidade' },
      { palavra: 'objetivo profissional', significado: 'o trabalho que você procura' },
      { palavra: 'formação', significado: 'o que você estudou na escola ou na faculdade' },
      { palavra: 'experiência profissional', significado: 'os trabalhos que você já teve' },
      { palavra: 'cargo', significado: 'o nome da sua função no trabalho' },
      { palavra: 'cursos complementares', significado: 'outros cursos, normalmente mais curtos' },
      { palavra: 'habilidades (ou competências)', significado: 'o que você sabe fazer bem' },
      { palavra: 'idiomas', significado: 'as línguas que você fala' }
    ]
  },

  // ── 2. LEITURA: DICAS PARA UM BOM CURRÍCULO ── (texto autêntico, copiado sem nenhuma mudança; [...] = trechos cortados)
  // Cortados: o parágrafo sobre o Feirão do Emprego, o parágrafo sobre o atendimento do Sine e a seção "Orientações gratuitas".
  // Não confirmado: se a Prefeitura de Porto Velho libera a reprodução do texto. A data vem de uma republicação da notícia.
  leitura: {
    titulo: 'Dicas para um bom currículo',
    orientacao: 'Este é um trecho de uma notícia da Prefeitura de Porto Velho. Você não precisa entender todas as palavras. Leia e descubra: o que colocar no currículo? E o que não colocar?',
    orientacaoTrad: ["This is an excerpt from a news story by the Porto Velho city government. You don't need to understand every word. Read and find out: what should you put on a résumé? And what should you leave out?",
      'Este es un fragmento de una noticia de la Alcaldía de Porto Velho. No necesitas entender todas las palabras. Lee y descubre: ¿qué poner en el currículum? ¿Y qué no poner?',
      "Voici un extrait d'un article de la mairie de Porto Velho. Vous n'avez pas besoin de comprendre tous les mots. Lisez et découvrez : que mettre dans un CV ? Et que ne faut-il pas mettre ?",
      'هذا مقتطف من خبر نشرته بلدية بورتو فيليو. لا تحتاج إلى فهم كل الكلمات. اقرأ واكتشف: ماذا تضع في السيرة الذاتية؟ وماذا لا تضع؟'],
    blocos: [
      { titulo: 'Sine Municipal reforça importância de um bom currículo para conquistar vagas',
        trad: ['Municipal Sine stresses the importance of a good résumé for getting jobs', 'El Sine Municipal refuerza la importancia de un buen currículum para conseguir empleos', "Le Sine municipal souligne l'importance d'un bon CV pour décrocher un emploi", 'مكتب Sine البلدي يؤكد أهمية السيرة الذاتية الجيدة للحصول على وظائف'] },
      { texto: '*Órgão oferece atendimento gratuito para elaboração e revisão de currículos, visando fortalecer a empregabilidade local*',
        trad: ['The agency offers free help with writing and reviewing résumés, to strengthen local employability', 'El organismo ofrece atención gratuita para elaborar y revisar currículums, con el fin de fortalecer la empleabilidad local', "L'organisme propose une aide gratuite pour rédiger et relire les CV, afin de renforcer l'employabilité locale", 'تقدّم الجهة خدمة مجانية لإعداد السير الذاتية ومراجعتها، بهدف تعزيز فرص العمل المحلية'] },
      { corte: true },
      { texto: 'De acordo com a gerente de Recursos Humanos do Sine Municipal, Karilene Almeida, o currículo é o primeiro contato entre o candidato e o empregador, e deve ser tratado como um verdadeiro cartão de visitas. “Um currículo bem estruturado aumenta significativamente as chances de o candidato ser chamado para uma entrevista. Informações organizadas, linguagem adequada e dados atualizados são pontos fundamentais que transmitem profissionalismo e comprometimento”, explicou.',
        trad: ['According to Karilene Almeida, Human Resources manager at the Municipal Sine, the résumé is the first contact between the candidate and the employer, and should be treated as a true business card. “A well-structured résumé significantly increases the candidate\'s chances of being called for an interview. Organized information, appropriate language and up-to-date details are key points that convey professionalism and commitment,” she explained.',
          'Según la gerente de Recursos Humanos del Sine Municipal, Karilene Almeida, el currículum es el primer contacto entre el candidato y el empleador, y debe tratarse como una verdadera tarjeta de presentación. “Un currículum bien estructurado aumenta significativamente las posibilidades de que el candidato sea llamado a una entrevista. La información organizada, el lenguaje adecuado y los datos actualizados son puntos fundamentales que transmiten profesionalismo y compromiso”, explicó.',
          'Selon la responsable des ressources humaines du Sine municipal, Karilene Almeida, le CV est le premier contact entre le candidat et l\'employeur et doit être considéré comme une véritable carte de visite. « Un CV bien structuré augmente nettement les chances du candidat d\'être appelé pour un entretien. Des informations organisées, un langage adapté et des données à jour sont des points essentiels qui montrent du professionnalisme et de l\'engagement », a-t-elle expliqué.',
          'وفقًا لمديرة الموارد البشرية في مكتب Sine البلدي، كاريليني ألميدا، فإن السيرة الذاتية هي أول اتصال بين المرشّح وصاحب العمل، ويجب التعامل معها كبطاقة تعريف حقيقية. وأوضحت: «السيرة الذاتية المنظّمة جيدًا تزيد كثيرًا من فرص استدعاء المرشّح لمقابلة. المعلومات المرتّبة واللغة المناسبة والبيانات المحدّثة نقاط أساسية تعكس المهنية والالتزام».'] },
      { corte: true },
      { titulo: 'DICAS PARA UM BOM CURRÍCULO',
        trad: ['TIPS FOR A GOOD RÉSUMÉ', 'CONSEJOS PARA UN BUEN CURRÍCULUM', 'CONSEILS POUR UN BON CV', 'نصائح لسيرة ذاتية جيدة'] },
      { texto: 'O Sine Municipal também orienta sobre boas práticas para montar um currículo atrativo e eficaz:',
        trad: ['The Municipal Sine also gives guidance on good practices for putting together an attractive and effective résumé:', 'El Sine Municipal también orienta sobre buenas prácticas para armar un currículum atractivo y eficaz:', 'Le Sine municipal donne aussi des conseils sur les bonnes pratiques pour faire un CV attractif et efficace :', 'يقدّم مكتب Sine البلدي أيضًا إرشادات حول الممارسات الجيدة لإعداد سيرة ذاتية جذّابة وفعّالة:'] },
      { texto: 'Use modelo simples e organizado, com fontes legíveis. Áreas criativas podem adotar formatos mais visuais, mas, no geral, o modelo tradicional é o mais indicado.',
        trad: ['Use a simple, organized template with readable fonts. Creative fields may use more visual formats, but in general the traditional template is the most suitable.', 'Usa un modelo simple y organizado, con letras legibles. Las áreas creativas pueden adoptar formatos más visuales, pero, en general, el modelo tradicional es el más indicado.', 'Utilisez un modèle simple et organisé, avec des polices lisibles. Les domaines créatifs peuvent adopter des formats plus visuels, mais, en général, le modèle traditionnel est le plus indiqué.', 'استخدم نموذجًا بسيطًا ومنظّمًا بخطوط واضحة. يمكن للمجالات الإبداعية أن تعتمد أشكالًا بصرية أكثر، لكن النموذج التقليدي هو الأنسب عمومًا.'] },
      { texto: 'Estruture bem as seções: dados pessoais (sem RG, CPF ou foto), objetivo profissional, formação, experiências, cursos complementares e competências.',
        trad: ['Structure the sections well: personal details (no RG, CPF or photo), career objective, education, experience, additional courses and skills.', 'Estructura bien las secciones: datos personales (sin RG, CPF ni foto), objetivo profesional, formación, experiencias, cursos complementarios y competencias.', 'Structurez bien les rubriques : données personnelles (sans RG, CPF ni photo), objectif professionnel, formation, expériences, cours complémentaires et compétences.', 'نظّم الأقسام جيدًا: البيانات الشخصية (دون RG أو CPF أو صورة)، والهدف المهني، والدراسة، والخبرات، والدورات الإضافية، والمهارات.'] },
      { texto: 'Limite o currículo a no máximo duas páginas, destacando o que é mais relevante.',
        trad: ['Limit the résumé to two pages at most, highlighting what is most relevant.', 'Limita el currículum a un máximo de dos páginas, destacando lo más relevante.', 'Limitez le CV à deux pages maximum, en mettant en valeur le plus important.', 'اجعل السيرة الذاتية في صفحتين على الأكثر، مع إبراز الأهم.'] },
      { texto: 'Mesmo quem ainda não tem experiência formal pode incluir estágios, voluntariado e habilidades técnicas ou comportamentais.',
        trad: ["Even people who don't have formal experience yet can include internships, volunteer work and technical or behavioral skills.", 'Incluso quien todavía no tiene experiencia formal puede incluir pasantías, voluntariado y habilidades técnicas o de comportamiento.', "Même les personnes qui n'ont pas encore d'expérience formelle peuvent inclure des stages, du bénévolat et des compétences techniques ou comportementales.", 'حتى من ليست لديه خبرة رسمية بعد يمكنه أن يذكر التدريب والعمل التطوعي والمهارات التقنية أو السلوكية.'] },
      { texto: 'Adapte o currículo para cada vaga, destacando experiências e cursos mais adequados.',
        trad: ['Adapt the résumé to each job, highlighting the most suitable experience and courses.', 'Adapta el currículum a cada vacante, destacando las experiencias y los cursos más adecuados.', "Adaptez le CV à chaque offre, en mettant en valeur les expériences et les cours les plus adaptés.", 'عدّل السيرة الذاتية حسب كل وظيفة، مع إبراز الخبرات والدورات الأنسب.'] },
      { texto: 'Prefira o envio em formato PDF, e revise sempre para evitar erros de português.',
        trad: ['Preferably send it as a PDF, and always proofread it to avoid mistakes in Portuguese.', 'Prefiere enviarlo en formato PDF y revísalo siempre para evitar errores de portugués.', "Envoyez-le de préférence en PDF et relisez-le toujours pour éviter les fautes de portugais.", 'يُفضَّل إرسالها بصيغة PDF، وراجعها دائمًا لتجنّب الأخطاء في اللغة البرتغالية.'] },
      { corte: true }
    ],
    credito: 'Augusto Soares, Sine Municipal. *Sine Municipal reforça importância de um bom currículo para conquistar vagas*. Prefeitura de Porto Velho, 7 ago. 2025.'
  },

  // ── 3. ESCUTA AÍ: ROSA NO SINE ── (voz sintética; texto só em português)
  escuta: {
    titulo: 'Rosa no Sine',
    orientacao: 'Ouça primeiro sem ler. Tente descobrir: o que a Rosa estudou? Que trabalho ela procura? Depois, toque em Mostrar texto e confira.',
    transcricao: [
      ['Atendente', 'Boa tarde! Seja bem-vinda ao Sine. Como posso ajudar?'],
      ['Rosa', 'Boa tarde! Estou procurando emprego.'],
      ['Atendente', 'Certo. Me fale um pouco da sua experiência.'],
      ['Rosa', 'Meu nome é Rosa Martínez e sou formada em administração de empresas. Trabalhei seis anos numa loja de móveis, em Caracas.'],
      ['Atendente', 'E o que a senhora fazia lá?'],
      ['Rosa', 'Eu era assistente administrativa. Cuidava das contas e fazia os pedidos aos fornecedores.'],
      ['Atendente', 'Que bom! A senhora sabe usar o computador?'],
      ['Rosa', 'Sei, sim. Eu usava planilhas todos os dias.'],
      ['Atendente', 'E quais idiomas a senhora fala?'],
      ['Rosa', 'Falo espanhol e estou estudando português.'],
      ['Atendente', 'Em que área a senhora quer trabalhar?'],
      ['Rosa', 'Na área administrativa.'],
      ['Atendente', 'Ótimo. A senhora trouxe o currículo?'],
      ['Rosa', 'Ainda não. Vou terminar hoje e volto amanhã.'],
      ['Atendente', 'Combinado! Até amanhã, dona Rosa.']
    ]
  },

  // ── 4. GRAMATICANDO: TRABALHEI OU TRABALHAVA? ──
  gramatica: {
    descricao: 'Para falar do trabalho no passado',
    titulo: 'Trabalhei ou trabalhava?',
    tema: 'trabalhei e trabalhava',
    explicacao: 'Para dizer um fato que <b>começou e terminou</b>, usamos <b>trabalhei</b>. Para contar a <b>rotina</b> de antes, usamos <b>trabalhava</b>.',
    formas: 'fato terminado: <b>trabalhei, atendi, fiz</b> · rotina de antes: <b>trabalhava, atendia, fazia</b>',
    contexto: 'Ao falar da sua experiência',
    exemplos: [
      { texto: 'Trabalhei seis anos numa loja.', destaque: 'Trabalhei' },
      { texto: 'Eu usava planilhas todos os dias.', destaque: 'usava' },
      { texto: 'Fiz um curso técnico em 2016.', destaque: 'Fiz' },
      { texto: 'Eu atendia clientes pela manhã.', destaque: 'atendia' }
    ],
    pergunta: 'O Samir ficou na empresa de 2019 a 2024 e saiu. O que ele diz?',
    opcoes: [
      { texto: '"Trabalhei cinco anos na empresa."', certa: true, retorno: 'Isso! O trabalho começou e terminou: "trabalhei".' },
      { texto: '"Trabalhava cinco anos na empresa."', certa: false, retorno: 'Quase! É um período terminado. Use "trabalhei".' }
    ],
    sucesso: '<b>Muito bem!</b> Agora você sabe falar da sua experiência.',
    promptExemplos: 'Atue como meu tutor de português. Me dê 4 exemplos simples com "trabalhei" e "trabalhava", sobre experiências de trabalho de personagens inventados.',
    promptLingua: 'Sou imigrante no Brasil. Explique quando usar "trabalhei" e "trabalhava" em português, comparando com o meu idioma nativo {idioma}.',
    promptTeste: 'Escrevi esta frase: "[DIGITE SUA FRASE AQUI]". Ela está correta e natural? Explique com gentileza.'
  },

  // ── 5. A LINHA DO TEMPO: A TRAJETÓRIA DO SAMIR ── (aviso sempre visível; só sobre o Samir; a ficha aparece antes dos campos)
  // Os começos de frase e os exemplos ficam em português, de propósito: são o modelo para a escrita.
  // Blocos do fim ("Formação e experiência", "Hoje", "Planos") e o nome do texto final: sugestão do Code, aprovada com o plano em 10/12/2026.
  linha: {
    titulo: 'A trajetória do Samir',
    produto: 'trajetória profissional do Samir',
    situacao: 'O Samir vai montar o currículo. Leia a ficha e conte a trajetória profissional dele.',
    situacaoTrad: ['Samir is going to put together his résumé. Read the information sheet and describe his career path.',
      'Samir va a armar su currículum. Lee la ficha y cuenta su trayectoria profesional.',
      'Samir va faire son CV. Lisez la fiche et racontez son parcours professionnel.',
      'سيُعدّ سمير سيرته الذاتية. اقرأ البطاقة وتحدّث عن مسيرته المهنية.'],
    aviso: ['Escreva sobre o Samir. Não escreva seus dados.', "Write about Samir. Don't write your own information.", 'Escribe sobre Samir. No escribas tus datos.', "Écrivez sur Samir. N'écrivez pas vos données.", 'اكتب عن سمير. لا تكتب بياناتك.'],
    ficha: FICHA_SAMIR_CV,
    perguntas: [
      { tempo: 'passado', pergunta: 'O Samir estudou… / Ele trabalhou como…', exemplo: 'Exemplo: De 2019 a 2024, ele trabalhou como eletricista.', bloco: 'Formação e experiência' },
      { tempo: 'presente', pergunta: 'Hoje, ele…', exemplo: 'Exemplo: Hoje, ele estuda português.', bloco: 'Hoje' },
      { tempo: 'futuro', pergunta: 'Ele quer… / Ele vai…', exemplo: 'Exemplo: Ele vai fazer um curso de segurança elétrica.', bloco: 'Planos' }
    ]
  },

  // ── 6. DITADO INVERSO: A APRESENTAÇÃO DO SAMIR ── (aviso sempre visível)
  ditado: {
    objetivo: 'treinar uma apresentação profissional.',
    objetivoTrad: ['Practice a professional introduction.', 'Practicar una presentación profesional.', "S'entraîner à se présenter de façon professionnelle.", 'التدرّب على تقديم النفس مهنيًا.'],
    cenario: 'você é o Samir e se apresenta numa empresa.',
    cenarioTrad: ['You are Samir, introducing yourself at a company.', 'Eres Samir y te presentas en una empresa.', 'Vous êtes Samir et vous vous présentez dans une entreprise.', 'أنت سمير وتعرّف بنفسك في شركة.'],
    aviso: ['Use os dados do Samir. Não fale os seus dados.', "Use Samir's information. Don't say your own information.", 'Usa los datos de Samir. No digas tus datos.', 'Utilisez les informations de Samir. Ne dites pas vos propres informations.', 'استخدم بيانات سمير. لا تقل بياناتك.'],
    frases: [
      // O reconhecimento de fala aceita outras escritas do sobrenome "Haddad".
      { texto: 'Meu nome é Samir Haddad e sou eletricista.', trad: ["My name is Samir Haddad and I'm an electrician.", 'Me llamo Samir Haddad y soy electricista.', "Je m'appelle Samir Haddad et je suis électricien.", 'اسمي سمير حداد وأنا كهربائي.'],
        aceitar: ['Meu nome é Samir Hadad e sou eletricista.', 'Meu nome é Samir Hadade e sou eletricista.', 'Meu nome é Samir Adad e sou eletricista.', 'Meu nome é Samir Haddadi e sou eletricista.'] },
      { texto: 'Fiz um curso técnico em Damasco.', trad: ['I took a technical course in Damascus.', 'Hice un curso técnico en Damasco.', "J'ai fait une formation technique à Damas.", 'درست دورة تقنية في دمشق.'] },
      { texto: 'Trabalhei cinco anos numa empresa.', trad: ['I worked at a company for five years.', 'Trabajé cinco años en una empresa.', "J'ai travaillé cinq ans dans une entreprise.", 'عملت خمس سنوات في شركة.'],
        aceitar: ['Trabalhei 5 anos numa empresa.'] },
      { texto: 'Falo árabe e inglês e estou aprendendo português.', trad: ["I speak Arabic and English and I'm learning Portuguese.", 'Hablo árabe e inglés y estoy aprendiendo portugués.', "Je parle arabe et anglais et j'apprends le portugais.", 'أتكلم العربية والإنجليزية وأتعلّم البرتغالية.'] },
      { texto: 'Procuro uma vaga de eletricista.', trad: ["I'm looking for a job as an electrician.", 'Busco un empleo de electricista.', "Je cherche un poste d'électricien.", 'أبحث عن وظيفة كهربائي.'] }
    ],
    // Dicas que aparecem quando o sistema não reconhece a palavra.
    dicas: {
      'eletricista': '“eletricista”: acento no “cis” → e-le-tri-SIS-ta.',
      'técnico': '“técnico”: costuma ganhar um “i” depois do “c” → TÉ-ki-ni-ku.',
      'trabalhei': '“trabalhei”: o “lh” é um som só, parecido com “li” rápido → tra-ba-LHEI.'
    }
  },

  // ── 7. GERADOR DE PORTFÓLIO: O CURRÍCULO ── (modo "curriculo", só nesta aula)
  // Nome, telefone, e-mail e cidade do Samir vêm preenchidos e travados. NADA é salvo: os textos não vão
  // para o aparelho nem para o relatório e somem ao fechar ou recarregar a página. Só o "concluído" fica salvo.
  // O modelo em Word (modelo-curriculo-acolhe.docx, na pasta principal) é sempre o mesmo, em branco:
  // nunca leva os dados do Samir nem o que o estudante escreveu.
  // Os nomes dos campos e o modelo em Word ficam em português, de propósito: são o vocabulário da aula.
  portfolio: {
    titulo: 'O currículo do Samir',
    modo: 'curriculo',
    orientacao: 'Monte o currículo do Samir com a ficha. Depois, baixe o modelo em Word e faça o seu, fora do Acolhe.',
    orientacaoTrad: ["Put together Samir's résumé using the information sheet. Then download the Word template and make your own, outside Acolhe.", 'Arma el currículum de Samir con la ficha. Después, descarga el modelo en Word y haz el tuyo, fuera de Acolhe.', 'Faites le CV de Samir avec la fiche. Ensuite, téléchargez le modèle Word et faites le vôtre, en dehors d\'Acolhe.', 'أعدّ السيرة الذاتية لسمير باستخدام البطاقة. بعد ذلك، نزّل نموذج Word وأعدّ سيرتك الذاتية خارج Acolhe.'],
    aviso: ['Escreva só os dados do Samir. Nada fica salvo: o texto some quando você fecha a página.', "Write only Samir's information. Nothing is saved: the text disappears when you close the page.", 'Escribe solo los datos de Samir. No se guarda nada: el texto desaparece cuando cierras la página.', "Écrivez seulement les informations de Samir. Rien n'est enregistré : le texte disparaît quand vous fermez la page.", 'اكتب بيانات سمير فقط. لا يُحفظ أي شيء: يختفي النص عندما تغلق الصفحة.'],
    ficha: FICHA_SAMIR_CV,
    nome: 'Samir Haddad',
    fixos: [['Telefone', '(31) 98765-4321'], ['E-mail', 'samir.haddad@email.com'], ['Cidade', 'Belo Horizonte/MG']],
    campos: [
      { rotulo: 'Objetivo profissional', dica: 'Trabalhar como…', linhas: 2, dicaTrad: ['To work as a…', 'Trabajar como…', 'Travailler comme…', 'العمل كـ…'] },
      { rotulo: 'Formação', dica: 'Curso, cidade, país e anos', linhas: 2, dicaTrad: ['Course, city, country and years', 'Curso, ciudad, país y años', 'Formation, ville, pays et années', 'الدراسة والمدينة والبلد والسنوات'] },
      { rotulo: 'Experiência profissional', dica: 'Cargo, empresa, anos e o que ele fazia. Comece pela mais recente.', linhas: 5, dicaTrad: ['Job title, company, years and what he did. Start with the most recent.', 'Cargo, empresa, años y lo que hacía. Empieza por la más reciente.', "Poste, entreprise, années et ce qu'il faisait. Commencez par la plus récente.", 'المنصب والشركة والسنوات وما كان يفعله. ابدأ بالأحدث.'] },
      { rotulo: 'Cursos complementares', dica: 'O curso que ele faz hoje', linhas: 2, dicaTrad: ['The course he is taking now', 'El curso que hace hoy', "La formation qu'il suit actuellement", 'الدورة التي يدرسها الآن'] },
      { rotulo: 'Habilidades', dica: 'O que ele sabe fazer bem', linhas: 2, dicaTrad: ['What he does well', 'Lo que sabe hacer bien', "Ce qu'il sait bien faire", 'ما يجيد فعله'] },
      { rotulo: 'Idiomas', dica: 'Idioma e nível', linhas: 2, dicaTrad: ['Language and level', 'Idioma y nivel', 'Langue et niveau', 'اللغة والمستوى'] }
    ],
    modeloWord: 'modelo-curriculo-acolhe.docx',
    modeloTexto: 'Abra o arquivo no Word ou no Google Docs. Troque cada parte entre colchetes [ ] pelas suas informações. No fim, salve em PDF.',
    modeloTextoTrad: ['Open the file in Word or Google Docs. Replace each part in brackets [ ] with your information. At the end, save it as a PDF.', 'Abre el archivo en Word o en Google Docs. Cambia cada parte entre corchetes [ ] por tu información. Al final, guárdalo en PDF.', 'Ouvrez le fichier dans Word ou Google Docs. Remplacez chaque partie entre crochets [ ] par vos informations. À la fin, enregistrez en PDF.', 'افتح الملف في Word أو Google Docs. استبدل كل جزء بين القوسين [ ] بمعلوماتك. في النهاية، احفظه بصيغة PDF.']
  },

  // ── 8. PONTO DE CHEGADA ── (escala e mensagens: as mesmas das outras aulas)
  chegada: {
    tarefas: [
      { tarefa: 'Eu consigo contar uma trajetória profissional.', revisar: ['gram', 'linha'],
        trad: ['I can describe a career path.', 'Puedo contar una trayectoria profesional.', 'Je peux raconter un parcours professionnel.', 'أستطيع أن أتحدث عن مسيرة مهنية.'] },
      { tarefa: 'Eu consigo me apresentar profissionalmente.', revisar: ['escuta', 'ditado'],
        trad: ['I can introduce myself professionally.', 'Puedo presentarme profesionalmente.', 'Je peux me présenter de façon professionnelle.', 'أستطيع أن أعرّف بنفسي مهنيًا.'] },
      { tarefa: 'Eu consigo preencher um currículo brasileiro.', revisar: ['palavras', 'leitura', 'portfolio'],
        trad: ['I can fill out a Brazilian résumé.', 'Puedo completar un currículum brasileño.', 'Je peux remplir un CV brésilien.', 'أستطيع أن أملأ سيرة ذاتية برازيلية.'] }
    ]
  }
});

// ════════════════════════════════════════════════════════════════════
// SEQUÊNCIA DIDÁTICA · Português para Sobrevivência (só no Modo Professor)
// O pré-requisito do alfabeto latino aparece sozinho no Público-alvo.
// Pendência: nível de referência no público-alvo (QECR, Celpe-Bras ou nenhum), a definir.
// ════════════════════════════════════════════════════════════════════
definirSequencia('sob', {
  objetivo: 'Desenvolver a comunicação imediata em situações de chegada ao Brasil, de modo que o estudante consiga cumprimentar, apresentar-se, pedir ajuda em emergências e expressar necessidades básicas.',
  // Ao final da trilha, o estudante consegue:
  objetivosComunicativos: [
    { texto: 'Navegar no Acolhe, usar a IA com responsabilidade e organizar o próprio estudo.' },
    { texto: 'Cumprimentar, despedir-se e apresentar-se, informando dados pessoais e de contato básicos, em situações formais e informais.' },
    { texto: 'Compreender e responder às perguntas mais frequentes na fronteira ou no aeroporto, principalmente no controle migratório.' },
    { texto: 'Pedir repetição, esclarecimento e ajuda quando não compreender algo, no dia a dia e em situações de urgência.' }
  ],
  publico: [
    'Pessoas migrantes e em situação de refúgio, recém-chegadas ou em fase inicial de aprendizagem do português.',
    'Letramento digital de nível intermediário: a pessoa usa o celular, mas não precisa conhecer o ambiente.'
  ],
  ordem: [
    { texto: '**Aula 0 · Porta de entrada: aprendendo a aprender.** Capacitar o estudante a navegar no ambiente virtual, utilizar seus recursos tecnológicos e de Inteligência Artificial e adotar estratégias de estudo, desenvolvendo o letramento digital e favorecendo sua autonomia no percurso de aprendizagem do português.' },
    { texto: '**Aula 1 · Primeiro contato: saudações e apresentação pessoal.** Cumprimentar, despedir-se e apresentar-se, informando dados pessoais e de contato básicos e adequando a linguagem a situações formais e informais.' },
    { texto: '**Aula 2 · Chegada ao Brasil: fronteira e aeroporto.** Compreender as perguntas e orientações mais frequentes na fronteira ou aeroporto, principalmente no controle migratório e respondê-las, fornecendo as informações solicitadas na entrada no país.' },
    { texto: '**Aula 3 · Estratégias de comunicação e pedidos de ajuda.** Utilizar estratégias para pedir repetição, esclarecimento e ajuda quando não compreender algo, em situações cotidianas e de urgência.' }
  ],
  tempo: '4 horas (4 aulas de 60 minutos)',   // a declaração de participação lê "4 horas" como carga horária
  habilidades: ['compreensão oral', 'compreensão escrita', 'produção oral', 'produção escrita'],
  habilidadesPorAula: [
    '**Compreensão oral:** Aula 0 (Escuta aí) · Aula 1 (Escuta aí) · Aula 2 (Escuta aí) · Aula 3 (Escuta aí)',
    '**Compreensão escrita:** Aula 0 (Leituras, Explica pra mim) · Aula 1 (Diálogos) · Aula 2 (Palavras-chave: placas) · Aula 3 (Do livro para a rua)',
    '**Produção oral:** Aula 0 (opcional: conversa por voz com a IA) · Aula 1 (Ditado Inverso, Simulação) · Aula 2 (Simulação) · Aula 3 (Ditado Inverso, Simulação)',
    '**Produção escrita:** Aula 0 (não trabalha) · Aula 1 (Simulação por texto) · Aula 2 (Simulação por texto) · Aula 3 (Simulação por texto)'
  ]
});
