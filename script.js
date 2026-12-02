const scratchItems = [
    // Movimiento (Azul #4c97ff)
    { id: 1, name: "Mover 10 pasos", icon: "👟", category: "Movimiento", color: "#4c97ff", shadow: "#3373cc" },
    { id: 2, name: "Girar 15 grados", icon: "🔄", category: "Movimiento", color: "#4c97ff", shadow: "#3373cc" },
    { id: 3, name: "Ir a posición aleatoria", icon: "🎲", category: "Movimiento", color: "#4c97ff", shadow: "#3373cc" },

    // Apariencia (Morado #9966ff)
    { id: 4, name: "Decir ¡Hola!", icon: "💬", category: "Apariencia", color: "#9966ff", shadow: "#774dcb" },
    { id: 5, name: "Siguiente disfraz", icon: "🎭", category: "Apariencia", color: "#9966ff", shadow: "#774dcb" },
    { id: 6, name: "Cambiar tamaño", icon: "🔍", category: "Apariencia", color: "#9966ff", shadow: "#774dcb" },

    // Sonido (Rosa/Magenta #cf63cf)
    { id: 7, name: "Tocar sonido Miau", icon: "🔊", category: "Sonido", color: "#cf63cf", shadow: "#a63fa6" },
    { id: 8, name: "Tocar tambor", icon: "🥁", category: "Sonido", color: "#cf63cf", shadow: "#a63fa6" },

    // Eventos (Amarillo #ffbf00)
    { id: 9, name: "Al presionar 🚩", icon: "🚩", category: "Eventos", color: "#ffbf00", shadow: "#cc9900" },
    { id: 10, name: "Al presionar tecla", icon: "⌨️", category: "Eventos", color: "#ffbf00", shadow: "#cc9900" },
    { id: 11, name: "Enviar mensaje", icon: "✉️", category: "Eventos", color: "#ffbf00", shadow: "#cc9900" },

    // Control (Naranja #ffab19)
    { id: 12, name: "Por siempre", icon: "♾️", category: "Control", color: "#ffab19", shadow: "#cf8b17" },
    { id: 13, name: "Repetir 10 veces", icon: "🔁", category: "Control", color: "#ffab19", shadow: "#cf8b17" },
    { id: 14, name: "Si ... entonces", icon: "🔀", category: "Control", color: "#ffab19", shadow: "#cf8b17" },
    { id: 15, name: "Crear clon", icon: "👯", category: "Control", color: "#ffab19", shadow: "#cf8b17" },

    // Sensores (Celeste #5cb1d6)
    { id: 16, name: "¿Tocando color?", icon: "🎨", category: "Sensores", color: "#5cb1d6", shadow: "#3d8eb3" },
    { id: 17, name: "Preguntar nombre", icon: "❓", category: "Sensores", color: "#5cb1d6", shadow: "#3d8eb3" },

    // Operadores (Verde #59c059)
    { id: 18, name: "Número al azar", icon: "🎰", category: "Operadores", color: "#59c059", shadow: "#389438" },

    // Variables (Naranja oscuro #ff8c1a)
    { id: 19, name: "Puntos +1", icon: "⭐", category: "Variables", color: "#ff8c1a", shadow: "#cc6600" },

    // Personaje Principal (Coral #ff6680)
    { id: 20, name: "Objeto Gato", icon: "🐱", category: "Sprite", color: "#ff6680", shadow: "#cc3352" }
];

const board = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const pairsDisplay = document.getElementById('pairs');
const restartBtn = document.getElementById('restart-btn');
const winModal = document.getElementById('win-modal');
const finalMovesDisplay = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initGame() {
    board.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    
    movesDisplay.textContent = moves;
    pairsDisplay.textContent = `0 / ${scratchItems.length}`;
    winModal.classList.add('hidden');

    const deck = shuffle([...scratchItems, ...scratchItems]);

    deck.forEach((item) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = item.id;

        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back" style="--cat-color: ${item.color}; --cat-shadow: ${item.shadow};">
                <div class="card-icon">${item.icon}</div>
                <div class="card-title">${item.name}</div>
                <div class="card-category">${item.category}</div>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard) return;
    if (card === flippedCards[0]) return;
    if (card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.id === card2.dataset.id;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    flippedCards[0].classList.add('matched');
    flippedCards[1].classList.add('matched');
    matchedPairs++;
    pairsDisplay.textContent = `${matchedPairs} / ${scratchItems.length}`;
    
    resetTurn();

    if (matchedPairs === scratchItems.length) {
        setTimeout(() => {
            finalMovesDisplay.textContent = moves;
            winModal.classList.remove('hidden');
        }, 650);
    }
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        resetTurn();
    }, 900);
}

function resetTurn() {
    [flippedCards, lockBoard] = [[], false];
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

initGame();
