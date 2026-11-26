//Dom

const cenario = document.querySelector('#cenario');
const boneco = document.querySelector('#boneco');
const obstaculo = document.querySelector('#obstaculo');
const telaGameOver = document.querySelector('#game-over');
const btReiniciar = document.querySelector('#reiniciar');


let posicao = 40;
let jogoAtivo = true;
const teclasPressionadas = {};

// Eventos

document.addEventListener('keydown', (e) => {
    teclasPressionadas[e.key] = true;

    if (!jogoAtivo && (e.key === 'Enter' || e.key === ' ')) {
        reiniciarJogo();
        return;
    }
//Ação

    if ((e.key === 'ArrowUp' || e.key === ' ' || e.key === 'w' || e.key === 'W') && jogoAtivo) {
        pular();
    }
});

document.addEventListener('keyup', (e) => {
    teclasPressionadas[e.key] = false;
});

boneco.addEventListener('animationend', () => {
    boneco.classList.remove('pulando');
});

btReiniciar.addEventListener('click', reiniciarJogo);

function pular() {
    if (!boneco.classList.contains('pulando')) {
        boneco.classList.add('pulando');
    }
}

function atualizarMovimento() {
    if (!jogoAtivo) return;

    const limiteDireito = cenario.clientWidth - boneco.offsetWidth - 10;
    const velocidade = 6;

    if (teclasPressionadas['ArrowLeft'] || teclasPressionadas['a'] || teclasPressionadas['A']) {
        posicao = Math.max(10, posicao - velocidade);
        boneco.classList.add('virado-esquerda');
    }

    if (teclasPressionadas['ArrowRight'] || teclasPressionadas['d'] || teclasPressionadas['D']) {
        posicao = Math.min(limiteDireito, posicao + velocidade);
        boneco.classList.remove('virado-esquerda');
    }

    boneco.style.left = `${posicao}px`;
}

function verificarColisao() {
    if (!jogoAtivo) return;

    const sonicRect = boneco.getBoundingClientRect();
    const obsRect = obstaculo.getBoundingClientRect();
    const margem = 14;

    const bateuObstaculo =
        sonicRect.right - margem > obsRect.left &&
        sonicRect.left + margem < obsRect.right &&
        sonicRect.bottom - margem > obsRect.top &&
        sonicRect.top + margem < obsRect.bottom;

    if (bateuObstaculo) {
        perderJogo();
    }
}

function perderJogo() {
    jogoAtivo = false;
    obstaculo.classList.add('pausado');
    boneco.classList.add('pausado');
    telaGameOver.classList.remove('escondido');
}

function reiniciarJogo() {
    jogoAtivo = true;
    posicao = 40;

    boneco.style.left = `${posicao}px`;
    boneco.classList.remove('pulando', 'pausado', 'virado-esquerda');
    telaGameOver.classList.add('escondido');

    obstaculo.classList.remove('pausado');
    obstaculo.style.animation = 'none';
    void obstaculo.offsetWidth;
    obstaculo.style.animation = '';
}

function loopPrincipal() {
    atualizarMovimento();
    verificarColisao();
    requestAnimationFrame(loopPrincipal);
}

requestAnimationFrame(loopPrincipal);