// Select elements
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

// Game variables
let currentPlayer = 'X';
let gameActive = true;
let gameState = ['', '', '', '', '', '', '', '', ''];

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Update status text
function updateStatus() {
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// Handle cell click
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedIndex = parseInt(
        clickedCell.getAttribute('data-index'),
        10
    );

    // Ignore if already filled or game ended
    if (gameState[clickedIndex] !== '' || !gameActive) {
        return;
    }

    // Update state and UI
    gameState[clickedIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());

    // Check for winner/draw
    checkResult();
}

// Check result
function checkResult() {
    let roundWon = false;
    let winningCells = [];

    for (const condition of winningConditions) {
        const [a, b, c] = condition;

        if (
            gameState[a] !== '' &&
            gameState[a] === gameState[b] &&
            gameState[a] === gameState[c]
        ) {
            roundWon = true;
            winningCells = [a, b, c];
            break;
        }
    }

    // Winner found
    if (roundWon) {
        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
        gameActive = false;

        winningCells.forEach(index => {
            cells[index].classList.add('winner');
        });

        return;
    }

    // Draw
    if (!gameState.includes('')) {
        statusText.textContent = "🤝 It's a Draw!";
        gameActive = false;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();
}

// Restart game
function restartGame() {
    currentPlayer = 'X';
    gameActive = true;
    gameState = ['', '', '', '', '', '', '', '', ''];

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winner');
    });

    updateStatus();
}

// Add event listeners
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

restartBtn.addEventListener('click', restartGame);

// Initialize
updateStatus();