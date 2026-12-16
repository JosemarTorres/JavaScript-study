/*
  Separando e unindo strings.

  Método split():

    divide uma string em partes com base em um separador e retorna esses pedaços dentro de um array (ou lista), sem alterar a string original.

  Método join():
  
    junta os elementos de um array em uma única string, separando-os pelo delimitador que você escolher.

    ex: 
      const palavras = ["ola", "mundo", "js"];
      palavras.join();        // "ola,mundo,js" (padrão é vírgula)
      palavras.join(" ");     // "ola mundo js"
      palavras.join(" - ");   // "ola - mundo - js"
      palavras.join("");      // "olamundojs" (sem separador)
*/

let text = "Estudar, Aprender, Praticar"

// Separar a string e devolve um array.
let separate = text.split(",")

// Unir a string. 
let joined = separate.join(" - ")
console.log(joined)