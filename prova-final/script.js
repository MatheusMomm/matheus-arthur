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
    input.value = "";
})

const input = document.querySelector(".inputSenha")

input.addEventListener("keydown", function(event){
    if (event.key === "Enter") {
        verificar();
        input.value = "";
    }
})

let tentativa;
let contador = 0;
display = document.querySelector(".contador")


function verificar() {
    const input = document.querySelector(".inputSenha").value;

    if(input.length === 5) {

        let acertos = 0;
    
        for (let i = 0; i < 5; i++) {
            let linha = board.children[contador];
            tentativa = linha.children[i];
            tentativa.textContent = input[i];

            if(input[i] == palavraSorteada[i]) {
                tentativa.classList.add("certo");
                acertos++;
            }
            else if(palavraSorteada.includes(input[i])) {
                tentativa.classList.add("incerto");
            }
        }

        if(acertos >= 5) {
            modalVitoria();
        }

        contador++;
        display.textContent = contador;

        if(contador >= 6) {
            modalDerrota();
        }
      console.log(acertos)

    }
}

function modalDerrota() {
    const modal01 = document.querySelector(".modalDerrota");
    modal01.classList.add("is-active")
};

function modalVitoria() {
    const modal02 = document.querySelector(".modalVitoria")
    modal02.classList.add("is-active");
};
