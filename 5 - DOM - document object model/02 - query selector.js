/*
  Query selector (CSS):

    O método querySelector() retorna o primeiro elemento que corresponde a um ou mais seletores CSS especificados no documento ou dentro de outro elemento. Se nenhum elemento corresponder, ele retorna null.
*/

// acessando o elemento pelo seletor ID.
const guest = document.querySelector("#guest-1");
console.log("ACESSANDO PELO SELETOR ID: ", guest);

// acessando o elemento pelo seletor CLASS (retorna sempre o primeiro elemento).
const guests = document.querySelector(".guest");
console.log("ACESSANDO PELO SELETOR CLASS: ", guests);

// acessando o elemento pelo seletor CLASS (retorna uma lista com todos os elementos da classe).
const guestss = document.querySelectorAll(".guest");
console.log("ACESSANDO TODOS OS ELEMENTOS PELO SELETOR CLASS: ", guestss);