/*
  Prototype chain - Herança e cadeia de protótipos

  Classes x Prototype

    Js é dinâmico e não dispõe de uma implementação de uma classe (a palavra-chave class foi introduzida no ES2015, mas é syntax sugar, o Js permanece baseado em prototype)

  Prototype:

    Quando se trata de herança, o Js tem somente um construtor: Objetos, cada objeto tem um link interno para um outro objeto chamado prototype.

    O objeto prototype também tem um atributo prototype, e assim por diante até que o valor null seja encontrado como sendo o seu prototype. O null que, por definição, não tem prototype, e age como um link final nesta cadeia de protótipos (prototype chain).

    ["Rodrigo", "João", "Ana"] -> Array.protoype -> Object.prototype -> null
*/



