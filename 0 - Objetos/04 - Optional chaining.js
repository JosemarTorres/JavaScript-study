/*
  OPTIONAL CHAINIG (?.) - Encadeamento Opcional
    Se a propriedade ou função chamada é nullish (null ou undefined), a expressão retorna undefined ao invés de dar erro.

    Útil ao explorar o conteúdo de um objeto quando não existe garantia da existência de determinadas propriedades ou métodos obrigatórios.
*/

const user = {
  id: 1,
  name: "Josemar",
  age: 27,
  address: {
    street: "Avenida Paulista",
    city: "São Paulo",
    geo: {
      latitude: -23.561684,
      longitude: -46.655981
    }
  },
  message: () => {
    console.log(`Olá, ${this.name}!`)
  }
}

// Chamada de propriedade com optional chaining.
console.log(user?.address?.street) 