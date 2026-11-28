/*
  Eventos:

    são ações realizadas pelo usuário para interagir com a aplicação.

    window.addEventListener("", function):
      
      - é um método que registra uma função (listener) para ser executada quando um evento específico ocorre na janela do navegador (window).
    
      - Trata-se de uma função (geralmente um callback) que fica "aguardando" em segundo plano até que um evento específico aconteça para então ser executada automaticamente.
*/

window.addEventListener("load", () => {
  console.log("A página foi carregada.")
})

addEventListener("click", (event) => {
  event.preventDefault()

  // retorna todas as informações do evento. 
  // console.log(event)

  // retorna o elemento clicado
  // console.log(event.target)



})