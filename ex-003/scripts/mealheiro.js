// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

function pedirNumeroPositivo(pergunta) {
    let resposta;
    let numero;


do {
    resposta = prompt(pergunta);

    if (resposta === null || resposta === undefined) {
        return 0;
    }

    numero = Number(resposta);
} while (!Number.isFinite(numero) || numero <= 0);

return numero;
}

// Junta dia a dia até chegar ao objetivo: devolve o número de dias 
function diasParaPoupar(objetivo, porDia) {
    let total = 0;
    let dias = 0;

    while (total < objetivo) {
        dias++;
        total += porDia;

        // A cada 7 dia, a avó junta 500 escudos
        if (dias % 7 === 0) {
            total += 500;
            console.log("Semana " + dias / 7 + ": " + total + " escudos");
        }
    }
    return dias;
} 

// Conserte dias em "X semana(s) e Y dia(s)"
function semanasEDias(dias) {
    const semanas = Math.floor(dias / 7);
    const sobram = dias % 7;

    return semanas + " semana(s) e " + sobram + " dia(s)";
}

//Pograma principal
const preco = pedirNumeroPositivo("Quanto custa a viagem (em escudos)?");

if (preco !== 0) {
    const porDia = pedirNumeroPositivo("Quanto sonseguem poupar por dia (em escudos)?");

    if (porDia !== 0) {
        const dias = diasParaPoupar(preco, porDia);
        console.log("Precisam de " + dias + " dias: " + semanasEDias(dias));
    }
}