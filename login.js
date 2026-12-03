
const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    // Verifica se os campos foram preenchidos
    if (email === "" || senha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Verifica o tamanho da senha
    if (senha.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    // Busca o cadastro salvo
    const usuarioSalvo = JSON.parse(
        localStorage.getItem("usuario")
    );

    if (usuarioSalvo === null) {
        alert("Você ainda não possui cadastro!");
        return;
    }

    // Confere os dados do usuário
    if (
        email === usuarioSalvo.email &&
        senha === usuarioSalvo.senha
    ) {
        alert("Login realizado com sucesso!");
        window.location.href = "index.html";
    } else {
        alert("E-mail ou senha incorretos!");
    }

});
