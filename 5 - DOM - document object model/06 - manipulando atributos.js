/*
  Manipulando atributos:

    element.setAttribute("atributo", valor):

      - adiciona um atributo e o seu valor a um elemento.

      - se o atributo já existe ele atualiza, se não, adiciona. 

    element.removeAttribute("atributo"):

      - remove um atributo do elemento.


*/ 

const input = document.querySelector("input")

input.setAttribute("disabled", true)
input.removeAttribute("disabled")
