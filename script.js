const guessInput = document.getElementById('guessInput');
const checkBtn = document.getElementById('checkBtn');
const newGameBtn = document.getElementById('newGameBtn');
const message = document.getElementById('message');
const attemptCount = document.getElementById('attemptCount');

let secretNumber = 0;
let attempts = 0;

function startNewGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptCount.textContent = attempts;
  guessInput.value = '';
  guessInput.focus();
  setMessage('Make a guess to start the game.', '');
}

function setMessage(text, type) {
  message.textContent = text;
  message.className = 'message';

  if (type) {
    message.classList.add(type);
  }
}

function checkGuess() {
  const userGuess = guessInput.value.trim();

  if (userGuess === '') {
    setMessage('Please enter a number.', 'error');
    return;
  }

  const guessNumber = Number(userGuess);

  if (!Number.isFinite(guessNumber) || !Number.isInteger(guessNumber)) {
    setMessage('Please enter a valid whole number.', 'error');
    return;
  }

  if (guessNumber < 1 || guessNumber > 100) {
    setMessage('Please enter a number between 1 and 100.', 'error');
    return;
  }

  attempts += 1;
  attemptCount.textContent = attempts;

  if (guessNumber < secretNumber) {
    setMessage('Low', 'warning');
  } else if (guessNumber > secretNumber) {
    setMessage('High', 'warning');
  } else {
    setMessage(`Correct! You guessed the number in ${attempts} attempt${attempts === 1 ? '' : 's'}.`, 'success');
  }

  guessInput.select();
}

checkBtn.addEventListener('click', checkGuess);
newGameBtn.addEventListener('click', startNewGame);

guessInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    checkGuess();
  }
});

startNewGame();
