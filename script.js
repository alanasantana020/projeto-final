let letras = [
    "A", "R", "O", "M", "A", "R",
    "C", "C", "S", "I", "F", "A",
    "O", "B", "O", "D", "E", "D",
    "L", "O", "D", "L", "T", "I",
    "H", "M", "N", "O", "O", "V",
    "E", "S", "T", "U", "V", "E"
];

let palavras = ["AMOR", "AFETO", "ACOLHE", "VIDA"];

let selecionadas = [];
let encontradas = [];
let pontuacao = 0;

function criarTabuleiro() {

    let tabuleiro = document.getElementById("tabuleiro");

    tabuleiro.innerHTML = "";

    for (let i = 0; i < letras.length; i++) {

        let botao = document.createElement("button");

        botao.innerText = letras[i];
        botao.className = "letra";

        botao.onclick = function() {
            selecionarLetra(this);
        };

        tabuleiro.appendChild(botao);
    }
}

function selecionarLetra(botao) {

    botao.classList.toggle("selecionada");

    let letra = botao.innerText;

    selecionadas.push(letra);

    verificarPalavra();
}

function verificarPalavra() {

    let palavra = selecionadas.join("");

    if (palavras.includes(palavra)) {

        if (!encontradas.includes(palavra)) {

            encontradas.push(palavra);
            pontuacao++;

            document.getElementById("pontuacao").innerText =
                "Pontuação: " + pontuacao;
        }

        selecionadas = [];
    }
}

function reiniciarJogo() {

    selecionadas = [];
    encontradas = [];
    pontuacao = 0;

    document.getElementById("pontuacao").innerText =
        "Pontuação: 0";

    criarTabuleiro();
}

criarTabuleiro();