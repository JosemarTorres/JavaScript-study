/*
  Como utilizar classes para criar erros customizados.

  throw: dispara a exceção e impede que as linhas seguintes do mesmo bloco rodem.

  new Error("mensagem"): instancia um objeto Error com message, name e o stack trace (pilha de chamadas) para ajudar no debug.

  Evite lançar strings puras: usar new Error(...) garante propriedades padrão como message e a pilha de chamadas.
*/

class MyCustomError {
  constructor(message) {
    this.message = "Classe de erro customizado: " + message;
  }
}

try {
  // throw new error ("erro genérico")

  throw new MyCustomError("Erro X");
} catch (error) {
  if (error instanceof MyCustomError) {
    console.log(error.message);
  }  else {
  console.log("ação não realizada");
}
}