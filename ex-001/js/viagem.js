

// ==========================================
// 1. DADOS DA VIAGEM
// ==========================================

const origem = "Praia (Santiago)";
const destino = "São Filipe (Fogo)";
const precoBilhete = 3500;

let passageiros = 2;
let lugaresLivres = 120;

const temCamarote = false;

let numeroLugar;
let observacoes = "";

// ==========================================
// 2. TIPOS DE DADOS
// ==========================================

console.log(typeof origem);
console.log(typeof destino);
console.log(typeof precoBilhete);
console.log(typeof passageiros);
console.log(typeof lugaresLivres);
console.log(typeof temCamarote);
console.log(typeof numeroLugar);
console.log(observacoes);

// ==========================================
// 3. O BILHETE
// ==========================================

let total = precoBilhete * passageiros;

lugaresLivres = lugaresLivres - passageiros;
numeroLugar = 27;

console.log(`Viagem: ${origem} -> ${destino}`);
console.log(`Passageiros: ${passageiros}`);
console.log(`Lugar: ${numeroLugar}`);
console.log(`Camarote: ${temCamarote}`);
console.log(`Total: ${total} escudos`);
console.log(`Lugares livres no barco: ${lugaresLivres}`);

// ==========================================
// 4. MAIS UM PASSAGEIRO
// ==========================================

passageiros = passageiros + 1;
total = precoBilhete * passageiros;
lugaresLivres = lugaresLivres - 1;

console.log(`Com ${passageiros} passageiros, o total é ${total} escudos.`);
console.log(`Lugares livres no barco: ${lugaresLivres}`);
