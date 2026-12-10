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
     1. Data e nome da capela
     2. Contagem regressiva
     3. Menu do celular
     4. Botão do WhatsApp
     5. Botão de copiar o Pix
     6. Animação de "surgir" ao rolar a página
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

// Botão do Google Maps: abre o ponto exato da capela.
document.getElementById("botao-mapa").href =
  "https://www.google.com/maps/search/?api=1&query=" + coordenadas;

// Botão do Waze: "ll" recebe as coordenadas e "navigate=yes" já abre a rota.
document.getElementById("botao-waze").href =
  "https://waze.com/ul?ll=" + coordenadas + "&navigate=yes";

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


/* =========================================================
   2. CONTAGEM REGRESSIVA
   A ideia: a cada segundo, calculamos quanto tempo falta
   (data do casamento - agora) e mostramos em dias, horas,
   minutos e segundos.
   ========================================================= */

// Guardamos os elementos numa constante para não precisar procurá-los
// de novo a cada segundo (isso economiza trabalho do navegador).
const elementoDias = document.getElementById("contagem-dias");
const elementoHoras = document.getElementById("contagem-horas");
const elementoMinutos = document.getElementById("contagem-minutos");
const elementoSegundos = document.getElementById("contagem-segundos");

// Quantos milissegundos tem cada unidade de tempo.
// (O JavaScript mede o tempo em milissegundos: 1 segundo = 1000 ms.)
const UM_SEGUNDO = 1000;
const UM_MINUTO = 60 * UM_SEGUNDO;
const UMA_HORA = 60 * UM_MINUTO;
const UM_DIA = 24 * UMA_HORA;

// Coloca um zero à esquerda nos números menores que 10: 7 vira "07".
// String(numero) transforma o número em texto; padStart(2, "0") completa
// com "0" na frente até o texto ter 2 caracteres.
function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

// A função que calcula e mostra o tempo restante.
function atualizarContagem() {
  // Date.now() = o momento atual, em milissegundos.
  const faltam = dataCasamento.getTime() - Date.now();

  // Se o tempo acabou (chegou o dia), esconde a contagem,
  // mostra a mensagem e para o temporizador.
  if (faltam <= 0) {
    document.getElementById("contagem").hidden = true;
    document.getElementById("contagem-fim").hidden = false;
    clearInterval(temporizador);  // clearInterval PARA o setInterval
    return;  // "return" encerra a função aqui
  }

  // Math.floor arredonda PARA BAIXO (2,9 dias = 2 dias completos).
  // O "%" é o RESTO da divisão. Exemplo: 50 horas % 24 = 2,
  // porque 50 horas são 2 dias e sobram 2 horas.
  // Os dias já foram contados à parte, então só queremos as horas que sobram.
  const dias = Math.floor(faltam / UM_DIA);
  const horas = Math.floor(faltam / UMA_HORA) % 24;
  const minutos = Math.floor(faltam / UM_MINUTO) % 60;
  const segundos = Math.floor(faltam / UM_SEGUNDO) % 60;

  elementoDias.textContent = dias;
  elementoHoras.textContent = doisDigitos(horas);
  elementoMinutos.textContent = doisDigitos(minutos);
  elementoSegundos.textContent = doisDigitos(segundos);
}

// Só ligamos a contagem se a data for válida.
// "let" (e não "const") porque o valor pode mudar dentro do if.
let temporizador;
if (dataValida) {
  // setInterval executa atualizarContagem a cada 1000 ms (1 segundo).
  // Ele devolve um "número de identificação", que guardamos para poder
  // parar o temporizador depois (com clearInterval).
  temporizador = setInterval(atualizarContagem, UM_SEGUNDO);

  // Chamamos uma vez já, sem esperar o 1º segundo. Assim os números
  // aparecem na hora, em vez de mostrar "--" por um instante.
  atualizarContagem();
}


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

// Deixa só os números: tira espaços, traços, parênteses, "+".
// O /\D/g é uma "expressão regular", um padrão de busca:
// \D = "qualquer coisa que NÃO seja dígito"; g = "todas as ocorrências".
// Ou seja: "troque tudo que não é número por nada".
const numeroWhatsapp = CONFIG.whatsapp.replace(/\D/g, "");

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
