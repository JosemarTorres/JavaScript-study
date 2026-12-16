/*
  FOR...in executa iterações a partir de um objeto e percorre as propriedades.

  Estrutura do For in:
    - variável auxiliar 
    - in 
    - object

    for (let property in person){
      
    }
*/

/*
let person = {
  name: "Josemar",
  surname: "Torres",
  age: 27,
  city: "SP"
}

let steps = 1

for (let property in person){

  // contador de loops:
  console.log(`Estamos no loop ${steps}`)

  // Exibindo o nome das propriedades:
  console.log(property)

  // Exibindo o conteúdo das propriedades:
  console.log(person[property])

  // Incrementa no final de cada loop.
  steps++;
}
*/

  let students = ["Jose", "do", "mar"]

  for (let index in students){
    console.log(`Aluno(a): ${index}`)
    console.log(`Aluno(a): ${students[index]}`)
  }