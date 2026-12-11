// RESERVA: conteúdo da Aula 1 antiga da trilha Saúde (aula "m3", "Cadastro no Postinho de Saúde (UBS)").
// Saiu da trilha em 04/12/2026, quando entraram as Aulas 1, 2 e 3 novas de Saúde.
// Este arquivo NÃO é carregado pelo site. Guardado para reaproveitar (sintomas, alergia, gerúndio, cadastro na UBS).
// As traduções em árabe das palavras-chave continuam em conteudo/aulas.js (lista AR).

var RESERVA_SAUDE_M3 = {
  // Palavras-chave (w), Diálogo (d) e Quiz (q), como estavam em conteudo/aulas.js
  aula:
{id:"m3",t:"Saúde",s:"Posto de saúde e consultas",goal:"Eu consigo explicar onde dói e pedir ajuda em um posto de saúde.",
w:[["posto de saúde","health clinic","centro de salud","centre de santé"],["médico / médica","doctor","médico / médica","médecin"],["Eu estou com dor.","I am in pain.","Tengo dolor.","J’ai mal."],["dor de cabeça","headache","dolor de cabeza","mal de tête"],["febre","fever","fiebre","fièvre"],["Estou grávida.","I am pregnant.","Estoy embarazada.","Je suis enceinte."],["Tenho alergia a…","I am allergic to…","Soy alérgico/a a…","Je suis allergique à…"],["remédio","medicine","medicamento","médicament"],["Preciso de um intérprete.","I need an interpreter.","Necesito un intérprete.","J’ai besoin d’un interprète."],["Emergência! Chame o SAMU: 192.","Emergency! Call SAMU: 192.","¡Emergencia! Llame al SAMU: 192.","Urgence ! Appelez le SAMU : 192."]],
d:[["Recepção","Bom dia. O que você está sentindo?"],["Você","Eu estou com febre e dor de cabeça."],["Recepção","Desde quando?"],["Você","Desde ontem."],["Recepção","Tem alguma alergia?"],["Você","Tenho alergia a penicilina."]],
q:[["Você está com dor de cabeça. O que diz?",["Eu estou com dor de cabeça.","Eu sou da dor.","Eu moro na cabeça."],0],["Qual número chama o SAMU?",["190","192","100"],1],["Você precisa de tradução. O que diz?",["Preciso de um intérprete.","Muito prazer.","Qual é o endereço?"],0]]},
  // Traduções do Diálogo (inglês, espanhol, francês, árabe)
  dialogoTrad: [['Good morning. What are you feeling?','Buenos días. ¿Qué siente?','Bonjour. Qu’est-ce que vous ressentez ?','صباح الخير. ماذا تشعر؟'],['I have a fever and a headache.','Tengo fiebre y dolor de cabeza.','J’ai de la fièvre et mal à la tête.','عندي حمّى وصداع.'],['Since when?','¿Desde cuándo?','Depuis quand ?','منذ متى؟'],['Since yesterday.','Desde ayer.','Depuis hier.','منذ أمس.'],['Do you have any allergies?','¿Tiene alguna alergia?','Avez-vous des allergies ?','هل عندك أي حساسية؟'],['I am allergic to penicillin.','Soy alérgico/a a la penicilina.','Je suis allergique à la pénicilline.','عندي حساسية من البنسلين.']],
  // Traduções das perguntas do Quiz
  quizTrad: [['You have a headache. What do you say?','Tienes dolor de cabeza. ¿Qué dices?','Vous avez mal à la tête. Que dites-vous ?','عندك صداع. ماذا تقول؟'],['Which number calls SAMU?','¿Qué número llama al SAMU?','Quel numéro appelle le SAMU ?','ما الرقم الذي يتصل بـ SAMU؟'],['You need translation. What do you say?','Necesitas traducción. ¿Qué dices?','Vous avez besoin d’une traduction. Que dites-vous ?','تحتاج إلى ترجمة. ماذا تقول؟']],
  // Gramaticando e Simulação, como estavam em conteudo/atividades.js
  atividades: {
    gramatica: {
      descricao: 'Aprenda a falar de ações em andamento (estar + gerúndio).',
      titulo: 'Falando de ações e dores em andamento',
      explicacao: 'Quando estamos no médico ou no posto de saúde, usamos a estrutura <b>ESTAR + VERBO TERMINADO EM -ANDO, -ENDO ou -INDO</b> para contar o que estamos sentindo no momento ou há alguns dias.',
      formas: 'Exemplos: sentir → sent<b>indo</b> · tomar → tom<b>ando</b> · ter → t<b>endo</b>',
      contexto: 'No dia a dia do SUS',
      exemplos: [
        { texto: 'Estou sentindo muita dor na cabeça.', destaque: 'Estou sentindo' },
        { texto: 'Meu filho está tendo febre desde ontem.', destaque: 'está tendo' },
        { texto: 'Estou tomando este remédio de 8 em 8 horas.', destaque: 'Estou tomando' }
      ],
      pergunta: 'Imagine que você está na consulta médica. Qual frase você deve usar para contar ao médico o que está acontecendo com você agora?',
      opcoes: [
        { texto: 'Eu tomei o remédio ontem.', certa: false, retorno: 'Quase! “Tomei” fala de uma ação que já terminou (ontem). Para contar o que está acontecendo agora, use ESTAR + verbo com -ando, -endo ou -indo.' },
        { texto: 'Eu estou sentindo uma tontura forte.', certa: true, retorno: 'Muito bem! “Estou sentindo” mostra o que está acontecendo com você no momento atual.' },
        { texto: 'Eu vou ao posto amanhã.', certa: false, retorno: 'Quase! “Vou” fala do futuro (amanhã). Para contar o que está acontecendo agora, use ESTAR + verbo com -ando, -endo ou -indo.' }
      ],
      sucesso: '<b>Ótimo! Você aprendeu a falar de ações em andamento na consulta.</b> Agora você pode usar “estou sentindo…” para descrever o que está acontecendo.',
      botaoExemplos: 'Preciso de mais exemplos de saúde na IA',
      botaoTeste: 'Testar uma frase minha no gerúndio na IA',
      promptExemplos: 'Atue como meu tutor de português. Acabei de aprender a regra do gerúndio (Estar + -ando/-endo/-indo) para usar no posto de saúde. Me dê 4 exemplos simples de frases que posso dizer ao médico para descrever sintomas reais no Brasil.',
      // {idioma} é trocado pelo idioma de apoio que o aluno escolheu em Ajustes.
      promptLingua: 'Sou imigrante no Brasil. Me explique de forma simples como funciona a estrutura de ações em andamento do português (ex.: "estou sentindo") comparando com o meu idioma nativo {idioma}.',
      promptTeste: 'Estou no médico e tentei escrever uma frase no gerúndio para explicar meu sintoma: "[DIGITE SUA FRASE AQUI]". Analise se minha frase está correta e natural em português. Se houver algum erro, me explique com gentileza.'
    },

    simulacao: {
      titulo: 'Primeiro cadastro na UBS',
      situacao: 'Você acabou de se mudar para um bairro e vai à Unidade Básica de Saúde (UBS) fazer seu primeiro cadastro. Um atendente recebe você na recepção.',
      situacaoTrad: ['You just moved to a neighborhood and go to the Basic Health Unit (UBS) to register for the first time. An attendant greets you at reception.', 'Acabas de mudarte a un barrio y vas a la Unidad Básica de Salud (UBS) a hacer tu primer registro. Un funcionario te recibe en la recepción.', 'Vous venez d’emménager dans un quartier et allez à l’Unité de Santé de Base (UBS) pour votre première inscription. Un agent vous accueille à la réception.', 'انتقلت للتو إلى حي وتذهب إلى وحدة الصحة الأساسية (UBS) للتسجيل لأول مرة. يستقبلك موظف عند الاستقبال.'],
      objetivo: 'Conseguir iniciar o atendimento, informar os dados necessários, entender as perguntas do atendente e pedir orientação sobre os documentos exigidos.',
      expressoes: ['Gostaria de fazer meu cadastro.', 'Quais documentos preciso apresentar?', 'Desculpe, pode repetir, por favor?', 'Não tenho esse documento. O que posso fazer?', 'Só para confirmar, preciso voltar outro dia?'],
      papelIA: 'um atendente acolhedor e paciente da recepção de uma Unidade Básica de Saúde (UBS) do SUS',
      papelAluno: 'uma pessoa que acabou de se mudar para o bairro e quer fazer o primeiro cadastro na UBS',
      quemCumprimenta: 'atendente da UBS',
      // Campo com "exemplo" é de digitar. Campo com "opcoes" é de escolher.
      // O nível de dificuldade é acrescentado sozinho.
      campos: [
        { rotulo: 'Nome fictício', exemplo: 'Exemplo: Samir Haddad' },
        { rotulo: 'Bairro onde mora', exemplo: 'Exemplo: Centro' },
        { rotulo: 'Endereço fictício', exemplo: 'Exemplo: Rua das Flores, 120' },
        { rotulo: 'Documentos disponíveis', opcoes: ['Tenho CPF e documento de identidade', 'Tenho apenas documento de identidade', 'Ainda não tenho todos os documentos'] },
        { rotulo: 'Comprovante de residência', opcoes: ['Tenho, no meu nome', 'Tenho, mas não está no meu nome', 'Ainda não tenho'] }
      ]
    }
  }
};