/*
  Convertendo uma data para string.
*/

let date = new Date("1979-12-01T20:30:05")

// Convertendo para String
console.log(date.toString())

// retorna somente a data.
console.log(date.toDateString()) // Sat Dec 01 1979


// retorna somente a hora.
console.log(date.toTimeString()) // 20:30:05 GMT-0300 (Horário Padrão de Brasília)
