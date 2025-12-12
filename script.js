const board = document.getElementById('gameBoard');
const timerEl = document.getElementById('timer');
const movesEl = document.getElementById('moves');
const scoreEl = document.getElementById('score');
const resetBtn = document.getElementById('resetBtn');

let cards = [];
let flippedCards = [];
let moves = 0;
let score = 0;
let timer;
let seconds = 0;

function startTimer() {
  clearInterval(timer);
  seconds = 0;
  timerEl.textContent = '00:00';
  timer = setInterval(() => {
    seconds++;
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function generateCards() {
  // Cambié a emojis de animales
  const symbols = ['🐶','🐱','🦊','🐼','🐸','🦁','🐵','🐰'];
  cards = [...symbols, ...symbols];
  shuffle(cards);
  board.innerHTML = '';
  cards.forEach(symbol => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.symbol = symbol;
    card.textContent = '';
    card.addEventListener('click', () => flipCard(card));
    board.appendChild(card);
  });
  moves = 0;
  score = 0;
  movesEl.textContent = moves;
  scoreEl.textContent = score;
  startTimer();
}

function flipCard(card) {
  if (card.classList.contains('flipped') || flippedCards.length >= 2) return;
  card.classList.add('flipped');
  card.textContent = card.dataset.symbol;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesEl.textContent = moves;
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.symbol === card2.dataset.symbol) {
    score++;
    scoreEl.textContent = score;
    flippedCards = [];
  } else {
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      card1.textContent = '';
      card2.textContent = '';
      flippedCards = [];
    }, 800);
  }
}

resetBtn.addEventListener('click', generateCards);

generateCards();
