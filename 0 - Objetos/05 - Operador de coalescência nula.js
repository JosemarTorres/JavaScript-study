/*
  Operador de coalescência nula (??)

    É um operador lógico que retorna o seu operando do lado direito quando o operando do lado esquerdo é null ou undefined, caso contrário, retorna o operando do lado esquerdo.
*/

const content = null
console.log(content ?? "Não há conteúdo")

const user = {
  name: "Josemar",
  picture: undefined,
}

console.log(user.picture ?? "Não há foto do usuário")