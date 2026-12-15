// ==========================================================================
// Desafio Bónus: A Eleição do Delegado de Turma
// ==========================================================================

// Um voto por formando (não mudem estes dados)
const votos = [
  "Keila",
  "Edson",
  "Keila",
  "Djon",
  "Edson",
  "Keila",
  "Mariana",
  "Djon",
  "Keila",
  "Edson",
];

// Escrevam o vosso código por baixo desta linha

// Conta os votos de cada pessoa e devolve um objeto
function contarVotos(lista) {
  const contagem = {};

  for (const nome of lista) {
    if (contagem[nome] === undefined) {
      contagem[nome] = 0; // primeiro voto desta pessoa
    }
    contagem[nome] += 1;
  }

  return contagem;
}

const contagem = contarVotos(votos);
const totalVotos = votos.length;

let vencedor = "";
let maisVotos = 0;

for (const nome in contagem) {
  const percentagem = Math.round((contagem[nome] / totalVotos) * 100);
  console.log(`${nome}: ${contagem[nome]} voto(s), ${percentagem}%`);

  if (contagem[nome] > maisVotos) {
    maisVotos = contagem[nome];
    vencedor = nome;
  }
}

console.log(`O delegado de turma é ${vencedor}, com ${maisVotos} votos.`);