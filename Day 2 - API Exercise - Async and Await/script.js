const botao = document.querySelector("#search");
const result = document.querySelector("#result");

function updateResult() {
    result.classList.remove("positive", "negative", "loading");
}
async function searchUser() {
    let animacao
/* Tenta fazer esse processo. O await torna possível o fluxo além dessa função, caso ela dê errado/não receba resposta */
    try {
        updateResult();
        
    /* Animação para mostrar que o processo está ativo. Não estático. */

    let pontos = 0;
    animacao = setInterval(() =>{
    pontos++;

    if(pontos > 3) pontos = 1
    result.textContent = "Buscando dados" + ".".repeat(pontos);
}, 500);

    /* Uso da estilização para demonstrar que o processo foi começado ao clicar */

    result.classList.add("loading");

    /* Espera a requisição seja atendida, ou seja, espera os dados serem enviados pela API. */
    const resposta = await fetch('https://jsonplaceholder.typicode.com/users/1');
    
    /* Cobre os erros de requisição HTTP (400~500) */
    if(!resposta.ok) {
        throw new Error("Erro HTTP");
    }

    /* Espera a resposta ser recebida, e transforma em JSON, algo legível */
    const dados = await resposta.json(); 
    clearInterval(animacao);
    updateResult(); /* Se torna necessário para tirar o estilo de loading */

    /* Mudei a forma de mandar a resposta, por que queria adicionar mais dados. E acho que ir colocando um por um ficaria feio. */
    result.textContent = `Sucesso! A seguir, as informações do usuário alvo:
    Nome: ${dados.name}
    Email: ${dados.email}
    Cidade: ${dados.address.city}`;
    result.classList.add("positive");

} catch(erro) {
     clearInterval(animacao);
     updateResult(); /* Se torna necessário para tirar o estilo de loading */
   
    
    result.textContent = `Vish... Algo deu errado, meu chapinha!
    A mensagem de erro é: ${erro.message}`
    result.classList.add("negative");
}

}
botao.addEventListener('click', () => {
    searchUser();
});

