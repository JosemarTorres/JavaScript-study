/*
  Eventos de input:

    Keydown -> é um evento de teclado (KeyboardEvent) disparado assim que o usuário pressiona uma tecla no teclado. Se a tecla continuar pressionada, ele é disparado repetidamente até que a tecla seja solta (quando ocorre o keyup).

    keypress (deprecated)-> é um evento de teclado que ocorre quando o usuário pressiona uma tecla que produz um caractere (como letras, números ou símbolos), mas está obsoleto nas APIs da Web e deve ser evitado em novos projetos web.

    Onchange -> (ou change no DOM) dispara uma ação quando o valor de um elemento de formulário muda e a alteração é confirmada.
*/

const input = document.querySelector("input")

// retorna só as teclas que são caracteres
input.addEventListener("keypress", (event) => {
  console.log(event.key)
})


input.onchange = () => {
  // dispara quando saio do input
  inputChange()
}


function inputChange() {
  console.log("O input mudou")
}


