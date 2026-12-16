/*
  O que é método estático(static) ?

    São métodos que pertencem à própria classe, não às instâncias individuais (chamados via NomeDaClasse.metodo(), por exemplo).
*/

class User {
  static showMessage () {
    console.log("Essa é uma mensagem")
  }
}

User.showMessage();