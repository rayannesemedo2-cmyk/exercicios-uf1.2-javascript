Missão 4: O Relatório
Entreguem as respostas:
for ou while: Na tabuada usaram um for e no mealheiro um while. Porquê? Resposta: [Na tabuada sabemos à partida quantas voltas são: 10, de i = 1 até i = 10. O for é feito para isso, porque junta num só sítio o início, a condição e o passo (let i = 1; i <= 10; i++).
No mealheiro não sabemos quantas voltas vão ser: o ciclo só pára quando o total chega ao objetivo, e isso depende do preço da viagem e do valor poupado por dia. O while serve para repetir enquanto uma condição for verdadeira (total < objetivo), sem número fixo de voltas.
    
]


do...while: Porque é que o do...while é o ciclo certo para perguntar até a resposta ser válida? Resposta: [O do...while executa o bloco pelo menos uma vez e só depois testa a condição. Na pergunta isso é o que precisamos: primeiro tem de se perguntar, para só depois se poder verificar se a resposta é válida. A condição do while diz quando repetir (se não for um inteiro de 1 a 10, ou um número maior que 0). Com um while normal, teríamos de repetir o prompt antes do ciclo e outra vez lá dentro.]


return: Qual é a diferença entre a mostrarTabuada, que mostra, e a somarTabuada, que devolve? Quando é que uma função deve devolver em vez de mostrar? Resposta: [A mostrarTabuada escreve os resultados na Console e não devolve nada: o valor perde-se depois de aparecer. A somarTabuada devolve a soma com return, e quem a chamou fica com o valor e pode usá-lo como quiser (por exemplo, dentro da frase "A soma da tabuada do 7 é 385.").
Uma função deve devolver quando o resultado vai ser usado noutro sítio (numa frase, numa conta, numa condição) ou quando queremos reutilizá-la. Deve mostrar quando o seu trabalho é só apresentar informação. Devolver torna a função mais flexível e mais fácil de testar.]


Ciclo infinito: O que acontecia no pedirNumeroPositivo se não tratassem o Cancelar? Porquê? Resposta: [Quando se carrega em Cancelar, o prompt devolve null, e Number(null) dá 0. Como o ciclo repete enquanto o número não for maior que 0, o 0 é inválido e a pergunta voltava a aparecer. O utilizador carregava em Cancelar outra vez, e assim para sempre: um ciclo infinito, sem saída. Por isso, tratamos o null à parte, com return 0 dentro do ciclo, que termina logo a função.]


Âmbito: Na função diasParaPoupar há uma variável total. Conseguem usá-la fora da função? Porquê? Resposta: [Não. A variável total foi declarada com let dentro da função diasParaPoupar, por isso só existe lá dentro (âmbito local). Fora da função, usar total dá ReferenceError: total is not defined. Cada vez que a função é chamada, cria um total novo e, quando termina, ele desaparece.
É por isso que a função devolve o número de dias com return: é a forma de levar o resultado para fora]
