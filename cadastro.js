
const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    // Verifica se os campos foram preenchidos
    if (
        nome === "" || email === "" || telefone === "" ||
        senha === "" || confirmarSenha === ""
    ) {
        mostrarToast("⚠️ Preencha todos os campos!");
        return;
    }

    // Verifica o tamanho da senha
    if (senha.length < 6) {
        mostrarToast("⚠️ A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    // Confere se as senhas são iguais
    if (senha !== confirmarSenha) {
        mostrarToast("⚠️ As senhas não são iguais!");
        return;
    }

    // Salva os dados do cadastro
    const usuario = {
        nome: nome,
        email: email,
        telefone: telefone,
        senha: senha
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    const toast = document.getElementById("toast");

    toast.textContent =
        "✅ Cadastro realizado com sucesso! Redirecionando para o login...";

    toast.classList.add("mostrar");

    formulario.reset();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);

});
