// Itens novos das aulas: Flashcards, Escuta aí, Vídeo
// e a associação opcional das Palavras-chave.
// Não é preciso editar este arquivo para criar aulas: os modelos ficam em
// conteudo/novas-aulas.js. Este arquivo carrega antes de js/app.js.

// ── Ícones de vocabulário ──
// Usados nos Flashcards e na associação das Palavras-chave.
// Na aula, escreva só o nome do ícone (por exemplo 'farmacia').
var ICV = {
  casa: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
  agua: '<path d="M6 3h12l-1.5 18h-9zM6.5 8h11"/>',
  comida: '<circle cx="13" cy="13" r="6"/><path d="M3 3v6M5 3v6M3 9h2M4 9v12M21 3c-1.5 0-2.5 2-2.5 5h2.5M21 3v18"/>',
  pao: '<path d="M4 12c0-4 4-7 8-7s8 3 8 7v6H4zM9 9l1 3M13 8l1 3M17 10l.5 2"/>',
  cafe: '<path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 11h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>',
  onibus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
  carro: '<path d="M3 16v-4l2-5h14l2 5v4zM3 12h18"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
  hospital: '<rect x="4" y="4" width="16" height="17" rx="1"/><path d="M12 8v6M9 11h6M10 21v-3h4v3"/>',
  medico: '<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
  remedio: '<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)"/><path d="M9.5 8.5l5 7.5"/>',
  farmacia: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  febre: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v7"/>',
  dinheiro: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
  cartao: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  documento: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  nome: '<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M6 17c.5-1.5 1.7-2.3 3-2.3s2.5.8 3 2.3M14 11h4M14 14h3"/>',
  telefone: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  celular: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  escola: '<path d="M2 10l10-5 10 5-10 5zM6 12v5c3 2 9 2 12 0v-5M22 10v6"/>',
  trabalho: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  mercado: '<path d="M3 4h2l2.5 11h11l2-8H6.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  roupa: '<path d="M8 3l-5 3 2 4 3-1v12h8V9l3 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z"/>',
  familia: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21c0-4 3-7 6-7s6 3 6 7M13 21c0-3 2-5.5 4-5.5s4 2.5 4 5.5"/>',
  pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  cama: '<path d="M3 7v13M3 14h18v6M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
  ajuda: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
  policia: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  endereco: '<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  pais: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  oi: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  obrigado: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>',
  sim: '<path d="M5 13l4 4L19 7"/>',
  nao: '<path d="M6 6l12 12M18 6L6 18"/>',
  pergunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17v.01"/>',
  dia: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  noite: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',
  estudar: '<path d="M12 6c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v15"/>',
  ouvir: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  repetir: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  vozalta: '<path d="M3 10v4h3l6 5V5L6 10z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  palavranova: '<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8v5M9.5 10.5h5"/>',
  caderno: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M3 7h4M3 12h4M3 17h4M12 8h4"/>',
  baixar: '<path d="M7 17a5 5 0 0 1-.9-9.9A6 6 0 0 1 17.6 8 4.5 4.5 0 0 1 17 17"/><path d="M12 11v9M9 17l3 3 3-3"/>',
  seminternet: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.01"/><path d="M3 3l18 18"/>',
  dica: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  tchau: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/><path d="M2 5c1-1.5 2-2 3-2M3 9c.5-1 1-1.5 2-2"/>',
  tudobem: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2M9 9.5v.01M15 9.5v.01"/>',
  senhor: '<circle cx="12" cy="7" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/><path d="M12 14l-1.5 3 1.5 4 1.5-4z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  arroba: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.5 7.1"/>',
  passaporte: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>',
  digital: '<path d="M12 4a7 7 0 0 0-7 7v2M19 11a7 7 0 0 0-3-5.7M12 8a3 3 0 0 0-3 3v3a8 8 0 0 0 1 4M15 11v2a11 11 0 0 1-1 5M12 11v3a12 12 0 0 1-2 6M18.5 14a14 14 0 0 1-1 4"/>',
  fila: '<circle cx="5" cy="7" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="19" cy="7" r="2"/><path d="M2 20v-4a3 3 0 0 1 6 0v4M9 20v-4a3 3 0 0 1 6 0v4M16 20v-4a3 3 0 0 1 6 0v4"/>',
  podepassar: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  desembarque: '<path d="M2 21h20"/><path d="M3 10l2.5-.6 2.5 2 4.5-.8-3-5.6 2.2-.4 5.3 5.4 3.8-.7a1.6 1.6 0 0 1 .6 3.1L5.5 15.2z"/>',
  carimbo: '<path d="M9 3h6v5l3 4H6l3-4z"/><rect x="4" y="12" width="16" height="4" rx="1"/><path d="M5 20h14"/>',
  mala: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/>',
  alfandega: '<rect x="2" y="9" width="12" height="11" rx="2"/><path d="M6 9V6h4v3"/><circle cx="17" cy="9" r="3.5"/><path d="M19.5 11.5L22 14"/>',
  saida: '<path d="M13 4H5v16h8"/><path d="M10 12h11M17 8l4 4-4 4"/>',
  viagem: '<path d="M22 3L2 11l7 3 3 7z"/><path d="M9 14L22 3"/>',
  visto: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="11" r="4"/><path d="M10.3 11l1.2 1.2 2.3-2.4M8 18h8"/>',
  refugio: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/><path d="M12 17s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6z"/>',
  devagar: '<path d="M3 17h15a3 3 0 0 0 3-3c0-4-3.5-7-8-7S5 10 5 14"/><path d="M9 7.5V5M13 7V4.5M5 14l-2 3M18 17v2M8 17v2"/><circle cx="19" cy="12" r=".5"/>',
  entender: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/><path d="M9.5 9.5l2 2 3-3.5"/>',
  explicar: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  socorro: '<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M16 9l5-2M16 12h5M16 15l5 2"/>',
  sirene: '<path d="M6 18v-6a6 6 0 0 1 12 0v6"/><path d="M4 18h16v3H4zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"/>',
  viatura: '<path d="M3 16v-4l2-5h14l2 5v4z"/><path d="M3 12h18M10 4h4v3h-4z"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
  ambulancia: '<path d="M2 17V7h12v10M14 10h4l4 4v3h-8"/><path d="M8 9v5M5.5 11.5h5"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  fogo: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/><path d="M12 21a2.5 2.5 0 0 1-2.5-2.5c0-1.5 1.5-2.5 2.5-4 1 1.5 2.5 2.5 2.5 4A2.5 2.5 0 0 1 12 21z"/>',
  cpf: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 10h4M6 14h12M14 9.5h4"/>',
  crnm: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2.2"/><path d="M5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h5M14 13h4"/>',
  ctps: '<path d="M5 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z"/><path d="M8 3v18M11 8h5M11 11h5"/><rect x="11" y="14" width="5" height="3" rx=".5"/>',
  govbr: '<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="9" r="2.3"/><path d="M8.8 14.5c.6-1.5 1.8-2.2 3.2-2.2s2.6.7 3.2 2.2M11 18h2"/>',
  senha: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  aplicativo: '<rect x="6" y="2" width="12" height="20" rx="2"/><rect x="8.5" y="5.5" width="3" height="3" rx=".6"/><rect x="12.5" y="5.5" width="3" height="3" rx=".6"/><rect x="8.5" y="10" width="3" height="3" rx=".6"/><rect x="12.5" y="10" width="3" height="3" rx=".6"/><path d="M11 18h2"/>',
  orgao: '<path d="M3 21h18M4 10h16M12 3l9 5H3z"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8M4 18h16"/>',
  // Documentação, Aula 2 (agendamento e atendimento)
  agendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  agendamento: '<path d="M11 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="17" cy="17" r="4.5"/><path d="M17 15v2l1.5 1"/>',
  senhafila: '<path d="M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21z"/><path d="M8 7h8M10 11h4M9.5 13v3M14.5 13v3M8.5 14h7"/>',
  comprovante: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 11h6M9.5 15l1.5 1.5 3.5-3"/>',
  protocolo: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/><path d="M9 17v-6l3.5 6v-6M15 13.5h1.5M15 16h1.5"/>',
  atendente: '<circle cx="12" cy="6.5" r="3"/><path d="M6.5 15c.6-3 2.8-5 5.5-5s4.9 2 5.5 5"/><path d="M2 15h20v3H2zM4 18v3M20 18v3"/>',
  retirar: '<path d="M8 3h8v9H8zM10 6h4M10 9h3"/><path d="M3 15h4l3 2h4a1.5 1.5 0 0 1 0 3H9M14 19.5l5-2.5a1.5 1.5 0 0 1 2 2l-6 3.5H3"/>',
  pronto: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/><path d="M9 14l2 2 4-4.5"/>',
  // Aula 0 (Primeiros passos): trilha = mapa
  mapa: '<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  // Saúde, Aula 1 (o SUS e seus serviços)
  ubs: '<path d="M3 11l9-7 9 7M5 10v10h14V10"/><path d="M12 11v6M9 14h6"/>',
  upa: '<path d="M3 21V8l6-4 6 4v4M2 21h11"/><path d="M9 9v5M6.5 11.5h5"/><circle cx="17.5" cy="16.5" r="4.5"/><path d="M17.5 14v2.5l1.6 1"/>',
  cartaosus: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M8 9v6M5 12h6M14 10h5M14 14h4"/>',
  vacina: '<path d="M18 2l4 4M20 4l-3 3M17 7l-9.5 9.5-3-3L14 4zM7.5 16.5L3 21M11 10l2 2M9 12l1.5 1.5"/>',
  risco: '<rect x="8" y="2" width="8" height="20" rx="4"/><circle cx="12" cy="7" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="17" r="1.8"/><path d="M4 7h2M4 12h2M4 17h2"/>',
  // Saúde, Aula 2 (o corpo e os sintomas)
  cabeca: '<path d="M6 10a6 6 0 0 1 12 0v3a6 6 0 0 1-12 0z"/><path d="M6 10c2 0 4-1.5 5-4 1 2.5 4 4 7 4"/><path d="M4.5 11.5v2M19.5 11.5v2M10 13h.01M14 13h.01"/><path d="M10 21h4"/>',
  garganta: '<circle cx="12" cy="6" r="4"/><path d="M10 10v4M14 10v4M4 21c1-4 4-7 8-7s7 3 8 7"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  barriga: '<path d="M8 3v4c-2 1.5-3 4-3 6.5C5 18 8 21 12 21s7-3 7-7.5c0-2.5-1-5-3-6.5V3"/><circle cx="12" cy="14" r="1"/>',
  costas: '<circle cx="12" cy="4.5" r="2.5"/><path d="M7 9c1.5-1 3-1.5 5-1.5S15.5 8 17 9l-1 12H8z"/><path d="M12 9v11M10.5 12h3M10.5 15h3M10.5 18h3"/>',
  tosse: '<circle cx="9" cy="10" r="6"/><path d="M7 9h.01M11 9h.01M8 13h2"/><path d="M16 9l3-1M16.5 12h4M16 15l3 1.5"/>',
  dor: '<path d="M13 2L5 13h6l-2 9 10-13h-6z"/>',
  enjoo: '<circle cx="12" cy="12" r="9"/><path d="M8 9.5l2 1-2 1M16 9.5l-2 1 2 1"/><path d="M8 16c1-1 2-1 2.7 0s1.6 1 2.6 0 2-1 2.7 0"/>',
  alergia: '<path d="M12 3v18M7 6c2 1 3 3 5 3M17 6c-2 1-3 3-5 3M6 12c2 1 4 2 6 2M18 12c-2 1-4 2-6 2"/><circle cx="5" cy="19" r="1"/><circle cx="19" cy="19" r="1"/><circle cx="19" cy="3.5" r="1"/>',
  triagem: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10h3M8.5 14h7M8.5 17.5h5"/><path d="M14 8.5v3.2a1.5 1.5 0 1 0 1.5 0V8.5a.75.75 0 0 0-1.5 0z"/>',
  // Ícones dos tipos de item (cartão fechado)
  cartoes: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/>',
  baloes: '<path d="M3 5h12v8H8l-4 3v-3H3z"/><path d="M15 9h6v8h-1v3l-4-3h-5v-4"/>',
  tela: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M10 8.5v5l4.5-2.5z" fill="currentColor"/><path d="M8 21h8"/>',
  globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z"/>',
  linhatempo: '<path d="M3 12h18M18 9l3 3-3 3"/><circle cx="7" cy="12" r="2"/><circle cx="13" cy="12" r="2"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  bandeira: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'
};
// Ícone fixo de cada tipo de item, igual em todas as aulas.
var IT_TIPO_IC = { leitura: 'estudar', palavras: 'palavranova', flashcards: 'cartoes', dialogo: 'baloes', escuta: 'ouvir', video: 'tela',
  mundo: 'globo', explica: 'robo', ponta: 'pergunta', quiz: 'pergunta', gram: 'lapis', chave: 'chave', sim: 'baloes', ditado: 'mic',
  linha: 'linhatempo', caca: 'lupa', portfolio: 'documento', chegada: 'bandeira' };
function itIcone(n, cls) {
  var p = ICV[n] || (window.IC && IC[n]);
  if (!p) return '';
  return '<svg class="' + (cls || 'itv') + '" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
}

// ── Coisas comuns ──
function itDados(a) { return (ATIV[S.mod] || {})[a] || {}; }
function itEstado(a, ini) { S.it = S.it || {}; if (!S.it[a]) S.it[a] = ini(); return S.it[a]; }
function itRaiz(a) { return document.getElementById('it-' + a); }
function itEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function itMisturar(n) {
  var o = []; for (var i = 0; i < n; i++) o.push(i);
  for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), t = o[j]; o[j] = o[k]; o[k] = t; }
  // Evita que a ordem misturada fique igual à original.
  if (n > 2 && o.every(function (x, i) { return x === i; })) o.push(o.shift());
  return o;
}
function itTrad(arr) { return (arr && arr[{ en: 0, es: 1, fr: 2, ar: 3 }[S.lang]]) || ''; }
function itAttrLang() { return S.lang === 'ar' ? ' dir="rtl" lang="ar"' : ''; }

// O que o estudante marca (por exemplo "Já sei" nos Flashcards) fica só neste aparelho.
var IT_CHAVE = 'acolhe-itens';
function itLer(k) { try { return (JSON.parse(localStorage.getItem(IT_CHAVE)) || {})[k]; } catch (e) { return null; } }
function itGravar(k, v) {
  if (prof()) return;
  try { var t = JSON.parse(localStorage.getItem(IT_CHAVE)) || {}; t[k] = v; localStorage.setItem(IT_CHAVE, JSON.stringify(t)); } catch (e) {}
}

// Desenha de novo só o miolo de um item, sem mexer no resto da página.
function itPintar(a, foco) {
  var r = itRaiz(a); if (!r) return;
  var tp = actTipo(a), html = tp === 'palavras' ? itAssocMiolo() : ITENS[tp].miolo(a);
  r.innerHTML = html;
  if (foco) { var f = r.querySelector(foco); if (f) f.focus(); }
}
function itStatus(a, txt, ok) {
  var s = document.getElementById('itst-' + a);
  if (s) { s.className = 'fb' + (ok === true ? ' ok' : ok === false ? ' no' : ''); s.textContent = txt; }
}

// ══════════════════════════════════════════════════════════════
// PALAVRAS-CHAVE: associação (opcional)
// Aparece abaixo da lista quando a aula tem o bloco "associacao".
// ══════════════════════════════════════════════════════════════
function itAssocPares() {
  var c = (ATIV[S.mod] || {}).associacao, m = MODS.find(function (x) { return x.id === S.mod; });
  if (!c) return null;
  // associacao: true → usa as palavras-chave da aula e a tradução no idioma de apoio.
  if (c === true || !c.pares) {
    return m.w.map(function (w) {
      var tr = S.lang === 'ar' ? (AR[w[0]] || '') : w[{ en: 1, es: 2, fr: 3 }[S.lang]];
      return { p: w[0], alvo: tr || '', tipo: 'traducao' };
    }).filter(function (x) { return x.alvo; });
  }
  return c.pares.map(function (x) {
    // icone + significado: o par mostra o ícone e o nome juntos (por exemplo "190" → viatura + "Polícia").
    if (x.icone) return { p: x.palavra, alvo: x.icone, tipo: 'icone', lbl: x.significado || '' };
    if (x.traducao) return { p: x.palavra, alvo: itTrad(x.traducao) || x.traducao[0], tipo: 'traducao' };
    return { p: x.palavra, alvo: x.significado || '', tipo: 'significado', tr: x.significadoTrad };
  });
}
function itAssocHtml(m) {
  var P = itAssocPares(); if (!P || !P.length) return '';
  return '<div class="itassoc" id="it-palavras">' + itAssocMiolo() + '</div>';
}
function itAssocMiolo() {
  var P = itAssocPares(), c = (ATIV[S.mod] || {}).associacao;
  var E = itEstado('palavras', function () { return { ord: itMisturar(P.length), ok: {}, sel: null }; });
  if (E.ord.length !== P.length) { E.ord = itMisturar(P.length); E.ok = {}; E.sel = null; }
  var feitos = Object.keys(E.ok).length, fim = feitos === P.length;
  var h = '<h3 class="sh">' + icone('estrela') + 'Agora associe</h3>';
  h += '<p>' + itEsc((c && c.instrucao) || 'Arraste cada palavra até o par certo. Se preferir, toque na palavra e depois no par.') + '</p>' + (c && c.instrucaoTrad && window.itTrl ? itTrl(c.instrucaoTrad) : '');
  h += '<div class="itas"><div class="itas-p" role="group" aria-label="Palavras">';
  P.forEach(function (x, i) {
    var ok = E.ok[i] != null;
    h += '<button class="itw' + (ok ? ' ok' : '') + (E.sel === i ? ' sel' : '') + '" data-itw="' + i + '"' + (ok ? ' disabled' : '') + ' aria-pressed="' + (E.sel === i) + '">' + itEsc(x.p) + '</button>';
  });
  h += '</div><div class="itas-a" role="group" aria-label="Pares">';
  E.ord.forEach(function (i, pos) {
    var x = P[i], par = null;
    Object.keys(E.ok).forEach(function (w) { if (E.ok[w] === i) par = P[+w].p; });
    var rot = x.tipo === 'icone' ? itIcone(x.alvo, 'itv itv-m') + (x.lbl ? '<span>' + itEsc(x.lbl) + '</span>' : '') : '<span' + (x.tipo === 'traducao' ? itAttrLang() : '') + '>' + itEsc(x.alvo) + '</span>' + (x.tr && window.itTrl ? itTrl(x.tr, 'span') : '');
    // O nome do ícone não é lido em voz alta, para não entregar a resposta (a não ser que o par tenha um nome visível).
    var nome = x.tipo === 'icone' ? (x.lbl || 'Imagem ' + (pos + 1)) : x.alvo;
    h += '<button class="itd' + (par ? ' ok' : '') + '" data-itd="' + i + '" aria-label="' + itEsc(par ? nome + ', ligado a ' + par : nome) + '"' + (par ? ' disabled' : '') + '>' + rot + (par ? '<b class="itpar">' + itEsc(par) + '</b>' : '') + '</button>';
  });
  h += '</div></div>';
  h += '<div id="itst-palavras" class="fb' + (fim ? ' ok' : '') + '" role="status" aria-live="polite">' + (fim ? 'Muito bem! Você associou todas as palavras.' : feitos + ' de ' + P.length + ' pares') + '</div>';
  if (fim) h += '<button class="chip" data-itassoc-reset>Fazer de novo</button>';
  return h;
}
function itAssocTentar(w, d) {
  var P = itAssocPares(), E = S.it.palavras;
  if (!E || E.ok[w] != null) return;
  if (w === d || P[w].alvo === P[d].alvo) {
    E.ok[w] = d; E.sel = null;
    var fim = Object.keys(E.ok).length === P.length;
    itPintar('palavras', fim ? '[data-itassoc-reset]' : '.itw:not([disabled])');
    if (fim) markDone('palavras');
  } else {
    E.sel = null;
    itPintar('palavras', '[data-itw="' + w + '"]');
    itStatus('palavras', 'Ainda não. Tente outro par para “' + P[w].p + '”.', false);
  }
}

// Arrastar com o dedo ou o mouse. Tocar e usar o teclado também funcionam.
var itArr = null;
document.addEventListener('pointerdown', function (e) {
  var b = e.target.closest('.itw'); if (!b || b.disabled || e.button > 0) return;
  itArr = { w: +b.dataset.itw, x: e.clientX, y: e.clientY, el: b, fant: null };
});
document.addEventListener('pointermove', function (e) {
  if (!itArr) return;
  if (!itArr.fant) {
    if (Math.abs(e.clientX - itArr.x) + Math.abs(e.clientY - itArr.y) < 8) return;
    var f = itArr.el.cloneNode(true); f.className = 'itw itfant'; f.removeAttribute('data-itw');
    document.body.appendChild(f); itArr.fant = f; itArr.el.classList.add('arr');
  }
  e.preventDefault();
  itArr.fant.style.left = e.clientX + 'px'; itArr.fant.style.top = e.clientY + 'px';
  document.querySelectorAll('.itd.sobre').forEach(function (x) { x.classList.remove('sobre'); });
  var alvo = document.elementFromPoint(e.clientX, e.clientY), d = alvo && alvo.closest('.itd');
  if (d && !d.disabled) d.classList.add('sobre');
}, { passive: false });
document.addEventListener('pointerup', function (e) {
  if (!itArr) return;
  var a = itArr; itArr = null;
  if (!a.fant) return; // foi um toque: o clique cuida disso
  a.fant.remove(); a.el.classList.remove('arr');
  var alvo = document.elementFromPoint(e.clientX, e.clientY), d = alvo && alvo.closest('.itd');
  itArrastou = true; setTimeout(function () { itArrastou = false; }, 0);
  if (d && !d.disabled) itAssocTentar(a.w, +d.dataset.itd);
});
document.addEventListener('pointercancel', function () {
  if (itArr && itArr.fant) { itArr.fant.remove(); itArr.el.classList.remove('arr'); }
  itArr = null;
});
var itArrastou = false;

// ══════════════════════════════════════════════════════════════
// FLASHCARDS
// Frente: ícone, palavra em português e áudio.
// Verso: tradução e uma frase de exemplo em português, com áudio.
// "Quero revisar" manda o cartão para o fim da rodada.
// Concluído: quando o estudante passa por todos os cartões pelo menos uma vez.
// ══════════════════════════════════════════════════════════════
function itFcCartoes(a) {
  return (itDados(a).cartoes || []).map(function (c) { return { ic: c[0], p: c[1], tr: c.slice(2, 6), ex: c[6] || '' }; });
}
function itFcEstado(a) {
  return itEstado(a, function () {
    var C = itFcCartoes(a), salvo = itLer(S.mod + ':' + a) || {}, sei = salvo.sei || {};
    var fila = []; C.forEach(function (c, i) { if (!sei[i]) fila.push(i); });
    // rev: cartões marcados como "Quero revisar" (aparecem no relatório da trilha).
    return { fila: fila, vira: false, sei: sei, rev: salvo.rev || {}, visto: {} };
  });
}
function itFcMiolo(a) {
  var C = itFcCartoes(a), E = itFcEstado(a), D = itDados(a);
  if (!C.length) return '<p class="gl">Este item ainda não tem cartões.</p>';
  var h = D.orientacao ? '<p>' + itEsc(D.orientacao) + '</p>' : '';
  if (!E.fila.length) {
    return h + '<div class="goal" role="status"><b>Muito bem!</b> Você marcou “Já sei” em todos os ' + C.length + ' cartões.</div><button class="chip" data-itfc-reset="' + a + '">Rever todos os cartões</button>';
  }
  var i = E.fila[0], c = C[i], sabe = Object.keys(E.sei).length;
  h += '<p class="gl itfc-n">Faltam ' + E.fila.length + ' de ' + C.length + ' cartões · ' + sabe + ' em “Já sei”</p>';
  h += '<button class="itfc' + (E.vira ? ' virado' : '') + '" data-itfc-virar="' + a + '" aria-label="' + (E.vira ? 'Verso do cartão ' + itEsc(c.p) + '. Toque para voltar à frente.' : 'Cartão: ' + itEsc(c.p) + '. Toque para virar.') + '">';
  if (!E.vira) {
    h += '<span class="itfc-f">' + itIcone(c.ic, 'itv itv-g') + '<span class="itfc-p">' + itEsc(c.p) + '</span><small>Toque para virar</small></span>';
  } else {
    h += '<span class="itfc-v">' + (typeof trh === 'function' ? trh(c.tr, 'some', 'span') : '') + (c.ex ? '<span class="itfc-ex">' + itEsc(c.ex) + '</span>' : '') + '<small>Toque para voltar</small></span>';
  }
  h += '</button><div class="itfc-bt">';
  if (!E.vira) h += '<button class="say" data-itsay="' + itEsc(c.p) + '" aria-label="Ouvir: ' + itEsc(c.p) + '">' + icone('som', 1) + '</button>';
  else {
    if (c.ex) h += '<button class="say" data-itsay="' + itEsc(c.ex) + '" aria-label="Ouvir a frase de exemplo">' + icone('som', 1) + '</button>';
    h += '<button class="go" data-itfc-sei="' + a + '">' + icone('check') + 'Já sei</button>' +
      '<button class="chip itfc-rev" data-itfc-rev="' + a + '">' + itIcone('repetir', 'ico') + 'Quero revisar</button>';
  }
  return h + '</div>';
}

// ══════════════════════════════════════════════════════════════
// ESCUTA AÍ: painel de áudio
// Áudio com transcrição que o estudante mostra ou esconde.
// Sem "arquivo", cada fala usa a voz sintética (pasta audio/, gerada
// pelo GERAR-AUDIOS). Com "arquivo", toca a gravação indicada.
// As falas formam uma linha do tempo única: a barra trata tudo como um
// áudio só (soma da duração de cada fala). Fala sem arquivo de áudio usa
// a voz do navegador, com duração estimada.
// ══════════════════════════════════════════════════════════════
var IT_VEL = [0.5, 0.75, 1, 1.25];
var itTocador = null; // { a, i, audio, tts, t0, parado, timer }
function itEscSegs(a) {
  var D = itDados(a);
  if (D.arquivo) return [{ arq: D.arquivo, txt: '' }];
  return (D.transcricao || []).map(function (l) { var t = limparFala(l[1]); return { txt: t, arq: (window.AUDIOS && AUDIOS[t]) || null }; });
}
function itEscE(a) { return itEstado(a, function () { return { tx: false, toca: false, vel: 1, pos: 0, dur: null, linha: -1 }; }); }
// Duração de cada fala: estimada pelo tamanho do texto até o arquivo informar a duração real.
function itEscDur(a) {
  var E = itEscE(a), G = itEscSegs(a);
  if (E.dur && E.dur.length === G.length) return E.dur;
  E.dur = G.map(function (s) { return s.txt ? Math.max(1.5, s.txt.length / 14) : 60; });
  G.forEach(function (s, i) {
    if (!s.arq) return;
    var m = new Audio(); m.preload = 'metadata';
    m.onloadedmetadata = function () { if (isFinite(m.duration) && m.duration > 0) { E.dur[i] = m.duration; itEscAtualizar(a); } };
    m.src = 'audio/' + s.arq;
  });
  return E.dur;
}
function itEscTotal(a) { return itEscDur(a).reduce(function (x, y) { return x + y; }, 0); }
function itEscIni(a, i) { var d = itEscDur(a), s = 0; for (var k = 0; k < i; k++) s += d[k]; return s; }
function itEscOnde(a, pos) {
  var d = itEscDur(a), s = 0;
  for (var i = 0; i < d.length; i++) { if (pos < s + d[i] - 0.05) return { i: i, off: Math.max(0, pos - s) }; s += d[i]; }
  return { i: d.length, off: 0 };
}
function itTempo(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

function itEscMiolo(a) {
  var D = itDados(a), E = itEscE(a), L = D.transcricao || [], tot = itEscTotal(a);
  var h = D.orientacao ? '<div class="goal"><b>Antes de ouvir:</b> ' + itEsc(D.orientacao) + '</div>' : '';
  h += '<div class="itplayer"><button class="go itpp" data-itesc-play="' + a + '" aria-pressed="' + E.toca + '">' + icone(E.toca ? 'pausa' : 'play') + (E.toca ? 'Pausar' : 'Ouvir') + '</button>' +
    '<input type="range" class="itbar" id="itbar-' + a + '" data-itesc-bar="' + a + '" min="0" max="' + tot.toFixed(1) + '" step="0.1" value="' + E.pos.toFixed(1) + '" aria-label="Posição do áudio" aria-valuetext="' + itTempo(E.pos) + ' de ' + itTempo(tot) + '">' +
    '<span class="ittempo" id="ittempo-' + a + '" aria-hidden="true">' + itTempo(E.pos) + ' / ' + itTempo(tot) + '</span></div>';
  h += '<div class="itvel" role="group" aria-label="Velocidade"><span class="gl">Velocidade:</span>' + IT_VEL.map(function (v) {
    return '<button class="chip" data-itesc-vel="' + a + '" data-v="' + v + '" aria-pressed="' + (E.vel === v) + '">' + String(v).replace('.', ',') + 'x</button>';
  }).join('') + '</div>';
  h += '<p><button class="chip itesc-txb" data-itesc-tx="' + a + '" aria-expanded="' + E.tx + '">' + (E.tx ? 'Ocultar texto' : 'Mostrar texto') + '</button></p>';
  h += '<div id="itst-' + a + '" class="fb" role="status" aria-live="polite"></div>';
  if (E.tx) {
    h += '<div class="itesc-tx">' + L.map(function (l, i) {
      return '<p class="' + (E.linha === i ? 'on' : '') + '">' + (l[0] ? '<b>' + itEsc(l[0]) + ':</b> ' : '') + itEsc(l[1]) + '</p>';
    }).join('') + '</div>';
  } else if (!D.orientacao) h += '<p class="gl">Dica: ouça primeiro sem ler. Depois, toque em “Mostrar texto” para conferir.</p>';
  return h;
}
// Atualiza barra, tempo e destaque sem redesenhar o item.
function itEscAtualizar(a) {
  var E = itEscE(a), tot = itEscTotal(a), b = document.getElementById('itbar-' + a), t = document.getElementById('ittempo-' + a);
  if (b) {
    b.max = tot.toFixed(1);
    if (!b.matches(':active')) b.value = Math.min(E.pos, tot).toFixed(1);
    b.setAttribute('aria-valuetext', itTempo(E.pos) + ' de ' + itTempo(tot));
  }
  if (t) t.textContent = itTempo(E.pos) + ' / ' + itTempo(tot);
  if (!itDados(a).arquivo) {
    var on = itEscOnde(a, E.pos).i; E.linha = E.toca || E.pos > 0 ? on : -1;
    document.querySelectorAll('#it-' + a + ' .itesc-tx p').forEach(function (p, j) { p.className = j === E.linha ? 'on' : ''; });
  }
}
// Para o som. pausa: guarda a posição para continuar dali.
function itParar() {
  if (!itTocador) return;
  var t = itTocador, E = S.it && S.it[t.a];
  itTocador = null; t.parado = true; clearInterval(t.timer);
  if (t.audio) { if (E) E.pos = itEscIni(t.a, t.i) + (t.audio.currentTime || 0); try { t.audio.pause(); } catch (e) {} }
  if (t.tts) { if (E) E.pos = itEscIni(t.a, t.i); try { speechSynthesis.cancel(); } catch (e) {} }
  if (E) E.toca = false;
}
function itEscPausar(a) { itParar(); itPintar(a, '[data-itesc-play]'); itEscAtualizar(a); }
function itEscFim(a, t) {
  var E = itEscE(a);
  t.parado = true; clearInterval(t.timer); if (itTocador === t) itTocador = null;
  E.toca = false; E.pos = 0; E.linha = -1;
  itPintar(a, '[data-itesc-play]');
  itStatus(a, 'Você ouviu até o fim.', true); markDone(a);
}
function itEscTocar(a, desde) {
  var E = itEscE(a), G = itEscSegs(a);
  itParar();
  try { if (window.falaAtual) { falaAtual.pause(); falaAtual = null; } speechSynthesis.cancel(); } catch (e) {}
  if (desde != null) E.pos = desde;
  if (E.pos >= itEscTotal(a) - 0.1) E.pos = 0;
  var t = { a: a, i: 0, audio: null, tts: false, t0: 0, parado: false };
  itTocador = t; E.toca = true;
  itPintar(a, '[data-itesc-play]'); itStatus(a, '');
  t.timer = setInterval(function () {
    if (t.parado) return;
    if (t.audio) E.pos = itEscIni(a, t.i) + (t.audio.currentTime || 0);
    else if (t.tts) E.pos = itEscIni(a, t.i) + Math.min(itEscDur(a)[t.i] * 0.98, (performance.now() - t.t0) / 1000 * E.vel);
    itEscAtualizar(a);
  }, 200);
  var o = itEscOnde(a, E.pos);
  (function tocar(i, off) {
    if (t.parado) return;
    if (i >= G.length) { itEscFim(a, t); return; }
    t.i = i; t.audio = null; t.tts = false; E.pos = itEscIni(a, i) + off; itEscAtualizar(a);
    var s = G[i], prox = function () { if (!t.parado) tocar(i + 1, 0); };
    function voz() {
      if (!s.txt) { prox(); return; }
      E.pos = itEscIni(a, i); t.tts = true; t.t0 = performance.now();
      try {
        var u = new SpeechSynthesisUtterance(s.txt); u.lang = 'pt-BR'; u.rate = 0.85 * E.vel;
        u.onend = u.onerror = function () { if (itTocador === t && t.i === i && t.tts) prox(); };
        speechSynthesis.speak(u);
      } catch (e) { prox(); }
    }
    if (!s.arq) { voz(); return; }
    var au = new Audio('audio/' + s.arq); t.audio = au; au.playbackRate = E.vel; window.falaAtual = au;
    au.onended = function () { if (t.audio === au) prox(); };
    au.onerror = function () {
      if (t.audio !== au) return;
      if (itDados(a).arquivo) { itParar(); itPintar(a); itStatus(a, 'Não foi possível tocar o áudio. Confira a internet ou tente de novo.', false); return; }
      t.audio = null; voz();
    };
    // Outro som do site começou: o painel pausa e guarda a posição.
    au.onpause = function () { if (!au.ended && t.audio === au && itTocador === t) itEscPausar(a); };
    if (off > 0) { var irPara = function () { try { au.currentTime = Math.min(off, (au.duration || off) - 0.05); } catch (e) {} }; if (au.readyState >= 1) irPara(); else au.addEventListener('loadedmetadata', irPara, { once: true }); }
    var p = au.play(); if (p && p.catch) p.catch(function (e) { if (e.name !== 'AbortError' && t.audio === au) au.onerror(); });
  })(o.i, o.off);
}
// Arrastar ou tocar na barra: avança ou volta.
function itEscIr(a, pos) {
  var E = itEscE(a), tot = itEscTotal(a); pos = Math.max(0, Math.min(tot, pos));
  if (itTocador && itTocador.a === a) itEscTocar(a, pos);
  else { E.pos = pos; itEscAtualizar(a); }
}
document.addEventListener('input', function (e) {
  var b = e.target; if (!b.dataset || !b.dataset.itescBar) return;
  var a = b.dataset.itescBar, E = itEscE(a);
  if (itTocador && itTocador.a === a) { var t = document.getElementById('ittempo-' + a); if (t) t.textContent = itTempo(+b.value) + ' / ' + itTempo(itEscTotal(a)); }
  else itEscIr(a, +b.value);
});
document.addEventListener('change', function (e) {
  var b = e.target; if (!b.dataset || !b.dataset.itescBar) return;
  itEscIr(b.dataset.itescBar, +b.value);
});
// Teclado: setas avançam ou voltam 5 segundos.
document.addEventListener('keydown', function (e) {
  var b = e.target; if (!b.dataset || !b.dataset.itescBar) return;
  var a = b.dataset.itescBar, E = itEscE(a), passo = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
  if (e.key === 'Home') passo = -1e6; else if (e.key === 'End') passo = 1e6;
  if (passo == null) return;
  e.preventDefault(); itEscIr(a, E.pos + passo);
});

// ══════════════════════════════════════════════════════════════
// VÍDEO (YouTube)
// O vídeo vem do YouTube, com a legenda do próprio YouTube.
// Precisa de internet: sem internet, o item avisa.
// ══════════════════════════════════════════════════════════════
function itYoutubeId(u) {
  u = String(u || '').trim();
  var m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{11}$/.test(u) ? u : '';
}
function itVidMiolo(a) {
  var D = itDados(a), id = itYoutubeId(D.youtube);
  var h = D.orientacao ? '<div class="goal"><b>Antes de assistir:</b> ' + itEsc(D.orientacao) + '</div>' : '';
  if (D.observar && D.observar.length) h += '<ul class="itobs">' + D.observar.map(function (x) { return '<li>' + itEsc(x) + '</li>'; }).join('') + '</ul>';
  // Sem endereço: o vídeo ainda vai ser gravado.
  if (!String(D.youtube || '').trim()) return h + '<div class="itembreve">' + icone('play') + '<b>Vídeo em breve.</b> Este vídeo ainda está sendo preparado.</div>';
  if (!id) return h + '<p class="fb no">O endereço do vídeo não foi encontrado.</p>';
  if (!navigator.onLine) return h + '<div class="aviso">' + icone('idioma') + 'Este vídeo precisa de internet. Conecte-se e abra este item de novo.</div>';
  h += '<div class="itvid"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?cc_load_policy=1&cc_lang_pref=pt&hl=pt-BR&rel=0" title="' + itEsc(D.titulo || 'Vídeo da aula') + '" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  h += '<p class="gl">Para ligar ou mudar a legenda, toque em <b>CC</b> no vídeo. <a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">Abrir no YouTube</a></p>';
  return h;
}

// ── Lista dos itens (entra em ACT, em js/app.js) ──
// d: descrição curta do cartão. manual: tem o botão "Marcar como feita".
var ITENS = {
  flashcards: { t: 'Flashcards', d: 'Vire os cartões e marque o que já sabe.', novo: 1,
    miolo: itFcMiolo, r: function (m, a) { return '<div id="it-' + a + '">' + itFcMiolo(a) + '</div>'; } },
  escuta: { t: 'Escuta aí', d: 'Ouça o áudio e confira o texto.', novo: 1,
    miolo: itEscMiolo, r: function (m, a) { return '<div id="it-' + a + '">' + itEscMiolo(a) + '</div>'; } },
  video: { t: 'Vídeo', d: 'Assista ao vídeo com legenda.', novo: 1, manual: 1,
    miolo: itVidMiolo, r: function (m, a) { return '<div id="it-' + a + '">' + itVidMiolo(a) + '</div>'; } }
};

// ── Cliques dos itens ──
document.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  var d = b.dataset;
  if (d.itw != null) {
    if (itArrastou) return;
    var E = S.it.palavras; if (!E) return;
    E.sel = E.sel === +d.itw ? null : +d.itw;
    itPintar('palavras', '[data-itw="' + d.itw + '"]');
    if (E.sel != null) itStatus('palavras', 'Agora toque no par de “' + itAssocPares()[E.sel].p + '”.');
  } else if (d.itd != null) {
    var E2 = S.it.palavras;
    if (!E2 || E2.sel == null) { itStatus('palavras', 'Primeiro escolha uma palavra.', false); return; }
    itAssocTentar(E2.sel, +d.itd);
  } else if (b.hasAttribute('data-itassoc-reset')) {
    S.it.palavras = null; itPintar('palavras', '.itw');
  } else if (d.itfcVirar) {
    var F = itFcEstado(d.itfcVirar); F.vira = !F.vira; itPintar(d.itfcVirar, '.itfc');
  } else if (d.itfcSei || d.itfcRev) {
    var a = d.itfcSei || d.itfcRev, G = itFcEstado(a), i = G.fila.shift();
    G.visto[i] = true;
    if (d.itfcSei) { G.sei[i] = true; delete G.rev[i]; } else { G.rev[i] = true; G.fila.push(i); }
    itGravar(S.mod + ':' + a, { sei: G.sei, rev: G.rev });
    G.vira = false;
    // Concluído quando todos os cartões já passaram pelo menos uma vez.
    var C = itFcCartoes(a);
    if (C.every(function (c, j) { return G.visto[j] || G.sei[j]; })) markDone(a);
    itPintar(a, G.fila.length ? '.itfc' : '[data-itfc-reset]');
  } else if (d.itfcReset) {
    var R = itFcEstado(d.itfcReset); R.sei = {}; R.visto = {}; R.vira = false;
    R.fila = itFcCartoes(d.itfcReset).map(function (c, i) { return i; });
    R.rev = {}; itGravar(S.mod + ':' + d.itfcReset, { sei: {}, rev: {} }); itPintar(d.itfcReset, '.itfc');
  } else if (d.itsay != null) {
    itParar(); say(d.itsay);
  } else if (d.itescPlay) {
    // Ouvir / Pausar: depois de pausar, continua de onde parou.
    if (itTocador && itTocador.a === d.itescPlay) itEscPausar(d.itescPlay); else itEscTocar(d.itescPlay);
  } else if (d.itescVel) {
    // A velocidade muda na hora (na voz do navegador, a partir da próxima fala).
    var V = itEscE(d.itescVel); V.vel = +d.v;
    if (itTocador && itTocador.a === d.itescVel && itTocador.audio) itTocador.audio.playbackRate = V.vel;
    itPintar(d.itescVel, '[data-itesc-vel][data-v="' + d.v + '"]'); itEscAtualizar(d.itescVel);
  } else if (d.itescTx) {
    var T = itEscE(d.itescTx); T.tx = !T.tx; itPintar(d.itescTx, '[data-itesc-tx]'); itEscAtualizar(d.itescTx);
  } else if (d.ex && itTocador && itTocador.a === d.ex) {
    itParar(); // fechou o cartão que estava tocando
  } else if (b.hasAttribute('data-reset')) {
    try { localStorage.removeItem(IT_CHAVE); } catch (x) {}
  }
});
// Ao trocar de tela (voltar, outra aula), o áudio do Escuta aí para.
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-home],[data-back],[data-m],[data-tr]');
  if (b) itParar();
}, true);
window.addEventListener('popstate', itParar);
