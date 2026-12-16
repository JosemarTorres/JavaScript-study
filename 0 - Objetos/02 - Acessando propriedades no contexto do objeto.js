/*
  Acessando propriedades no contexto do objeto
    - this: palavra-chave que faz referência ao objeto atual.
    - this é usado para acessar propriedades e métodos do próprio objeto.
*/

const user = {
  name: "Josemar",
  email: "josemar@mail.com",
  message() {
    console.log(`Oi ${this.name}`);
  }
};

user.message(); // Oi josemar@mail.com