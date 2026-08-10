// --- GAME STATE VARIABLES ---
let randomNumber;
let guessCount = 0;
let isGameOver = false;

// --- DOM ELEMENTS ---
const guessInput = document.getElementById('guess-input');
const feedbackMsg = document.getElementById('feedback-msg');
const guessCountDisplay = document.getElementById('guess-count');
const highScoreDisplay = document.getElementById('high-score');
const guessBtn = document.getElementById('guess-btn');
const resetBtn = document.getElementById('reset-btn');
const clearScoreBtn = document.getElementById('clear-score-btn');
 
// --- INITIALIZATION ---
updateHighScoreDisplay();
initGame();

function initGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    guessCount = 0;
    isGameOver = false;
    
    // UI Reset
    guessInput.value = '';
    guessInput.disabled = false;
    guessBtn.disabled = false;
    
    // Hide Play Again button
    resetBtn.classList.add('hidden');
    resetBtn.classList.remove('visible');

    guessCountDisplay.textContent = '0';
    
    // Reset feedback styling
    feedbackMsg.textContent = 'Start guessing to see hints! ';
    resetFeedbackClasses();
    feedbackMsg.classList.add('feedback-default');
    
    // Automatically focus on the input so you can start typing immediately!
    guessInput.focus();
}

// Helper function to remove old feedback classes
function resetFeedbackClasses() {
    feedbackMsg.className = 'feedback';
}

// --- GAME PLAY LOGIC ---
function checkGuess() {
    if (isGameOver) return;

    const userGuess = parseInt(guessInput.value);

    // Input Validation
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        feedbackMsg.textContent = ' Please enter a number between 1 and 100!';
        resetFeedbackClasses();
        feedbackMsg.classList.add('feedback-error');
        return;
    }

    guessCount++;
    guessCountDisplay.textContent = guessCount;

    // Hint Logic
    if (userGuess === randomNumber) {
        handleWin();
    } else if (userGuess < randomNumber) {
        feedbackMsg.textContent = 'Too low! Try a higher number.';
        resetFeedbackClasses();
        feedbackMsg.classList.add('feedback-low');
        guessInput.value = '';
        guessInput.focus();
    } else {
        feedbackMsg.textContent = ' Too high! Think again.';
        resetFeedbackClasses();
        feedbackMsg.classList.add('feedback-high');
        guessInput.value = '';
        guessInput.focus();
    }
}

// --- WINNING AND SCORE TRACKING ---
function handleWin() {
    isGameOver = true;
    feedbackMsg.textContent = ` Correct! The number was ${randomNumber}! `;
    
    resetFeedbackClasses();
    feedbackMsg.classList.add('feedback-correct', 'bounce');
    
    guessInput.disabled = true;
    guessBtn.disabled = true;

    // Reveal Play Again button
    resetBtn.classList.remove('hidden');
    resetBtn.classList.add('visible');

    // High Score Storage
    const savedHighScore = localStorage.getItem('highScore');

    if (savedHighScore === null || guessCount < parseInt(savedHighScore)) {
        localStorage.setItem('highScore', guessCount);
        feedbackMsg.innerHTML += `<br> New High Score Set!`;
        updateHighScoreDisplay();
    }
}

function updateHighScoreDisplay() {
    const savedHighScore = localStorage.getItem('highScore');
    if (savedHighScore !== null) {
        highScoreDisplay.textContent = `${savedHighScore} guesses`;
    } else {
        highScoreDisplay.textContent = 'None yet';
    }
}


function clearHighScore() {
    localStorage.removeItem('highScore');
    updateHighScoreDisplay();
    initGame(); 
}


guessBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', initGame);
clearScoreBtn.addEventListener('click', clearHighScore);


guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkGuess();
    }
});


//introduce game over after 7 