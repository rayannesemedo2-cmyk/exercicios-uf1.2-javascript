// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade

// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const inscritos = []; // as inscrições feitas, pela ordem
let proximoDorsal = 101; // o número do dorsal da próxima inscrição

// Escrevam o vosso código por baixo desta linha
//SELECIONAR OS CAMPOS DOS FORMULÁRIO.
  const campoNome = document.querySelector("#nome");
  const campoEmail = document.querySelector("#email")
  const campoIdade = document.querySelector("#idade");
  const campoPercurso = document.querySelector("#percurso");
  const campoTelefone = document.querySelector("#telefone");
  const campoRegulamento = document.querySelector("#regulamento");


//CULSULTAR OS VALORES DOS CAMPOS.
console.log("Nome", campoNome.value);
console.log("Emanil", campoEmail.value);
console.log("Idade", campoIdade.value);
console.log("Percurso", campoPercurso.value);
console.log("Telefone", campoTelefone.value);
console.log("Regulamento", campoRegulamento);

//DESCOBIR O TIPO DE DADO DA IDADE.
console.log("Juntar texto:", campoIdade.value + 1);

//CONVERTER TEXTO EM NÚMERO ANTES DE SOMAR.
console.log("Somar números:", Number(campoIdade.value) + 1);

//EXPLORAR A CAIXA DE REGULAMENTO.
console.log("Valor da caixa:", campoRegulamento.value);
console.log("Está marcado?", campoRegulamento.checked);


//EXPERIMENTAR CONVERSÕES DE NÚMERO.
console.log("Texto vazio:", Number(""));
console.log("Número decimal:", Number(2.5));
console.log("É inteiro?", Number.isInteger(Number("2.5")))

//IMPEDIR O ENVIO NORMAL DO FORMULÁRIO.
const formulario = document.querySelector("#inscricao");

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  console.log("O formulário foi enviado sem recarregar a página!");
})

//SELECIONAR OS ELEMENTOS DE RESULTADO
const elementoPreco = document.querySelector("#preco");
const elementoMensagem = document.querySelector("#mensagem");
const listaInscritos = document.querySelector("#lista-inscritos");
const semInscritos = document.querySelector("#sem-inscritos");

//AGRUPAR OS CAMPOS QUE VAMOS VALIDAR
const camposValidados = [
  campoNome,
  campoEmail,
  campoIdade,
  campoPercurso,
  campoTelefone,
  campoRegulamento,
];

function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "Escrevam o nome (pelo menos 3 letras).";
  }
  return "";
}

function validarEmail(valor) {
  const email = valor.trim().toLowerCase();

  if (email === "") {
    return "Escrevam o e-mail.";
  }

  if (
    email.includes(" ") ||
    !email.includes("@") ||
    email.indexOf("@") === 0 ||
    email.indexOf("@") === valor.length -1
  ){
    return "Escrever um email valido como  examplo@exemplo.com";
  }
  return "";
}

function validarIdade(valor){
  const idade = Number(valor);

  if (!Number.isInteger(idade) || idade <IDADE_MINIMA || idade > IDADE_MAXIMA) {
    return "A idade tem de ser um número inteiro de 10 a 80.";
  }
  return "";
}

function validarPercurso(percurso, idade) {
  if (percurso === "") {
    return "Escolha o percurso.";
  }
  if (
    percurso === "10 km" &&
    validarIdade(idade) === "" &&
    Number(idade) < IDADE_MINIMA_10KM
  ) {
    return "O percurso de 10 km é só a partir dos 16 anos.";
  }
  return "";
}

function validarTelefone(valor) {
  if (valor.length !== 7) {
    return "O telefone tem de ter 7 algarismos.";
  }
  if (!/^[0-9]+$/.test(valor)) {
    return "O telefone só pode ter algarismos.";
  }
  return "";
}

function validarRegulamento(marcado) {
  if (marcado === false) {
    return "Para se inscreverem, têm de aceitar o regulamento.";
  }
  return "";
}

function validarCampo(campo){
  let erro = "";

  switch (campo.id) {
    case "nome":
      erro = validarNome(campo.value);
      break;
    case "email":
      erro = validarEmail(campo.value);
      break;
    case "idade":
      erro = validarIdade(campo.value);
      break
    case "percurso":
      erro = validarPercurso(campo.value, campoIdade.value);
      break
    case "telefone":
      erro = validarTelefone(campo.value);
      break
    case "regulamento":
      erro = validarRegulamento(campo.checked);
      break     

    default:
      erro = "";      
    }
    
   //MOSTRAR A MENSAGEM DE ERRO
   const elementoErro = document.querySelector("#erro-" + campo.id);
   
   elementoErro.textContent = erro;

   //INDICAR SE O CAMPO TEM ERRO
    if (erro !== "") {
      campo.setAttribute("aria-invalid", "true");
      return false;
    } else {
      campo.removeAttribute("aria-invalid");
      return true;
    }
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  //LIMPAR A MENSAGEM ANTERIOR
  elementoMensagem.textContent = "";

  let primeiroCampoInvalido = null;

  //VALIDAR TODOS OS CAMPOS
   camposValidados.forEach(function(campo) {
    const valido = validarCampo(campo);

    if (!valido && primeiroCampoInvalido === null) {
      primeiroCampoInvalido = campo;
    }
   });
  
   //COLOCAR O FOCO NO PRIMEIRO CAMPO COM ERRO
   if (primeiroCampoInvalido !== null) {
    primeiroCampoInvalido.focus();
   } else {
    inscrever()
   }
});

camposValidados.forEach(function(campo){
   campo.addEventListener("blur", function() {
    validarCampo(campo);
   })

   campo.addEventListener("input", function() {
    if(campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }
   })
})

campoIdade.addEventListener("input", function() {
  if (campoPercurso.getAttribute("aria-invalid") === "true") {
    validarCampo(campoPercurso);
  }
})

function calcularPreco(percurso, idade) {
  const preco = PRECOS[percurso];

  if (preco === undefined) {
    return null;
  }

  if (validarIdade(idade) !== "") {
    return null;
  }
  if (Number(idade) < IDADE_MEIO_PRECO) {
   return preco / 2;
  }
  return preco;
}

function atualizarPreco() {
  const preco = calcularPreco(
    campoPercurso.value,
    campoIdade.value
  );

  if (preco === null) {
    elementoPreco.textContent = "-";
  } else {
    elementoPreco.textContent = preco + "escudo";
  }
}

campoIdade.addEventListener("input", atualizarPreco);
campoPercurso.addEventListener("change", atualizarPreco);

atualizarPreco(); {
const preco = calcularPreco(
  campoPercurso.value,
  campoIdade
);

if (preco === null) {
  elementoPreco.textContent = "-";
} else {
  elementoPreco.textContent = preco + "escudo";
}
}

function inscrever() {

  const inscrito = {
    dorsal: proximoDorsal,
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    idade: Number(campoIdade.value),
    percurso: campoPercurso.value,
    telefone: campoTelefone.value,
    regulamento: campoRegulamento.value,
    preco: calcularPreco(
      campoPercurso.value,
      campoIdade.value,
    )
  };
  inscritos.push(inscrito);

  proximoDorsal++;

  console.log(inscritos);
}