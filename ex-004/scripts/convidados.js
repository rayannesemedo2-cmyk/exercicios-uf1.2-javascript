// ==========================================================================
// A Lista de Convidados
// ==========================================================================

// Os convidados que já confirmaram (não mudem esta linha)
const convidados = ["Keila", "Djon", "Mariana", "Edson", "Lina", "Dulce"];


function mostrarConvidados() {
  for (let i = 0; i < convidados.length; i++) {
    console.log(`${i + 1}. ${convidados[i]}`);
  }
  console.log(`Total: ${convidados.length} convidados`);
}

function formatarNome(texto) {
  const limpo = texto.trim();
  return limpo.slice(0, 1).toUpperCase() + limpo.slice(1).toLowerCase();
}

function convidar(nome) {
  const nomeFormatado = formatarNome(nome);

  if (nomeFormatado === "") {
    console.log("Escrevam um nome.");
  } else if (convidados.includes(nomeFormatado)) {
    console.log(`${nomeFormatado} já está na lista.`);
  } else {
    convidados.push(nomeFormatado);
    console.log(`${nomeFormatado} foi convidado(a).`);
  }
}

function desconvidar(nome) {
  const nomeFormatado = formatarNome(nome);
  const posicao = convidados.indexOf(nomeFormatado);

  if (posicao === -1) {
    console.log(`${nomeFormatado} não está na lista.`);
  } else {
    convidados.splice(posicao, 1);
    console.log(`${nomeFormatado} saiu da lista.`);
  }
}


function comecamPor(letra) {
  const letraMinuscula = letra.toLowerCase();
  return convidados.filter(
    (convidado) => convidado.slice(0, 1).toLowerCase() === letraMinuscula
  );
}

mostrarConvidados();
convidar("  ana ");
convidar("djon");
convidar("   ");
desconvidar("EDSON");
desconvidar("Rui");
mostrarConvidados();
console.log(`Começam por D: ${comecamPor("d").join(", ")}`);
console.log(`Começam por Z: ${comecamPor("z").length}`);