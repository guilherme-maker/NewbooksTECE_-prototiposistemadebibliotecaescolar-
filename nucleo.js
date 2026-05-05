let livrosFiltrados1 = [];
let livrosFiltrados2 = [];
let livrosOriginais1 = [];
let livrosOriginais2 = [];
let livrosTodos1 = [];
let livrosTodos2 = [];

function obterFiltro() {
    const pagina = window.location.pathname.toLowerCase();
    if (pagina.includes("indisponivel")) return "indisponivel";
    if (pagina.includes("disponivel")) return "disponivel";
    if (pagina.includes("emprestado")) return "emprestado";
    return "todos";
}

function renderizarLivros(livros1, livros2) {
    const filtro = obterFiltro();

    livrosTodos1 = filtro === "todos" ? livros1 : livros1.filter(l => l.status === filtro);
    livrosTodos2 = filtro === "todos" ? livros2 : livros2.filter(l => l.status === filtro);

    livrosFiltrados1 = [...livrosTodos1];
    livrosFiltrados2 = [...livrosTodos2];
    livrosOriginais1 = [...livrosTodos1];
    livrosOriginais2 = [...livrosTodos2];

    popularCategorias();
    exibir(livrosFiltrados1, livrosFiltrados2);
}

function popularCategorias() {
    const todasCategorias = [
        ...livrosTodos1.map(l => l.categoria),
        ...livrosTodos2.map(l => l.categoria)
    ].filter(Boolean);

    const unicas = [...new Set(todasCategorias)];
    const lista = document.getElementById("lista-categorias");
    if (!lista) return;

    lista.innerHTML = `<li class="categoria-item" onclick="filtrarCategoria(null)">Todas</li>`;
    unicas.forEach(cat => {
        const li = document.createElement("li");
        li.className = "categoria-item";
        li.textContent = cat;
        li.onclick = () => filtrarCategoria(cat);
        lista.appendChild(li);
    });
}

function filtrarCategoria(categoria) {
    if (!categoria) {
        livrosFiltrados1 = [...livrosTodos1];
        livrosFiltrados2 = [...livrosTodos2];
    } else {
        livrosFiltrados1 = livrosTodos1.filter(l => l.categoria === categoria);
        livrosFiltrados2 = livrosTodos2.filter(l => l.categoria === categoria);
    }
    livrosOriginais1 = [...livrosFiltrados1];
    livrosOriginais2 = [...livrosFiltrados2];
    fecharFiltro();
    exibir(livrosFiltrados1, livrosFiltrados2);
}

function abrirFiltro() {
    const painel = document.getElementById("painel-categorias");
    const overlay = document.getElementById("overlay-filtro");
    if (painel) painel.classList.add("aberto");
    if (overlay) overlay.classList.add("aberto");
}

function fecharFiltro() {
    const painel = document.getElementById("painel-categorias");
    const overlay = document.getElementById("overlay-filtro");
    if (painel) painel.classList.remove("aberto");
    if (overlay) overlay.classList.remove("aberto");
}

function criarCard(livro) {
    const li = document.createElement("li");
    li.className = "card-livro";

    const imagemHtml = livro.imagem
        ? `<img src="${livro.imagem}" alt="${livro.nome}" class="livro-imagem">`
        : `<div class="livro-sem-capa">Sem capa</div>`;

    const corStatus = {
        "disponivel": "imagens/verde.png",
        "emprestado": "imagens/amarelo.png",
        "indisponivel": "imagens/vermelho.png"
    };
    const icone = corStatus[livro.status] ?? "imagens/nulo.png";

    li.innerHTML = `
        <div class="livro-capa-wrapper">
            ${imagemHtml}
            <img src="${icone}" class="badge-status" alt="${livro.status}">
        </div>
        <span class="livro-nome">${livro.nome}</span>
        <span class="livro-autor">${livro.autor}</span>
    `;

    li.style.cursor = "pointer";

    li.addEventListener("click", () => {
        const params = new URLSearchParams({
            nome: livro.nome ?? "",
            autor: livro.autor ?? "",
            editora: livro.editora ?? "",
            data: livro.data ?? "Sem data",
            imagem: livro.imagem ?? "",
            descricao: livro.descricao ?? "Sem descrição",
            status: livro.status ?? "nulo",
            categoria: livro.categoria ?? "Sem categoria"
        });
        window.location.href = "detalhes.html?" + params.toString();
    });

    return li;
}

function exibir(lista1, lista2) {
    const ul1 = document.getElementById("lista-livros-1");
    const ul2 = document.getElementById("lista-livros-2");
    if (!ul1 || !ul2) return;

    ul1.innerHTML = "";
    ul2.innerHTML = "";

    lista1.forEach(livro => ul1.appendChild(criarCard(livro)));
    lista2.forEach(livro => ul2.appendChild(criarCard(livro)));
}

function ordenar(direcao) {
    if (direcao === "padrao") {
        exibir(livrosOriginais1, livrosOriginais2);
        return;
    }
    const ordenaData = (a, b) => {
        const dataA = a.data ?? 0;
        const dataB = b.data ?? 0;
        return direcao === "asc" ? dataA - dataB : dataB - dataA;
    };

    const ordenados1 = [...livrosFiltrados1].sort(ordenaData);
    const ordenados2 = [...livrosFiltrados2].sort(ordenaData);
    exibir(ordenados1, ordenados2);
}

document.addEventListener("DOMContentLoaded", () => {
    Promise.all([
        fetch("P4.json").then(res => res.json()),
        fetch("P1.json").then(res => res.json())
    ])
    .then(([P4, P1]) => renderizarLivros(P4, P1))
    .catch(err => {
        console.error("Erro ao carregar os arquivos JSON:", err);
        renderizarLivros([], []);
    });
});