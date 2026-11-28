/*
  Criando elementos na DOM

    document.createElement():
 
      - esse método é usado para criar novos elementos, como li e span.

    document.append():

      - esse método é usado para inserir o conteúdo no final (como último filho).

    document.prepend():

      - esse método é usado para  inserir o conteúdo no início (como primeiro filho).
    
    document.appendChild():

      - esse método é usado para  inserir o conteúdo no final (não aceita múltiplos itens).
      
*/

// adicionado pessoas a uma lista já existente:
const guests = document.querySelector("ul")

// criando novos elementos:
const newGuest = document.createElement("li")

// adicionando uma classe:
newGuest.classList.add("guest")

// criando novos elementos:
const guestName = document.createElement("span")

// adicionando conteúdo a um elemento:
guestName.textContent = "Josemar"

const guestSurname = document.createElement("span")
guestSurname.textContent = "Torres"

// inserindo o conteúdo no final (como último filho).
newGuest.append(guestName)

//inserindo o conteúdo no início (como primeiro filho).
// newGuest.prepend(guestSurname)

guests.prepend(newGuest)

console.log(guests)



