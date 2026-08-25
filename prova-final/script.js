const board = document.querySelector(".board");

function createBoard() {

    for (let c = 1; c <= 6; c++ ){
        
        let linha = document.createElement("div");
        linha.classList.add("linha");       

        for(let i = 1; i <=5; i++) {
            let square = document.createElement("div");
            square.classList.add("square");
            linha.appendChild(square);
            
        }
        board.appendChild(linha);
    }
}

createBoard();


//sortear palavra

const palavras = [
    "pedra",
    "terno",
    "feliz",
    "casas",
    "heroi",
];

let palavraSorteada;

function sortearPalavra() {
    let indice =  Math.floor(Math.random() * palavras.length);
    return palavraSorteada = palavras[indice];
};

sortearPalavra();


//sistema de verificação



const btnEnviar = document.querySelector(".btnEnviar")

btnEnviar.addEventListener("click", function(){
    verificar();
})

const input = document.querySelector(".inputSenha")

input.addEventListener("keydown", function(event){
    if (event.key === "Enter") {
        verificar();
    }
})

let tentativa;
let contador = 0;
display = document.querySelector(".contador")


function verificar() {
    const input = document.querySelector(".inputSenha").value

    if(input.length === 5) {

    for (let i = 0 ; i < 5 ; i++) {
        let linha = board.children[contador]
        tentativa = linha.children[i]
        tentativa.textContent =  input[i]

        if(input[i] == palavraSorteada[i]){
            tentativa.classList.add("certo");
        }
            else if(palavraSorteada.includes(input[i])){
            tentativa.classList.add("incerto");
        }

      }

        contador ++;

        display.textContent = contador ;
    }

    const modal = document.querySelector(".modalDerrota");

    if (contador >= 6){
        modalDerrota ();
    }

}

function modalDerrota() {
    const modal01 = document.querySelector(".modalDerrota");
    modal01.classList.add("is-active")
}