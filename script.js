
const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");
const newGameBtn = document.getElementById("newGameBtn");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

const playerX = document.getElementById("playerX");
const playerO = document.getElementById("playerO");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

let scores = {
    X: 0,
    O: 0
};

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle cell clicks
cells.forEach((cell, index) => {

    cell.addEventListener("click", () => {

        if (board[index] !== "" || !gameActive) {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());
        cell.disabled = true;

        checkWinner();

    });

});

// Check winning conditions
function checkWinner() {

    let winningCombination = null;

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            winningCombination = combination;
            break;
        }
    }

    if (winningCombination) {

        gameActive = false;

        winningCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;

        scores[currentPlayer]++;

        updateScore();

        return;
    }

    // Check for draw
    if (!board.includes("")) {

        gameActive = false;

        statusText.textContent = "🤝 It's a Draw!";

        return;
    }

    // Switch player
    switchPlayer();

}

// Switch turns
function switchPlayer() {

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    playerX.classList.toggle("active", currentPlayer === "X");
    playerO.classList.toggle("active", currentPlayer === "O");

}

// Update scoreboard
function updateScore() {

    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;

}

// Restart current round
function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";
        cell.disabled = false;

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });

    statusText.textContent = "Player X's Turn";

    playerX.classList.add("active");
    playerO.classList.remove("active");

}

// Start a completely new game
function newGame() {

    scores = {
        X: 0,
        O: 0
    };

    updateScore();

    restartGame();

}

// Button events
restartBtn.addEventListener("click", restartGame);

newGameBtn.addEventListener("click", newGame);
