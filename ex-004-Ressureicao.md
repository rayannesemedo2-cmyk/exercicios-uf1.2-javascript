### Missão 4: O Relatório

Entreguem as respostas:

1. Índices:
   Porque é que o último elemento de um array é `ilhas[ilhas.length - 1]` e não `ilhas[ilhas.length]`? O que dá `ilhas[ilhas.length]`?
   Resposta: 
   [O array tem 4 elementos (ilhas.length dá 4), mas a última posição é a 3, e não a 4. Por isso o último elemento é ilhas[ilhas.length - 1], que é ilhas[4 - 1], ou seja, ilhas[3], que dá "Fogo".

ilhas[ilhas.length] é ilhas[4], uma posição que não existe, e dá undefined, sem erro. A vantagem de ilhas.length - 1 é que funciona para qualquer tamanho: se acrescentarmos uma ilha ao array, continua a apanhar a última.]

2. Array ou objeto:
   Na biblioteca, porque é que cada livro é um objeto e o conjunto dos livros é um array? Deem um exemplo vosso de uma coisa que guardariam num objeto e de outra que guardariam num array.
   Resposta: 
   [Um objeto descreve uma só coisa com várias características, cada uma com um nome (titulo, autor, ano, paginas, disponivel). Um array guarda várias coisas do mesmo tipo, por ordem, e acede-se por posição. Na biblioteca, cada livro é uma coisa com várias propriedades (objeto), e a biblioteca é uma coleção de livros (array), que se pode percorrer, filtrar e contar.
Exemplo vosso: guardaria uma pessoa num objeto ({ nome: "Lina", idade: 19, ilha: "Sal" }) e uma lista de ilhas ou de convidados num array (["Santiago", "Sal", "Fogo"])]

3. `find` e `filter`:
   Qual é a diferença entre o que devolve o `find` e o que devolve o `filter`? O que devolve o `find` quando não encontra nada, e porque é que a `emprestar` tem de verificar isso?
   Resposta: 
   [O find devolve um só elemento, o primeiro que cumpre a condição. O filter devolve sempre um array com todos os que cumprem (pode ser vazio, []).
Quando o find não encontra nada, devolve undefined. A emprestar tem de verificar isso porque, se o livro não existir, livro.disponivel dá erro (Cannot read properties of undefined) e o programa pára. Com a verificação livro === undefined, mostra-se a mensagem O livro "..." não existe. em vez de rebentar.]

4. Ciclo ou método:
   Na `mostrarConvidados` usaram um `for` com índice. Porque não um `for...of`? E na `contarDisponiveis`, que outra forma havia de contar, com um método do array?
   Resposta: 
   [Na mostrarConvidados usei o for com índice porque a lista é numerada (1. Keila) e o número vem do índice: i + 1. O for...of dá-nos os elementos mas não a posição, e para a ter, teríamos de criar um contador à parte.
Na contarDisponiveis, em vez de um ciclo com contador, podemos usar o filter e ver o tamanho do resultado: livros.filter((livro) => livro.disponivel).length. Também se podia usar o reduce, mas o filter é o mais simples.]

5. `const`:
   O array `convidados` foi criado com `const`, e mesmo assim o `push` e o `splice` mudaram-no. Porquê? O que acontecia se escrevessem `convidados = [];`?
   Resposta: 
   [O const impede reatribuir a variável, ou seja, fazê-la apontar para outra coisa, mas não impede alterar o conteúdo do array. O push e o splice mudam o conteúdo do mesmo array, e a variável continua a apontar para ele.
Se escrevessem convidados = [];, dava TypeError: Assignment to constant variable., porque isso tenta fazer a variável apontar para um array novo e vazio, o que o const não permite.]