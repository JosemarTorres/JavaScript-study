/*
  OBJETO 
    - uma coleção de dados e/ou funcionalidades;
    - Podem ter propriedades e métodos;
*/

// Cria um objeto vazio.
const obj = {}
console.log(obj)
console.log(typeof obj)

// Cria um objeto "usuário" com propriedades e métodos (chave - valor).
const user = {
  email: "jose@mail.com",
  age: 27,
  
  //estrutura de objeto aninhado:
  name: {
    first_name: "Josemar",
    surName: "Torres"
  },
  address: {
    street: "Rua p",
    number: 65,
    city: "city of God",

    // Em objetos é preferível usar snake_case
    postal_code: "12345-123",
  },
  // É possível criar funções/métodos dentro de objetos:
  message: () => {
    console.log("Oi adrya")
  },
}

// Acessando propriedades e métodos através da notação de ponto.
console.log(user.name)

// Acessando propriedades de objetos.
console.log(user.name.first_name)

// Acessando métodos de objetos.
user.message();

// Notação de colchetes.
console.log(user["email"])
console.log(user["name"] ["first_name"])
user["message"]()
