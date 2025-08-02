const choices = ['rock', 'paper', 'scissors'];
const playerDisplay = document.querySelector('#playerChoiceResult');
const computerDisplay = document.querySelector('#computerChoiceResult');
const resultDisplay = document.querySelector('#result');

const computerPointsDisplay = document.querySelector('#computerpt');
const playerPointsDisplay = document.querySelector('#playerpt');


let playerScore = 0;
let computerScore = 0;


function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    let result = '';
    
    // --- Determine Winner ---
    if (playerChoice === computerChoice) {
        result = "It's a tie!";
    } else {
        switch (playerChoice) {
            case 'rock':
                result = (computerChoice === 'scissors') ? 'You win!' : 'You lose!';
                break;
            case 'paper':
                result = (computerChoice === 'rock') ? 'You win!' : 'You lose!';
                break;
            case 'scissors':
                result = (computerChoice === 'paper') ? 'You win!' : 'You lose!';
                break;
        }
    }
    
    // --- Update Scores and Trigger Animations ---
    if (result === 'You win!') {
        playerScore++;
        // Add animation class to the player's score span
        playerPointsDisplay.classList.add('score-update');
        // Remove the class after the animation ends to allow it to be re-triggered
        setTimeout(() => playerPointsDisplay.classList.remove('score-update'), 300);
    } else if (result === 'You lose!') {
        computerScore++;
        // Add animation class to the computer's score span
        computerPointsDisplay.classList.add('score-update');
        setTimeout(() => computerPointsDisplay.classList.remove('score-update'), 300);
    }
    
    // --- Update UI Text Content ---
    playerDisplay.textContent = playerChoice;
    computerDisplay.textContent = computerChoice;
    resultDisplay.textContent = result;
    playerPointsDisplay.textContent = playerScore;
    computerPointsDisplay.textContent = computerScore;

    // --- Trigger Result Animation by adding the correct class ---
    resultDisplay.classList.remove('result-win', 'result-lose', 'result-tie'); // First, remove any old classes
    
    switch (result) {
        case 'You win!':
            resultDisplay.classList.add('result-win');
            break;
        case 'You lose!':
            resultDisplay.classList.add('result-lose');
            break;
        case 'It\'s a tie!':
            resultDisplay.classList.add('result-tie');
            break;
    }
}