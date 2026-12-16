/*
  Adicionando métodos nas classes.
*/

class User {
  constructor (name, email) {
    this.name = name;
    this.email = email
  }

    sendName () {
    console.log(`Name: ${this.name}`)
  }

  sendEmail () {
    console.log(`Email: ${this.email}`)
  }
}

const user = new User ("Josemar", "josemar@email.com")

user.sendName()
user.sendEmail()