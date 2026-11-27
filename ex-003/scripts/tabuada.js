// ==========================================================================
// A Tabuada
// ==========================================================================

// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

for (let i = 0; i < 3; i++) {
    console.log(i);
}

for (let i = 10; i > 0; i -=3) {
    console.log(i);
}

let n= 1; while (n < 50) {
    n *= 3;
}
console.log(n);

for (let i = 1; i <= 6; i++) {
    if (i === 4) {break;}
    console.log(i);
}

for (let i = 1; i <= 6; i++) {
    if (i % 3 === 0) {continue; }
    console.log(i);
}

//================================================================================
// A Tabuada
//================================================================================

function pedirNumeroDe1a10() {
    let resposta;
    let numero;

    do {
        resposta = prompt("Que tabuada querm ver? (1 a10)");

        if (resposta === null || resposta === undefined) {
            return 0;
        }
        numero = Number(resposta);
    }while (!Number.isInteger(numero) || numero < 1 || numero > 10);
            
            return numero;
        }

        function mostrarTabuada (numero) {
            for (let i = 1; i <= 10; i++) {
                console.log(numero + " x " + i + " = " + numero * i);
            }
        }

        function somarTabuada(numero) {
            let soma = 0;

            for (let i = 1; i <= 10; i++) {
                soma += numero * i;
            }
            return soma;
        }

        function mostrarResultadosPares(numero) {
            for (let i = 1; i <= 10; i++) {
                const resultado = numero * i;
                 
                if (resultado % 2 !== 0) {
                    continue;
                }

                console.log(numero + " x " + i + " = " + resultado);
            }
        }

        const numero = pedirNumeroDe1a10();

        if (numero !== 0) {
            mostrarTabuada(numero);
            console.log("A soma da tabuada de " + numero + " é " + somarTabuada(numero) + ".");
            console.log("Resultados pares:");
            mostrarResultadosPares(numero);
        }


    
