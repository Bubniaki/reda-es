function entrar() {
    // Esconde tela inicial
    document.getElementById("telaInicial").classList.remove("active");
    document.getElementById("telaInicial").style.display = "none";

    // Mostra conteúdo principal
    document.getElementById("conteudo").classList.remove("hidden");
    document.getElementById("conteudo").style.display = "flex";
}

function showRedacao(num) {
    const redacoes = document.querySelectorAll('.redacao');
    redacoes.forEach(r => r.classList.remove('active'));
    document.getElementById('redacao' + num).classList.add('active');
}

function voltarMenu() {
    // Esconde conteúdo principal
    document.getElementById("conteudo").style.display = "none";

    // Mostra tela inicial
    document.getElementById("telaInicial").style.display = "flex";
    document.getElementById("telaInicial").classList.add("active");

    // Resetar para Redação 1
    const redacoes = document.querySelectorAll('.redacao');
    redacoes.forEach(r => r.classList.remove('active'));
    document.getElementById('redacao1').classList.add('active');
}
