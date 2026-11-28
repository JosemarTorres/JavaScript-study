/*
  DOM - Document Object Model:

    é a representação de dados dos objetos que compõem a estrutura e o conteúdo de um documento web (HTML ou XML).

    o DOM representa o documento de nós e obejetos (estrutura de árvore) que pode ser acessado e modificado.

    Como a árvore é estruturada:

      - Raiz e documento: O objeto document representa a página carregada, tendo a tag <html> como elemento raiz.

      - Hierarquia pai e filho: <html> abriga <head> e <body>, que por sua vez contêm outras tags aninhadas (como <title>, <h1>, <p>).

      - Tipos de nós: Cada parte do documento vira um nó (node), como nós de elemento (nodeType === 1), nós de texto (nodeType === 3) e comentários.
    
    Principais ações com Js:

      - Selecionar elementos: document.querySelector(), document.querySelectorAll(), document.getElementById().

      - Modificar conteúdo e estilo: alterar textos (innerText ou textContent), atributos ou classes CSS.

      - Criar e remover nós: document.createElement(), appendChild(), removeChild().

      - Responder a interações: elemento.addEventListener("click", ...).
  */  

