/*
  Manipulando o valor do input com Regex:
*/

const input = document.querySelector("input")
const form = document.querySelector("form")

form.addEventListener("submit", (event) => {
  event.preventDefault()
  const regex =/\D+/g
  const value = input.value
  if (regex.test(value)){
    console.log(value)
  }else {
    alert("Padrão não atendido!")
  }
})

/*
input.addEventListener("input", () => {
  const value = input.value
  const regex =/\D+/g

  // console.log(value.match(regex)) -> retorna o padrão encontrado na string.

  const isValid = regex.test(value)
  console.log(isValid)
})
*/
