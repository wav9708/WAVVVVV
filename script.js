const quiz = [
    {
        pergunta: "Qual é a capital do Brasil?",
        opcoes: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"],
        resposta: "Brasília"
    },
    {
        pergunta: "Qual é o maior planeta do Sistema Solar?",
        opcoes: ["Terra", "Marte", "Júpiter", "Saturno"],
        resposta: "Júpiter"
    },
    {
        pergunta: "Quem pintou a Mona Lisa?",
        opcoes: ["Van Gogh", "Leonardo da Vinci", "Picasso", "Michelangelo"],
        resposta: "Leonardo da Vinci"
    }
];

let atual = 0;
let pontos = 0;

const perguntaEl = document.getElementById('pergunta');
const opcoesEl = document.getElementById('opcoes');
const proximaBtn = document.getElementById('proxima');
const resultadoEl = document.getElementById('resultado');
const quizEl = document.getElementById('quiz');
const pontosEl = document.getElementById('pontos');
const totalEl = document.getElementById('total');
const reiniciarBtn = document.getElementById('reiniciar');

function mostrarPergunta() {
    const q = quiz[atual];
    perguntaEl.textContent = q.pergunta;
    opcoesEl.innerHTML = '';
    q.opcoes.forEach(opcao => {
        const btn = document.createElement('button');
        btn.textContent = opcao;
        btn.classList.add('opcao');
        btn.addEventListener('click', () => selecionar(opcao));
        opcoesEl.appendChild(btn);
    });
}

function selecionar(opcao) {
    if(opcao === quiz[atual].resposta) pontos++;
    atual++;
    if(atual < quiz.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    quizEl.classList.add('hidden');
    resultadoEl.classList.remove('hidden');
    pontosEl.textContent = pontos;
    totalEl.textContent = quiz.length;
}

reiniciarBtn.addEventListener('click', () => {
    atual = 0;
    pontos = 0;
    resultadoEl.classList.add('hidden');
    quizEl.classList.remove('hidden');
    mostrarPergunta();
});

mostrarPergunta();
