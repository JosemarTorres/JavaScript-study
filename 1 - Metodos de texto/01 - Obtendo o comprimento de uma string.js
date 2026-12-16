/*
  Obtendo o comprimento de uma string.

  lembrando: 

  Métodos possuem parênteses, propriedades não.
*/

let message = "Estou estudando os fundamentos do Js."

// Só usar a propriedade length para descobrir o comprimento de uma string.
console.log(message.length)

// Exibir o comprimento de números:
let value = 1223434343434
/* 
  String (com S maiúsculo) é a função nativa que converte um valor para texto. string minúsculo não é a mesma coisa — normalmente resultará em erro por não estar definido.
*/
console.log(String(value).length)

// Também é possível converter assim:
console.log(value.toString().length)