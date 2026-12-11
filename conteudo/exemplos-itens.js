// EXEMPLOS SÓ PARA TESTE dos itens novos.
// Esta trilha só aparece quando o endereço do site termina com ?teste
// (por exemplo: https://seu-site/?teste). Nenhum estudante a vê.
// Pode apagar este arquivo quando não precisar mais dos exemplos.

if (/[?&]teste\b/.test(location.search)) {
  TR.push({ id: 'teste', t: 'Itens em teste', d: 'Exemplos dos itens novos. Só aparece com ?teste no endereço.', aulas: [{ id: 'teste1', t: 'Aula 1', dev: true }, { id: 'teste2', t: 'Aula 2', dev: true }, { id: 'teste3', t: 'Aula 3', dev: true }] });

  definirSequencia('teste', {
    objetivo: 'Testar a Sequência Didática.',
    objetivosComunicativos: 'Exemplo de objetivos comunicativos.',
    publico: 'Exemplo de público-alvo.',
    ordem: 'Aula 1 → Aula 2 → Aula 3',
    tempo: '3 encontros de 50 minutos',
    habilidades: ['compreensão oral', 'produção oral']
  });

  adicionarAula('teste', {
    id: 'teste1',
    titulo: 'Exemplo: na farmácia',
    meta: 'Testar Palavras-chave com associação, Flashcards, Escuta aí e Vídeo.',

    plano: {
      objetivo: 'Testar o Plano de aula com as três etapas.',
      materiais: 'Celular ou computador.',
      tempo: '50 minutos',
      aquecimento: 'Exemplo de aquecimento.', tempoAquecimento: '10 min',
      desenvolvimento: 'Exemplo de desenvolvimento.', tempoDesenvolvimento: '30 min',
      fechamento: 'Exemplo de fechamento.'
    },

    palavras: [
      ['farmácia', 'pharmacy', 'farmacia', 'pharmacie', 'صيدلية'],
      ['remédio', 'medicine', 'medicamento', 'médicament', 'دواء'],
      ['receita', 'prescription', 'receta', 'ordonnance', 'وصفة طبية'],
      ['febre', 'fever', 'fiebre', 'fièvre', 'حمى']
    ],

    associacao: {
      pares: [
        { palavra: 'farmácia', icone: 'farmacia' },
        { palavra: 'remédio', icone: 'remedio' },
        { palavra: 'febre', icone: 'febre' },
        { palavra: 'receita', significado: 'papel do médico que indica o remédio' }
      ]
    },

    flashcards: {
      orientacao: 'Olhe a imagem, pense na palavra e vire o cartão para conferir.',
      cartoes: [
        ['farmacia', 'farmácia', 'pharmacy', 'farmacia', 'pharmacie', 'صيدلية'],
        ['remedio', 'remédio', 'medicine', 'medicamento', 'médicament', 'دواء'],
        ['febre', 'febre', 'fever', 'fiebre', 'fièvre', 'حمى'],
        ['medico', 'médico', 'doctor', 'médico', 'médecin', 'طبيب']
      ]
    },

    escuta: {
      titulo: 'No balcão',
      orientacao: 'O que a cliente precisa comprar?',
      transcricao: [
        ['Atendente', 'Bom dia! Posso ajudar?'],
        ['Cliente', 'Bom dia! Preciso de um remédio para febre.'],
        ['Atendente', 'Tem receita?'],
        ['Cliente', 'Não tenho.']
      ]
    },

    video: {
      titulo: 'Exemplo de vídeo',
      youtube: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
      orientacao: 'Vídeo só para testar o item. Troque pelo vídeo da aula.',
      observar: ['Onde a pessoa está?', 'O que ela mostra?']
    },

    escuta2: {
      titulo: 'Um aviso',
      transcricao: [
        ['', 'A farmácia abre às oito horas e fecha às dez da noite.']
      ]
    }
  });

  adicionarAula('teste', {
    id: 'teste2',
    titulo: 'Exemplo: associação com traduções',
    meta: 'Testar a associação que usa as traduções do idioma de apoio.',
    // Plano no formato antigo, para testar que a "Sugestão de condução" continua aparecendo.
    plano: { objetivo: 'Testar o formato antigo.', conducao: 'Exemplo de sugestão de condução (campo antigo).' },
    palavras: [
      ['Oi', 'Hi', 'Hola', 'Salut', 'مرحبا'],
      ['Obrigado', 'Thank you', 'Gracias', 'Merci', 'شكرا'],
      ['Por favor', 'Please', 'Por favor', "S'il vous plaît", 'من فضلك'],
      ['Tchau', 'Bye', 'Chao', 'Au revoir','مع السلامة']
    ],
    associacao: true
  });

  adicionarAula('teste', {
    id: 'teste3',
    titulo: 'Exemplo: os outros itens novos',
    meta: 'Testar Leitura, Mundo Real, Explica pra mim, Na ponta da língua, Gerador de Portfólio e Ponto de chegada.',

    leitura: {
      titulo: 'A farmácia no Brasil',
      icone: 'farmacia',
      paragrafos: [
        'No Brasil, a farmácia vende remédios e também produtos de higiene.',
        'Alguns remédios só podem ser comprados com receita do médico. O farmacêutico pode tirar dúvidas sobre como tomar o remédio.'
      ]
    },

    ponta: {
      titulo: 'Sobre a leitura',
      sobre: 'leitura',
      questoes: [
        { pergunta: 'O que a farmácia vende?', trad: ['What does the pharmacy sell?', '¿Qué vende la farmacia?', 'Que vend la pharmacie ?', 'ماذا تبيع الصيدلية؟'],
          opcoes: ['Remédios e produtos de higiene', 'Só comida', 'Roupas'], certa: 0 },
        { pergunta: 'Todos os remédios precisam de receita.', trad: ['All medicines need a prescription.', 'Todos los medicamentos necesitan receta.', 'Tous les médicaments ont besoin d’une ordonnance.', 'كل الأدوية تحتاج إلى وصفة طبية.'],
          vf: false, explicacao: 'Só alguns remédios precisam de receita.' }
      ]
    },

    mundo: {
      titulo: 'Serviços do governo',
      orientacao: 'Conheça o portal de serviços do governo federal.',
      links: [
        { nome: 'Portal gov.br', endereco: 'https://www.gov.br', tipo: 'site',
          roteiro: ['Abra o portal.', 'Procure o campo de busca.', 'Digite “CPF” e veja o que aparece.'] }
      ],
      depois: 'Anote uma palavra nova que você encontrou no site.'
    },

    professor: {
      dicas: [
        { item: 'explica', titulo: 'Exemplo de dica', texto: 'Texto de exemplo de uma dica de acolhimento, junto do item.' },
        { item: 'geral', titulo: 'Dica geral', texto: 'Uma dica com item "geral" aparece no topo da aula.' }
      ],
      ia: {
        explica: {
          orientacao: 'Exemplo de orientação ao professor.',
          comandos: [
            { titulo: 'Explicar mais devagar', texto: 'Explique de novo, com frases ainda mais curtas.' },
            'Faça uma lista com as datas e os valores do texto.'
          ],
          alertas: ['Exemplo de alerta sobre o uso da IA.']
        }
      },
      respostas: {
        leitura: [
          { tarefa: 'O que a farmácia vende?', resposta: 'Remédios e produtos de higiene.', comentario: 'Exemplo de comentário sobre o uso da língua.' }
        ],
        linha: [
          { tarefa: 'Que remédio você já tomou?', resposta: 'Eu tomei um remédio para febre.', comentario: 'Exemplo: passado com “tomei”.' }
        ]
      }
    },

    explica: {
      titulo: 'Receita médica',
      tipoTexto: 'uma receita médica',
      orientacao: 'Recebeu uma receita e não entendeu? Monte um prompt para uma IA explicar.'
    },

    linha: {
      titulo: 'Minha saúde',
      objetivo: 'praticar verbos no passado, presente e futuro.',
      produto: 'cartão de saúde',
      perguntas: [
        { tempo: 'passado', pergunta: 'Que remédio você já tomou?', trad: ['', '', '', ''], exemplo: 'Exemplo: Eu tomei um remédio para febre.', bloco: 'Histórico', inicio: 'Antes:' },
        { tempo: 'presente', pergunta: 'Você toma algum remédio hoje?', trad: ['', '', '', ''], exemplo: 'Exemplo: Eu tomo remédio para pressão.', bloco: 'Hoje', inicio: 'Agora:' }
      ]
    },

    portfolio: {
      titulo: 'Cartão de saúde',
      documento: 'Meu cartão de saúde',
      orientacao: 'Preencha o que quiser. Depois, gere o cartão para imprimir ou guardar no celular.',
      campos: [
        { rotulo: 'Nome', exemplo: 'Exemplo: Samir Haddad' },
        { rotulo: 'Contato de emergência', exemplo: 'Nome e telefone de uma pessoa de confiança' },
        { rotulo: 'Alergias', exemplo: 'Exemplo: alergia a dipirona', linhas: 3 }
      ],
      linhaDoTempo: true
    },

    chegada: {
      tarefas: [
        { tarefa: 'Eu consigo entender um texto curto sobre a farmácia.', revisar: 'leitura' },
        { tarefa: 'Eu consigo dizer se preciso de receita.', revisar: 'ponta' },
        { tarefa: 'Eu consigo usar o portal gov.br.', revisar: 'mundo' }
      ]
    }
  });
}
