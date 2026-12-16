/*
  Criando propriedades dentro das classes
*/

class Product {
  constructor (name) {
    // this significa que estou me referindo ao contexto onde estou inserindo.
    this.name = name
  }

  speak() {
    console.log(`Esse produto é um ${this.name}`)
  }
}

const product = new Product("Mouse")
const product1 = new Product("Teclado")
const product2 = new Product("Mousepad")

product.speak();
product1.speak();
product2.speak();