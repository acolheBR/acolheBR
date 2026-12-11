// RESERVA: conteúdo da Aula 1 antiga da trilha Trabalho (aula "m4").
// Saiu da trilha em 10/12/2026, quando entrou a Aula 1 nova de Trabalho ("Currículo e apresentação profissional").
// Este arquivo NÃO é carregado pelo site. Palavras-chave, Diálogo e Quiz podem ser aproveitados na Aula 2.
// ATENÇÃO: a Linha do Tempo antiga NÃO deve ser reaproveitada, porque pergunta sobre a vida do estudante.
// As traduções em árabe das palavras-chave continuam em conteudo/aulas.js (lista AR).

var RESERVA_TRABALHO_M4 = {
  // Palavras-chave (w), Diálogo (d) e Quiz (q), como estavam em conteudo/aulas.js
  aula:
{id:"m4",t:"Trabalho",s:"Currículo, entrevista, carteira de trabalho",goal:"Eu consigo me apresentar para uma vaga e falar da minha experiência.",
w:[["emprego / vaga","job / vacancy","empleo / vacante","emploi / poste"],["currículo","résumé / CV","currículum","CV"],["Eu procuro emprego.","I am looking for a job.","Busco trabajo.","Je cherche un emploi."],["Eu tenho experiência em…","I have experience in…","Tengo experiencia en…","J’ai de l’expérience en…"],["carteira de trabalho","work card","cartera de trabajo","carte de travail"],["salário","salary","salario","salaire"],["horário de trabalho","working hours","horario de trabajo","horaires de travail"],["Posso começar amanhã.","I can start tomorrow.","Puedo empezar mañana.","Je peux commencer demain."],["Qual é o salário?","What is the salary?","¿Cuál es el salario?","Quel est le salaire ?"]],
d:[["Gerente","Você tem experiência em cozinha?"],["Você","Sim, eu trabalhei cinco anos em um restaurante."],["Gerente","Você tem carteira de trabalho?"],["Você","Tenho. Também tenho CPF."],["Gerente","Quando você pode começar?"],["Você","Posso começar amanhã."]],
q:[["Como dizer que você busca trabalho?",["Eu procuro emprego.","Eu pego a senha.","Eu estou com febre."],0],["“Currículo” é…",["um remédio","um documento com sua experiência","um tipo de salário"],1],["Você quer saber o pagamento. Pergunte:",["Qual é o salário?","Qual é o seu nome?","Onde você mora?"],0]]},
  // Traduções do Diálogo (inglês, espanhol, francês, árabe)
  dialogoTrad: [['Do you have kitchen experience?','¿Tiene experiencia en cocina?','Avez-vous de l’expérience en cuisine ?','هل لديك خبرة في المطبخ؟'],['Yes, I worked five years in a restaurant.','Sí, trabajé cinco años en un restaurante.','Oui, j’ai travaillé cinq ans dans un restaurant.','نعم، عملت خمس سنوات في مطعم.'],['Do you have a work card?','¿Tiene cartera de trabajo?','Avez-vous une carte de travail ?','هل لديك بطاقة عمل؟'],['I do. I also have a CPF.','Sí. También tengo CPF.','Oui. J’ai aussi un CPF.','نعم. ولدي أيضًا رقم CPF.'],['When can you start?','¿Cuándo puede empezar?','Quand pouvez-vous commencer ?','متى يمكنك أن تبدأ؟'],['I can start tomorrow.','Puedo empezar mañana.','Je peux commencer demain.','يمكنني أن أبدأ غدًا.']],
  // Traduções das perguntas do Quiz
  quizTrad: [['How do you say you are looking for a job?','¿Cómo decir que buscas trabajo?','Comment dire que vous cherchez un emploi ?','كيف تقول إنك تبحث عن عمل؟'],['“Currículo” is…','“Currículo” es…','« Currículo » est…','“Currículo” هو…'],['You want to know the pay. Ask:','Quieres saber el pago. Pregunta:','Vous voulez connaître la paie. Demandez :','تريد معرفة الأجر. اسأل:']],
  // Linha do Tempo, como estava em conteudo/atividades.js. NÃO reaproveitar (pergunta sobre a vida do estudante).
  atividades: {
    linha: {
      descricao: 'Escreva sobre passado, presente e futuro para montar seu currículo.',
      titulo: 'A Linha do Tempo do Currículo',
      objetivo: 'praticar verbos no passado, presente e futuro, digitando suas respostas e construindo tópicos para o seu currículo.',
      produto: 'currículo',
      perguntas: [
        {
          tempo: 'passado',
          pergunta: 'O que você fazia no seu país de origem?',
          trad: ['What did you do in your country of origin?', '¿Qué hacías en tu país de origen?', 'Que faisiez-vous dans votre pays d’origine ?', 'ماذا كنت تفعل في بلدك الأصلي؟'],
          exemplo: 'Exemplo: Eu trabalhava em uma padaria. Também estudei informática.',
          bloco: 'Experiência',
          inicio: '• No país de origem:'
        },
        {
          tempo: 'presente',
          pergunta: 'O que você faz ou estuda hoje no Brasil?',
          trad: ['What do you do or study today in Brazil?', '¿Qué haces o estudias hoy en Brasil?', 'Que faites-vous ou étudiez-vous aujourd’hui au Brésil ?', 'ماذا تعمل أو تدرس اليوم في البرازيل؟'],
          exemplo: 'Exemplo: Hoje eu estudo português e trabalho como ajudante de cozinha.',
          bloco: 'Perfil',
          inicio: 'Atualmente no Brasil:'
        },
        {
          tempo: 'futuro',
          pergunta: 'O que você planeja ou deseja fazer no mercado de trabalho?',
          trad: ['What do you plan or wish to do in the job market?', '¿Qué planeas o deseas hacer en el mercado laboral?', 'Que prévoyez-vous ou souhaitez-vous faire sur le marché du travail ?', 'ماذا تخطط أو ترغب أن تفعل في سوق العمل؟'],
          exemplo: 'Exemplo: Eu pretendo trabalhar como cozinheiro. Vou fazer um curso técnico.',
          bloco: 'Expectativas',
          inicio: 'Objetivo profissional:'
        }
      ]
    }
  }
};