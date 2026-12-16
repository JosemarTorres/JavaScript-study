const product = {
  name: "notebook",
  quantity: 10,
}

// Acessando a propriedade do objeto.
console.log(product.name)

// Atualiza o valor de uma propriedade do objeto.
product.quantity = 15
console.log(product.quantity)

// Notação de colchetes para atualizar o valor de uma propriedade do objeto.
product["name"] = "desktop"
console.log(product.name)