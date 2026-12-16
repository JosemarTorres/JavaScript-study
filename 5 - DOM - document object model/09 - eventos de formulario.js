/*
  Eventos de formulário:

    * .onsubmit: 
        - vigia o envio do formulário inteiro (incluindo o aperto de Enter nos campos).

    * .addEventListener("click"):
        -  vigia apenas o clique em um elemento específico (como o botão).

    !important -> Como o submit é um evento nativo da tag <form>, o navegador o dispara automaticamente sempre que o usuário aperta Enter dentro de qualquer <input> daquele formulário. Já o click no botão só dispara se o usuário realmente clicar no botão (ou se o navegador simular esse clique).
*/

const form = document.querySelector("form")

// as propriedades on (como onclick) sobrescrevem e mantêm apenas o último.
form.onsubmit = (event) => {
  event.preventDefault()
  console.log("você fez submit no formulário 1")
}

form.onsubmit = (event) => {
  event.preventDefault()
  console.log("você fez submit no formulário 2")
}

// o addEventListener acumula (executa todos) os eventos adicionados.
form.addEventListener("submit", (event) => {
  event.preventDefault()
  console.log("você fez submit no formulário 3")
})

form.addEventListener("submit", (event) => {
  event.preventDefault()
  console.log("você fez submit no formulário 4")
})

// como resultado, tivemos: ...2, ...3, ...4 pois o ...1 foi sobrescrito pelo ultimo evento on, que é o ..2.