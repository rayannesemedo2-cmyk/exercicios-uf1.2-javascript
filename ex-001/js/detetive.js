// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Este ficheiro tem 6 erros. Corrijam um de cada vez e, ao lado de cada
// correção, escrevam um comentário com a mensagem que a Console mostrava.
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena";

//Erro 1: syntaxError - nomes de variéveis não podem ter espaço.
let nomeProduto = "Arroz";

let precoQuilo = 150;

//Erro 2: SyntaxErros - um nome de variável não pode começar por um número.
let quilos2 = precoQuilo * 2;

//Erro 3: ReferenceError - nomeProduto estava escrito com o nome incorreto.
console.log(`${nomeLoja}: ${nomeProduto} a ${precoQuilo} escudos o quilo.`);

let stock = 40;

//Erro 4: typeError - não podemos alterar o valor de uma variável declarada com const.
stock = stock - 5;

console.log(`Ficaram ${stock} sacos de arroz.`);

let quantidade = "3";

// Erro 5: estava a usar +, que junta texto em vez de fazer a multiplicação.
let total = precoQuilo * Number(quantidade);

console.log(`3 quilos custam ${total} escudos.`);

//Erro 6: "false" entre aspas é uma string, não um valor booleano.
let emPromocao = false;

console.log(typeof emPromocao);
