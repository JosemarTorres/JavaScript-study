/*
  Substituindo e fatiando uma string.
*/ 

let message = "Estou ficando maluco com os fundamentos de Js"

/*
Substituindo parte do texto.

  Aqui, aplicaos o Regex. 
    
    O uso da flag "g" indica que a condição deve ser aplicada em todo o texto ao invés de parar assim que encontra o primeiro resultado.
*/
console.log(message.replace(/ /g, "."))

/*
  Extraindo uma parte da string utilizando o método slice(start, end):

    o slice extrai um pedaço de um array ou de uma string e devolve uma cópia nova, sem alterar o original.
*/
console.log(message.slice(0, 5))

// Extraindo uma parte da string de trás pra frente.
console.log(message.slice(-15))

// Extraindo espaço de uma string.
let textWithSpace = "   texto exemplo   "
console.log(textWithSpace.length)  // 19

// Remove espaços em branco no início e no fim da string.
console.log(textWithSpace.trim().length) // 13
