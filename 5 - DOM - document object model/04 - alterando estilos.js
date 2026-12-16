/*
  Alterando estilos (CSS):

  element.classList:

    é uma propriedade somente leitura que retorna uma coleção DOMTokenList ativa com as classes CSS de um elemento HTML. 
    
    Ela permite adicionar, remover, alternar e verificar classes sem sobrescrever as demais.
  
*/ 
const input = document.querySelector("#name");

/* 
  a propriedade .classList permite acessar as classes do elemento.

  o método .add() adiciona a classe desejada.
*/ 
input.classList.add("input-error")

// o método .remove() remove a classe desejada.
input.classList.remove("input-error")

/* 
  o método .toggle() funciona como um interruptor:
  
    - adiciona uma classe CSS a um elemento <input> se ela não existir.

    - remove se já estiver presente.
*/ 
input.classList.toggle("input-error")

/*
  .style.backgroundColor

    lê ou altera a cor de fundo inline de um elemento no DOM, correspondendo à propriedade CSS background-color.
*/
const button = document.querySelector("button")
button.style.backgroundColor = "red"

