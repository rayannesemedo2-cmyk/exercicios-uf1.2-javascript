// --------------------------------------------------------------------------
// 1. Constantes e elementos do formulário
// --------------------------------------------------------------------------

const MAXIMO_PESSOAS = 8;
const MAXIMO_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMO_OBSERVACOES = 150;


const formulario = document.querySelector("#reserva-form");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoEmail = document.querySelector("#email");
const campoData = document.querySelector("#data");
const campoHora = document.querySelector("#hora");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceito = document.querySelector("#aceito");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    console.log(`Nome: &{campoNome.value}`);
})

function validarNome(nome) {
    if (nome.trim(). length < 3) {
        return "Nome invalido! Insira um nome e tente novamente.";
    }
    return "";
}

function validarTelefone(telefone) {
    if (telefone.trim().length !==7) {
        return `Telefone Invalido! O numero de telefone deve conter 7 digitos`;
    }
    return "";
}

function validarEmail(emailInserido) {
    const email = emailInserido.trim().toLowerCase();

    if (email === "") {
        return "";
    }
    const arroba = email.indexOf("@");

    if ( arroba < 1 || arroba === email.length -1|| email.includes(" ") ) {
        return "Escrever um email valido. E.g.: examplo@exemplo.com";
    }
    return "";
}
//
function hojeEmTexto() {
    return new Date().toISOString().slice(0, 10);
}

function validarData(data) {
    if(data ==="") {
        return"";
    }
    if(data < hojeEmTexto()) {
        return `A nao ser que tenhas uma maquina do tempo, escolha uma data apartir do dia de hoje!`;
    }
    return"";  
}

function validarHora(hora) {
    if (hora === "") {
        return "Escolham a hora.";
    }
    return "";
}

function numeroDePessoasValido(numero) {
    if (numero < 1 || numero > MAXIMO_PESSOAS) {
        return `O numero de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}.`;
    }
    return "";
}

function observacoesvalidas(observacoes) {
    if (observacoes.length > MAXIMO_OBSERVACOES) {
        return `As observacoes excedem o limite de ${MAXIMO_OBSERVACOES} caracteres.`;
    }
    return "";
}
function validarAceite () {
    if(!campoAceito.checked) {
        return `Para enviar esta reserva deve aceitar os termos.`;
    }
    return "";
}

function erroDoCampo(campo) {
    switch (campo.id) {
        case "nome":
            return validarNome(campo.value);
        case "telefone":
            return validarTelefone(campo.value);
        case "email":
            return validarEmail(campo.value);
        case "data":
            return validarData(campo.value);
        case "hora":
            return validarHora(campo.value);
        case "numero-pessoas":
            return numeroDePessoasValido(campo.value);
        case "observacoes":
            return observacoesvalidas(campo.value);
        case "aceito":
            return validarAceite();
        default:
            return "";
    }
}

function validarCampo(campo) {
    const erro = erroDoCampo(campo);
    const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

    paragrafoErro.textContent = erro;

    if (erro === "") {
        campo.removeAttribute("area-invalid");
        return true;
    }

    campo.setAttribute("area-invalid", "true");
    return false;
}

const camposValidados = [
    campoNome,
    campoTelefone,
    campoData,
    campoHora,
    campoNumeroPessoas,
    campoEmail,
    campoObservacoes,
    campoAceito,
];

function validarFurmulario() {
    let primeiroErrado = null;

    for (const campo of camposValidados) {
        if (!validdarCampo(campo)) {
            primeiroErrado = campo;
            break;
        }
    }

    if (primeiroErrado) {
        primeiroErrado.focus();
        return false;
    }
    return true;
}

formulario.addEventListener("Submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    console.log("Formulario enviado com sucesso!");
})