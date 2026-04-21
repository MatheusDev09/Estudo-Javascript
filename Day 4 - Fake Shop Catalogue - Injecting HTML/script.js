const btnSearch = document.querySelector("#btn-carregar");
const vitrine = document.querySelector("#vitrine");
const feedback = document.querySelector("#feedback");

/* Função para causar uma espera proposital na requisição para testar o loading */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/* Função para limpar os estilos temporários do texto de feedback */
function clearFeedback(){
    feedback.classList.remove("certo", "erro", "carregando");
}

/* Função assíncrona de pesquisa e requisição ao catálogo */
async function searchCatalog() {

  /* Torna o botão desabilitado para evitar que crie várias requisições ao mesmo tempo */
    btnSearch.disabled = true;

    /* Animação de pontos para feedback ativo para usuário */
    let animacao;
    let pontos = 0;

    animacao = setInterval(() =>{
        pontos++;

        if (pontos > 3) pontos = 1;
        btnSearch.textContent = "" + ".".repeat(pontos);

        feedback.classList.add("carregando");
        feedback.textContent = "Carregando" + ".".repeat(pontos);
}, 500);  

    /* Simula uma latência/taxa de espera para resposta, serve para testar as telas de loading */
    await sleep(3000);
try {
    
    /* Para o intervalo da animação. */
    clearInterval(animacao);

    /* Faz a requisição à API e pega as informações, e logo depois transforma em .json, e em um array */
    const resposta = await fetch("https://fakestoreapi.com/products?limit=10")
    const dados = await resposta.json();

    console.log(dados); /* Linha para debug */
    
    /* Redefine a vitrine toda vez que a função for chamada para evitar
    que itens duplicados sejam criados */
    vitrine.innerHTML = "";

    /* Para cada produto em dados, criar uma div, com classe específica e HTML injetado */
    dados.forEach(produto => {
        let cardProduct = document.createElement("div");
        cardProduct.classList.add("produto-card")
        cardProduct.innerHTML = `
        <img src="${produto.image}">
        <h3>${produto.title} </h3>
        <p>R$${produto.price}</p>`

        /* Associa o card (filho) na vitrine (pai) */
        vitrine.appendChild(cardProduct);
    });
    
    /* Atualiza o feedback com texto e cor nova */
    clearFeedback();
    feedback.innerText = "Pesquisa Sucedida!"
    feedback.classList.add("certo");

} catch (error) {

    /* Tratamento de erros e atualização de feedback */
    clearFeedback();
    clearInterval(animacao);
    feedback.textContent = `Vish! Algo deu bem errado, meu chapinha!
    Mensagem de erro: ${error.message}`
    feedback.classList.add("erro");

    } finally {
        /* Independente de cair em try e catch, ele executa essas ações dentro de Finally {} */
        btnSearch.disabled = false;
        btnSearch.innerText = "Buscar Novamente"
    }
}


btnSearch.addEventListener('click', searchCatalog);