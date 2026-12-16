/*
  Manipulando conteúdo:

  - querySelector('guest'): Busca no documento HTML pelo primeiro elemento que corresponda ao seletor informado. Aqui, sem ponto (.) ou cerquilha (#), ele procura diretamente por uma tag chamada <guest> (geralmente um componente personalizado/Web Component). Se nada for encontrado, retorna null.

  - .textContent: É uma propriedade que acessa ou modifica o conteúdo de texto do elemento encontrado e de todos os seus filhos, ignorando qualquer tag HTML interna.
*/

// acessando uma propriedade do guest | o "span" faz com que o querySelector não substitua a tag pelo texto
const guest = document.querySelector("#guest-1")

// retorna ou define texto, sem preservar formatação HTML.
console.log(guest.textContent); 

/* 
  substitui todo o conteúdo dentro do elemento — incluindo quaisquer tags HTML filhas — por texto puro:

    guest.textContent = "Josemar"
*/

// retorna o texto visível na página; não mostra as tags.
console.log(guest.innerText)

// retorna as tags internas, mas só se elas ainda estiverem no elemento.
console.log(guest.innerHTML)