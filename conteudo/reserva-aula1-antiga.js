// RESERVA: conteúdo da Aula 1 antiga de Português para Sobrevivência (aula "m1").
// Saiu da Aula 1 em 02/12/2026, quando entrou a Aula 1 nova ("Primeiro contato").
// Este arquivo NÃO é carregado pelo site. Ele só guarda o conteúdo para usar depois:
// - "Pode repetir, por favor?" e "Eu não entendo." (Palavras-chave) e as três frases
//   do Ditado inverso (sou imigrante / vou abrir o tradutor / pode falar mais devagar) → Aula 3.
// - O Do livro para a rua (a gente, tô, pro, "quanto é esse aqui?") → trilha Saúde ou Vida na Cidade.
// As traduções em árabe das palavras-chave continuam em conteudo/aulas.js (lista AR).

var RESERVA_AULA1_ANTIGA = {
  // Palavras-chave (w), Diálogo (d) e Quiz (q), como estavam em conteudo/aulas.js
  aula:
{id:"m1",t:"Português para Sobrevivência",s:"Cumprimentar e dizer quem você é",goal:"Eu consigo dizer meu nome, de onde venho e perguntar o nome de outra pessoa.",
w:[["Oi! / Olá!","Hi! / Hello!","¡Hola!","Salut ! / Bonjour !"],["Bom dia","Good morning","Buenos días","Bonjour"],["Meu nome é…","My name is…","Mi nombre es…","Je m’appelle…"],["Qual é o seu nome?","What is your name?","¿Cómo te llamas?","Comment vous appelez-vous ?"],["Eu sou da Venezuela.","I am from Venezuela.","Soy de Venezuela.","Je viens du Venezuela."],["Muito prazer!","Nice to meet you!","¡Mucho gusto!","Enchanté(e) !"],["Eu moro em…","I live in…","Vivo en…","J’habite à…"],["Pode repetir, por favor?","Can you repeat, please?","¿Puede repetir, por favor?","Pouvez-vous répéter, s’il vous plaît ?"],["Eu não entendo.","I don’t understand.","No entiendo.","Je ne comprends pas."]],
d:[["Ana","Bom dia! Qual é o seu nome?"],["Você","Bom dia! Meu nome é Samir. E o seu?"],["Ana","Meu nome é Ana. Muito prazer!"],["Você","Muito prazer! Eu sou da Síria."],["Ana","Que bom! Você mora aqui perto?"],["Você","Sim, eu moro no bairro Centro."]],
q:[["Como você pergunta o nome de alguém?",["Qual é o seu nome?","Onde você mora?","Quantos anos você tem?"],0],["O que você diz depois de conhecer alguém?",["Tchau","Muito prazer!","Com licença"],1],["Você não entendeu. O que diz?",["Eu moro aqui.","Bom dia!","Pode repetir, por favor?"],2]]},
  // Traduções do Diálogo (inglês, espanhol, francês, árabe)
  dialogoTrad: [['Good morning! What is your name?','¡Buenos días! ¿Cómo te llamas?','Bonjour ! Comment vous appelez-vous ?','صباح الخير! ما اسمك؟'],['Good morning! My name is Samir. And yours?','¡Buenos días! Me llamo Samir. ¿Y el tuyo?','Bonjour ! Je m’appelle Samir. Et vous ?','صباح الخير! اسمي سمير. وأنت؟'],['My name is Ana. Nice to meet you!','Me llamo Ana. ¡Mucho gusto!','Je m’appelle Ana. Enchantée !','اسمي آنا. تشرفت بمعرفتك!'],['Nice to meet you! I am from Syria.','¡Mucho gusto! Soy de Siria.','Enchanté ! Je viens de Syrie.','تشرفت بمعرفتك! أنا من سوريا.'],['Great! Do you live nearby?','¡Qué bien! ¿Vives cerca de aquí?','Super ! Vous habitez près d’ici ?','رائع! هل تسكن قريبًا من هنا؟'],['Yes, I live in the Centro neighborhood.','Sí, vivo en el barrio Centro.','Oui, j’habite dans le quartier Centro.','نعم، أسكن في حي سنترو.']],
  // Traduções das perguntas do Quiz
  quizTrad: [['How do you ask someone’s name?','¿Cómo preguntas el nombre de alguien?','Comment demandez-vous le nom de quelqu’un ?','كيف تسأل عن اسم شخص ما؟'],['What do you say after meeting someone?','¿Qué dices después de conocer a alguien?','Que dites-vous après avoir rencontré quelqu’un ?','ماذا تقول بعد التعرف على شخص؟'],['You did not understand. What do you say?','No entendiste. ¿Qué dices?','Vous n’avez pas compris. Que dites-vous ?','لم تفهم. ماذا تقول؟']],
  // Do livro para a rua (chave) e Ditado inverso, como estavam em conteudo/atividades.js
  atividades: {
  // ── Português para Sobrevivência, Aula 1 ──────────────────────────────
  m1: {
    chave: {
      objetivo: 'virar a “chave” da comunicação rígida dos livros para o português espontâneo das ruas e dos serviços de saúde e comércio.',
      frases: [
        {
          livro: 'Nós precisamos de informações na recepção.',
          livroTrad: ['We need information at the reception desk.', 'Necesitamos información en la recepción.', 'Nous avons besoin d’informations à la réception.', 'نحتاج إلى معلومات في مكتب الاستقبال.'],
          rua: 'A gente precisa de informação no balcão.',
          ruaTrad: ['We need information at the counter (casual).', 'Necesitamos información en el mostrador (informal).', 'On a besoin d’informations au guichet (familier).', 'نحتاج إلى معلومة عند الشباك (بلهجة عامية).'],
          situacao: 'Você está conversando com a vizinha no portão.',
          situacaoTrad: ['You are chatting with your neighbor at the gate.', 'Estás conversando con la vecina en el portón.', 'Vous discutez avec la voisine au portail.', 'أنت تتحدث مع جارتك عند البوابة.'],
          opcoes: ['Nós vamos ao posto de saúde amanhã.', 'A gente vai no postinho amanhã.'],
          opcoesTrad: [
            ['We are going to the health clinic tomorrow.', 'Vamos al centro de salud mañana.', 'Nous allons au centre de santé demain.', 'سنذهب إلى المركز الصحي غدًا.'],
            ['We are going to the little clinic tomorrow (casual).', 'Vamos al centro de salud mañana (informal).', 'On va au petit centre de santé demain (familier).', 'سنذهب إلى المركز الصحي غدًا (بلهجة عامية).']
          ],
          certa: 1,
          porque: 'Entre vizinhos, o jeito natural é “a gente vai no postinho”.',
          dica: '“A gente” usa o verbo igual a “ele/ela”: a gente vai, a gente sabe, a gente precisa.'
        },
        {
          livro: 'Eu estou com dor de cabeça.',
          livroTrad: ['I have a headache.', 'Tengo dolor de cabeza.', 'J’ai mal à la tête.', 'عندي صداع.'],
          rua: 'Tô com dor de cabeça.',
          ruaTrad: ['I have a headache (casual).', 'Tengo dolor de cabeza (informal).', 'J’ai mal à la tête (familier).', 'عندي صداع (بلهجة عامية).'],
          situacao: 'Você está no postinho e a recepcionista pergunta o que você está sentindo.',
          situacaoTrad: ['You are at the clinic and the receptionist asks what you are feeling.', 'Estás en el centro de salud y la recepcionista te pregunta qué sientes.', 'Vous êtes au centre de santé et la réceptionniste demande ce que vous ressentez.', 'أنت في المركز الصحي وموظفة الاستقبال تسألك ماذا تشعر.'],
          opcoes: ['Tô com dor de cabeça.', 'Eu me encontro com dor de cabeça.'],
          opcoesTrad: [
            ['I have a headache (casual).', 'Tengo dolor de cabeza (informal).', 'J’ai mal à la tête (familier).', 'عندي صداع (بلهجة عامية).'],
            ['I find myself with a headache (very stiff).', 'Me encuentro con dolor de cabeza (muy rígido).', 'Je me trouve avec un mal de tête (très rigide).', 'أجد نفسي مصابًا بصداع (صيغة متكلفة).']
          ],
          certa: 0,
          porque: 'No dia a dia, “estou” vira “tô” (e “está” vira “tá”). Na escrita formal, use “estou”.'
        },
        {
          livro: 'Eu preciso ir para o mercado.',
          livroTrad: ['I need to go to the supermarket.', 'Necesito ir al supermercado.', 'Je dois aller au supermarché.', 'أحتاج إلى الذهاب إلى السوق.'],
          rua: 'Preciso ir pro mercado.',
          ruaTrad: ['I need to go to the market (casual).', 'Necesito ir al mercado (informal).', 'Je dois aller au marché (familier).', 'أحتاج إلى الذهاب إلى السوق (بلهجة عامية).'],
          situacao: 'Você está falando com um colega de aula na saída.',
          situacaoTrad: ['You are talking to a classmate at the exit.', 'Estás hablando con un compañero de clase a la salida.', 'Vous parlez avec un camarade de classe à la sortie.', 'أنت تتحدث مع زميل في الصف عند الخروج.'],
          opcoes: ['Necessito dirigir-me ao mercado agora.', 'Preciso ir pro mercado agora.'],
          opcoesTrad: [
            ['I must proceed to the market now (very stiff).', 'Necesito dirigirme al mercado ahora (muy rígido).', 'Je dois me rendre au marché maintenant (très rigide).', 'أحتاج إلى التوجه إلى السوق الآن (صيغة متكلفة).'],
            ['I need to go to the market now (casual).', 'Necesito ir al mercado ahora (informal).', 'Je dois aller au marché maintenant (familier).', 'أحتاج إلى الذهاب إلى السوق الآن (بلهجة عامية).']
          ],
          certa: 1,
          porque: '“Pra” é “para” e “pro” é “para o”. Todo mundo fala assim.'
        },
        {
          livro: 'Por favor, quanto custa este produto?',
          livroTrad: ['Please, how much does this product cost?', 'Por favor, ¿cuánto cuesta este producto?', 'S’il vous plaît, combien coûte ce produit ?', 'من فضلك، كم سعر هذا المنتج؟'],
          rua: 'Quanto é esse aqui?',
          ruaTrad: ['How much is this one?', '¿Cuánto es este?', 'C’est combien celui-ci ?', 'بكم هذا؟'],
          situacao: 'Você está no mercadinho do bairro, na frente das frutas.',
          situacaoTrad: ['You are at the neighborhood market, in front of the fruit.', 'Estás en el mercadito del barrio, frente a las frutas.', 'Vous êtes à l’épicerie du quartier, devant les fruits.', 'أنت في سوق الحي الصغير أمام الفاكهة.'],
          opcoes: ['Quanto é esse aqui?', 'Qual é o valor deste produto, por gentileza?'],
          opcoesTrad: [
            ['How much is this one?', '¿Cuánto es este?', 'C’est combien celui-ci ?', 'بكم هذا؟'],
            ['What is the value of this product, please? (very formal)', '¿Cuál es el valor de este producto, por gentileza? (muy formal)', 'Quelle est la valeur de ce produit, je vous prie ? (très formel)', 'ما قيمة هذا المنتج، لو تكرمت؟ (رسمي جدًا)']
          ],
          certa: 0,
          porque: 'No comércio, apontar e dizer “esse aqui” funciona muito bem.'
        }
      ]
    },

    ditado: {
      objetivo: 'treinar frases essenciais de autonomia usando o microfone do seu celular.',
      cenario: 'você está em um atendimento (no posto de saúde, no mercado ou na rua) e a outra pessoa começou a falar muito rápido. Para não ficar sem saber o que fazer, use uma estratégia de comunicação.',
      frases: [
        { texto: 'Com licença, sou imigrante e ainda estou aprendendo português.', trad: ['Excuse me, I am an immigrant and I am still learning Portuguese.', 'Con permiso, soy inmigrante y todavía estoy aprendiendo portugués.', 'Excusez-moi, je suis immigré(e) et j’apprends encore le portugais.', 'عذرًا، أنا مهاجر وما زلت أتعلم البرتغالية.'] },
        { texto: 'Por favor, espere um momento. Vou abrir o tradutor para me ajudar.', trad: ['Please wait a moment. I will open the translator to help me.', 'Por favor, espere un momento. Voy a abrir el traductor para ayudarme.', 'Veuillez patienter un instant. Je vais ouvrir le traducteur pour m’aider.', 'من فضلك انتظر لحظة. سأفتح المترجم ليساعدني.'] },
        { texto: 'Pode falar um pouco mais devagar, por favor?', trad: ['Can you speak a little slower, please?', '¿Puede hablar un poco más despacio, por favor?', 'Pouvez-vous parler un peu plus lentement, s’il vous plaît ?', 'هل يمكنك أن تتكلم ببطء أكثر قليلًا، من فضلك؟'] }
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
        'pode': '“pode”: faça o O bem arredondado → PO-di.'
      }
    }
  },
}
};
