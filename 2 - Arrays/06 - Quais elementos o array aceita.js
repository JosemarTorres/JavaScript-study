/*
  Quais elementos o array aceita?
*/

let myArray = [
  "texto",
  13,
  {
    name: "jose",
    surname: "mar"
  },
  () => {
    console.log("olá")
  },
  1.2,
  true
]

console.log(myArray[2].name, myArray[2].surname)
myArray[3]();