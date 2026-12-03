document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const categoria = params.get("categoria");

    const produtos =
        document.querySelectorAll(".product-card");

    const campoBusca =
        document.getElementById("pesquisaProduto");

    const promocoes = {
        "Café Torrado 500g": {
            original: 18.90,
            promocional: 15.90
        },

        "Coca-Cola 2L": {
            original: 13.99,
            promocional: 10.99
        },

        "Leite Integral 1L": {
            original: 6.99,
            promocional: 5.99
        },

        "Shampoo Anticaspa": {
            original: 24.90,
            promocional: 18.90
        },

        "Queijo Mussarela 500g": {
            original: 29.90,
            promocional: 24.90
        },

        "Sabão em Pó 1kg": {
            original: 18.99,
            promocional: 14.99
        }
    };

    produtos.forEach(produto => {

        const titulo =
            produto.querySelector("h3");

        if (!titulo) return;

        const nome =
            titulo.textContent.trim();

        const promocao =
            promocoes[nome];

        if (!promocao) return;

        const desconto =
            Math.round(
                (
                    (promocao.original -
                    promocao.promocional)
                    /
                    promocao.original
                ) * 100
            );

        const preco =
            produto.querySelector(".product-price");

        if (!preco) return;

        preco.innerHTML = `
            <span class="preco-original">
                De: R$ ${promocao.original.toFixed(2)}
            </span>
            <br>

            <span class="preco-promocional">
                Por: R$ ${promocao.promocional.toFixed(2)}
            </span>

            <br>

            <span class="badge-desconto">
                ${desconto}% OFF
            </span>
        `;

        const cardInfo =
            produto.querySelector(".product-info");

        if (cardInfo) {

            const badge =
                document.createElement("span");

            badge.classList.add(
                "badge-promocao"
            );

            badge.textContent =
                "🔥 EM PROMOÇÃO";

            cardInfo.insertBefore(
                badge,
                cardInfo.firstChild
            );
        }

        const botao =
            produto.querySelector(
                ".adicionar-carrinho"
            );

        if (botao) {

            botao.dataset.preco =
                promocao.promocional;
        }

    });

    function filtrarProdutos() {

        const textoBusca =
            campoBusca
                ? campoBusca.value.toLowerCase().trim()
                : "";

        produtos.forEach(produto => {

            const categoriaProduto =
                produto.dataset.categoria;

            const nomeProduto =
                produto
                    .querySelector("h3")
                    .textContent
                    .toLowerCase();

            const atendeCategoria =
                !categoria ||
                categoriaProduto === categoria;

            const atendeBusca =
                textoBusca === "" ||
                nomeProduto.includes(
                    textoBusca
                );

            if (
                atendeCategoria &&
                atendeBusca
            ) {

                produto.style.display = "";

            } else {

                produto.style.display =
                    "none";
            }

        });

    }

    if (campoBusca) {

        campoBusca.addEventListener(
            "input",
            filtrarProdutos
        );
    }

    filtrarProdutos();

});