/*
  For...of:
  
    itera sobre valores de um objeto iterável.
    
    percorre diretamente os valores de estruturas iteráveis (como arrays, strings, Map e Set).
*/

let students = ["rodrigo", "Amanda", "Jhon"]

for (let student of students){
  console.log(student)
}

// É necessário colocar o objeto dentro de uma lista
let user = [{
  name: "jose",
  email: "jose@mail.com"
}]

for (let value of user){
  console.log(value.email)
}