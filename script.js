function gerar() {
    document.getElementById("email").value = gerarEmail();
    document.getElementById("senha").value = gerarSenha(10);
}

function gerarEmail() {
    var nomes = ["usuario", "cliente", "teste", "demo", "contato"];
    var dominios = ["gmail.com", "hotmail.com", "yahoo.com", "outlook.com"];
    
    var nomeAleatorio = nomes[Math.floor(Math.random() * nomes.length)];
    var numeroAleatorio = Math.floor(Math.random() * 1000);
    var dominioAleatorio = dominios[Math.floor(Math.random() * dominios.length)];
    
    return nomeAleatorio + numeroAleatorio + "@" + dominioAleatorio;
}

function gerarSenha(tamanho) {
    var caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";
    var senha = "";

    for (var i = 0; i < tamanho; i++) {
        senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }

    return senha;
}
