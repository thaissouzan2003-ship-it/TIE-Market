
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
        alert("Preencha todos os campos!");
        return;
    }

    // Verifica o tamanho da senha
    if (senha.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    // Confere se as senhas são iguais
    if (senha !== confirmarSenha) {
        alert("As senhas não são iguais!");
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

    alert("Cadastro realizado com sucesso!");

    window.location.href = "login.html";

    formulario.reset();

});
