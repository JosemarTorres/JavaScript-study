/*
  Criando uma classe com um método construtor:

    Uma classe é criada com a palavra-chave `class`, seguida de um nome que, por convenção,
    começa com letra maiúscula. O método `constructor` é executado ao criar cada instância
    com `new` e recebe os valores iniciais, que podem ser armazenados no objeto usando `this`.
    Os métodos definidos na classe representa(m comportamentos das instâncias e são chamados
    a partir de um objeto específico, como `person.getFullName()`. Para chamar um método
    diretamente pela classe, ele precisa ser declarado com a palavra-chave `static`; métodos
    estáticos não são chamados a partir das instâncias.

  Principais partes de uma classe em JS (definições):

    • Declaração ou expressão (class): Define o molde da classe, podendo ser declarada (class Pessoa {}) ou atribuída a uma variável/expressão (nomeada ou anônima). Classes não sofrem hoisting.

    • constructor: Método especial executado automaticamente ao criar uma instância com new, usado para inicializar os dados e propriedades do objeto (this). Só pode existir um constructor por classe.

    • Campos e propriedades: Dados guardados na instância (como this.nome = nome dentro do constructor ou campos declarados no corpo da classe, incluindo campos privados com # no JS moderno).

    • Métodos de instância: Funções declaradas dentro da classe que ficam no protótipo e definem os comportamentos disponíveis em cada objeto criado a partir dela.

    • Getters e setters (get / set): Métodos especiais para ler ou alterar valores de forma controlada como se fossem propriedades.

    • Membros estáticos (static): Propriedades e métodos que pertencem à própria classe, não às instâncias individuais (chamados via NomeDaClasse.metodo(), por exemplo).

    • Herança (extends e super): extends faz uma classe herdar de outra, e super chama o construtor ou métodos da classe pai (obrigatório no constructor de uma subclasse antes de usar this).
*/

/**
 * Representa uma pessoa.
 */
class Person {
  /**
   * Cria uma pessoa com nome, sobrenome e idade.
   * @param {string} firstName - Primeiro nome.
   * @param {string} lastName - Sobrenome.
   * @param {number} age - Idade.
   */
  constructor(firstName, lastName, age){
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age
  } 

   /**
   * Retorna o nome completo desta instância.
   * Este método é de instância, portanto deve ser chamado por um objeto Person.
   * @returns {string} Nome e sobrenome.
   */
  getFullName() {
    console.log(`${this.firstName} ${this.lastName}`)
  }

  /**
   * Exibe uma mensagem no console.
   * Este método é estático e deve ser chamado pela classe, não por uma instância.
   */
  static speak() {
    console.log("Hello World!")
  }
}

// `new Person(...)` cria instâncias independentes da classe Person.
const person = new Person("Josemar", "Torres", 27);
const person1 = new Person("Adrya", "Medeiros", 25);

// O método de instância é chamado a partir de cada objeto.
person.getFullName();
person1.getFullName();

// Incorreto: getFullName não foi declarado como método estático.
// Person.getFullName();

// Correto: speak é estático e, por isso, é chamado pela própria classe.
Person.speak();

/**
 * Representa um animal com um nome.
 */
class Animal {
  /**
   * Cria uma instância de Animal.
   * @param {string} name - Nome do animal.
   */
  constructor(name) {
    this.name = name
  }

    /**
   * Exibe um som genérico do animal.
   */
  speak() {
    console.log(`${this.name} made some noise`)
  }
}

/**
 * Representa um cachorro. Herda as propriedades e os métodos de Animal.
 */
class Dog extends Animal {
  /**
   * Cria um cachorro e encaminha seu nome ao construtor da classe Animal.
   * `super(name)` chama o construtor da classe pai e inicializa `this.name`.
   * @param {string} name - Nome do cachorro.
   */
  constructor(name) {
    // Chame o construtor da classe pai com os argumentos necessários.
    super(name);
  }  

  /**
   * Sobrescreve o método speak herdado de Animal com o comportamento do cachorro.
   */
  speak() {
    console.log(`${this.name} barked!`)
  }
}

// Animal usa seu próprio método speak.
const animal = new Animal("dog")
animal.speak();

// Dog herda de Animal, mas usa sua versão sobrescrita de speak.
const dog = new Dog("Clipton")
dog.speak();