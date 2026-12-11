/* =========================================================
   script.js: o COMPORTAMENTO do site do casamento
   Este arquivo está ligado ao index.html pela tag <script defer>.
   Por causa do "defer", ele só roda depois que o HTML inteiro
   foi carregado. Assim, todos os elementos já existem quando
   o código procura por eles.

   Comentários em JavaScript:
     // comenta só até o fim da linha
     barra-asterisco ... asterisco-barra comenta várias linhas (como este)

   Organização deste arquivo:
     ⚙️ CONFIGURAÇÕES  ← o único lugar que você precisa editar no dia a dia
     1. Data, capela, mapas e WhatsApp (dados usados em vários lugares)
     2. Contagem regressiva (o cartão completo, com as 3 fases)
     3. Menu do celular
     4. Botão do WhatsApp
     5. Botão de copiar o Pix
     6. Animação de "surgir" ao rolar a página
     7. Cápsula de recados (a caixa de diálogo)
   ========================================================= */


/* =========================================================
   ⚙️ CONFIGURAÇÕES
   Edite os valores entre aspas. Não apague as aspas nem as vírgulas.
   ========================================================= */
const CONFIG = {
  // Data e hora do casamento, no formato ANO-MÊS-DIA T HORA:MINUTO:SEGUNDO e o fuso.
  // "-03:00" é o fuso de Brasília (o mesmo de Anápolis).
  // O horário ainda não foi definido: por isso está 00:00 (meia-noite).
  // Quando souberem, troque, por exemplo, para "2027-09-18T16:30:00-03:00".
  dataCasamento: "2027-09-18T00:00:00-03:00",

  // Número de WhatsApp que vai receber as confirmações.
  // Formato: 55 (Brasil) + DDD + número, por exemplo "5562912345678".
  // Pode deixar espaços, traços ou parênteses: o código remove sozinho.
  // VAZIO = o botão mostra "Em breve".
  whatsapp: "",

  // Chave Pix para os presentes (CPF, e-mail, celular ou chave aleatória).
  // VAZIO = o botão mostra "Em breve".
  chavePix: "",

  // Nome da capela. Aparece no destaque da seção Cerimônia e no título do mapa.
  nomeCapela: "Capela Santa Rita de Cássia",

  // Endereço da capela (rua, número e bairro). A cidade já aparece no site.
  // Por exemplo: "Rua Tal, 123, Bairro Tal".
  // VAZIO = aparece "A definir".
  enderecoCapela: "Praça Lázaro Bispo Marçal, Qd 14, Lt 02, Bairro São José",

  // Localização EXATA da capela no mapa (confirmada pelo link do Google Maps).
  // Estes números NÃO levam aspas: são números, não textos.
  // O sinal de menos indica Sul (latitude) e Oeste (longitude).
  // Eles alimentam o botão do Google Maps, o botão do Waze e o mapa da página.
  latitudeCapela: -16.3317996,
  longitudeCapela: -48.9717484,
};

/* ---------------------------------------------------------
   ⚙️ CONFIGURAÇÕES DA CONTAGEM REGRESSIVA
   Os nomes ficaram em inglês, como foi pedido para este bloco.
   O que já existe acima é REAPROVEITADO (data, capela, endereço):
   assim, cada informação é escrita num lugar só.
   --------------------------------------------------------- */
const COUNTDOWN_CONFIG = {
  // A data do casamento vem das CONFIGURAÇÕES acima (não repita aqui).
  weddingDate: CONFIG.dataCasamento,

  // Início do namoro, no MESMO formato da data do casamento, com o fuso
  // "-03:00" no fim. Exemplo: "2019-03-10T00:00:00-03:00".
  // VAZIO = a frase "X dias de história" fica escondida.
  relationshipStartDate: "",

  // Dia do pedido de casamento (o 0% da barra de progresso). Mesmo formato.
  // VAZIO = a barra de progresso fica escondida.
  engagementDate: "2026-07-06T00:00:00-03:00",

  // Textos do evento que vai para a agenda do convidado (arquivo .ics).
  eventTitle: "Casamento de Ana Laura & Gabriel",

  // [ ... ].filter(Boolean) joga fora os itens vazios da lista, e
  // .join(", ") junta o resto com vírgulas. Se o endereço estiver vazio,
  // fica só "Capela Santa Rita de Cássia, Anápolis, Goiás".
  eventLocation: [CONFIG.nomeCapela, CONFIG.enderecoCapela.trim(), "Anápolis, Goiás"]
    .filter(Boolean)
    .join(", "),

  eventDescription:
    "Cerimônia na " + CONFIG.nomeCapela + ". " +
    "Mais informações no site: https://gabrielvitorsd.github.io/casamento/",

  // Por quantas horas, depois do início, o site mostra "É hoje!".
  // Só vale quando o horário estiver definido; sem horário, vale o dia todo.
  eventDurationHours: 10,
};


/* =========================================================
   1. DATA, CAPELA E MAPAS
   Escrevemos no HTML os textos que vêm das CONFIGURAÇÕES,
   para que tudo seja alterado num lugar só.
   ========================================================= */

// "new Date(...)" transforma o texto da data num objeto de data,
// com o qual o JavaScript consegue fazer contas.
const dataCasamento = new Date(CONFIG.dataCasamento);

// Se a data foi digitada errado, o JavaScript cria uma "data inválida".
// isNaN(...) = "não é um número?". getTime() devolve a data em milissegundos;
// numa data inválida, isso não é um número. Guardamos a resposta para usar depois.
const dataValida = !isNaN(dataCasamento.getTime());

if (dataValida) {
  // toLocaleDateString escreve a data "por extenso", no idioma escolhido.
  // timeZone garante que o dia seja o de Brasília, de onde quer que o
  // convidado abra o site. O resultado é: "sábado, 18 de setembro de 2027".
  const textoData = dataCasamento.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });

  // Deixa a primeira letra maiúscula: "Sábado, 18 de...".
  // charAt(0) pega a 1ª letra; slice(1) pega o resto do texto.
  const textoFormatado = textoData.charAt(0).toUpperCase() + textoData.slice(1);

  // A data aparece em mais de um lugar (capa e cerimônia): trocamos o texto
  // de TODOS os elementos com a classe "data-por-extenso".
  // textContent = o texto que está dentro do elemento.
  document.querySelectorAll(".data-por-extenso").forEach(function (elemento) {
    elemento.textContent = textoFormatado;
  });
} else {
  // console.warn escreve um aviso no "console" do navegador (F12 → Console).
  // O convidado não vê; serve para nós descobrirmos o problema.
  console.warn("A data nas CONFIGURAÇÕES está em formato inválido:", CONFIG.dataCasamento);
}

// Pode haver mais de um lugar com o nome da capela, por isso usamos
// querySelectorAll (pega TODOS os elementos com a classe "nome-capela").
// forEach = "para cada um deles, faça...".
document.querySelectorAll(".nome-capela").forEach(function (elemento) {
  elemento.textContent = CONFIG.nomeCapela;
});

// Endereço da capela: só trocamos o "A definir" se houver algo nas CONFIGURAÇÕES.
// trim() tira espaços sobrando no começo e no fim.
const enderecoCapela = CONFIG.enderecoCapela.trim();
if (enderecoCapela !== "") {
  document.querySelectorAll(".endereco-capela").forEach(function (elemento) {
    elemento.textContent = enderecoCapela;
  });
}

// Junta latitude e longitude no formato "latitude,longitude",
// que os três serviços abaixo entendem.
const coordenadas = CONFIG.latitudeCapela + "," + CONFIG.longitudeCapela;

// Links do Google Maps e do Waze. Ficam em constantes porque são usados
// em DOIS lugares: nos botões da seção Cerimônia e nos botões de rota
// que a contagem mostra no dia do casamento.
// Google Maps: abre o ponto exato da capela.
const linkGoogleMaps = "https://www.google.com/maps/search/?api=1&query=" + coordenadas;
// Waze: "ll" recebe as coordenadas e "navigate=yes" já abre a rota.
const linkWaze = "https://waze.com/ul?ll=" + coordenadas + "&navigate=yes";

document.getElementById("botao-mapa").href = linkGoogleMaps;
document.getElementById("botao-waze").href = linkWaze;

// Mapa dentro da página (o <iframe>). "z=16" é o zoom.
const mapa = document.getElementById("mapa-capela");
const enderecoDoMapa = "https://maps.google.com/maps?q=" + coordenadas + "&z=16&output=embed";

// Só trocamos se o endereço for DIFERENTE do que já está no HTML: mudar o
// src de um <iframe> faz o navegador carregar tudo de novo, mesmo que o
// endereço seja igual, e o mapa seria baixado duas vezes à toa.
if (mapa.src !== enderecoDoMapa) {
  mapa.src = enderecoDoMapa;
}

// O título do mapa (lido pelos leitores de tela) também usa o nome das CONFIGURAÇÕES.
mapa.title = "Mapa com a localização da " + CONFIG.nomeCapela;

// Número do WhatsApp com só os números: tira espaços, traços, parênteses, "+".
// O /\D/g é uma "expressão regular", um padrão de busca:
// \D = "qualquer coisa que NÃO seja dígito"; g = "todas as ocorrências".
// Ou seja: "troque tudo que não é número por nada".
// Fica aqui em cima porque é usado em dois lugares: na confirmação de
// presença (seção 4) e na cápsula de recados (seção 7).
const numeroWhatsapp = CONFIG.whatsapp.replace(/\D/g, "");


/* =========================================================
   2. CONTAGEM REGRESSIVA (o cartão completo)
   O cartão passa por 3 FASES:
     "antes"   → contagem regressiva, barra, curiosidades, agenda e recados
     "durante" → "É hoje!" e botões de rota (Maps e Waze)
     "depois"  → contador PROGRESSIVO ("Casados há") e "Ler recados"
   A cada segundo, descobrimos a fase. Quando ela MUDA, trocamos
   títulos e botões uma vez só (aplicarFase). Nos outros segundos,
   só atualizamos os números, o que é bem mais leve.
   ========================================================= */

// Quantos milissegundos tem cada unidade de tempo.
// (O JavaScript mede o tempo em milissegundos: 1 segundo = 1000 ms.)
const UM_SEGUNDO = 1000;
const UM_MINUTO = 60 * UM_SEGUNDO;
const UMA_HORA = 60 * UM_MINUTO;
const UM_DIA = 24 * UMA_HORA;

// Guardamos os elementos em constantes para não procurá-los de novo
// a cada segundo (isso economiza trabalho do navegador).
const elementoDias = document.getElementById("contagem-dias");
const elementoHoras = document.getElementById("contagem-horas");
const elementoMinutos = document.getElementById("contagem-minutos");
const elementoSegundos = document.getElementById("contagem-segundos");
const relogio = document.getElementById("contagem");
const tituloContagem = document.getElementById("contagem-titulo");
const mensagemDoDia = document.getElementById("contagem-fim");
const fraseHistoria = document.getElementById("contagem-historia");
const blocoProgresso = document.getElementById("progresso");
const trilhoProgresso = document.getElementById("progresso-trilho");
const preenchimentoProgresso = document.getElementById("progresso-preenchimento");
const seloProgresso = document.getElementById("progresso-selo");
const curiosidade = document.getElementById("curiosidade");
const botaoAgenda = document.getElementById("botao-agenda");
const botaoCapsula = document.getElementById("botao-capsula");
const botaoRotaMaps = document.getElementById("botao-rota-maps");
const botaoRotaWaze = document.getElementById("botao-rota-waze");
const capsula = document.getElementById("capsula");

// Os botões de rota usam os MESMOS links da seção Cerimônia (seção 1).
botaoRotaMaps.href = linkGoogleMaps;
botaoRotaWaze.href = linkWaze;


/* ----- Funções pequenas de ajuda ----- */

// Coloca um zero à esquerda nos números menores que 10: 7 vira "07".
// String(numero) transforma o número em texto; padStart(2, "0") completa
// com "0" na frente até o texto ter 2 caracteres.
function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

// Escreve número + palavra no singular ou plural: "1 dia", "2 dias".
// toLocaleString("pt-BR") põe o ponto do milhar: 1234 vira "1.234".
// O "?" é um "se" curto: condição ? valor-se-sim : valor-se-não.
function plural(numero, singular, plural) {
  return numero.toLocaleString("pt-BR") + " " + (numero === 1 ? singular : plural);
}

// Lê uma data das CONFIGURAÇÕES. Devolve a data, ou null ("nada")
// se o campo estiver vazio ou escrito errado.
function lerData(texto) {
  if (texto.trim() === "") {
    return null;
  }
  const data = new Date(texto);
  if (isNaN(data.getTime())) {
    console.warn("Data em formato inválido nas CONFIGURAÇÕES:", texto);
    return null;
  }
  return data;
}

// Data curta no fuso de Brasília: "18/09/2027".
function dataCurta(data) {
  return data.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
}

// Troca o conteúdo de um botão por "emoji + texto". O emoji vai num
// <span aria-hidden="true">, para o leitor de tela ler só o texto.
function textoDoBotao(botao, emoji, texto) {
  const spanEmoji = document.createElement("span");
  spanEmoji.setAttribute("aria-hidden", "true");
  spanEmoji.textContent = emoji;
  // replaceChildren apaga o que havia dentro e coloca os novos itens.
  botao.replaceChildren(spanEmoji, " " + texto);
}

// Divide um tempo em milissegundos em dias, horas, minutos e segundos.
// Math.floor arredonda PARA BAIXO (2,9 dias = 2 dias completos).
// O "%" é o RESTO da divisão. Exemplo: 50 horas % 24 = 2,
// porque 50 horas são 2 dias e sobram 2 horas.
function dividirTempo(ms) {
  return {
    dias: Math.floor(ms / UM_DIA),
    horas: Math.floor(ms / UMA_HORA) % 24,
    minutos: Math.floor(ms / UM_MINUTO) % 60,
    segundos: Math.floor(ms / UM_SEGUNDO) % 60,
  };
}

// Escreve o tempo nas 4 caixas do relógio.
function mostrarRelogio(ms) {
  const tempo = dividirTempo(ms);
  elementoDias.textContent = doisDigitos(tempo.dias);
  elementoHoras.textContent = doisDigitos(tempo.horas);
  elementoMinutos.textContent = doisDigitos(tempo.minutos);
  elementoSegundos.textContent = doisDigitos(tempo.segundos);
}


/* ----- As datas importantes ----- */

const inicioNamoro = lerData(COUNTDOWN_CONFIG.relationshipStartDate);
const dataPedido = lerData(COUNTDOWN_CONFIG.engagementDate);

// O horário já foi definido? Enquanto a data estiver com "T00:00:00"
// (meia-noite), consideramos que NÃO: o casamento vale como "dia inteiro".
// includes() pergunta se um texto contém outro.
const horarioDefinido = !COUNTDOWN_CONFIG.weddingDate.includes("T00:00:00");

// Até quando dura a fase "durante":
// - com horário: início + 10 horas (eventDurationHours);
// - sem horário: o dia inteiro (da meia-noite até a meia-noite seguinte).
const duracaoEvento = horarioDefinido
  ? COUNTDOWN_CONFIG.eventDurationHours * UMA_HORA
  : UM_DIA;
const fimEvento = new Date(dataCasamento.getTime() + duracaoEvento);

// Em que fase estamos? "agora" é um momento em milissegundos.
function descobrirFase(agora) {
  if (agora < dataCasamento.getTime()) {
    return "antes";
  }
  if (agora < fimEvento.getTime()) {
    return "durante";
  }
  return "depois";
}


/* ----- Frase "X dias de história" ----- */

function atualizarHistoria(agora) {
  if (!inicioNamoro) {
    return;  // sem data de início, a frase continua escondida
  }
  // Math.min pega o MENOR valor: depois do casamento, a conta para no dia do "Sim".
  const fim = Math.min(agora, dataCasamento.getTime());
  const dias = Math.max(0, Math.floor((fim - inicioNamoro.getTime()) / UM_DIA));
  fraseHistoria.textContent = plural(dias, "dia", "dias") + " de história até o nosso “Sim”";
  fraseHistoria.hidden = false;
}


/* ----- Barra de progresso: do pedido (0%) ao casamento (100%) ----- */

// A barra só faz sentido se o pedido vier ANTES do casamento.
const temProgresso = dataPedido !== null && dataPedido < dataCasamento;

if (temProgresso) {
  // As datas dos marcos não mudam: escrevemos uma vez só.
  document.getElementById("progresso-data-pedido").textContent = dataCurta(dataPedido);
  document.getElementById("progresso-data-casamento").textContent = dataCurta(dataCasamento);
  blocoProgresso.hidden = false;
}

function atualizarProgresso(agora) {
  if (!temProgresso) {
    return;
  }
  const total = dataCasamento.getTime() - dataPedido.getTime();
  const andado = agora - dataPedido.getTime();

  // Porcentagem andada, "presa" entre 0 e 100 (Math.max e Math.min fazem isso).
  const porcentagem = Math.min(100, Math.max(0, (andado / total) * 100));

  // Formato brasileiro, com UMA casa decimal e vírgula: 37.42 vira "37,4".
  const textoPorcentagem = porcentagem.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  preenchimentoProgresso.style.width = porcentagem + "%";
  seloProgresso.textContent = textoPorcentagem + "% do caminho até o altar";

  // Informações para o leitor de tela: o número e uma frase completa.
  trilhoProgresso.setAttribute("aria-valuenow", porcentagem.toFixed(1));
  trilhoProgresso.setAttribute("aria-valuetext", seloProgresso.textContent);
}


/* ----- As fases ----- */

// "let" porque muda: guarda a fase atual, para saber quando ela TROCA.
let faseAtual = null;

// Modo da cápsula: "escrever" (antes) ou "ler" (depois). A seção 7 usa.
let modoCapsula = "escrever";

// Troca títulos e botões conforme a fase. Roda só quando a fase muda.
function aplicarFase(fase) {
  // Relógio: some no dia (dá lugar ao "É hoje!").
  relogio.hidden = fase === "durante";
  mensagemDoDia.hidden = fase !== "durante";

  // Curiosidades: só antes do casamento.
  curiosidade.hidden = fase !== "antes";

  // Botões: agenda só antes; rotas só no dia; cápsula antes e depois.
  botaoAgenda.hidden = fase !== "antes";
  botaoRotaMaps.hidden = fase !== "durante";
  botaoRotaWaze.hidden = fase !== "durante";
  botaoCapsula.hidden = fase === "durante";

  // A caixa <dialog> funciona neste navegador? (Os muito antigos não a conhecem.)
  const dialogoFunciona = typeof capsula.showModal === "function";

  if (fase === "antes") {
    tituloContagem.textContent = "Nossa contagem regressiva";
    relogio.setAttribute("aria-label", "Contagem regressiva para o casamento");
    modoCapsula = "escrever";
    // O recado é enviado pelo WhatsApp: sem número, o botão fica "Em breve"
    // (como já está escrito no HTML).
    if (numeroWhatsapp !== "" && dialogoFunciona) {
      textoDoBotao(botaoCapsula, "💌", "Deixar recado na cápsula");
      botaoCapsula.disabled = false;
    }
  } else if (fase === "durante") {
    tituloContagem.textContent = "O grande dia";
  } else {
    // "depois": o contador passa a contar PARA FRENTE.
    tituloContagem.textContent = "Casados há";
    relogio.setAttribute("aria-label", "Tempo de casados");
    modoCapsula = "ler";
    if (dialogoFunciona) {
      textoDoBotao(botaoCapsula, "💌", "Ler recados da cápsula");
      botaoCapsula.disabled = false;
    }
  }
}

// A função que roda a cada segundo.
function atualizarContagem() {
  const agora = Date.now();  // o momento atual, em milissegundos
  const fase = descobrirFase(agora);

  if (fase !== faseAtual) {
    aplicarFase(fase);
    faseAtual = fase;
  }

  if (fase === "antes") {
    mostrarRelogio(dataCasamento.getTime() - agora);   // quanto FALTA
  } else if (fase === "depois") {
    mostrarRelogio(agora - dataCasamento.getTime());   // quanto já PASSOU
  }

  atualizarHistoria(agora);
  atualizarProgresso(agora);
}

// Só ligamos a contagem se a data do casamento for válida.
if (dataValida) {
  // setInterval executa atualizarContagem a cada 1000 ms (1 segundo).
  // O temporizador nunca para: depois do casamento, ele vira o "Casados há".
  setInterval(atualizarContagem, UM_SEGUNDO);

  // Chamamos uma vez já, sem esperar o 1º segundo. Assim os números
  // aparecem na hora, em vez de mostrar "--" por um instante.
  atualizarContagem();
}


/* ----- Curiosidades: uma frase nova a cada 5 segundos ----- */

// Monta a lista de frases com os números de HOJE. Cada frase é uma lista
// de "pedaços": texto comum ou um link ({ texto, link }).
function montarCuriosidades() {
  const diasRestantes = Math.floor((dataCasamento.getTime() - Date.now()) / UM_DIA);
  const finsDeSemana = Math.floor(diasRestantes / 7);
  const frases = [];

  // Só usamos as frases com números que façam sentido (pelo menos 1).
  if (finsDeSemana >= 1) {
    frases.push(["✦ Equivalente a apenas " +
      plural(finsDeSemana, "fim de semana", "fins de semana") + " até a festa"]);
  }
  if (diasRestantes >= 1) {
    frases.push(["✦ Faltam " +
      plural(diasRestantes, "café da manhã", "cafés da manhã") +
      " juntos antes das alianças"]);
  }
  frases.push(["✦ Não esqueça de ", { texto: "confirmar sua presença", link: "#presenca" }]);
  return frases;
}

// Escreve uma frase (seus pedaços) dentro do parágrafo da curiosidade.
function escreverFrase(pedacos) {
  const itens = pedacos.map(function (pedaco) {
    if (typeof pedaco === "string") {
      return pedaco;  // texto comum
    }
    const link = document.createElement("a");
    link.href = pedaco.link;
    link.textContent = pedaco.texto;
    return link;
  });
  curiosidade.replaceChildren(...itens);  // "..." espalha a lista em itens soltos
}

let indiceFrase = 0;
let curiosidadePausada = false;

// Pausa enquanto o mouse está em cima ou o foco do teclado está no link.
// Textos que mudam sozinhos atrapalham quem lê devagar ou quer clicar no link.
curiosidade.addEventListener("mouseenter", function () { curiosidadePausada = true; });
curiosidade.addEventListener("mouseleave", function () { curiosidadePausada = false; });
curiosidade.addEventListener("focusin", function () { curiosidadePausada = true; });
curiosidade.addEventListener("focusout", function () { curiosidadePausada = false; });

function trocarCuriosidade() {
  if (faseAtual !== "antes" || curiosidadePausada) {
    return;
  }
  const frases = montarCuriosidades();
  indiceFrase = (indiceFrase + 1) % frases.length;  // volta ao 0 depois da última

  // 1) apaga a frase (o CSS anima a opacidade até 0 em 0,4 s)...
  curiosidade.classList.add("sumindo");
  // 2) ...espera 0,4 s, troca o texto e acende de novo.
  setTimeout(function () {
    escreverFrase(frases[indiceFrase]);
    curiosidade.classList.remove("sumindo");
  }, 400);
}

if (dataValida) {
  escreverFrase(montarCuriosidades()[0]);  // primeira frase, já na abertura
  setInterval(trocarCuriosidade, 5 * UM_SEGUNDO);
}


/* ----- Botão "Salvar na agenda": cria um arquivo .ics -----
   .ics é o formato de convite de calendário que Google Agenda,
   Apple Calendário e Outlook entendem. É só um texto com regras. */

// Data e hora no formato do .ics, em UTC (o "Z" no fim):
// "2027-09-18T19:30:00.000Z" vira "20270918T193000Z".
function formatoICS(data) {
  return data.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

// Só a data (para eventos de dia inteiro), no fuso de Brasília: "20270918".
// O formato "en-CA" escreve datas como "2027-09-18"; depois tiramos os traços.
function formatoICSDia(data) {
  return data.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" }).replace(/-/g, "");
}

// No .ics, vírgula, ponto e vírgula, barra invertida e quebra de linha
// têm significado especial; por isso recebem uma "\" na frente.
function escaparICS(texto) {
  return texto
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

// Regra do .ics: cada linha pode ter no máximo 75 bytes. As mais longas
// são "dobradas": continuam na linha de baixo, começando com um espaço.
// TextEncoder conta os BYTES (letras com acento ocupam 2).
function dobrarLinha(linha) {
  const contador = new TextEncoder();
  const partes = [];
  let atual = "";
  for (const letra of linha) {
    if (contador.encode(atual + letra).length > 74) {
      partes.push(atual);
      atual = " " + letra;
    } else {
      atual += letra;
    }
  }
  partes.push(atual);
  return partes.join("\r\n");
}

function criarICS() {
  // Com horário: início e fim exatos. Sem horário: evento de dia inteiro.
  const linhasData = horarioDefinido
    ? [
        "DTSTART:" + formatoICS(dataCasamento),
        "DTEND:" + formatoICS(fimEvento),
      ]
    : [
        "DTSTART;VALUE=DATE:" + formatoICSDia(dataCasamento),
        "DTEND;VALUE=DATE:" + formatoICSDia(fimEvento),
      ];

  const linhas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ana Laura e Gabriel//Site do casamento//PT",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    // UID: identidade fixa do evento. Se o convidado baixar de novo,
    // a agenda ATUALIZA o evento em vez de criar outro repetido.
    "UID:casamento-ana-laura-gabriel@gabrielvitorsd.github.io",
    "DTSTAMP:" + formatoICS(new Date()),
    ...linhasData,
    "SUMMARY:" + escaparICS(COUNTDOWN_CONFIG.eventTitle),
    "LOCATION:" + escaparICS(COUNTDOWN_CONFIG.eventLocation),
    "DESCRIPTION:" + escaparICS(COUNTDOWN_CONFIG.eventDescription),
    "GEO:" + CONFIG.latitudeCapela + ";" + CONFIG.longitudeCapela,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  // O .ics exige "\r\n" (o "Enter" do Windows) entre as linhas.
  return linhas.map(dobrarLinha).join("\r\n") + "\r\n";
}

botaoAgenda.addEventListener("click", function () {
  // Blob = um "arquivo" criado na memória do navegador, a partir de um texto.
  const arquivo = new Blob([criarICS()], { type: "text/calendar;charset=utf-8" });

  // createObjectURL dá um endereço temporário para esse arquivo.
  const endereco = URL.createObjectURL(arquivo);

  // Truque para baixar: criamos um link invisível com "download"
  // (o nome do arquivo), clicamos nele pelo código e o removemos.
  const link = document.createElement("a");
  link.href = endereco;
  link.download = "casamento-ana-laura-e-gabriel.ics";
  document.body.append(link);
  link.click();
  link.remove();

  // Libera a memória do arquivo um pouco depois do download começar.
  setTimeout(function () { URL.revokeObjectURL(endereco); }, 1000);
});


/* =========================================================
   3. MENU DO CELULAR
   No celular, o botão "Menu" mostra e esconde a lista de links.
   (No computador o botão fica escondido pelo CSS.)
   ========================================================= */
const botaoMenu = document.querySelector(".menu-botao");
const listaMenu = document.getElementById("menu-lista");

// Quando clicarem no botão...
botaoMenu.addEventListener("click", function () {
  // classList.toggle liga a classe se ela não existe e desliga se existe.
  // Ela devolve true (agora está aberto) ou false (agora está fechado).
  const estaAberto = listaMenu.classList.toggle("aberto");

  // Atualiza o aria-expanded para o leitor de tela saber o estado do menu.
  // String(...) transforma true/false no texto "true"/"false".
  botaoMenu.setAttribute("aria-expanded", String(estaAberto));
});

// Quando clicarem em qualquer link do menu, fechamos o menu.
// Sem isso, no celular, a lista continuaria aberta cobrindo a seção.
listaMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    listaMenu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  });
});


/* =========================================================
   4. BOTÃO DO WHATSAPP (confirmação de presença)
   O botão começa como "Em breve" (já escrito no HTML).
   Só o ativamos se houver um número nas CONFIGURAÇÕES.
   ========================================================= */

// numeroWhatsapp foi preparado na seção 1 (só os dígitos).
if (numeroWhatsapp !== "") {  // "!==" significa "é diferente de"
  // A mensagem que já aparece escrita no WhatsApp do convidado.
  // "\n" = quebra de linha.
  const mensagem =
    "Olá! Quero confirmar presença no casamento de Ana Laura & Gabriel.\n\n" +
    "Nome: \n" +
    "Quantidade de pessoas: ";

  const botaoWhatsapp = document.getElementById("botao-whatsapp");

  // wa.me é o endereço oficial do WhatsApp para abrir uma conversa.
  // "?text=" leva a mensagem pronta (convertida com encodeURIComponent).
  botaoWhatsapp.href =
    "https://wa.me/" + numeroWhatsapp + "?text=" + encodeURIComponent(mensagem);

  botaoWhatsapp.textContent = "Confirmar pelo WhatsApp";
  botaoWhatsapp.classList.remove("botao-inativo");    // tira o visual de desativado
  botaoWhatsapp.removeAttribute("aria-disabled");     // avisa que agora está ativo
}


/* =========================================================
   5. BOTÃO DE COPIAR O PIX
   ========================================================= */

// trim() tira espaços sobrando no começo e no fim
// (por exemplo, se a chave for colada com um espaço a mais).
const chavePix = CONFIG.chavePix.trim();

const botaoPix = document.getElementById("botao-pix");
const avisoPix = document.getElementById("aviso-pix");

// Copia um texto para a área de transferência (o "Ctrl+C").
// "async" marca uma função que pode ESPERAR algo terminar (com "await").
async function copiarTexto(texto) {
  // Forma moderna: navigator.clipboard. Ela só funciona em páginas
  // "seguras" (https), por isso checamos antes de usar.
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(texto);  // espera a cópia terminar
    return;
  }

  // Plano B, para navegadores antigos ou páginas sem https:
  // criamos uma caixa de texto invisível, colocamos a chave nela,
  // selecionamos e mandamos o navegador copiar.
  const campo = document.createElement("textarea");
  campo.value = texto;
  campo.setAttribute("readonly", "");  // evita abrir o teclado no celular
  campo.style.position = "fixed";      // não mexe no layout da página
  campo.style.opacity = "0";           // invisível
  document.body.appendChild(campo);    // coloca na página
  campo.select();                      // seleciona o texto

  // execCommand("copy") é o jeito antigo de copiar: devolve true se deu certo.
  const copiou = document.execCommand("copy");
  campo.remove();                      // tira a caixa da página

  if (!copiou) {
    // "throw" sinaliza um erro, que é tratado lá no "catch" abaixo.
    throw new Error("Não foi possível copiar.");
  }
}

// Mostra uma mensagem embaixo do botão e a apaga depois de 4 segundos.
let temporizadorAviso;
function mostrarAviso(texto) {
  avisoPix.textContent = texto;
  clearTimeout(temporizadorAviso);  // cancela a contagem anterior, se houver
  // setTimeout executa a função UMA vez, depois do tempo indicado.
  temporizadorAviso = setTimeout(function () {
    avisoPix.textContent = "";
  }, 4000);
}

if (chavePix !== "") {
  // Mostra a chave na tela e ativa o botão.
  document.getElementById("chave-pix").textContent = chavePix;
  botaoPix.disabled = false;
  botaoPix.textContent = "Copiar chave";

  botaoPix.addEventListener("click", async function () {
    // try/catch: "TENTE fazer isto; se der ERRO, faça aquilo".
    // Assim um problema na cópia não quebra a página.
    try {
      await copiarTexto(chavePix);
      mostrarAviso("Chave Pix copiada!");
    } catch (erro) {
      mostrarAviso("Não foi possível copiar. Selecione a chave acima e copie manualmente.");
    }
  });
}


/* =========================================================
   6. ANIMAÇÃO DE "SURGIR" AO ROLAR A PÁGINA
   Cada bloco de conteúdo (.conteudo) começa transparente e
   "surge" quando entra na tela. A capa NÃO anima: ela é a
   primeira coisa que o convidado vê e deve aparecer na hora.
   ========================================================= */

// matchMedia pergunta ao navegador se uma "media query" é verdadeira.
// Aqui: "o convidado pediu para reduzir movimentos no aparelho?"
const prefereMenosMovimento =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// "in" verifica se o navegador conhece o IntersectionObserver.
// Navegadores muito antigos não conhecem; nesses, simplesmente não animamos.
// "&&" = "E": as duas condições precisam ser verdadeiras.
// "!" = "NÃO": inverte o valor (verdadeiro vira falso e vice-versa).
const podeAnimar = "IntersectionObserver" in window && !prefereMenosMovimento;

if (podeAnimar) {
  // Pega todos os blocos de conteúdo das seções.
  const blocos = document.querySelectorAll(".conteudo");

  // Marca cada bloco como "animável" (o CSS deixa ele transparente).
  blocos.forEach(function (bloco) {
    bloco.classList.add("revelar");
  });

  // Coloca a classe "animacoes" no <html>. É ela que "liga" as regras
  // de animação do CSS. document.documentElement = a tag <html>.
  document.documentElement.classList.add("animacoes");

  // Cria o "vigia". A função que passamos é chamada sempre que algum
  // elemento observado entra ou sai da tela.
  // "entradas" é a lista do que mudou; "vigia" é o próprio observador.
  const vigia = new IntersectionObserver(
    function (entradas, vigia) {
      entradas.forEach(function (entrada) {
        // isIntersecting = "está aparecendo na tela?"
        if (entrada.isIntersecting) {
          // entrada.target = o elemento que entrou na tela.
          entrada.target.classList.add("visivel");

          // Para de vigiar este elemento: a animação acontece uma vez só.
          // (Se não fizéssemos isso, nada mudaria visualmente, mas o
          // navegador continuaria trabalhando à toa.)
          vigia.unobserve(entrada.target);
        }
      });
    },
    {
      // threshold (limite): 0.15 = dispara quando 15% do elemento aparece.
      threshold: 0.15,
      // rootMargin encolhe a "área de vigia" em 10% embaixo: o elemento
      // só surge quando já subiu um pouco, e não colado na borda da tela.
      rootMargin: "0px 0px -10% 0px",
    }
  );

  // Manda o vigia observar cada bloco.
  blocos.forEach(function (bloco) {
    vigia.observe(bloco);
  });
}


/* =========================================================
   7. CÁPSULA DE RECADOS
   O convidado escreve nome e mensagem numa caixa <dialog>.
   Ao enviar:
     1) guardamos uma cópia NESTE aparelho (localStorage);
     2) abrimos o WhatsApp dos noivos com o recado pronto.
   Depois do casamento, o mesmo botão mostra os recados que
   foram enviados deste aparelho.
   Atenção: o localStorage fica só no navegador de quem escreveu.
   Os noivos recebem o recado pelo WhatsApp, não pelo site.
   ========================================================= */

const formularioCapsula = document.getElementById("capsula-formulario");
const leituraCapsula = document.getElementById("capsula-leitura");
const listaCapsula = document.getElementById("capsula-lista");
const avisoCapsula = document.getElementById("capsula-aviso");

// O "nome da gaveta" onde os recados ficam guardados no localStorage.
const CHAVE_RECADOS = "capsula-recados";

/* ----- Guardar e ler recados -----
   Estas duas funções são as ÚNICAS que sabem ONDE os recados ficam.
   Se um dia houver um servidor (backend), basta trocar o "miolo"
   delas por um envio pela internet (com fetch), sem mexer no resto. */

// Devolve a lista de recados guardados (ou uma lista vazia).
function lerRecados() {
  // try/catch: se algo der errado (navegador bloqueou o localStorage,
  // dado corrompido...), caímos no "catch" e seguimos com a lista vazia.
  try {
    // localStorage só guarda TEXTO. JSON.parse transforma o texto
    // de volta numa lista. "|| []" = se não havia nada, lista vazia.
    return JSON.parse(localStorage.getItem(CHAVE_RECADOS)) || [];
  } catch (erro) {
    return [];
  }
}

// Guarda um recado novo. Devolve true se deu certo, false se não.
function salvarRecado(recado) {
  try {
    const recados = lerRecados();
    recados.push(recado);  // push = coloca no fim da lista
    // JSON.stringify transforma a lista em texto, para o localStorage aceitar.
    localStorage.setItem(CHAVE_RECADOS, JSON.stringify(recados));
    return true;
  } catch (erro) {
    return false;  // por exemplo, em abas anônimas que bloqueiam o armazenamento
  }
}

// Preenche a lista do modo "ler".
// Usamos textContent (e NUNCA innerHTML) com o que o convidado digitou:
// se alguém escrever um código como <script>, ele aparece como texto
// comum e não é executado. É uma regra básica de segurança.
function mostrarRecados() {
  const recados = lerRecados();
  listaCapsula.replaceChildren();  // esvazia a lista

  if (recados.length === 0) {
    const vazio = document.createElement("li");
    vazio.textContent = "Nenhum recado foi enviado deste aparelho.";
    listaCapsula.append(vazio);
    return;
  }

  recados.forEach(function (recado) {
    const item = document.createElement("li");
    const autor = document.createElement("span");
    autor.className = "capsula-recado-autor";
    autor.textContent = recado.nome;
    item.append(autor, recado.mensagem);
    listaCapsula.append(item);
  });
}

/* ----- Abrir e fechar a caixa ----- */

botaoCapsula.addEventListener("click", function () {
  // Mostra o modo certo: formulário (antes) ou lista (depois).
  const ler = modoCapsula === "ler";
  formularioCapsula.hidden = ler;
  leituraCapsula.hidden = !ler;
  if (ler) {
    mostrarRecados();
  }
  avisoCapsula.textContent = "";

  // showModal abre a caixa POR CIMA da página e prende o foco dentro dela.
  capsula.showModal();
});

document.getElementById("capsula-fechar").addEventListener("click", function () {
  capsula.close();
});

/* ----- Enviar o recado ----- */

// "submit" acontece quando o formulário é enviado (botão ou Enter).
// O navegador já conferiu os campos "required" antes de chegar aqui.
formularioCapsula.addEventListener("submit", function (evento) {
  // preventDefault impede o comportamento padrão do formulário
  // (recarregar a página), porque nós mesmos cuidamos do envio.
  evento.preventDefault();

  const nome = document.getElementById("capsula-nome").value.trim();
  const mensagem = document.getElementById("capsula-mensagem").value.trim();
  if (nome === "" || mensagem === "") {
    avisoCapsula.textContent = "Preencha seu nome e a mensagem.";
    return;
  }

  // 1) Cópia neste aparelho (para o modo "ler", depois do casamento).
  salvarRecado({ nome: nome, mensagem: mensagem, data: new Date().toISOString() });

  // 2) Abre o WhatsApp dos noivos com o recado pronto.
  const textoWhatsapp =
    "💌 Recado para a cápsula do casamento (abrir em " + dataCurta(dataCasamento) + ")\n\n" +
    "De: " + nome + "\n\n" +
    mensagem;
  window.open(
    "https://wa.me/" + numeroWhatsapp + "?text=" + encodeURIComponent(textoWhatsapp),
    "_blank",
    "noopener"
  );

  formularioCapsula.reset();  // limpa os campos
  avisoCapsula.textContent = "Recado lacrado! Agora é só tocar em Enviar no WhatsApp.";
});
