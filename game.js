
let player = "O";
let computer = "X";
let GameActive = true;

let cells = document.querySelectorAll(".cell");

function playClick(cellId) {

    if (GameActive === false || player !== "O") {
        return;
    }

    let cell = document.getElementById(cellId);

    if (cell.innerHTML !== "") {
        return;
    }

    // Player move
    cell.innerHTML = player;

    if (checkWinner("O")) {
        endGame("You Win!");
        return;
    }

    if (checkDraw()) {
        endGame("Match Draw!");
        return;
    }

    document.getElementById("result").innerHTML =
        "Computer's Turn...";

    // Computer move
    setTimeout(computerMove, 500);
}


function computerMove() {

    if (!GameActive) {
        return;
    }

    let emptyCells = [...cells].filter(cell => cell.innerHTML === "");

    // First priority: Win if possible
    let move = findBestMove("X");

    // Second priority: Block player
    if (move === -1) {
        move = findBestMove("O");
    }

    // Third priority: Take center
    if (move === -1 && cells[4].innerHTML === "") {
        move = 4;
    }

    // Fourth priority: Choose a random empty cell
    if (move === -1) {
        let randomIndex = Math.floor(Math.random() * emptyCells.length);
        move = [...cells].indexOf(emptyCells[randomIndex]);
    }

    cells[move].innerHTML = computer;

    if (checkWinner("X")) {
        endGame("Computer Wins!");
        return;
    }

    if (checkDraw()) {
        endGame("Match Draw!");
        return;
    }

    document.getElementById("result").innerHTML = "Your Turn (O)";
}


function findBestMove(symbol) {

    let winPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let pattern of winPatterns) {

        let values = pattern.map(index => cells[index].innerHTML);

        let count = values.filter(value => value === symbol).length;
        let empty = pattern.filter(index => cells[index].innerHTML === "");

        if (count === 2 && empty.length === 1) {
            return empty[0];
        }
    }

    return -1;
}


function checkWinner(symbol) {

    let winPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let pattern of winPatterns) {

        if (
            cells[pattern[0]].innerHTML === symbol &&
            cells[pattern[1]].innerHTML === symbol &&
            cells[pattern[2]].innerHTML === symbol
        ) {
            return true;
        }
    }

    return false;
}


function checkDraw() {

    return [...cells].every(cell => cell.innerHTML !== "");
}


function endGame(message) {

    GameActive = false;

    document.getElementById("result").innerHTML = message;
}


function resetGame() {

    cells.forEach(cell => {
        cell.innerHTML = "";
    });

    player = "O";
    GameActive = true;

    document.getElementById("result").innerHTML = "Your Turn (O)";
}
