/*
  Compreendendo expressão regular 

  É utilizado para identificar se uma ocorrência ou padrão existe em uma string.

  Um padrão de expressão é composto por um conjunto de caracteres ou uma combinação de caracteres simples e especiais.
  
  ex: 

    No input onde o usuário deve digitar o nome completo, usa-se uma expressão para validar se o padrão de nome é válido.
  
  ex:

    String: 53A7B5C
    expressão regular: /\D+/g 

      / -> início do padrão

      \D -> representa qualquer caractere que não seja um dígito (0-9).

      + -> indica que o padrão \D pode aparecer uma ou mais vezes consecutivas. Portanto, \D+ procura por sequência de caracteres que não são dígitos.

      / -> fim do padrão

      g -> O modificador "global" é usado em expressões regulares para indicar que a correspondência deve ser feita em toda a string, não apenas na primeira ocorrência.
*/