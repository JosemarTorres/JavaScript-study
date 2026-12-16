/*
  Encontrando um conteúdo no texto.

    indexOf():

      retorna o índice (posição) da primeira ocorrência de um valor especificado dentro de uma string ou de um array, retornando -1 caso o valor não seja encontrado. 

    includes():
    
      verifica se um array contém um determinado elemento ou se uma string contém um trecho de texto, retornando sempre true ou false.
*/

let message = "Eu estou Estudando os fundamentos do JS"

// Obtendo a posição de uma palavra:
console.log(message.indexOf("estou")) // 3

// Verificando se existe a palavra na string:
console.log(message.includes("estudando")) // false 

// Verificando se uma string contém um trecho de texto:
console.log(message.toLowerCase().includes("estudando")) // true 
