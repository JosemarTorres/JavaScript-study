/*
  Sobrescrever métodos em classes:

    significa criar na classe filha (extends) um método com o mesmo nome de um método da classe pai, substituindo ou estendendo o comportamento original.
*/

// Sobrescrever um método é definir, na classe filha, um método com o mesmo
// nome do método da classe pai. A implementação da filha passa a ser usada.
class Animal {
  constructor(name) {
    this.name = name
  }

  makeNoise() {
    console.log(`${this.name} made some noise`)
  }
}

const animal = new Animal("animals")
animal.makeNoise() // Usa a implementação definida em Animal.

// Dog herda de Animal. Como define seu próprio makeNoise(), sobrescreve
// o método herdado: ao chamar dog.makeNoise(), este código é executado.
class Dog extends Animal {
  makeNoise() {
    console.log(`${this.name} says woof-woof`)
  }
}

const dog = new Dog("Clipton")
dog.makeNoise()

// Cat também herda de Animal e sobrescreve makeNoise() com outro comportamento.
class Cat extends Animal {
  makeNoise() {
    console.log(`${this.name} says meow`)
  }
}

const cat = new Cat("Frodo")
cat.makeNoise()