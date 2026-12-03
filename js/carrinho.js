document.addEventListener("DOMContentLoaded", () => {

    const botoes =
        document.querySelectorAll(".adicionar-carrinho");

    botoes.forEach(botao => {

        botao.addEventListener("click", () => {

            const nome =
                botao.dataset.nome;

            const preco =
                Number(botao.dataset.preco);

            let carrinho =
                JSON.parse(
                    localStorage.getItem("carrinho")
                ) || [];

            carrinho.push({
                nome,
                preco
            });

            localStorage.setItem(
                "carrinho",
                JSON.stringify(carrinho)
            );

                        const contador =
                document.getElementById(
                    "contador-carrinho"
                );

            if(contador){

                contador.textContent =
                    `(${carrinho.length})`;

            }

            const toast =
    document.getElementById("toast");

if(toast){

    toast.textContent =
        nome +
        " foi adicionado ao carrinho!";

    toast.classList.add("mostrar");

    setTimeout(() => {

        toast.classList.remove(
            "mostrar"
        );

    }, 3000);

}

        });

    });

});