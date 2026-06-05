// ============================================================
// data.js — lançamentos da fatura Joana · Santander jun/2026
// Para importar nova fatura: use a aba "Importar" do app
// ============================================================

const CAT_COLORS = {
  'Alimentação': '#378ADD',
  'Saúde/Beleza': '#D4537E',
  'Moda/Acessórios': '#7F77DD',
  'Transporte/Viagem': '#1D9E75',
  'Streaming/Apps': '#BA7517',
  'Casa/Outros': '#888780',
  'Pet': '#639922',
  'Esporte/Lazer': '#D85A30',
  'Serviços digitais': '#985FAF',
  'Telefonia/Internet': '#185FA5',
};

// Lançamentos do cartão 5576 + 3474 da fatura de junho/2026
const LANCAMENTOS_BASE = [
  // PARCELAMENTOS 5576
  {data:'14/09/25',desc:'CLARO LJ SHOP LEBLON',cat:'Telefonia/Internet',tipo:'Parcelado',val:280.42,parcela:'21/21'},
  {data:'21/07/25',desc:'CERTISIGN',cat:'Serviços digitais',tipo:'Parcelado',val:22.90,parcela:'11/12'},
  {data:'11/05/26',desc:'CERTISIGN',cat:'Serviços digitais',tipo:'Parcelado',val:23.00,parcela:'01/12'},
  {data:'13/09/25',desc:'BC PIEDADE DISTRIBUIDO',cat:'Casa/Outros',tipo:'Parcelado',val:43.69,parcela:'09/10'},
  {data:'02/05/26',desc:'BC PIEDADE DISTRIBUIDO',cat:'Casa/Outros',tipo:'Parcelado',val:38.34,parcela:'01/06'},
  {data:'29/12/24',desc:'56166828PAULA',cat:'Casa/Outros',tipo:'Parcelado',val:520.30,parcela:'05/12'},
  {data:'31/01/26',desc:'SACADA RDL-RJ',cat:'Casa/Outros',tipo:'Parcelado',val:195.25,parcela:'04/04'},
  {data:'22/02/26',desc:'IP459LL COMERCIO DE AR',cat:'Casa/Outros',tipo:'Parcelado',val:228.20,parcela:'04/06'},
  {data:'22/02/26',desc:'VIVARA LEB',cat:'Moda/Acessórios',tipo:'Parcelado',val:217.00,parcela:'04/10'},
  {data:'20/03/26',desc:'ORSOLON CLINICA DE EST',cat:'Saúde/Beleza',tipo:'Parcelado',val:33.61,parcela:'03/10'},
  {data:'24/03/26',desc:'BENDITA COR ESPACO DE',cat:'Saúde/Beleza',tipo:'Parcelado',val:533.06,parcela:'03/03'},
  {data:'24/03/26',desc:'INDITEX BRASIL LTDA',cat:'Moda/Acessórios',tipo:'Parcelado',val:143.30,parcela:'03/05'},
  {data:'29/03/26',desc:'DROGARIA VENANCIO',cat:'Saúde/Beleza',tipo:'Parcelado',val:126.08,parcela:'02/03'},
  {data:'05/04/26',desc:'LOUNGERIE',cat:'Moda/Acessórios',tipo:'Parcelado',val:134.77,parcela:'02/03'},
  {data:'10/04/26',desc:'AREZZO SHOPPING LEBLON',cat:'Moda/Acessórios',tipo:'Parcelado',val:119.95,parcela:'02/02'},
  {data:'10/04/26',desc:'00090 SH LEBLON',cat:'Moda/Acessórios',tipo:'Parcelado',val:96.53,parcela:'02/03'},
  {data:'15/04/26',desc:'M SOFIA ALUGUEIS E VEN',cat:'Casa/Outros',tipo:'Parcelado',val:139.98,parcela:'02/05'},
  {data:'15/04/26',desc:'269 - RIACHUELO',cat:'Moda/Acessórios',tipo:'Parcelado',val:80.00,parcela:'02/03'},
  {data:'18/04/26',desc:'DONNA LINGERIE',cat:'Moda/Acessórios',tipo:'Parcelado',val:149.85,parcela:'02/02'},
  {data:'20/04/26',desc:'MEGA STORE IPANEMA',cat:'Moda/Acessórios',tipo:'Parcelado',val:120.00,parcela:'02/03'},
  {data:'20/04/26',desc:'CONSTANCE',cat:'Moda/Acessórios',tipo:'Parcelado',val:215.82,parcela:'02/06'},
  {data:'20/04/26',desc:'CONSTANCE (2)',cat:'Moda/Acessórios',tipo:'Parcelado',val:93.34,parcela:'02/03'},
  {data:'27/04/26',desc:'FARMACI FARMACIA M2M',cat:'Saúde/Beleza',tipo:'Parcelado',val:235.30,parcela:'01/03'},
  {data:'27/04/26',desc:'RENTCARS',cat:'Transporte/Viagem',tipo:'Parcelado',val:461.65,parcela:'01-03/03'},
  {data:'02/05/26',desc:'HAP PAMPLONA ARTIGOS D',cat:'Casa/Outros',tipo:'Parcelado',val:89.95,parcela:'01/02'},
  {data:'02/05/26',desc:'LIPE COMERCIO E CONFEC',cat:'Moda/Acessórios',tipo:'Parcelado',val:215.00,parcela:'01/06'},
  {data:'11/05/26',desc:'PET FUN VISCONDE DE PI',cat:'Pet',tipo:'Parcelado',val:113.40,parcela:'01/02'},
  {data:'13/05/26',desc:'LUMINI ESTILO COMERCIO',cat:'Moda/Acessórios',tipo:'Parcelado',val:185.20,parcela:'01/05'},
  {data:'15/05/26',desc:'GONCALVES QUINTAL REPA',cat:'Casa/Outros',tipo:'Parcelado',val:122.50,parcela:'01/04'},
  // PARCELAMENTOS 3474
  {data:'07/08/25',desc:'HTM LABYUS AGENCY LTDA',cat:'Serviços digitais',tipo:'Parcelado',val:21.59,parcela:'10/12'},
  {data:'24/02/26',desc:'RBJL COMERCIO DE BICIC',cat:'Esporte/Lazer',tipo:'Parcelado',val:902.10,parcela:'04/12'},
  {data:'27/02/26',desc:'KAKAU',cat:'Alimentação',tipo:'Parcelado',val:82.35,parcela:'03/12'},
  {data:'29/03/26',desc:'EC LEGBOX',cat:'Casa/Outros',tipo:'Parcelado',val:56.88,parcela:'02/04'},
  // DESPESAS 5576
  {data:'27/04/26',desc:'ZONA SUL FL 27',cat:'Alimentação',tipo:'Despesa',val:94.55},
  {data:'28/04/26',desc:'ZONA SUL FL 27',cat:'Alimentação',tipo:'Despesa',val:146.00},
  {data:'28/04/26',desc:'DROGARIA VENANCIO',cat:'Saúde/Beleza',tipo:'Despesa',val:31.88},
  {data:'29/04/26',desc:'MAJESTE FESTA',cat:'Alimentação',tipo:'Despesa',val:129.80},
  {data:'29/04/26',desc:'PET FUN VISCONDE DE PI',cat:'Pet',tipo:'Despesa',val:106.99},
  {data:'30/04/26',desc:'SEGURO CARTAO',cat:'Serviços digitais',tipo:'Despesa',val:13.67},
  {data:'30/04/26',desc:'RAPPI MOUSTACHE BEAMS',cat:'Alimentação',tipo:'Despesa',val:101.85},
  {data:'30/04/26',desc:'WBA EXPORTACAO IMPORTA',cat:'Casa/Outros',tipo:'Despesa',val:23.00},
  {data:'30/04/26',desc:'MP NINAGLOW',cat:'Saúde/Beleza',tipo:'Despesa',val:138.00},
  {data:'01/05/26',desc:'99FOOD',cat:'Alimentação',tipo:'Despesa',val:185.33},
  {data:'01/05/26',desc:'RESTAURANTE NOA',cat:'Alimentação',tipo:'Despesa',val:272.33},
  {data:'02/05/26',desc:'HAVAIANAS',cat:'Moda/Acessórios',tipo:'Despesa',val:109.98},
  {data:'03/05/26',desc:'ZONA SUL FL 08',cat:'Alimentação',tipo:'Despesa',val:173.71},
  {data:'03/05/26',desc:'DROGARIA VENANCIO',cat:'Saúde/Beleza',tipo:'Despesa',val:108.67},
  {data:'03/05/26',desc:'FLORIR CAFE BISTRO IPA',cat:'Alimentação',tipo:'Despesa',val:71.17},
  {data:'04/05/26',desc:'ZONA SUL FL 08',cat:'Alimentação',tipo:'Despesa',val:46.60},
  {data:'04/05/26',desc:'DROGARIA VENANCIO',cat:'Saúde/Beleza',tipo:'Despesa',val:399.00},
  {data:'04/05/26',desc:'BPMC RESTAURANTE LTD',cat:'Alimentação',tipo:'Despesa',val:44.99},
  {data:'06/05/26',desc:'VMT ZARP VM C',cat:'Alimentação',tipo:'Despesa',val:15.90},
  {data:'06/05/26',desc:'CANDY2GO',cat:'Alimentação',tipo:'Despesa',val:44.42},
  {data:'06/05/26',desc:'OENGENHEIRO',cat:'Alimentação',tipo:'Despesa',val:42.00},
  {data:'06/05/26',desc:'FILIPINA DELI',cat:'Alimentação',tipo:'Despesa',val:43.00},
  {data:'06/05/26',desc:'LA FORTUNA CAFE',cat:'Alimentação',tipo:'Despesa',val:34.00},
  {data:'07/05/26',desc:'ZONA SUL FL 27',cat:'Alimentação',tipo:'Despesa',val:19.00},
  {data:'07/05/26',desc:'ZONA SUL FL 08',cat:'Alimentação',tipo:'Despesa',val:170.12},
  {data:'07/05/26',desc:'IFD NEMA PADARIA VISCO',cat:'Alimentação',tipo:'Despesa',val:25.00},
  {data:'08/05/26',desc:'99FOOD',cat:'Alimentação',tipo:'Despesa',val:185.33},
  {data:'09/05/26',desc:'99*',cat:'Alimentação',tipo:'Despesa',val:31.00},
  {data:'09/05/26',desc:'55297946ANTONIO',cat:'Casa/Outros',tipo:'Despesa',val:32.00},
  {data:'09/05/26',desc:'ZONA SUL FL 27',cat:'Alimentação',tipo:'Despesa',val:183.10},
  {data:'09/05/26',desc:'P OVO BAR E LANCHONET',cat:'Alimentação',tipo:'Despesa',val:60.50},
  {data:'09/05/26',desc:'TEMBICI',cat:'Transporte/Viagem',tipo:'Despesa',val:39.90},
  {data:'10/05/26',desc:'SUA ACADEMIA',cat:'Saúde/Beleza',tipo:'Despesa',val:149.72},
  {data:'11/05/26',desc:'BRINK CENTER',cat:'Casa/Outros',tipo:'Despesa',val:219.90},
  {data:'12/05/26',desc:'CHEFE IN RUA',cat:'Alimentação',tipo:'Despesa',val:53.00},
  {data:'12/05/26',desc:'DROGARIA VENANCIO',cat:'Saúde/Beleza',tipo:'Despesa',val:75.18},
  {data:'13/05/26',desc:'TREVO',cat:'Alimentação',tipo:'Despesa',val:35.49},
  {data:'13/05/26',desc:'ESPRESSO DARTE',cat:'Alimentação',tipo:'Despesa',val:49.00},
  {data:'13/05/26',desc:'LOJAS MEL PINHEIROS',cat:'Casa/Outros',tipo:'Despesa',val:23.97},
  {data:'13/05/26',desc:'FORMOSA PRESENTES E',cat:'Casa/Outros',tipo:'Despesa',val:57.50},
  {data:'13/05/26',desc:'VMT ZARP VM C',cat:'Alimentação',tipo:'Despesa',val:15.90},
  {data:'14/05/26',desc:'DROGARIA VENANCIO',cat:'Saúde/Beleza',tipo:'Despesa',val:43.90},
  {data:'14/05/26',desc:'IFD NEMA PADARIA VISCO',cat:'Alimentação',tipo:'Despesa',val:31.00},
  {data:'15/05/26',desc:'CARS ON BOOKING',cat:'Transporte/Viagem',tipo:'Despesa',val:411.34},
  {data:'16/05/26',desc:'DROGARIA VENANCIO',cat:'Saúde/Beleza',tipo:'Despesa',val:39.88},
  {data:'17/05/26',desc:'ZONA SUL FL 08',cat:'Alimentação',tipo:'Despesa',val:222.20},
  {data:'18/05/26',desc:'PANIFICACAO IPANEMA',cat:'Alimentação',tipo:'Despesa',val:34.00},
  {data:'18/05/26',desc:'PANIFICACAO IPANEMA',cat:'Alimentação',tipo:'Despesa',val:85.12},
  {data:'18/05/26',desc:'ZONA SUL FL 27',cat:'Alimentação',tipo:'Despesa',val:53.96},
  {data:'18/05/26',desc:'ZONA SUL FL 27',cat:'Alimentação',tipo:'Despesa',val:5.91},
  {data:'18/05/26',desc:'POSTO GALENA LAGOA',cat:'Transporte/Viagem',tipo:'Despesa',val:169.40},
  {data:'21/05/26',desc:'ZONA SUL FL 27',cat:'Alimentação',tipo:'Despesa',val:78.53},
  {data:'21/05/26',desc:'FABRICA DE BOLO VO ALZ',cat:'Alimentação',tipo:'Despesa',val:36.90},
  {data:'23/05/26',desc:'MP NINAGLOW',cat:'Saúde/Beleza',tipo:'Despesa',val:85.00},
  {data:'24/05/26',desc:'IFD NEMA PADARIA VISCO',cat:'Alimentação',tipo:'Despesa',val:23.00},
  {data:'24/05/26',desc:'ZONA SUL FL 08',cat:'Alimentação',tipo:'Despesa',val:136.94},
  {data:'25/05/26',desc:'ZONA SUL FL 08',cat:'Alimentação',tipo:'Despesa',val:93.20},
  {data:'26/05/26',desc:'IFD NEMA PADARIA VISCO',cat:'Alimentação',tipo:'Despesa',val:25.00},
  {data:'26/05/26',desc:'UBER ONE MEMBERSHIP',cat:'Transporte/Viagem',tipo:'Despesa',val:19.90},
  // DESPESAS 3474
  {data:'02/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:158.20},
  {data:'03/05/26',desc:'APPLE COM/BILL',cat:'Streaming/Apps',tipo:'Despesa',val:66.90},
  {data:'05/05/26',desc:'PETZ DIGITAL',cat:'Pet',tipo:'Despesa',val:183.16},
  {data:'06/05/26',desc:'LATAM AIR',cat:'Transporte/Viagem',tipo:'Despesa',val:100.00},
  {data:'06/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:32.32},
  {data:'10/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:98.52},
  {data:'10/05/26',desc:'SHOPEE TAPU2YOU',cat:'Casa/Outros',tipo:'Despesa',val:16.80},
  {data:'10/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:121.27},
  {data:'11/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:11.13},
  {data:'11/05/26',desc:'DM SPOTIFY',cat:'Streaming/Apps',tipo:'Despesa',val:23.90},
  {data:'11/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:13.85},
  {data:'13/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:15.27},
  {data:'13/05/26',desc:'APPLE COM/BILL',cat:'Streaming/Apps',tipo:'Despesa',val:34.90},
  {data:'13/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:17.09},
  {data:'15/05/26',desc:'WELLHUB JOANA VIDEIRA',cat:'Esporte/Lazer',tipo:'Despesa',val:319.99},
  {data:'16/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:22.97},
  {data:'17/05/26',desc:'APPLE COM/BILL',cat:'Streaming/Apps',tipo:'Despesa',val:17.99},
  {data:'18/05/26',desc:'DL UBERRIDES',cat:'Transporte/Viagem',tipo:'Despesa',val:45.64},
  {data:'18/05/26',desc:'CLAUDE AI SUBSCRIPTION',cat:'Streaming/Apps',tipo:'Despesa',val:121.58},
  {data:'20/05/26',desc:'NETFLIX COM',cat:'Streaming/Apps',tipo:'Despesa',val:20.90},
  {data:'26/05/26',desc:'OPENAI CHATGPT SUBSCR',cat:'Streaming/Apps',tipo:'Despesa',val:109.87},
  {data:'26/05/26',desc:'GOOGLE ONE',cat:'Streaming/Apps',tipo:'Despesa',val:49.99},
];

// Projeção de parcelas futuras (meses após junho/2026)
// Cada entrada: {desc, cat, valorMensal, mesesRestantes (a partir de julho)}
const PARCELAS_FUTURAS = [
  // ainda aparecem em jul
  {desc:'BC PIEDADE DISTRIBUIDO',cat:'Casa/Outros',val:43.69,meses:1},      // 10/10 jul
  {desc:'SACADA RDL-RJ',cat:'Casa/Outros',val:195.25,meses:0},              // última já na jun
  {desc:'CERTISIGN (antigo)',cat:'Serviços digitais',val:22.90,meses:1},    // 12/12 jul
  {desc:'HTM LABYUS AGENCY',cat:'Serviços digitais',val:21.59,meses:2},    // 11,12/12 jul-ago
  // continuam por mais meses
  {desc:'IP459LL COMERCIO DE AR',cat:'Casa/Outros',val:228.20,meses:2},    // 05,06/06 jul-ago
  {desc:'VIVARA LEB',cat:'Moda/Acessórios',val:217.00,meses:6},            // 05-10/10
  {desc:'ORSOLON CLINICA',cat:'Saúde/Beleza',val:33.61,meses:7},           // 04-10/10
  {desc:'INDITEX BRASIL',cat:'Moda/Acessórios',val:143.30,meses:2},        // 04,05/05
  {desc:'DROGARIA VENANCIO (parc)',cat:'Saúde/Beleza',val:126.08,meses:1}, // 03/03
  {desc:'LOUNGERIE',cat:'Moda/Acessórios',val:134.77,meses:1},             // 03/03
  {desc:'00090 SH LEBLON',cat:'Moda/Acessórios',val:96.53,meses:1},        // 03/03
  {desc:'M SOFIA ALUGUEIS',cat:'Casa/Outros',val:139.98,meses:3},          // 03-05/05
  {desc:'RIACHUELO',cat:'Moda/Acessórios',val:80.00,meses:1},              // 03/03
  {desc:'MEGA STORE IPANEMA',cat:'Moda/Acessórios',val:120.00,meses:1},    // 03/03
  {desc:'CONSTANCE',cat:'Moda/Acessórios',val:215.82,meses:4},             // 03-06/06
  {desc:'CONSTANCE (2)',cat:'Moda/Acessórios',val:93.34,meses:1},          // 03/03
  {desc:'FARMACI M2M',cat:'Saúde/Beleza',val:235.30,meses:2},              // 02,03/03
  {desc:'BC PIEDADE (novo)',cat:'Casa/Outros',val:38.34,meses:5},          // 02-06/06
  {desc:'HAP PAMPLONA',cat:'Casa/Outros',val:89.95,meses:1},               // 02/02
  {desc:'LIPE COMERCIO',cat:'Moda/Acessórios',val:215.00,meses:5},         // 02-06/06
  {desc:'PET FUN (parc)',cat:'Pet',val:113.40,meses:1},                     // 02/02
  {desc:'LUMINI ESTILO',cat:'Moda/Acessórios',val:185.20,meses:4},         // 02-05/05
  {desc:'GONCALVES QUINTAL',cat:'Casa/Outros',val:122.50,meses:3},         // 02-04/04
  {desc:'RBJL BICIC',cat:'Esporte/Lazer',val:902.10,meses:8},              // 05-12/12
  {desc:'KAKAU',cat:'Alimentação',val:82.35,meses:9},                       // 04-12/12
  {desc:'EC LEGBOX',cat:'Casa/Outros',val:56.88,meses:2},                  // 03,04/04
  {desc:'56166828PAULA',cat:'Casa/Outros',val:520.30,meses:7},             // 06-12/12
  {desc:'CERTISIGN (novo)',cat:'Serviços digitais',val:23.00,meses:11},    // 02-12/12
];

// Gastos recorrentes mensais estimados (média dos gastos correntes desta fatura)
const RECORRENTES_MENSAIS = {
  'Alimentação': 2100,
  'Saúde/Beleza': 400,
  'Transporte/Viagem': 350,
  'Streaming/Apps': 445,
  'Pet': 150,
  'Casa/Outros': 180,
  'Esporte/Lazer': 320,
};
