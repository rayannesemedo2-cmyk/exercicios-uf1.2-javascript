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
const campoPessoas = document.querySelector("#pessoas");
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