Missão 4: O Relatório
Entreguem as respostas:
O resto da divisão: O que dá 17 % 3 e porquê? Como se usa o % para saber se um número é par? Resposta: 
[17 % 3 dá 2, porque 3 cabe 5 vezes em 17(3 * 5 = 15) e sobram 2. Para saber se um número é par, usamos % 2. Se o resto for 0, o número é par, se for 1, é impar.]

Igualdade: Porque é que "5" == 5 dá true e "5" === 5 dá false? Qual dos dois usamos e porquê? Resposta: 
["5" == 5 dá true porque o == converte os tipos antes de comparar: o texto "5" passa a número e fica 5 == 5. O "5" === 5 da false porque o === compara o valor e tipo, e um é texto (string) e o outro é número (Number). Usando o ===, porque é mais previsíve: não faz conversoes escondidas que podem dar resultados surpreendentes e erros difíceis de encontrar. Se for preciso comparar um texti com um número, convertemos primeiro com Number(...), de forma clara.]

E e OU: Na hiace, porque é que a regra da metade do preço usa || e não &&? Resposta: 
[Na regra da metade do preço (idade < 12 || idade >= 65), as duas condições são alternative: basta uma ser verdadeira para o passageiro ter desconto. O || (OU) dá true quando pelo menos uma é verdadeira. Com && (E), as duas teriam de ser verdadeiras ao mesmo tempo, ou seja, o passageiro teria de ter menos de 12 anos e 65 ou mais. Isso é impossível, por isso ninguém teria desconto.]

if ou switch: Porque é que o destino da hiace fica melhor num switch, e a classificação da pauta num if com else if? Resposta: 
[O destino da hiece fica melhor num switch porque comparamos um único valor (o código) com valores exatos("1", "2", "3", "4"), e cada caso faz o mesmo tipo de cousa (guardar o nome e o preço). O default trata o código enexistente.
A classificação da pauta fica melhor num if com else if porque são intervalos (menos de 10, de 10 a menos de 14, etc.) e o switch só compara valores exatos. No else if, a ordem dos testes faz com que cada ramo já exclua os anteriores, e por isso não é preciso escrever nota >= 10 && e cada um.]

Validar: O que acontecia na pauta se não validassem a nota e o utilizador escrevesse dezassete? Resposta: 
[Se a nota "dezassete" não fosse validada, Number("dezassete") dava NaN (não é um número). Qualquer comparação com NaN dá false: NaN < 10, NaN < 14, NaN < 16 e NaN < 18 são todas falsas, e o programa cairia no else final e mostraria "Excelente".
Ao mesmo tempo, aprovado dava false e os valores em falta davam NaN. O resultado era absurdo: um formando "Excelente" mas "não aprovado", com NaN valores em falta. Por isso validamos sempre antes de fazer contas, com isNaN(nota) || nota < 0 || nota > 20]
