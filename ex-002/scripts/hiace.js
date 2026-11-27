// ==========================================================================
// A Hiace para o Interior
// ==========================================================================

// 1. Destino (switch)
const codigo = (prompt("Destino: 1 Assomada, 2 Tarrafal, 3 Pedra Badejo, 4 Cidade Velha") ?? "").trim();
console.log("codigo recebido:", JSON.stringify(codigo) );
let destino;
let preco;

switch (codigo) {
  case "1":
    destino = "Assomada";
    preco = 250;
    break;
  case "2":
    destino = "Tarrafal";
    preco = 500;
    break;
  case "3":
    destino = "Pedra Badejo";
    preco = 200;
    break;
  case "4":
    destino = "Cidade Velha";
    preco = 100;
    break;
  default:
    destino = null;
}

if (destino === null) {
  console.log("Esse destino não existe.");
} else {
  // 2. Dados do passageiro
  const idade = Number(prompt("Idade do passageiro:"));
  const hora = Number(prompt("Hora da viagem (0 a 23):"));
  const bagagem = prompt("Leva bagagem grande? (s/n)") === "s";

  // 3. Validação
  if (isNaN(idade) || idade < 0) {
    console.log("Idade inválida.");
  } else if (isNaN(hora) || hora < 0 || hora > 23) {
    console.log("Hora inválida: tem de ser de 0 a 23.");
  } else {
    // 4. Cálculo
    let tarifa;
    let total;

    if (idade < 5) {
      tarifa = "Grátis";
      total = 0;
    } else if (idade < 12 || idade >= 65) {
      tarifa = "Metade do preço";
      total = preco / 2;
    } else {
      tarifa = "Preço normal";
      total = preco;
    }

    if (bagagem) {
      total = total + 100;
    }

    const noturna = hora >= 19 || hora < 6;
    if (noturna) {
      total = total + 50;
    }

    // 5. Resumo
    console.log("Destino: " + destino);
    console.log("Hora: " + hora + "h");
    console.log("Tarifa: " + tarifa);
    console.log("Bagagem: " + (bagagem ? "sim" : "não"));
    console.log("Viagem noturna: " + (noturna ? "sim" : "não"));
    console.log("Total: " + total + " escudos");
  }
}