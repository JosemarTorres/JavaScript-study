/*
  Eventos de um elemento específico:

    * event.target: 
      - identifica o elemento exato que disparou a ação.

    *  event.preventDefault(): 
        - bloqueia comportamentos nativos do navegador, como recarregar a página no envio de um formulário.

    * removeEventListener: 
        - remove o ouvinte quando ele não for mais necessário.
*/

const ul = document.querySelector("ul")

ul.addEventListener("scroll", () => {

  // manipulando o retorno através de condicionais
  if (ul.scrollTop > 275){
    // console.log("FIM DA LISTA")

    /*
     leva o scroll para o top sempre que ele chegar ao final (>275);
     
     !important -> quando abrimos chaves dentro do parênteses, estamos criando um objeto. Dentro do objeto é definido: Propriedade: valor; (top: 0)

    */    
    ul.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }
})

