# Acolhe: como cuidar do site

## O que tem em cada arquivo

| Arquivo | Para que serve | Você vai editar? |
|---|---|---|
| `conteudo/novas-aulas.js` | Aulas novas | **Sim, é o principal** |
| `conteudo/aulas.js` | Aulas e trilhas que já existem | Para corrigir textos |
| `conteudo/atividades.js` | Do livro para a rua, Ditado inverso, Linha do tempo, Gramaticando, Simulação e Caça-repetições das aulas que já existem | Para mudar ou acrescentar atividades |
| `conteudo/exemplos-itens.js` | Exemplos dos itens novos, só para teste (abra o site com `?teste` no fim do endereço) | Não precisa |
| `index.html`, `css/`, `js/` | Estrutura e funcionamento do site | Não |
| `sw.js`, `manifest.json`, `icone-*.png` | Modo offline e instalação como aplicativo | Não |
| `audio/` | Áudios das frases | Não, é gerada automaticamente |
| `ferramentas/` | Gerador de áudios, que não precisa ir para o GitHub | Não |

## Como criar uma aula

1. Abra `conteudo/novas-aulas.js`.
2. Copie o modelo que está no arquivo e cole no fim.
3. Apague as barras `//` do início de cada linha copiada.
4. Troque os textos, mantendo aspas, vírgulas e colchetes.
5. Apague os blocos de atividade que a aula não vai usar.
6. Salve e publique.

A aula entra sozinha na trilha indicada, no lugar da primeira aula "em desenvolvimento". Trilhas marcadas com `breve:true` em `conteudo/aulas.js` (hoje: Finanças, Estudos e Vida na Cidade) mostram "Em breve" e não abrem, mesmo recebendo aulas. Para liberar uma delas, basta apagar o `breve:true` dela.

Se uma aula nova tiver um erro de digitação, como uma aspa ou vírgula faltando, o site pode abrir em branco. Nesse caso, confira a última aula que você mexeu.

## Como usar as atividades

Todas as atividades podem ser usadas em qualquer aula: basta preencher o bloco dela.

- **Em uma aula nova:** deixe o bloco no modelo de `conteudo/novas-aulas.js`. Uma aula pode ter uma, várias ou todas as atividades.
- **Em uma aula que já existe:** copie o bloco para a aula em `conteudo/atividades.js`. Ela aparece sozinha, antes do Na ponta da língua do fim da aula (o antigo Quiz).
- **Para ver exemplos reais:** as aulas atuais em `conteudo/atividades.js` usam o mesmo formato do modelo.

**Itens novos (Leitura, Flashcards, Escuta aí, Vídeo, Mundo Real, Explica pra mim, Na ponta da língua, Gerador de Portfólio, Ponto de chegada e a associação das Palavras-chave):** os modelos estão em `conteudo/novas-aulas.js`. Para ver cada um funcionando, abra o site com `?teste` no fim do endereço: aparece a trilha "Itens em teste", que nenhum estudante vê sem esse final.

- Para usar o mesmo item duas vezes na aula, acrescente um número ao nome do bloco: `escuta2`, `flashcards2`, `video2`.
- Flashcards e associação usam ícones desenhados. A lista dos nomes está no início de `conteudo/novas-aulas.js`.
- O **Escuta aí** tem um painel de áudio: Ouvir / Pausar (continua de onde parou), barra de progresso que dá para arrastar (ou usar as setas do teclado, de 5 em 5 segundos) e velocidade 0,5x, 0,75x, 1x e 1,25x. As falas formam um áudio só. Fala sem áudio gerado usa a voz do navegador, com tempo aproximado.
- O **Escuta aí** usa a voz sintética. Depois de escrever a transcrição, rode o `GERAR-AUDIOS`. Se tiver uma gravação própria, coloque o arquivo na pasta `audio` e escreva o nome dele em `arquivo`.
- O **Vídeo** vem do YouTube e precisa de internet. A legenda é a do próprio YouTube.
- A **Leitura** também usa voz sintética: rode o `GERAR-AUDIOS` depois de escrever os parágrafos.
- **Mundo Real** e **Explica pra mim** avisam que precisam de internet. O Explica pra mim só libera o botão de copiar depois que o estudante marca que apagou os dados pessoais.
- **Gerador de Portfólio** e **Ponto de chegada** guardam as respostas só no aparelho do estudante. No Modo Professor, nada é salvo.
- **Na ponta da língua** é o nome novo do antigo Quiz. O bloco `quiz` continua funcionando igual, sempre no fim da aula. O bloco `ponta` é a versão nova: aceita verdadeiro ou falso, pode ficar em qualquer lugar e pode se referir a outro item da aula.

**Aula 1 de Sobrevivência:** a Aula 1 nova ("Primeiro contato") está no fim de `conteudo/novas-aulas.js`, depois da Aula 0. O conteúdo da Aula 1 antiga ficou guardado em `conteudo/reserva-aula1-antiga.js`, um arquivo que o site não carrega, com a indicação de onde usar cada parte (Aula 3, Saúde ou Vida na Cidade).

**Trilha Documentação:** está aberta, com 3 aulas em `conteudo/novas-aulas.js`: Aula 1 "Meus documentos no Brasil", Aula 2 "Agendamento e atendimento" e Aula 3 "Formulários e requerimentos" (a última da trilha). A Aula 1 antiga ("m2", "Burocracias") continua guardada em `conteudo/reserva-documentacao-m2.js`, que o site não carrega; parte do vocabulário dela entrou na Aula 2. As fontes de cada aula estão anotadas no código, junto da aula. A Aula 3 ainda não tem material do professor (o Plano de aula aparece com "a preencher").

**Trilha Saúde:** 3 aulas em `conteudo/novas-aulas.js`: Aula 1 "O SUS e seus serviços", Aula 2 "Na consulta" e Aula 3 "Na farmácia" (a última da trilha). A Aula 1 antiga ("m3", "Cadastro no Postinho") saiu do site e está guardada em `conteudo/reserva-saude-m3.js`, que o site não carrega. As 3 aulas ainda não têm material do professor (o Plano de aula aparece com "a preencher").

**Aula 0 de Sobrevivência:** o Vídeo de boas-vindas saiu (10/12/2026). No lugar dele, como 1º item, está a Leitura "Primeiros passos no Acolhe" (bloco `leitura2`, com 6 passos com ícone e um bloco em destaque sobre a IA). A Leitura do uso responsável da IA continua com o nome `leitura`, para não mudar o progresso salvo. O roteiro do vídeo ficou guardado num comentário, junto da aula.

Recursos da Leitura que a Aula 0 usa (valem para qualquer aula):
- `{ passo: 1, icone: 'mapa', titulo: '...', texto: '...', trad: [...] }` mostra um passo numerado com ícone grande à esquerda; `{ destaque: true, icone: 'robo', texto: '...' }` mostra um bloco com fundo suave. O ícone pode ser um dos ícones do site ou de vocabulário; `'baixarconteudo'` usa o mesmo desenho do botão "Baixar conteúdo". O áudio lê o título e o texto juntos, sem o ✓.
- `tituloTrad` (em qualquer item novo) traduz o título que aparece dentro do item.

Recursos novos que as aulas de Saúde usam (valem para qualquer aula):
- **Leitura:** `quadro` mostra um documento com cara de papel antes do texto (por exemplo, a receita fictícia); `credito` mostra a fonte abaixo do texto; `{ corte: true }` mostra a marca [...] de um trecho cortado. A marca [...] dentro de um parágrafo não é lida no áudio.
- **Linha do Tempo:** `aviso` (sempre visível; substitui a frase "Escreva só o que você se sente confortável..."), `situacao` + `situacaoTrad`, `informacoes` (com título em `informacoesTitulo`) e `palavras` (palavras úteis). O `objetivo` passou a ser opcional.

Recursos novos que as aulas de Documentação usam (valem para qualquer aula):
- **Mundo Real:** `instrucao` em um link mostra uma frase (com tradução) acima das tarefas.
- **Palavras-chave:** uma palavra só em português (`['agendar']`) aparece sem tradução embaixo.
- **Simulação:** `objetivoTrad` traduz o "Seu objetivo".
- **Explica pra mim (com texto-modelo):** `orientacaoTrad` e `observacao` (aviso sempre visível abaixo do texto).
- **Na ponta da língua:** `ficha` mostra uma tabela fixa acima das perguntas (por exemplo, a ficha fictícia da Rosa). Perguntas e explicações aceitam **negrito**.
- **Ditado Inverso:** `aviso` (sempre visível), `objetivoTrad`, `cenarioTrad` e, em cada frase, `aceitar`: outras formas certas da mesma frase (por exemplo "25" no lugar de "vinte e cinco", ou "zê" no lugar de "Z").
- **Caça-repetições:** `situacao` + `situacaoTrad`, `aviso`, `instrucaoTrad`, `guia` + `guiaTitulo` e `expressoes` (dois botões que abrem e fecham acima da caixa de texto) e `dicaDepois` (botão "Dica para este texto", depois de caçar). Situação, tarefa e aviso aparecem num quadro só. Nomes próprios (sempre com maiúscula e pelo menos uma vez no meio da frase) não são marcados.
- **Do livro para a rua:** o "Por quê" aceita **negrito**.

**Meta da aula:** aparece só dentro da aula, no início, como uma frase, com a tradução (`metaTrad`) na linha de baixo. A lista da trilha mostra só o número e o título.

**Do livro para a rua:** cada situação aparece num cartão colorido, com as duas falas em balões. O campo opcional `formal` diz qual opção é a formal; sem ele, a opção certa aparece como "Na rua (informal)".

**Aula 0 de Sobrevivência:** está no fim de `conteudo/novas-aulas.js`. Ela usa três opções que qualquer aula pode usar: `posicao: 'inicio'` (entra antes da Aula 1), `numero: 0` (a trilha mostra "0") e `ordemLivre: true` (os itens seguem a ordem escrita, até as Palavras-chave). O vídeo de boas-vindas ainda aparece como "Vídeo em breve": quando estiver pronto, coloque o endereço em `youtube`. O árabe da Aula 0 foi feito por IA e precisa da revisão de um falante nativo. Depois de mexer nela, rode o `GERAR-AUDIOS`.

**Ditado inverso:** abaixo da gravação há a opção **Praticar com uma IA**. Ela copia um prompt com as frases da aula para usar no modo de voz de uma IA (por exemplo ChatGPT ou Gemini). Serve para quando o navegador não grava a voz. Não é preciso preencher nada a mais: o prompt usa as frases e o cenário do bloco `ditado`.

**Linha do tempo:** o site reconhece uma lista fixa de verbos comuns. Se a aula usar outros verbos, o aluno pode receber a mensagem de que nenhum verbo foi encontrado, mesmo tendo escrito certo. Fale comigo se isso acontecer, para ampliarmos a lista.

## Como funciona o Modo Professor

No fim do painel de **Ajustes**, toque em **Sou professor**. O site abre na **Preparação**, sem barras de progresso, e nada do que é feito nesse modo conta como progresso. No topo, ao lado de Ajustes, aparece o botão **Modo Professor ▾** (azul-acinzentado): ele mostra a fase atual e tem **Voltar ao Modo Estudante**. No celular estreito, o botão mostra só o ícone e a seta. Na apresentação, o botão não aparece.

**Painel de Ajustes** (para todos): títulos com ícone, opções em botão (a escolhida fica com borda, texto e ✓ na cor de destaque). Fecha no X, com a tecla Esc, tocando fora e, no celular, arrastando o topo para baixo.
- **Idioma de apoio:** Português (é o padrão no primeiro acesso), English, Español, Français, العربية. Com "Português", não aparece tradução no site nem subtítulo no painel. Quem já tinha um idioma salvo continua com ele.
- **No fim (só no Modo Estudante):** "Sou professor" e **Apagar progresso** (em vermelho, com a frase "Seu progresso fica salvo neste aparelho."; pede confirmação e apaga o mesmo que o antigo botão do rodapé).
- **Tradução:** "Em tudo", "Só em algumas partes" e "Sem tradução" são os antigos níveis Iniciante, Intermediário e Avançado, com o mesmo efeito de antes (em "Sem tradução", as palavras-chave continuam com tradução). **Esconder até tocar** é o antigo "Borrar tradução".
- **Aparência:** interruptor "Modo escuro".
- No Modo Professor, os títulos viram "Idioma de apoio da turma" e "Tradução da turma", e o "Sou professor" não aparece.

- **Plano de aula:** cada aula tem um plano recolhido, com objetivo, materiais, tempo total e as etapas Aquecimento, Desenvolvimento e Fechamento, cada uma com o seu tempo. O campo antigo "Sugestão de condução" (`conducao`) continua aparecendo quando estiver preenchido. Para uma aula nova, preencha o bloco `plano` no modelo de `conteudo/novas-aulas.js`. Para uma aula que já existe, acrescente o bloco à aula em `conteudo/atividades.js`.
- **Materiais do professor na aula:** Dicas de acolhimento, Guia de uso da IA e Respostas comentadas ficam no bloco `professor` da aula (modelo em `conteudo/novas-aulas.js`). Tudo o que é do professor tem cor azul-acinzentada e o ícone de professor. As dicas gerais ficam num bloco fechado no topo da aula ("Dicas de acolhimento (n)"). Embaixo de cada item, a barra "Material do professor" tem os botões [Dica], [Guia da IA] e [Respostas], só os que o item tem. O olho no cabeçalho do item mostra se ele está visível ou oculto para a turma. Aparecem só na preparação do Modo Professor. Somem na apresentação e no Modo Estudante. Cada dica indica a que item pertence (`item: 'explica'`, por exemplo) ou `item: 'geral'`, para valer para a aula inteira e aparecer no topo. O Guia de uso da IA só aparece nos itens com IA: Explica pra mim, Gramaticando, Simulação, Ditado inverso e Caça-repetições.
- **Sequência Didática:** cada trilha tem um cartão recolhido, com objetivo geral, objetivos comunicativos, público-alvo, ordem das aulas, tempo total estimado e habilidades trabalhadas (etiquetas). Para preencher, use o modelo `definirSequencia` no início de `conteudo/novas-aulas.js`.
- **Ocultar da turma:** cada atividade pode ser ocultada ou mostrada. A escolha fica salva por aula e vale só neste aparelho, sem mudar nada para quem usa o Modo Estudante.
- **Começar aula:** abre a **Apresentação**, só com a aula iniciada e as atividades visíveis. Para sair, use **Reabrir preparação**, no fim da página.
- **Guia do Modo Professor:** a abertura e 5 passos (Princípios do PLAc; Trilhas independentes e materiais docentes; Os dois modos; No celular, no computador e sem internet; Sem cadastro, com progresso no aparelho) aparecem na primeira vez que o Modo Professor é escolhido neste aparelho. Para ver de novo, use o link **Guia Modo Professor**, no rodapé da página inicial. O texto de cada passo fica em `js/guia.js`, na lista `GUIA`. A numeração fica só no contador ("Passo 1 de 5"): não ponha números nos títulos. O `aviso` do passo dos princípios traz o pré-requisito do alfabeto latino. Esse pré-requisito também aparece sempre no Público-alvo da Sequência Didática, só para o professor.

## Rodapé, página Sobre e página Privacidade

O rodapé aparece em todas as páginas (dentro de `<footer>`): marca, links (Sobre o Acolhe, Contato, Privacidade; no Modo Professor, também o Guia). O aviso da voz sintética fica na página Sobre, em "Como o Acolhe foi feito". As páginas Sobre e Privacidade abrem no mesmo formato do painel de Ajustes. Os textos, os contatos e a foto ficam em `js/paginas.js` (lista `PG_TXT`), cada texto já com as 4 posições de tradução vazias, na ordem do site.

**Foto da página Sobre:** salve a foto como `img/sarah-lyns.jpg` (quadrada, 400 × 400 px). Enquanto o arquivo não existir, aparecem as iniciais SL.

**Fontes:** as fontes (Atkinson Hyperlegible, Fraunces e Outfit) ficam dentro do site, em `fonts/` e `css/fontes.css`. O site não chama o Google Fonts nem nenhum outro serviço de fora ao abrir. Se trocar as fontes, atualize também as listas em `sw.js` e `js/offline.js`.

## Como funcionam os áudios

Cada frase das aulas tem um arquivo de áudio na pasta `audio`, gerado uma única vez com a voz do Azure Speech. Se faltar o áudio de uma frase, o site usa a voz do navegador.

Depois de criar ou mudar uma aula, dê dois cliques em `ferramentas/GERAR-AUDIOS` e cole a chave (Key 1) do recurso `acolhe-voz`, no Azure. Só os áudios que faltam serão gerados. A chave nunca deve ser colocada em arquivos do site nem enviada ao GitHub.

## Relatório da trilha e declaração de participação

- **Relatório (Modo Estudante):** na página da trilha, o botão **Enviar ao professor** monta um texto com o que o estudante fez nesta trilha, neste aparelho: itens concluídos e pendentes, notas do Ponto de chegada, cartões em "Quero revisar", acertos por tema (primeira e última tentativa), palavras que o Ditado não entendeu e palavras repetidas no Caça-repetições. Para proteger os dados (LGPD), o relatório **não leva o nome nem os textos** do estudante: só resultados. Junto do botão aparece o aviso "O relatório mostra só os seus resultados. Ele não leva seu nome nem seus textos." No celular, abre o menu de compartilhar; no computador, aparece **Copiar relatório**. O Ponto de chegada tem um link para esse botão.
- **Temas:** para agrupar os acertos por tema, preencha o campo opcional `tema` nas perguntas de Na ponta da língua, nas frases do Do livro para a rua, no Gramaticando e como 5º elemento das perguntas do `quiz`. Sem tema, os acertos aparecem pelo nome do item.
- **Declaração de participação (Modo Professor):** na página da trilha, o botão **Gerar declaração** pede o nome do estudante, o nome do(a) docente (fica salvo no aparelho), a instituição (opcional, também fica salva), a data e a carga horária. Se o Tempo total da Sequência Didática trouxer as horas (por exemplo, "6 horas"), a carga horária já vem preenchida. O site não verifica se a trilha foi concluída: essa conferência é do professor.
  - **Visual:** folha A4 na horizontal, sem margem. À esquerda, uma faixa com a cor e o ícone da trilha (as cores ficam em `DECL_COR`, em `js/relatorio.js`; na Documentação, amarela, o texto da faixa é escuro). À direita: "Declaração de participação", o texto "Declaro que…", o "Local de realização" (só se preenchido) e o espaço para o docente assinar à mão, com o nome e "Docente" embaixo da linha.
  - **Celpe-Bras:** o texto diz "trilha preparatória para o Celpe-Bras", a faixa mostra "Preparatória para o Celpe-Bras" e o pé traz "Este documento não substitui o Certificado Celpe-Bras."
  - **Impressão:** as cores saem na impressão e no PDF. Algumas impressoras não imprimem até a borda e podem cortar uns milímetros da faixa; no PDF isso não acontece.
- **Linha do tempo:** agora as respostas ficam salvas no aparelho, com o botão **Apagar meus textos**. Elas não vão para o relatório.
- **Cartão de emergência (Aula 3):** o Gerador de Portfólio pode ser um cartão fixo (`cartao`), sem nenhum campo no site e sem guardar nada. O cartão sai no tamanho A6 (10,5 × 14,8 cm) e, dobrado ao meio, cabe na carteira. As frases saem em português, com a tradução no idioma de apoio.

## Como funciona o modo offline

Na página de cada trilha aberta, abaixo de todas as aulas, aparece o botão **Baixar conteúdo**. Ele guarda no aparelho do aluno o site, as fontes e os áudios daquela trilha. Depois disso, a trilha funciona sem internet. O progresso continua sendo salvo no aparelho, como sempre.

- **Você não precisa fazer nada quando mudar as aulas.** A lista do que baixar sai das próprias aulas. Com internet, o aluno sempre recebe os textos mais novos.
- **Se a trilha mudar** (aula nova, áudio novo), quem já baixou vê **Atualizar download** na página da trilha.
- **Remover do aparelho** apaga os áudios daquela trilha que nenhuma outra trilha baixada usa.
- O aluno também pode instalar o Acolhe como aplicativo ("Adicionar à tela inicial" no celular, ou "Instalar" no computador). O ícone é a porta.
- O modo offline só funciona no site publicado (endereço com `https`) ou no teste local (`localhost`). Ele não funciona abrindo o `index.html` direto da pasta.

## Como publicar no GitHub

1. Abra o seu repositório em github.com.
2. Clique em **Add file** e depois em **Upload files**.
3. Arraste os arquivos `index.html`, `sw.js`, `manifest.json`, `favicon.svg`, `icone-180.png`, `icone-192.png` e `icone-512.png`, e as pastas `css`, `js`, `conteudo` e `audio`. A pasta `conteudo` inclui o `exemplos-itens.js`; ele não aparece para os estudantes.
4. Clique em **Commit changes**.
5. Aguarde alguns minutos e abra o site.

O `index.html` e o `sw.js` precisam ficar na raiz do repositório, fora de qualquer pasta. Depois da primeira vez, basta enviar só o arquivo que mudou.

## Depois, quando o conteúdo estiver pronto

O login e o painel do professor continuam possíveis. Hoje o progresso fica salvo apenas no aparelho do aluno. Essa parte foi mantida isolada no código para ser trocada mais tarde, sem refazer as aulas.
