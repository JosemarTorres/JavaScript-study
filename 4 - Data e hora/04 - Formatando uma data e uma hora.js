/*
  Formatando uma data e uma hora.
*/

let date = new Date("1979-12-01T20:30:05")

// Formatando a dia para retornar sempre dois dígitos.
let day = date.getDate().toLocaleString().padStart(2, "0") 
console.log(day)

// Formatando a mês para retornar sempre dois dígitos.
let month = (date.getMonth() + 1).toLocaleString().padStart(2, "0")

console.log(month)

// Padrão 

let year = date.getFullYear()
let hours = date.getHours()
let minute = date.getMinutes()

console.log(`${day}/${month}/${year} às ${hours}:${minute} `)