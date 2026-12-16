/*
  Usando o toLocaleString():

     converte um valor (como um número, uma data ou um array) em uma string formatada de acordo com as convenções regionais e de idioma especificadas.
*/

let date = new Date("1979-12-01T20:30:05")

// Exibe a data e hora no formato local.
console.log(date.toLocaleString())
console.log(date.toLocaleTimeString())

console.log(date.toLocaleString("en"))

// Exibe a data e hora em styles diferentes.
console.log(
  date.toLocaleString("pt-BR", {
  dateStyle: "short",
})
)

// Formatando todas as propriedades do objeto. 
console.log(
  date.toLocaleString("pt-BR", {

  day: "2-digit",
  month: "2-digit",
  year: "2-digit",
  hour: "2-digit",
  minute: "2-digit"
  
})
)

// Formatando moeda com toLocaleString()
let amount = 25.5
console.log(
  amount.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  }))

