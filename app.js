// Generate a random target number between 1 and 10
let targetNumber = Math.floor(Math.random() * 10) + 1;
console.log(targetNumber);

// Track number of attempts and previous guesses
let attempts = 0;
let previousGuesses = [];

// Get DOM elements
const guessInput = document.getElementById('guessInput');
const submitGuess = document.getElementById('submitGuess');
const attemptsDisplay = document.getElementById('attempts');
const previousGuessesDisplay = document.getElementById('previousGuesses');
const resetBtn = document.getElementById('resetBtn');

// Handle guess submission
submitGuess.addEventListener('click', () => {
  const guess = Number(guessInput.value);

  // Validate input
  if (!guess || guess < 1 || guess > 100) {
    return;
  }

  // Update attempts and previous guesses
  attempts++;
  previousGuesses.push(guess);
  attemptsDisplay.textContent = `Attempts: ${attempts}`;
  previousGuessesDisplay.textContent = `Previous Guesses: ${previousGuesses.join(', ')}`;

  // Check guess against target number
  if (guess === targetNumber) {
    gameOver();
  }

  // Reset input field
  guessInput.value = '';
  guessInput.focus();
});

// Handle game reset
resetBtn.addEventListener('click', resetGame);

// Disable input and show reset button when game is over
function gameOver() {
  guessInput.disabled = true;
  submitGuess.disabled = true;
  resetBtn.classList.remove('hidden');
}

// Reset game state and UI
function resetGame() {
  targetNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  previousGuesses = [];
  guessInput.disabled = false;
  submitGuess.disabled = false;
  attemptsDisplay.textContent = 'Attempts: 0';
  previousGuessesDisplay.textContent = 'Previous Guesses: None';
  resetBtn.classList.add('hidden');
  guessInput.value = '';
  guessInput.focus();
}
