// --------------------------------------------------------------------------
// 1. Constantes e elementos do formulário
// --------------------------------------------------------------------------

const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMO_OBSERVACOES = 150;

const reservas = [];

const formulario = document.querySelector("#reserva");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoEmail = document.querySelector("#email");
const campoData = document.querySelector("#data");
const campoHora = document.querySelector("#hora");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceito = document.querySelector("#aceito");
const textoSinal = document.querySelector("#sinal");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");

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
    const numero = telefone.trim();

    if (numero.length !== 7 || !/^[0-9]+$/.test(numero)) {
        return "O número de telefone deve conter 7 algarismos.";
    }

    return "";
}

function validarEmail(emailInserido) {
    const email = emailInserido.trim().toLowerCase();

    if (email === "") {
        return "";
    }
    const arroba = email.indexOf("@");

    if (arroba < 1 || arroba === email.length -1|| email.includes(" ") ) {
        return "Escrever um email valido. E.g.: examplo@exemplo.com";
    }
    return "";
}

function observacoesvalidas(observacoes) {
    if (observacoes.length > MAXIMO_OBSERVACOES) {
        return `As observações excedem o limite de ${MAXIMO_OBSERVACOES} caracteres.`;
    }
    return "";
}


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
    const quantidade = Number(numero);

    if (
        !Number.isInteger(quantidade) ||
        quantidade < 1 ||
        quantidade > MAXIMO_PESSOAS
    ) {
        return `O número de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}.`;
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
        case "pessoas":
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
        campo.removeAttribute("aria-invalid");
        return true;
    }

    campo.setAttribute("aria-invalid", "true");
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

function validarFormulario() {
    let primeiroErrado = null;

    for (const campo of camposValidados) {
        if (!validarCampo(campo)) {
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

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    guardarReserva();
    console.log("Formulario enviado com sucesso!");
})
   
function calcularSinal(numeroPessoas) {
    if (numeroPessoas >= PESSOAS_COM_SINAL) {
        const sinal = numeroPessoas * SINAL_POR_PESSOA;
        return sinal;
    }

    return 0;
}

function atualizaSinal() {
    if (numeroDePessoasValido(campoNumeroPessoas.value) !=="") {
        textoSinal.textContent = "-";
        return;
    }

    textoSinal.textContent = calcularSinal(Number(campoNumeroPessoas.value));

}

campoNumeroPessoas.addEventListener("input", atualizaSinal);

function guardarReserva(){
    const numPessoas = Number(campoNumeroPessoas.value);

    const reserva = {
        nome: campoNome.value.trim(),
        telefone: campoTelefone.value.trim(),
        data: campoData.value.trim(),
        hora: campoHora.value.trim(),
        numeroPessoas: campoNumeroPessoas.value.trim(),
        email: campoEmail.value.trim(),
        observacoes: campoObservacoes.value.trim(),
        sinal: calcularSinal(numPessoas)
    }
    reservas.push(reserva);

    desenharReservas();
    limparFormulario();
}

function limparFormulario() {
    formulario.reset();
    atualizaSinal();

    for (const campo of camposValidados) {
        validarCampo(campo);
    }
}

function formatarData(data) {
    return `${data.slice(8, 10)}/${data.slice(5, 7)}/${data.slice(0, 4)}`;
}

console.log(formatarData("2026-12-09"));

function criarItemReserva(reserva) {
    const item = document.createElement("li");

    const palavraPessoas =
        reserva.numeroPessoas === 1 ? "pessoa" : "pessoas";

    const texto = document.createElement("span");
    texto.className = "reserva-texto";

    texto.textContent =
        `${formatarData(reserva.data)} - ${reserva.hora}: ` +
        `${reserva.nome} (${reserva.numeroPessoas} ${palavraPessoas})`;

    if (reserva.observacoes !== "") {
        const notas = document.createElement("small");
        notas.textContent = reserva.observacoes;
        item.appendChild(notas);
    }

    item.appendChild(texto);

    return item;
}

function desenharReservas() {
    listaReservas.innerHTML = "";

    for (const reserva of reservas) {
        listaReservas.append(criarItemReserva(reserva));
    }

    semReservas.hidden = reservas.length > 0;
}

atualizaSinal();
desenharReservas();
