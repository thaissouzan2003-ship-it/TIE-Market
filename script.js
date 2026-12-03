
 // Busca o botão "Ver produtos" pelo seu ID no HTML
const botao = document.getElementById("btnOfertas");

// Adiciona uma ação para quando o botão for clicado
botao.addEventListener("click", function() {

    // Busca a seção de produtos pelo seu ID
    const produtos = document.getElementById("ofertas");

    // Faz a página rolar suavemente até os produtos
    produtos.scrollIntoView({
        behavior: "smooth"
    });

});



