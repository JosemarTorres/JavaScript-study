/*
  INTL é a API de internacionalização do ECMASCRIPT.

    É um recurso nativo do JavaScript para formatar datas, números, moedas, listas e comparar textos de acordo com o idioma e a região (locale), sem precisar de bibliotecas externas.

    Você cria um formatador passando o locale (ex.: 'pt-BR', 'en-US') e um objeto de opções, e depois chama .format().
*/

// Obtém informações da localidade.
const currentLocale = Intl.DateTimeFormat().resolvedOptions();

console.log(currentLocale)

// Formata de acordo com a localidade.
console.log(new Intl.DateTimeFormat("pt-BR").format(new Date()))
console.log(new Intl.DateTimeFormat("en-US").format(new Date()))

const date = new Date()


// Obtém a diferença em minutos do timezone.
console.log(date.getTimezoneOffset())

// Obtém a diferença em horas do timezone.
console.log(date.getTimezoneOffset() / 60)