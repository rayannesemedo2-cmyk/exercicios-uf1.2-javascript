// ==========================================================================
// Desafio Bónus: Adivinha o Número
// ==========================================================================

const segredo = Math.floor(Math.random() * 100) + 1; // de 1 a 100

function jogar() {
  let tentativas = 0;

  while (true) {
    const resposta = prompt("Adivinha o número (de 1 a 100):");

    // Cancelar devolve null: mostra o segredo e termina
    if (resposta === null) {
      alert(`Desististe. O número secreto era ${segredo}.`);
      console.log(`Desististe. O número secreto era ${segredo}.`);
      return;
    }

    const palpite = Number(resposta);

    // Aviso se não for um número (não conta como tentativa)
    if (resposta.trim() === "" || Number.isNaN(palpite)) {
      alert("Isso não é um número. Tenta outra vez.");
      continue;
    }

    tentativas += 1;

    if (palpite === segredo) {
      alert(`Acertaste em ${tentativas} tentativa(s)!`);
      console.log(`Acertaste! O número era ${segredo}, em ${tentativas} tentativa(s).`);
      return;
    }

    if (palpite < segredo) {
      alert("O número secreto é maior.");
    } else {
      alert("O número secreto é menor.");
    }
  }
}

jogar();