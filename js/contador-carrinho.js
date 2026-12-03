document.addEventListener(
    "DOMContentLoaded",
    () => {

        const contador =
            document.getElementById(
                "contador-carrinho"
            );

        if(!contador) return;

        const carrinho =
            JSON.parse(
                localStorage.getItem(
                    "carrinho"
                )
            ) || [];

        contador.textContent =
            `(${carrinho.length})`;

    }
);