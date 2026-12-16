/*
  FOR repete até que a condição especificada seja FALSA.

  Estrutura do FOR:

    - variável de controle 
    - condição
    - incremento ou decremento da variável de controle

    for (variável de controle(i); condição(i<10); incremento/decremento(i++/i--))
*/

let i = 0
for (i; i<11; i++){
  console.log(`estamos na volta: ${i}`)
} 

// Exemplo de tabuada:
let number = 1 
for (step = 0; step <= 10; step++){
  console.log(`${number} x ${step} = ${number * step}`)
}
