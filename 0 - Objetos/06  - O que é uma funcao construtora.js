/*
  Funções construtoras: 
    
    são funções que servem para criar objetos. Elas são chamadas com a palavra-chave "new" e geralmente começam com letra maiúscula. Dentro da função, o objeto é criado e suas propriedades e métodos são definidos.

  Instância:
    
    No contexto da programação orientada a objetos, especialmente em JavaScript com funções construtoras ou classes, uma instância é um objeto concreto criado a partir de um "molde" ou "planta", que é o construtor. Cada instância possui suas próprias propriedades e métodos, mas segue a estrutura definida pelo seu construtor.
*/

function createProduct(name) {
  const product = {}


  product.name = name
  product.details = function () {
    // this.name deixa o método ligado ao objeto que o chamou, tornando-o mais reutilizável.
    console.log(`O nome do produto é ${this.name}`)
  }

  return product
}

// O new cria um novo objeto utilizando a estrutura da função construtora, e o this dentro da função se refere ao objeto que está sendo criado.
const product1 = new createProduct("Teclado")
console.log(product1.name)
product1.details()

const product2 = new createProduct("Mousepad")
console.log(product2.name)
product2.details();

console.log(product1 === product2) // false, pois são objetos diferentes

// Ex de funções construtoras disponíveis no JavaScript: Date, Array, Object, Function, entre outros.

let MyName = new String("Jose") // Cria um objeto do tipo String

let price = "40.6".replace(".", "")
console.log(price)

let date = new Date("2026-12-12")
console.log(date)

// o Js reconhece que o this faz parte de person 
function Person(name) {
  this.name = name 
  this.message = () => {
    console.log(`Olá, ${this.name}`)
  }
}

const Person1 = new Person("Jose")
console.log(Person1.name)
Person1.message()

const Person2 = new Person("Adrya")
console.log(Person2.name)
Person2.message()