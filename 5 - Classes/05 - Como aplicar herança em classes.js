/*
  Como aplicar herança com classes?

    Herança (extends e super): extends faz uma classe herdar de outra, e super chama o construtor ou métodos da classe pai (obrigatório no constructor de uma subclasse antes de usar this).
*/

class Animal {
  constructor(name) {
    this.name = name
  }

  makeNoise() {
    console.log(`${this.name} made some noise`)
  }
}
const animal = new Animal("dog")
animal.makeNoise();

class Dog extends Animal {}
const dog = new Dog("Clipton")
dog.makeNoise();

class Cat extends Animal {}
const cat = new Cat ("Frodo")
.makeNoise();


