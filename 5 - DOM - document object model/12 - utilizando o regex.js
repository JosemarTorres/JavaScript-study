/*
  Regex -> https://regex101.com/

    É uma notação que faz verificações em textos com 3 principais aplicações:

      1 -> Busca por padrões que definem qual é o formato esperado do termo que está sendo procurado.

        ex:
          Buscar todos os termos de um texto que tenha formato de data (dia/mês/ano) sem saber exatamente qual data está sendo procurada.

      2 -> Validações em texto.
      
        ex:
          Verifica se uma determinada sequencia de caracteres atende ao padrão pré-estabelecido.

      3 -> Substituições usam um padrão de busca para localizar trechos de texto e substituí-los por um novo valor - podendo reutilizar partes capturadas com grupos.

  Utilizando Regex:

      [0] -> vai localizar todos os zeros do arquivo.
      [02] -> vai localizar o caractere zero ou o caractere dois.
      [0-9] -> vai localizar qualquer número entre zero e nove.
      [a-z] -> vai localizar qualquer letra entre a e z.
      [0][0] -> vai localizar uma sequência de zeros no arquivo.

      // quantificadores: multiplicam a instrução anterior  (precisa ter x caracteres do tipo numérico).

      [0]{2} -> vai localizar as duas primeiras ocorrências do caractere zero. 
      [0-9]{6} -> vai localizar os 6 primeiros caracteres de todas as linhas.
      [0-9]{6}$ -> vai localizar os ultimos 6 caracteres de todas as linhas.
      ^[0-9]{6}$ -> vai localizar somente as linhas com 6 caracteres, o $ garante que não haja nenhum caractere extra.

      // quantificador "+": significa um número qualquer de ocorrências. 
      
      ^[0-9]+[-][a-z]$ -> vai localizar uma sequência de texto que começa com um ou mais números, seguida por um hífen e termina com exatamente uma letra minúscula.

      // Exemplo simulando esses códigos no meio de um xml ou json:

      ^[0-9]+[-][a-z]$ -> essa expressão não encontraria o resultado nesse contexto porque os símbolos ^ e $ exigem que o texto inteiro seja apenas esse código, sem nada antes ou depois.

      // Como utilizar Regex para validar um formato de CPF (000.000.000-00): 

      [0-9]{3}[.][0-9]{3}[.][0-9]{3}[-][0-9]{2}

      // Substituições:

        texto localizado -> data(ano/mês/dia):

          // Essa expressão tem 3 grupos de captura, delimitados por parênteses (). É possível reutilizar esses grupos em substituições ou extrações usando referências como $1, $2, $3 ou \1, \2, \3 (dependendo da linguagem ou ferramenta).

          ([0-9]{4}) [-] ([0-9]{2}) [-] ([0-9]{2}) 

        texto substituído -> data(dia/mês/ano):

        // Agora, todas as datas serão localizadas e substituídas:

          $3/$2/$1
*/

//em Js:

/*
    Declarar new String(...) em JavaScript cria um objeto String em vez de uma string primitiva (texto simples). Isso foi feito para observar a posição de cada caractere no console.
*/
let nome = new String ("Josemar Torres")
console.log(nome)

// o "i" indica que ele não vai usar case sensitive 
console.log(nome.search(/torres/i)) // saída: 8 (posição inicial na string)

//busca correspondências entre uma string e uma expressão regular (RegExp), o "g" significa global, então ele vai retornar todos os "s" encontrados.  
console.log(nome.match(/s/g))

// substitui um caractere ou uma string por outro.
console.log(nome.replace(/r/ig, "x")) // saída: Josemax Toxxes 

