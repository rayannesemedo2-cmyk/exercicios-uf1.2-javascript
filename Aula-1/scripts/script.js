const morada = "Safende";

const nome= "Reissu";
const idade= 27;


console.log(`Meu nome e:+ ${nome} ,"minha idade" + &{idade}`)
console.log(`Minha morada e: + ${morada}`)
console.log(typeof nome);

//========================================================
// PEDIDO DE CAFÉ
//========================================================

let nomeCafe ="Capuccinos";
let preco = 250;

let qualidade;
let resposta = prompt("Quantos Capuccinos deseja pedir?");
let quantidade = parseInt(resposta);

let total = 0;

total = preco * quantidade;

console.log(`nome + "pediu" + quantidade + " " + nomeCafe`);
console.log(`O total a pagar e de + total + escudos.`);

//========================================================
// Aula 2 - Operadores e estruturas de controlo
// A Caixa do café Morabeza
//========================================================

const aluno ="Reissu";
console.log(`O nome do aluno e: ${aluno}`); // o nome do aluno e: Reissu

const precoCafe = 40.5;
const precoCapuccino = 50;

console.log(`A soma dos dois: ${precoCafe + precoCapuccino}`); // A Soma dos dois: 90.5
console.log(`Subtraindo: ${precoCapuccino - precoCafe}`);// Subtraindo: 9.5
console.log(`O preco de tres cafe e: ${precoCafe * 3}`); // O preco de tres cafes e: 121.5
console.log(`Black Friday preco do cafe pela metade: ${precoCafe / 2}`); // black friday oreco do cafe pela metade 20.25

console.log(`Resto de divisao: ${precoCafe % 2}`);
console.log(`Exponencial: ${precoCafe ** 2}`);


let caixa =0;
let poteGorjeta =0;

// vendi um cafe
caixa += precoCafe; // caixa = caixa + precoCafe
poteGorjeta += precoCafe * 0.1; // poteGorjeta = poteGorjeta + poteCafe * 0-1

// vendi um capuccino
caixa += precoCapuccino; // caixa = caixa + precoCapuccino
poteGorjeta += precoCapuccino * 0.1; //poteGorgeta = poteGorjeta + poteCapuccino

//vendi uma cafe com desconto de 10%
caixa += precoCafe; // caixa + precoCafe
caixa -= precoCafe; // caixa = caixa - precoCafe * 0.1

poteGorjeta /= 2;

console.log(`o valor atual da caixa e: ${caixa}`)

// Operadores de Incremento e Decremento
let numClientes = 0;

// ++ incremento (adiciona) mais 1 sobre o valor atual 
// -- descremento (subtrai) mais 1 do valor atual

// entrou um cliente novo 
numClientes++; // adiciona mais 1 sobre o numero de cliente // era 0 e ficou 1
//entrou mais um cliente 
numClientes++; // adiciona mais 1 sobre o numero de cliente // era 1 e ficou 2

// saiu um cliente 
numClientes--; // subtrai 1 do numero de cliente // era 2 e ficou 1

console.log(`o numero atual de cliemte e: ${numClientes}`);

// verificar se o preco de cafe e maior do que o preco de capuccino
console.log(precoCafe > precoCapuccino); // false
console.log(precoCapuccino > precoCafe); // true

// verificar se o valor do caixa atual e maior do que 100, se for dou bonus de 10% de gorjeta
console.log(caixa > 100); //true

// calculo de troco 
let valorPago = 200;
console.log(valorPago > precoCafe); //true

console.log(`o troco e de: ${valorPago - precoCafe}`)

// calculo de troco na venda de um capuccino
let valorPago2 = 50;
console.log(valorPago2===precoCapuccino) // true

console.log(`o troco e de: ${valorPago2 - precoCapuccino}`)

 //OPERADORES LOGICOS
const age = 17;
const genero = "m"

 console.log(10 > 5 && 10 > 14) // true && false => false
 console.log(age >= 18 && genero === "m") //true && true => true

 const temCartaoFidelidade = true;
 const temCuponDesconto = false

 console.log(temCartaoFidelidade || temCuponDesconto); // true || false => true
 console.log(!temCartaoFidelidade); // !true => false

 //ESTRUTURAS DE CONTROLO

 //DECISORES

 /*
  if -> Se
  else -> Senao
  else if -> Senao Se
  switch -> Escolha ou Casos

  Se (condiçao for verdadeira) entao{
  // faça isto
  } senao entao {
   // faça aquilo
   } senao se (outra condicao for verdadeira) entao {
    // faça isto
    }

    se idade for maior do que 18 entao 
    // pode entra no churasco
    senao se estiver acompanhado de um responsavel entao
    // pode entrar no churasco
    sanao
    // nao pode entrar no churasco

*/

if (age >= 18) {
    console.log("e maior de idade");
} else{
console.log("nao e maior de idade");
}

if(age >= 18 && genero === "m") {
    console.log("el eh grande e matxo");
} else if (age >= 18 && genero ==="f") {
    console.log("el eh grande e femia");
} 

const nacionalidade = "CV";

switch (nacionalidade){
case "CV":
    console.log("kuale nha mano")
break
case "PT":
    console.log("Como estas!")
break
case "GUI":
    console.log("eh cuman de corpo") 
break
case "SEN":
    console.log("na nga def")
 break
default:
    console.log("agh kz mo stau")    
}

//CICLOS

//for -> usamos quando saubemos exatamente quantas vezes queremos que o 
//ciclo rode
for (let i = 1; i <= 5; i++) {
console.log(`cliente numero ${i}`) // cliente numero 1 ... cliente numero 5
}

let precoTemp = 90;
for (let quantidade = 1; quantidade <= 5; quantidade++) {
    console.log(`${quantidade} cafes custam : ${precoTemp * quantidade}`);
}

//contador que conta de 10 a 0

for (let i = 10; i <= 0; i--) {
    console.log(`Tempo restante : ${i}`);
}

//while -> quanto nao sabemos exatamente quando vezes queremos que o 
//ciclo rode

const precoMoinho = 5000;
const poupamcaDiaria = 10;
let totalPoupado = 0;
let dia = 10;
