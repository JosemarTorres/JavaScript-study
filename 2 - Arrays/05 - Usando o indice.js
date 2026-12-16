/*
  Obtendo a posição de um item no array. 
*/

let fruits = ["apple", "watermelon", "strawberry"]

// Encontra e retorna o índice do elemento no Array. 
let position = fruits.indexOf("strawberry")

// Remove o item encontrado pelo position.
fruits.splice(position, 1)
console.log(fruits)