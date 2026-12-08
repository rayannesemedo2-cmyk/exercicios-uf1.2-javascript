// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: Ressureição Semedo Moreno
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.

//Constantes de negócio e limites
const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const LIMITE_DESCONTO = 5;
const TAXA_DESCONTO = 0.1;
const MAX_PESSOAS = 10;
const MAX_COMENTARIOS = 200;

const inscricoes = [];

//Elementos do DOM
const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoEmail = document.querySelector("#email");
const campoData = document.querySelector("#data");
const campoAdultos = document.querySelector("#adultos");
const campoCriancas = document.querySelector("#criancas");
const campoEncontro = document.querySelector("#encontro");
const campoComentarios = document.querySelector("#comentarios");
const campoTermos = document.querySelector("#termos");

const contadorElemento =document.querySelector("#contador");
const totalElemento = document.querySelector("#total");
const mensagemElemento = document.querySelector("#mensagem");
const semInscricoesElemento = document.querySelector("#sem-inscricoes");
const listaInscricoesElemento = document.querySelector("#lista-inscricoes"); 

//campos para validação
const campoValidaveis = [
    campoNome,
    campoTelefone,
    campoEmail,
    campoData,
    campoAdultos,
    campoCriancas,
    campoEncontro,
    campoComentarios,
    campoTermos,
]

//Funções de validação
function validarNome(nome) {
  if (nome.trim(). length < 3) {
    return "Nome invalido! Insira uma nome com pelo menos 3 letras e tenta novamente.";
  }
  return "";
}

function validarEmail(email) {
  if (email === "") {
    return "";
  }
  const arroba = email.indexOf("@");
  if (email.includes(" ") || arroba < 1 || arroba === email.length - 1) {
    return "Escrevam um e-mail como ana@exemplo.cv, ou deixem o campo vazio.";
  }
  return "";
}

function validarTelefone(telefone) {
    if (telefone.trim().length !==7) {
        return `Telefone Invalido! O numero de telefone deve conter 7 digitos`;
    }
    return "";
}
// A data de hoje no formato do campo de data: "2026-12-01"
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}
  function validarData(valor) {
  if (valor === "") {
    return "Escolham o dia.";
  }
  if (valor < hojeEmTexto()) {
    return "Esse dia já passou: escolham hoje ou um dia a seguir.";
  }
  return "";
}
function validarAdultos(valor) {
  const adultos = lerInteiroEstrito(valor);
  
  if (adultos === null || adultos < 1 || adultos > MAX_PESSOAS) {
    return `O número de adultos tem de ser um interio entre 1 e ${MAX_PESSOAS}.`;
  }
  return"";
}

function validarCriancas(valorCriancas, valorAdultos) {
  const criancas = lerInteiroEstrito(valorCriancas);
  
  if (criancas === null || criancas < 0 || criancas > MAX_PESSOAS) {
    return `O número de crianças tem de ser um inteiro entre 0 e ${MAX_PESSOAS}.`;
  }
  const adultos = lerInteiroEstrito(valorAdultos);

  if (adultos !== null && adultos + criancas > MAX_PESSOAS) {
    return `O total de adultos e crianças não pode passar de ${MAX_PESSOAS}.`;
  }
  return "";
}

function validarEncontro(valor) {
  if (valor === "") {
    return "Escolham o ponto de encontro.";
  }
  return "";
}

function validarTermo(marcado) {
  if (!marcado) {
    return "Têm de aceitar as condições do passeio.";
  }
  return "";
}

function validarComentarios(valor) {
  if (valor.length > MAX_COMENTARIOS) {
    return `Os comentarios não podem passar de ${MAX_COMENTARIOS} caracteres,`;
  }
  return "";
}

function obterErroCampo(campo) {
  switch (campo.id) {
    case "nome":
      return validarNome(campo.value);
    case "telefone":
      return validarTelefone(campo.value);
    case "email":
      return validarEmail(campo.value);
    case "data":
      return validarData(campo.value);
    case "adultos":
      return validarAdultos(campo.value);
    case "criancas":
      return validarCriancas(campo.value);
    case "encontro":
      return validarEncontro(campo.value);
    case "termos":
      return validarTermo(campo.checked);
    case "comentarios":
      return validarComentarios(campo.value);
      
   default:
    return "";   
  }
}

function validarCampo(campo) {
  const erro = obterErroCampo(campo);
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

  if(erro !== "") {
    if (paragrafoErro){
       paragrafoErro.textContent = erro;
    }

   campo.setAttribute("aria-invalid", "true");
  return false;
}

  if (paragrafoErro) {
    paragrafoErro.textContent ="";
  }
    campo.removeAttribute("area-invalid");
    return true;
  }

function calcularTotal(valorAdultos, valorCriancas) {
  const adultos = lerInteiroEstrito(valorAdultos);
  const criancas = lerInteiroEstrito(valorCriancas);

  if (adultos === null || criancas === null) {
    return null;
  }
  if (adultos < 1 || adultos > MAX_PESSOAS) {
  return null;}
  if (criancas < 0 || criancas > MAX_PESSOAS) {
    return null;}

 const totalPessoas = adultos + criancas;
 if (totalPessoas > MAX_PESSOAS) {
  return null;}
 
 const subTotal = adultos * PRECO_ADULTO + criancas * PRECO_CRIANCA;
 if (totalPessoas >= LIMITE_DESCONTO) {
  return Math.round(subTotal * (1 - TAXA_DESCONTO));
 } 
 return subTotal;
}  

function atualizarContador() {
  const tamanho = campoComentarios.value.length;
  contadorElemento.textContent = `${tamanho}/${ MAX_COMENTARIOS} caracteres`;
}

function atualizarEstadoListaVazia() {
  semInscricoesElemento.hedden = inscricoes.length > 0;
}

function renderizarInscricoes() {
  listaInscricoesElemento.textContent = "";
  atualizarEstadoListaVazia();


inscricoes.forEach((inscricao, indice) => {
  const item = document.createElement("li");
  item.className = "item-inscricao";

  const resumo = document.createElement("span");
  const totalPessoas = inscricao-adultos + inscricao.criancas;
  resumo.textContent = `${inscricao.nome} - ${totalPessoas} pessoa(s) -${inscricao.data} - ${incricao.encontro} - ${inscricao.total} escudos`;

  const botaoRemover = document.createElement("button");
  botaoRemover.type = "button";
  botaoRemover.className = "botao.remover";
  botaoRemover.textContent = "Remover";
  botaoRemover-addEventListener("click", () => {
    inscricoes.splice(indice, 1);
    renderizarInscricoes;
  });

  item.append(resumo, botaoRemover);
  listaInscricoesElemento.append(item);
});
 }

 function limparErrosFormulario() {
  camposValidaveis.forEach((campo) => {
  campo.removeAttribute("aria-invalid");
 const paragrafoErro = document.querySelector(`#erro-${campo.id}`);
 if (paragrafoErro) {
  paragrafoErro.textContent = "";
 }
 });
}

campoValidaveis.forEach((campo) => {
console.log(campo);
  })

campoValidaveis.forEach((campo) => {
  campo.addEventListener("input", () => {
    validarCampo(campo);
  });


  campo.addEventListener("change", () => {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }

    if (campo === campoAdultos || campo === campoCriancas) {
      atualizarPreco();
      validarCampo(campoAdultos);
      validarCampo(campoCriancas);
      }
    })
  })
  function lerInteiroEstrito(valor){
    const texto = String(valor).trim();

    if (!/^\d+$/.test(texto)) {
      return null;
    }
    return Number(texto);
  }

  function atualizarPreco() {
    const total = calcularTotal(
      campoAdultos.value,
      campoCriancas.value
    );
    if (total === null) {
      totalElemento.textContent = "-";
    } else{
      totalElemento.textContent = total;
    }
  }


campoComentarios.addEventListener("input", () => {
  atualizarContador();
})

formulario-addEventListener("submit", (evente) => {
  evente.preventDefault()
    mensagemElemento.textContent = "";

    let primeiroInvalido = null;

    camposValiaveis.forEach((campo) => {
      const valido = validarCampo(campo);
      if (!valido && primeiroInvalido === null) {
        primeiroInvalido =campo;
      }
    });
  
    if (primeiroInvalido !== null) {
      primeiroInvalido.focus();
      return;
    }

    const adultos = lerInteiroEstrito(campoAdultos.value);
    const criancas = lerInteiroEstrito(campoCriancas.value);
    const total = calcularTotal(campoAdultos.value, campoCriancas.value);

    const novaInscricao = {
      nome: campoNome.value.trim(),
      email: campoEmail.value.trim(),
      telefone: campoTelefone.value.trim(),
      data: campoData.value.ttrim(),
      adultos,
      criancas,
      encontro: campoEncontro.value,
      comentarios: campoComentarios.value.trim(),
      total,
    };

    inscricoes.push(novaInscricao);
    renderizarInscricoes();

    mensagemElemento.textContent = `Obrigado, ${novaInscricao.nome}! A inscrição foi registada.`;

    formulario.requestFullscreen();
    limparErrosFormulario();
    atualizarContador();
    atualizarPreco();
  });

  atualizarPreco();
  atualizarContador();
  atualizarEstadoListaVazia();


