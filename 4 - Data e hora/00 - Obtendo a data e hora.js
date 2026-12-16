/*
  Obtendo data e hora:

  new Date() 
  
    É o construtor que cria uma instância de Date representando um momento específico no tempo, medido em milissegundos desde 1º de janeiro de 1970 (UTC).
*/


// Exibe hora e data atual
console.log(new Date())

// Exibe hora e data de referência do Js (considerando o fuso horário local). 
console.log(new Date(0))

// Exibe o número de milissegundos decorridos desde a data que o Js usa como referência. 
console.log(new Date().getTime())

