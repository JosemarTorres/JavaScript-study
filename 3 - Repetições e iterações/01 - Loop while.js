/*
  While Loop:

    Executa até que a cindição seja VERDADEIRA.
*/

let execute = true 

while (execute) {
  response = window.prompt("Deseja continuar ? 1 (SIM) ou 2 (NÃO)")
  

  if(response === "2") {
  execute = false
  }
}

console.log("Parou")

