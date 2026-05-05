document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);

    const corStatus = {
        "disponivel": "imagens/verde.png",
        "emprestado": "imagens/amarelo.png",
        "indisponivel": "imagens/vermelho.png"
    };

    const status = params.get("status") ?? "nulo";
    const icone = corStatus[status] ?? "imagens/nulo.png";

    document.getElementById("detalhe-nome").textContent      = params.get("nome") ?? "";
    document.getElementById("detalhe-autor").textContent     = params.get("autor") ?? "";
    document.getElementById("detalhe-editora").textContent   = params.get("editora") ?? "";
    document.getElementById("detalhe-data").textContent      = params.get("data") ?? "";
    document.getElementById("detalhe-status").textContent    = status;
    document.getElementById("detalhe-categoria").textContent = params.get("categoria") ?? "";
    document.getElementById("detalhe-descricao").textContent = params.get("descricao") ?? "";
    document.getElementById("detalhe-imagem").src            = params.get("imagem") ?? "";
    document.getElementById("detalhe-badge").src             = icone;
});