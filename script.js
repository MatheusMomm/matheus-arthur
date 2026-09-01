const board = document.querySelector(".board");

function createBoard() {

    for (let c = 1; c <= 6; c++) {

        let linha = document.createElement("div");
        linha.classList.add("linha");

        for (let i = 1; i <= 5; i++) {
            let square = document.createElement("div");
            square.classList.add("square");
            linha.appendChild(square);
        }

        board.appendChild(linha);
    }
}

createBoard();


const palavras = [
    "PEDRA",
    "TERNO",
    "FELIZ",
    "CASAS",
    "HEROI",
    "AMIGO",
    "CARRO",
    "LIVRO",
    "MUNDO",
    "TEMPO",
    "CORPO",
    "NOITE",
    "SABOR",
    "PODER",
    "CAMPO",
    "FLORA",
    "GRUPO",
    "FORCA",
    "PRAIA",
    "PLANO",
    "AUREO",
    "CERTO",
    "VERDE",
    "NUVEM",
    "PORTA",
    "NORTE",
    "FESTA",
    "VENTO",
    "CHUVA",
    "BARCO",
    "BANCO",
    "CALMA",
    "CARTA",
    "CHAVE",
    "CLARO",
    "CORDA",
    "DISCO",
    "ETAPA",
    "FORMA",
    "FRUTA",
    "GATOS",
    "GRADE",
    "LINHA",
    "LIVRE",
    "MARCA",
    "MELAO",
    "METRO",
    "MILHO",
    "MOEDA",
    "MUSEU",
    "NAVIO",
    "NIVEL",
    "NOBRE",
    "PEIXE",
    "PONTO",
    "PRATO",
    "PRETO",
    "PROVA",
    "QUEDA",
    "RADIO",
    "ROCHA",
    "ROUPA",
    "SALTO",
    "SANTO",
    "SESTA",
    "SILVA",
    "SOLAR",
    "SORTE",
    "TERRA",
    "TINTA",
    "TORRE",
    "VALOR",
    "VELHO",
    "VERAO",
    "VIDRA",
    "VINHO",
    "VISAO",
    "VITAL",
    "VOZES",
];

let palavraSorteada;

function sortearPalavra() {
    let indice = Math.floor(Math.random() * palavras.length);
    return palavraSorteada = palavras[indice];
}

sortearPalavra();




const btnEnviar = document.querySelector(".btnEnviar");
const input = document.querySelector(".inputSenha");
let tentativa;
let contador = 0;
let display = document.querySelector(".contador");



input.addEventListener("input", function () {
    input.value = input.value.toUpperCase().trim();
});   


btnEnviar.addEventListener("click", function () {
    verificar();
    input.value = "";
});


input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        verificar();
        input.value = "";
    }
});


function verificar() {

    const valor = input.value;

    if (valor.length === 5) {

        let linha = board.children[contador];
        let acertos = 0;

        for (let i = 0; i < 5; i++) {

            tentativa = linha.children[i];
            tentativa.textContent = valor[i];

            if (valor[i] == palavraSorteada[i]) {

                tentativa.classList.add("certo");
                acertos++;

            } else if (palavraSorteada.includes(valor[i])) {

                tentativa.classList.add("incerto");
            }
        }

        if (acertos >= 5) {
            modalVitoria();
        }

        contador++;
        display.textContent = contador;

        if (contador >= 6 && acertos < 5) {
            modalDerrota();
        }

        console.log(acertos);
    }
}


function modalDerrota() {

    const modal01 = document.querySelector(".modalDerrota");

    modal01.classList.add("is-active");
}


function modalVitoria() {

    const modal02 = document.querySelector(".modalVitoria");

    modal02.classList.add("is-active");
}