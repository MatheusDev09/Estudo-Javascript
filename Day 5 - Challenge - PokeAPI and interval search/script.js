const btnSearchID = document.querySelector("#btn_searchID");



async function searchByID(ID) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${ID}`);
        const dados = await response.json();
        
        console.log(dados);
        const pokeOnScreen = []
        const peso = dados.weight / 10
        const altura = dados.height / 10
        const nomeForm = dados.name[0].toUpperCase() + dados.name.slice(1);
        let tipoForm
        if (dados.types.length > 1){
            tipoForm = "Tipo: " + dados.types[0].type.name[0].toUpperCase() + dados.types[0].type.name.slice(1) + " e " + dados.types[1].type.name[0].toUpperCase() + dados.types[1].type.name.slice(1);
        } else {
            tipoForm = "Tipo: "  + dados.types[0].type.name[0].toUpperCase() + dados.types[0].type.name.slice(1);
        }

    
        let cardPoke = document.createElement("div");
        cardPoke.classList.add("produto-card");
        cardPoke.innerHTML = `<h3>#${dados.id} ${nomeForm}</h3>
        <img src="${dados.sprites.front_default}">
        <p class="type"> ${tipoForm}</p>
        <p class="index"> Peso: ${peso}kg Altura: ${altura}m </p>
        `

        vitrine.appendChild(cardPoke);
    } catch (error) {
        
    }
}

btnSearchID.addEventListener('click', () => {
    let input = document.querySelector("#input_searchID")
    let ID = input.valueAsNumber;
    input.value = "";
    searchByID(ID);
});
