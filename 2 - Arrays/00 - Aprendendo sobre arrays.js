/*
  Arrays - Vetores - Matrizes: é uma coleção ordenada de valores.

    Podemos comparar um array a uma lista, onde cada item da lista possui uma posição específica, conhecida como índice. 
  
    Por exemplo, uma caixa de correio com vários compartimentos numerados. Cada compartimento é como uma posição no array, e dentro de cada compartimento, você pode armazenar algo, comom uma variável. Os compartimentos são numerados de forma ordenada, começando do 0 e indo até o número total de compartimentos menos 1.  
*/

// Acessando um índice do array.
const fruits = ["maça", "Banana", "pêra", "uva" ]
console.log(fruits[2]) // pêra

fruits.forEach((fruta) => {
  document.write(fruta + "<br>")
})
