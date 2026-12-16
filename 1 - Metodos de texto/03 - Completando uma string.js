/*
  Como manipular e completar uma string.

    Exemplo:

      como ocultar os primeiros dígitos de um número de cartão de crédito e exibir apenas os últimos quatro dígitos.

  Método padStart():

    preenche o início (esquerda) de uma string com outro texto até ela atingir o tamanho desejado, retornando uma nova string sem alterar a original.

      ex: Zeros à esquerda em números (converta o número para string antes, pois padStart() não existe em Number):

        const minuto = 5;
        String(minuto).padStart(2, "0"); // "05"
        "85".padStart(4, "0"); // "0085"
      
      ex: Preenchimento padrão (espaços):

        "JS".padStart(5); // "   JS"

      ex: Texto de preenchimento maior que o necessário:

        "42".padStart(5, "abc"); // "abc42"
        "42".padStart(4, "abc"); // "ab42"

  Método padEnd()  
    
    preenche o final (direita) de uma string com outra string repetida até atingir um comprimento total desejado, sem alterar a string original.
*/

/* 
  como ocultar os primeiros dígitos de um número de cartão de crédito e exibir apenas os últimos quatro dígitos:
*/
const creditCard = "1234567890123456"
const lastDigts = creditCard.slice(-4);

// Método padStart() preenche o início (esquerda).
const maskedNumber = lastDigts.padStart(creditCard.length, "X")
console.log(maskedNumber)

// Método padEnd() preenche o final (direita).
const number = 123
console.log(String(number).padEnd(10, "#"))