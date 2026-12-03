let palavrasForca = [
    "RESPEITO",
    "EMPATIA",
    "IGUALDADE",
    "DIVERSIDADE",
    "AMOR",
    "AFETO"
];
let dicasForca = [
    "Tratar as pessoas com consideração.",
    "Se colocar no lugar do outro.",
    "Todos possuem os mesmos direitos.",
    "Existência de diferentes formas de ser.",
    "Sentimento de carinho.",
    "Demonstração de carinho."
];
let palavraSecreta = "";let letrasUsadas = [];let tentativas = 6;
let dica = document.querySelector("#dicaForca");let palavra = document.querySelector("#palavraForca");let campo = document.querySelector("#letraForca");let mensagem = document.querySelector("#mensagemForca");let contador = document.querySelector("#tentativasForca");let botaoVerificar = document.querySelector("#verificarForca");let botaoReiniciar = document.querySelector("#reiniciarForca");

function iniciarForca() {

let numero = Math.floor(
        Math.random() * palavrasForca.length
    );

    palavraSecreta = palavrasForca[numero];

    letrasUsadas = [];
    tentativas = 6;

    dica.textContent = "Dica: " + dicasForca[numero];
    mensagem.textContent = "";
    campo.value = "";
    botaoVerificar.disabled = false;

    mostrarPalavraForca();
}

function mostrarPalavraForca() {

let resultado = "";
let ganhou = true;

    for (let i = 0; i < palavraSecreta.length; i++) {

        if (letrasUsadas.includes(palavraSecreta[i])) {

            resultado += palavraSecreta[i] + " ";

        } else {

            resultado += "_ ";
            ganhou = false;
        }
    }

    palavra.textContent = resultado;

    contador.textContent = "Tentativas restantes: " + tentativas;

    if (ganhou) {

        mensagem.textContent = "Parabéns! Você ganhou!";
        botaoVerificar.disabled = true;

    } else if (tentativas === 0) {

        mensagem.textContent = "A palavra era: " + palavraSecreta;
        botaoVerificar.disabled = true;
    }
}

function verificarLetraForca() {

let letra = campo.value.toUpperCase();

    campo.value = "";

    if (letra.length !== 1 ||
        !"ABCDEFGHIJKLMNOPQRSTUVWXYZ".includes(letra)) {

        mensagem.textContent = "Digite uma letra válida!";
        return;
    }

    if (letrasUsadas.includes(letra)) {

        mensagem.textContent = "Você já tentou essa letra!";
        return;
    }

    letrasUsadas.push(letra);

    if (palavraSecreta.includes(letra)) {

        mensagem.textContent = "Você acertou!";

    } else {

        tentativas--;
        mensagem.textContent = "Letra incorreta!";
    }

    mostrarPalavraForca();
}

botaoVerificar.addEventListener("click", verificarLetraForca);

botaoReiniciar.addEventListener("click", iniciarForca);

iniciarForca();