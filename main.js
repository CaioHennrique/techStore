const mainConteudo = document.getElementById("mainItens");
const pesquisaItem = document.getElementById("valorBuscado");
const botoes = document.querySelectorAll(".categorias-btn");
let textoPesquisa = ""
let categoriaAtual = "all"
let produtos = [
    {
        id: 1,
        nome: "iPhone 15 Pro",
        categoria: "smartphones",
        preco: 7999,
        precoOriginal: 8999,
        desconto: 11,
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
        descricao: "Smartphone Apple com câmera avançada"
    },
    {
        id: 2,
        nome: "MacBook Air M2",
        categoria: "laptops",
        preco: 8999,
        precoOriginal: 10999,
        desconto: 18,
        imagem: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        descricao: "Notebook Apple ultrafino e potente"
    },
    {
        id: 3,
        nome: "AirPods Pro",
        categoria: "headphones",
        preco: 1899,
        precoOriginal: 2299,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        descricao: "Fones sem fio com cancelamento de ruído"
    },
    {
        id: 4,
        nome: "Samsung Galaxy S24",
        categoria: "smartphones",
        preco: 5499,
        precoOriginal: 6299,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
        descricao: "Smartphone Samsung com tela AMOLED"
    },
    {
        id: 5,
        nome: "Apple Watch Series 9",
        categoria: "smartwatch",
        preco: 3299,
        precoOriginal: 3799,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400",
        descricao: "Relógio inteligente com monitoramento"
    },
    {
        id: 6,
        nome: "Teclado Mecânico",
        categoria: "accessories",
        preco: 499,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
        descricao: "Teclado mecânico RGB para gamers"
    },
    {
        id: 7,
        nome: "Sony WH-1000XM5",
        categoria: "headphones",
        preco: 2499,
        precoOriginal: 2999,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
        descricao: "Fone com cancelamento de ruído"
    },
    {
        id: 8,
        nome: "Dell XPS 13",
        categoria: "laptops",
        preco: 7999,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400",
        descricao: "Notebook Windows premium"
    }
];


//criacao html onde sera inserido os produtos
function mostrarProduto(produto) {

    const divContainer = document.createElement("div");
    divContainer.className = "containerItens";
    mainConteudo.appendChild(divContainer);

    if (produto.desconto !== null) {
        const descontoItem = document.createElement("span");
        descontoItem.className = "desconto";
        descontoItem.textContent = `- ${produto.desconto}%`;
        divContainer.appendChild(descontoItem);
    }

    const imgProduto = document.createElement("img");
    imgProduto.className = "img";
    imgProduto.setAttribute("src", produto.imagem);
    divContainer.appendChild(imgProduto);

    const divConteudo = document.createElement("div");
    divConteudo.className = "conteudoProduto";
    divContainer.appendChild(divConteudo);

    const nomeProduto = document.createElement("h2");
    nomeProduto.textContent = produto.nome;
    divConteudo.appendChild(nomeProduto);


    const descricaoProduto = document.createElement("p");
    descricaoProduto.textContent = produto.descricao
    divConteudo.appendChild(descricaoProduto);

    const containerPreco = document.createElement("div");
    containerPreco.className = "containerPreco";
    divConteudo.appendChild(containerPreco);

    const valorProdutoDesconto = document.createElement("p");
    valorProdutoDesconto.className = "preco";
    valorProdutoDesconto.textContent = `R$ ${produto.preco}`
    containerPreco.appendChild(valorProdutoDesconto);

    if (produto.precoOriginal !== null) {
        const valorProduto = document.createElement("p");
        valorProduto.className = "precoOriginal";
        valorProduto.textContent = `R$ ${produto.precoOriginal}`
        containerPreco.appendChild(valorProduto);
    }

    const btnDetalhe = document.createElement("button");
    btnDetalhe.className = "btnDetalhe";
    btnDetalhe.textContent = "Ver detalhes"
    divConteudo.appendChild(btnDetalhe);
}
//inserindo produtos 
produtos.forEach(mostrarProduto);


// filtra produtos na barra de pesquisa e por categoria
pesquisaItem.addEventListener("input", () => filtrarProdutos());

function filtrarProdutos(categoria) {

    mainConteudo.innerHTML = ""

    textoPesquisa = pesquisaItem.value.toLowerCase();

    const produtosFiltrados = produtos.filter(produto => {

        let passouPesquisa = produto.nome.toLowerCase().includes(textoPesquisa);
        let passouCategoria = (categoriaAtual === "all" || produto.categoria === categoriaAtual);

        return passouPesquisa && passouCategoria;
    })
    produtosFiltrados.forEach(mostrarProduto);
}


botoes.forEach(btn => {

    btn.addEventListener("click", () => {

        categoriaAtual = btn.getAttribute("data-categoria");

        filtrarProdutos(categoriaAtual)

        // trocar a cor do botao seguido da categoria selecionada
        botoes.forEach(btn => {
            btn.classList.remove("active");

            if (btn.getAttribute("data-categoria") === categoriaAtual) {
                btn.classList.add("active")
            }
        })
    })
})




