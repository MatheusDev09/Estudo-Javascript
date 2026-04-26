const btnSearchID = document.querySelector("#btn_searchID");
const feedback = document.querySelector("#feedback");
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const input = document.querySelector("#input_searchID");
const inputInicial = document.querySelector("#inputI");
const inputFinal = document.querySelector("#inputF");
const btnInterval = document.querySelector("#btnInterval");
let animacao;
let pokeOnScreen = [];


function clearFeedback(){
feedback.textContent = "";
}

async function searchByID(ID) {
    btnSearchID.disabled = true;

let pontos = 0;
animacao = setInterval(() => {
    pontos++;

    if (pontos > 3) pontos = 1;
    feedback.textContent = "Carregando" + ".".repeat(pontos);
}, 500);
await sleep(3000);
try {
const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${ID}`);

    if (!response.ok) {
    throw new Error("Erro HTTP");
    }
    const dados = await response.json();

    clearInterval(animacao);
    feedback.textContent = "Busca Sucedida!"

    console.log(dados);
    const peso = dados.weight / 10;
    const altura = dados.height / 10;
    const nomeForm = dados.name[0].toUpperCase() + dados.name.slice(1);
    let tipoForm;
    if (dados.types.length > 1) {
    tipoForm =
        "Tipo: " +
        dados.types[0].type.name[0].toUpperCase() +
        dados.types[0].type.name.slice(1) +
        " e " +
        dados.types[1].type.name[0].toUpperCase() +
        dados.types[1].type.name.slice(1);
    } else {
    tipoForm =
        "Tipo: " +
        dados.types[0].type.name[0].toUpperCase() +
        dados.types[0].type.name.slice(1);
    }

    let cardPoke = document.createElement("div");
    cardPoke.classList.add("produto-card");
    cardPoke.innerHTML = `<h3>#${dados.id} ${nomeForm}</h3>
        <img src="${dados.sprites.front_default}">
        <p class="type"> ${tipoForm}</p>
        <p class="index"> Peso: ${peso}kg Altura: ${altura}m </p>
        `;

    vitrine.appendChild(cardPoke);
    } catch (error) {
    clearInterval(animacao);
    feedback.textContent = `Algo deu BEM errado, meu chapinha!
    Código de erro: ${error.message}`
    } finally {
        btnSearchID.disabled = false;
    }
}

async function searchByInterval(interval){
    try {
        const response = await Promise.all(
            interval.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`))
        )

        const dados = await Promise.all(
            response.map(response => response.json())
        )   

        console.log(dados);

    dados.forEach(pokemon => {
        const peso = pokemon.weight / 10;
        const altura = pokemon.height / 10;
        const nomeForm = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
        let tipoForm;
        if (pokemon.types.length > 1) {
    tipoForm =
        "Tipo: " +
        pokemon.types[0].type.name[0].toUpperCase() +
        pokemon.types[0].type.name.slice(1) +
        " e " +
        pokemon.types[1].type.name[0].toUpperCase() +
        pokemon.types[1].type.name.slice(1);
    } else {
    tipoForm =
        "Tipo: " +
        pokemon.types[0].type.name[0].toUpperCase() +
        pokemon.types[0].type.name.slice(1);
    }

    let cardPoke = document.createElement("div");
    cardPoke.classList.add("produto-card");
    cardPoke.innerHTML = `<h3>#${pokemon.id} ${nomeForm}</h3>
        <img src="${pokemon.sprites.front_default}">
        <p class="type"> ${tipoForm}</p>
        <p class="index"> Peso: ${peso}kg Altura: ${altura}m </p>
        `;
    vitrine.appendChild(cardPoke);
    });
    } catch (error) {
        
    }
}

btnSearchID.addEventListener("click", () => {
let ID = input.valueAsNumber;
input.value = "";
feedback.textContent = "";

if(pokeOnScreen.includes(ID)){
    feedback.textContent = "Esse pokémon já está sendo demonstrado."
}else if (ID >= 1 && ID <= 1025){
    pokeOnScreen.push(ID);
    searchByID(ID);
} else {
    feedback.textContent = "Esse número não existe na Pokédex.";
}

});

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter'){
        e.preventDefault();
        btnSearchID.click();
    }
})

btnInterval.addEventListener("click", () => {
    let idInicial = inputInicial.valueAsNumber;
    let idFinal = inputFinal.valueAsNumber;

    if (idInicial >= 1 && idFinal <= 1025){
    let length = idFinal - idInicial + 1

    let interval = Array.from({
        length: length}, (_, i) => idInicial + i);
        console.log(interval);
        searchByInterval(interval);
    }else{
        feedback.textContent = "Esse intervalo não existe na Pokédex.";
    }
    inputInicial.value = "";
    inputFinal.value = "";
})