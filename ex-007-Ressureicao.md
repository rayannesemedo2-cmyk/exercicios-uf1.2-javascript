### Missão 5: O Relatório

Entreguem as respostas:

1. O envio sem JavaScript:
   O que aconteceu no passo 2 da Missão 1, à página, ao endereço e ao que tinham escrito? O que mudou no passo 5, e porquê?
   Resposta: 
   [No passo 2 da Missão 1, ao enviar o formulário sem JavaScript, a página foi enviada pelo método normal do HTML. O endereço mudou e os dados escritos foram enviados. No passo 5, com JavaScript, o envio passou a ser controlado pelo código, que verificava os campos antes de permitir o envio. Isso acontece porque o JavaScript permite validar o formulário antes de o enviar.]

2. O `value`:
   O que deu `document.querySelector("#idade").value + 1` na Missão 1? Porquê? E como é que se faz a conta certa?
   Resposta: 
   [O resultado foi a idade seguida do número 1, porque o `value` devolve sempre um texto (string), mesmo quando o campo contém números. Para fazer a conta corretamente, temos de converter o valor para número usando `Number()`.

Exemplo: `Number(document.querySelector("#idade").value) + 1`.]

3. Uma função por regra:
   As regras devolvem a mensagem de erro, em vez de a escreverem logo na página. Deem duas vantagens desta forma de trabalhar.
   Resposta: 
   [A primeira vantagem é que podemos reutilizar a mesma função em diferentes partes do programa. A segunda vantagem é que podemos separar a validação da apresentação das mensagens na página, tornando o código mais organizado e fácil de corrigir.]

4. A acessibilidade:
   O que acontece, para quem usa um leitor de ecrã, graças ao `aria-describedby`, ao `aria-invalid` e ao `focus()` no primeiro campo errado?
   Resposta: 
   [O `aria-describedby` permite associar o campo à mensagem de erro, para que o leitor de ecrã possa identificá-la. O `aria-invalid` informa que o campo contém um valor inválido. O `focus()` coloca o cursor no primeiro campo com erro, ajudando o utilizador a encontrá-lo e corrigi-lo.]

5. O `blur` e o `input`:
   Porque é que, num campo sem erro, não validamos a cada letra (evento `input`)? O que ia ver quem começasse a escrever o e-mail?
   Resposta: 
   [Não validamos a cada letra porque isso poderia mostrar uma mensagem de erro enquanto a pessoa ainda está a escrever. Por exemplo, ao começar a escrever o e-mail, poderia aparecer logo uma mensagem a dizer que o e-mail é inválido, mesmo antes de terminar. O evento `blur` permite validar quando a pessoa sai do campo.]