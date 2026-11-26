Missão 4: O Relatório
Entreguem as respostas:
O papel do JavaScript: Que diferença há entre o que o HTML, o CSS e o JavaScript fazem numa página? Deem um exemplo de algo que só o JavaScript consegue fazer. Resposta: 
[ O HTML define a estrutura e o conteúdo da página (títulos, parágrafos, botões, imagens). O CSS trata da aparência (cores, tamanhos, layout). O JavaScript trata do comportamento: faz a página reagir e pensar.
Exemplo de algo que só o JavaScript consegue fazer: calcular o total de uma compra quando o utilizador clica num botão e mostrar o resultado na página sem a recarregar. O HTML e o CSS não têm lógica nem cálculos.]

let, const e var: Quando é que usam let e quando usam const? Porque é que não usamos var? Resposta: 
[ Uso const por defeito, para valores que não vão ser reatribuídos (por exemplo const iva = 0.23;). Uso let quando o valor vai mudar ao longo do programa (por exemplo let pontos = 0; e depois pontos = pontos + 10;).
Não usamos var porque tem regras de âmbito confusas: ignora os blocos { }, pode ser redeclarada sem aviso e sofre "hoisting", o que provoca erros difíceis de encontrar. let e const são mais previsíveis e seguros.]

Tipos de dados: Qual é a diferença entre 3500 e "3500"? E entre undefined e null? Resposta: 
[ A diferença entre elas e que 3500 é um número (number) e permite cálculos. "3500" é texto (string), por causa das aspas, e o JavaScript trata-o como uma sequência de caracteres.
undefined significa que a variável existe mas ainda não tem valor (o JavaScript põe-no automaticamente). null é um valor vazio intencional, colocado de propósito por quem programa para dizer "aqui não há nada".]

A armadilha do +: Porque é que "10" + 5 dá "105", mas "10" * 5 dá 50? Como se corrige a soma? Resposta: 
[ O operador + serve para somar números e também para juntar texto (concatenar). Se um dos lados é uma string, o JavaScript converte o outro para texto e junta-os, por isso "10" + 5 dá "105".
Os operadores *, - e / só existem para números. Por isso o JavaScript converte "10" em número e "10" * 5 dá 50.
Para corrigir a soma, converte-se o texto para número antes de somar:

js
Number("10") + 5      // 15
parseInt("10") + 5    // 15
+"10" + 5             // 15]

Ler erros: No detetive de erros, qual foi o erro mais difícil de encontrar e porquê? Resposta: 
[ O erro mais defícil foi perceber que o sinal + estava a juntar texto em vez de multiplicar os valores. Foi defícil porque o códugo funcionava sem apresentar uma mensagem vermelha, mas o resultado estava errado.]
