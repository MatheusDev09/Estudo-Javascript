const add = document.querySelector("#add");
const sub = document.querySelector("#sub");
let number = document.querySelector("#number");
let msg = document.querySelector("#message");
const btnTheme = document.querySelector("#theme");
const body = document.querySelector("#body");
const msgpop = document.querySelector("#pop-up");

function updateUI(){
let value = Number(number.textContent); 
updateMessage(value)
updatePop(value)
}

function updateMessage(value) { 
/*
Nesse contexto, o Number() é necessário, pois o textContent retorna string.
Sem isso, provavelmente ainda daria certo. Entretanto, estaria errado em questão
lógica e semântica. 
*/
 
if(value > 0){
    msg.textContent = "Esse número é positivo."
} else if (value < 0){
    msg.textContent = "Esse número é negativo."
} else {
     msg.textContent = "Esse número é nulo."
}

}
function updatePop(value) {
    msgpop.classList.remove("positive", "negative", "null");
    
if (value > 0 ){
    msgpop.classList.add("positive");
} else if (value < 0) {
    msgpop.classList.add("negative")
} else {
    msgpop.classList.add("null")
}
}


add.addEventListener('click', () =>{
    number.textContent++;
    updateUI();
});

sub.addEventListener('click', () =>{
    number.textContent--;
    updateUI();
});

btnTheme.addEventListener('click', () =>{
    body.classList.toggle("dark-theme");
})

updateUI();
