document.addEventListener("DOMContentLoaded", () => {

    const botaoLimpar =
    document.getElementById(
        "limpar-carrinho"
    );

    const lista =
        document.getElementById("lista-carrinho");

    const totalElemento =
        document.getElementById("total-carrinho");

    let carrinho =
        JSON.parse(
            localStorage.getItem("carrinho")
        ) || [];

    if (carrinho.length === 0) {

        lista.innerHTML = `
            <p>
                Seu carrinho está vazio.
            </p>
        `;

        return;
    }

    let total = 0;

    const produtosAgrupados = {};

    carrinho.forEach(produto => {

        if (!produtosAgrupados[produto.nome]) {

            produtosAgrupados[produto.nome] = {
                preco: produto.preco,
                quantidade: 0
            };

        }

        produtosAgrupados[produto.nome]
            .quantidade++;


            if(botaoLimpar){

    botaoLimpar.addEventListener(
        "click",
        () => {

            localStorage.removeItem(
                    "carrinho"
                );

                location.reload();

        }
    );

}

    });

    Object.entries(produtosAgrupados)
    .forEach(([nome, dados]) => {

        const subtotal =
            dados.preco *
            dados.quantidade;

        total += subtotal;

        lista.innerHTML += `
            <div class="item-carrinho">

                <h3>${nome}</h3>

                <div class="controle-quantidade">

    <button
        class="button button-secondary"
        onclick="diminuirQuantidade('${nome}')">

        ➖

    </button>

    <span class="quantidade">

        ${dados.quantidade}

    </span>

    <button
        class="button button-primary"
        onclick="aumentarQuantidade('${nome}')">

        ➕

    </button>

</div>

                <p>
                    Valor Unitário:
                    R$ ${dados.preco.toFixed(2)}
                </p>

                <p>
                    Subtotal:
                    R$ ${subtotal.toFixed(2)}
                </p>

            </div>
        `;

    });

    totalElemento.textContent =
        "R$ " + total.toFixed(2);

});

function aumentarQuantidade(nome){

    let carrinho =
        JSON.parse(
            localStorage.getItem("carrinho")
        ) || [];

    const produto =
        carrinho.find(
            item => item.nome === nome
        );

    if(produto){

        carrinho.push({
            nome: produto.nome,
            preco: produto.preco
        });

    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    location.reload();

}

function diminuirQuantidade(nome){

    let carrinho =
        JSON.parse(
            localStorage.getItem("carrinho")
        ) || [];

    const indice =
        carrinho.findIndex(
            item => item.nome === nome
        );

    if(indice !== -1){

        carrinho.splice(indice, 1);

    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    location.reload();

}
