/*
O HTML usado nessa aula encontra-se no arquivo "index.html" na raiz. 

 Visualizar o conteúdo do document:

  console.log(document);
*/

// acessar o title da página:
console.log("ACESSANDO O TITLE DA PÁG: ", document.title); // saída: Aulas js 

// acessar elemento pelo ID (seletor ID): 
const guest = document.getElementById("guest-1")
console.log("ACESSANDO ELEMENTO PELO ID: ", guest); 

// acessa todas as propriedades de um objeto:
console.dir(guest)

// acessar elemento com class (seletor CLASS):
const guestsByClass = document.getElementsByClassName("guest")
console.log("ACESSANDO ELEMENTO PELA CLASS: ", guestsByClass);

// exibir o primeiro elemento da class:
console.log("PRIMEIRO ELEMENTO DA CLASS: ", guestsByClass.item(0));

// exibir o primeiro elemento da class (alternativo):
console.log("PRIMEIRO ELEMENTO DA CLASS: ", guestsByClass[0]);

// selecionar lista de elementos pela tag:
const guestsByTag = document.getElementsByTagName("li")
console.log("SELECIONANDO ELEMENTOS PELA TAG: ", guestsByClass)