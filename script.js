let cardContainer = document.querySelector(".card-container");
let caixaBusca = document.querySelector("#caixa-busca");
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    caixaBusca.addEventListener("input", buscar);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    for (let item of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${item.nome}</h2>
            <p>${item.data_criacao}</p>
            <p>${item.descricao}</p>
            <p>${item.tags}</p>
            <a href="${item.link}" target="_blank">Ver na loja</a>
        `
        cardContainer.appendChild(article);
    }
}

function buscar() {
    let termoBusca = caixaBusca.value.toLowerCase();
    let dadosFiltrados = dados.filter(item => 
        item.nome.toLowerCase().includes(termoBusca) || item.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

iniciarBusca();