// ==========================================================================
// Bónus: Ano Bissexto
// ==========================================================================

const ano = Number(prompt("Escreva um ano:"));

if (isNaN(ano) || !Number.isInteger(ano) || ano <= 0) {
  console.log("O ano tem de ser um número inteiro positivo.");
} else {
  // Divisível por 4 e não por 100, OU divisível por 400
  const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;

  // Operador ternário: condição ? valor se verdadeiro : valor se falso
  const dias = bissexto ? 366 : 365;

  console.log("Ano: " + ano);
  console.log("É bissexto? " + bissexto);
  console.log("Dias do ano: " + dias);
}
const resposta = prompt("Escreve um ano:");

if (resposta === null || resposta.trim() === "" || Number.isNaN(ano)) {
  console.log("Isso não é um ano válido.");
} else {
  const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;

  if (bissexto) {
    console.log(`${ano} é um ano bissexto.`);
  } else {
    console.log(`${ano} não é um ano bissexto.`);
  }

  const dias = bissexto ? 366 : 365;
  console.log(`O ano ${ano} tem ${dias} dias.`);
}