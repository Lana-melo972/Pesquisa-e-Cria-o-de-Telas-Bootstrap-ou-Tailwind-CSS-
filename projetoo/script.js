function limparFormulario() {
    document.querySelectorAll("input, textarea, select").forEach(campo => campo.value = "");
}

function filtrar() {
    let filtro = document.getElementById("busca").value.toLowerCase();
    let linhas = document.querySelectorAll("#tabelaProdutos tr");

    linhas.forEach(linha => {
        let texto = linha.innerText.toLowerCase();
        linha.style.display = texto.includes(filtro) ? "" : "none";
    });
}
