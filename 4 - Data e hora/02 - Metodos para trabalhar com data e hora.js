/*
  Métodos pra trabalhar com data e hora.
*/

let date = new Date("1979-12-01T20:30:05")

// Dia da semana de 0 à 6.
console.log(date.getDay())

// Dia do mês de 0 à 6.
console.log(date.getDate())

// Mês de 0 à 11.
console.log(date.getMonth() + 1)

// Ano.
console.log(date.getFullYear())

// Horas.
console.log(date.getHours())

// Minutos.
console.log(date.getMinutes())

// Segundos.
console.log(date.getSeconds())