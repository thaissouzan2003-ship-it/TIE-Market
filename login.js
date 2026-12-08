function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");

    toast.textContent = mensagem;
    toast.classList.add("mostrar");

    setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 3000);
}

const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    // Verifica se os campos foram preenchidos
    if (email === "" || senha === "") {
        mostrarToast(" Preencha todos os campos!");
return;
    }

    // Verifica o tamanho da senha
    if (senha.length < 6) {
        mostrarToast(" A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    // Busca o cadastro salvo
    const usuarioSalvo = JSON.parse(
        localStorage.getItem("usuario")
    );

    if (usuarioSalvo === null) {
        mostrarToast("Você ainda não possui cadastro!");
        return;
    }

    // Confere os dados do usuário
    if (
        email === usuarioSalvo.email &&
        senha === usuarioSalvo.senha
    ) {
        mostrarToast("Login realizado com sucesso!");

setTimeout(() => {
    window.location.href = "produtos.html";
}, 2000);
    } else {
        mostrarToast("E-mail ou senha incorretos!");
    }

});
