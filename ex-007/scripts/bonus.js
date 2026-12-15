// ==========================================================================
// Desafio Bónus: Criar uma Conta
// ==========================================================================

const MINIMO_CARACTERES = 8; // o tamanho mínimo da palavra-passe

// Escrevam o vosso código por baixo desta linha

// MINIMO_CARACTERES (8) já existe no ficheiro

const formulario = document.querySelector("#conta");
const campoUtilizador = document.querySelector("#utilizador");
const campoSenha = document.querySelector("#senha");
const campoConfirmacao = document.querySelector("#confirmacao");
const botaoMostrar = document.querySelector("#mostrar");
const mensagem = document.querySelector("#mensagem");

const itemTamanho = document.querySelector("#regra-tamanho");
const itemMaiuscula = document.querySelector("#regra-maiuscula");
const itemAlgarismo = document.querySelector("#regra-algarismo");

// --- Regras da palavra-passe (true ou false) ---

function temTamanho(texto) {
  return texto.length >= MINIMO_CARACTERES;
}

function temMaiuscula(texto) {
  for (const caracter of texto) {
    if (caracter >= "A" && caracter <= "Z") {
      return true;
    }
  }
  return false;
}

function temAlgarismo(texto) {
  for (const caracter of texto) {
    if (caracter >= "0" && caracter <= "9") {
      return true;
    }
  }
  return false;
}

// --- Lista de regras ---

function marcarRegra(item, cumprida) {
  item.classList.toggle("cumprida", cumprida);
  item.querySelector(".estado").textContent = cumprida ? "Cumprida:" : "Falta:";
}

function atualizarRegras() {
  const texto = campoSenha.value;
  marcarRegra(itemTamanho, temTamanho(texto));
  marcarRegra(itemMaiuscula, temMaiuscula(texto));
  marcarRegra(itemAlgarismo, temAlgarismo(texto));
}

campoSenha.addEventListener("input", atualizarRegras);

// --- Mostrar / Esconder ---

botaoMostrar.addEventListener("click", () => {
  const estaEscondida = campoSenha.type === "password";
  campoSenha.type = estaEscondida ? "text" : "password";
  botaoMostrar.textContent = estaEscondida ? "Esconder" : "Mostrar";
  botaoMostrar.setAttribute("aria-pressed", String(estaEscondida));
});

// --- Validação (cada função devolve a mensagem de erro) ---

function validarUtilizador(valor) {
  if (valor.length < 3 || valor.length > 15 || valor.includes(" ")) {
    return "O nome de utilizador tem de ter de 3 a 15 caracteres, sem espaços.";
  }
  return "";
}

function validarSenha(valor) {
  if (!temTamanho(valor) || !temMaiuscula(valor) || !temAlgarismo(valor)) {
    return `A palavra-passe precisa de ${MINIMO_CARACTERES} caracteres, uma maiúscula e um algarismo.`;
  }
  return "";
}

function validarConfirmacao(valor) {
  if (valor !== campoSenha.value) {
    return "A repetição tem de ser igual à palavra-passe.";
  }
  return "";
}

function mostrarErro(campo, erro) {
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);
  paragrafoErro.textContent = erro;

  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
    return false;
  }
  campo.removeAttribute("aria-invalid");
  return true;
}

// --- Envio ---

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mensagem.textContent = "";

  const campos = [
    [campoUtilizador, validarUtilizador(campoUtilizador.value)],
    [campoSenha, validarSenha(campoSenha.value)],
    [campoConfirmacao, validarConfirmacao(campoConfirmacao.value)],
  ];

  let primeiroInvalido = null;
  for (const [campo, erro] of campos) {
    const valido = mostrarErro(campo, erro);
    if (!valido && primeiroInvalido === null) {
      primeiroInvalido = campo;
    }
  }

  if (primeiroInvalido !== null) {
    primeiroInvalido.focus();
    return;
  }

  const nome = campoUtilizador.value;
  mensagem.textContent = `Conta criada para ${nome}.`;

  formulario.reset();
  atualizarRegras();
  campoSenha.type = "password";
  botaoMostrar.textContent = "Mostrar";
  botaoMostrar.setAttribute("aria-pressed", "false");
});