/*
  Exibindo data e hora formatadas de acordo com a localidade.
*/

let date = new Date("1979-12-01T20:30:05")

// Exibe a data e hora no formato local.
console.log(date.toLocaleDateString())
console.log(date.toLocaleTimeString())

// Exibe a data e hora no formato especificado.
console.log(date.toLocaleDateString("en"))
console.log(date.toLocaleTimeString("en"))
