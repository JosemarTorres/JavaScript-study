/*
 Break:

  Encerra a execução da repetição ou switch para seguir para a instrução seguinte. 


let option =  0

switch (option){
  case 1:
    console.log("cadastrar")
    break
  case 2:
    console.log("atualizar")
    break
  case 3:
   console.log("remover")
    break
  default:
    console.log("Opção inválida")
    break
}
*/

// Utilizando o Break para finalizar a repetição.
for (let i = 0; i < 10; i++){
  if (i === 5){
    break
  }

  console.log(i)
}