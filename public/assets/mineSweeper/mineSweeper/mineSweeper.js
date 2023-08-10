let boardSize, numMines;

const CLASS_CLICKED = "clicked";
const CLASS_FLAGGED = "flagged";
const CLASS_MINE = "mine";
let board = [];
let gameBoard;
let revealNonMinesCells = 0;
let gameWon = false;
let gameLost = false;
let firstClick = false;
let minesPlaced = 0;

function startGame() {
    createBoard();
    placeMines();
}

function createBoard() {
    // Create the game board dynamically
    gameBoard = document.getElementById("game-board");
    for (let row = 0; row < boardSize; row++) {
        const newRow = document.createElement("tr");
        board.push([]);
        for (let col = 0; col < boardSize; col++) {
            const newCell = document.createElement("td");
            newCell.addEventListener("click", function (event) {
                revealCell(event, row, col);
            });
            newRow.appendChild(newCell);
            board[row].push({
                element: newCell,
                isMine: false,
                isRevealed: false,
            });
        }
        gameBoard.appendChild(newRow);
    }
}

function placeMines() {
    // Randomly place mines on the game board

    while (minesPlaced < numMines) {
        const randomRow = Math.floor(Math.random() * boardSize);
        const randomCol = Math.floor(Math.random() * boardSize);
        if (!board[randomRow][randomCol].isMine && !board[randomRow][randomCol].isRevealed) {
            board[randomRow][randomCol].isMine = true;
            minesPlaced++;
        }
    }
}



function revealCell(event, row, col) {
    const cell = board[row][col];
    if (cell.isRevealed) return;
    if (gameLost || gameWon) {
        return; // Ignore any further clicks if the game is already won or lost
    }
    if (firstClick == false) {
        firstClick = true;
        



        if (cell.isMine) {
            minesPlaced--;
            placeMines(); // Place mines again
            cell.isMine = false; // Remove the mine from the first clicked cell
            revealCell(event, row, col); // Reveal the first clicked cell
        } else {
            // Check if the cell is already revealed
            if (cell.isRevealed) {
                return; // Ignore clicks on already revealed cells
            }

            // Handle left-click
            if (event.button === 0) {
                // Check if the cell is flagged
                if (cell.element.classList.contains(CLASS_FLAGGED)) {
                    return; // Ignore left-clicks on flagged cells
                }

                // Reveal the cell and update the content
                cell.isRevealed = true;
                cell.element.classList.add(CLASS_CLICKED);
                const numAdjacentMines = countAdjacentMines(row, col);
                if (numAdjacentMines > 0) {
                    cell.element.textContent = numAdjacentMines;
                } else {
                    // If the cell has no adjacent mines, recursively reveal adjacent cells
                    const adjacentCells = getAdjacentCells(row, col);
                    for (const adjCell of adjacentCells) {
                        revealCell(event, adjCell.row, adjCell.col);
                    }
                }
                revealNonMinesCells++; // Increment the number of revealed non-mine cells

                // Check if the game is won

                if (revealNonMinesCells === boardSize * boardSize - numMines) {
                    gameWon = true;

                    revealMines();
                }
            }
            // Handle right-click
            else if (event.button === 2) {
                if (!cell.isRevealed) {
                    if (cell.element.classList.contains(CLASS_FLAGGED)) {
                        // Unflag the cell
                        cell.element.classList.remove(CLASS_FLAGGED);
                    } else {
                        // Flag the cell
                        cell.element.classList.add(CLASS_FLAGGED);
                    }
                }
            }
        }
    } else {
        if (cell.isMine) {
            // Handle left-click on a mine (game over)
            if (event.button === 0 && !cell.element.classList.contains(CLASS_FLAGGED)) {
                cell.element.classList.add(CLASS_MINE);
                alert("You lost! You clicked on a mine.");
                cell.isRevealed = true;
                revealMines();
                gameLost = true;
            } else if (event.button === 2) {
                if (!cell.isRevealed) {
                    if (cell.element.classList.contains(CLASS_FLAGGED)) {
                        // Unflag the cell
                        cell.element.classList.remove(CLASS_FLAGGED);
                    } else {
                        // Flag the cell
                        cell.element.classList.add(CLASS_FLAGGED);
                    }
                }
            }
        } else {
            // Check if the cell is already revealed
            if (cell.isRevealed) {
                return; // Ignore clicks on already revealed cells
            }

            // Handle left-click
            if (event.button === 0) {
                // Check if the cell is flagged
                if (cell.element.classList.contains(CLASS_FLAGGED)) {
                    return; // Ignore left-clicks on flagged cells
                }

                // Reveal the cell and update the content
                cell.isRevealed = true;
                cell.element.classList.add(CLASS_CLICKED);
                const numAdjacentMines = countAdjacentMines(row, col);
                if (numAdjacentMines > 0) {
                    cell.element.textContent = numAdjacentMines;
                } else {
                    // If the cell has no adjacent mines, recursively reveal adjacent cells
                    const adjacentCells = getAdjacentCells(row, col);
                    for (const adjCell of adjacentCells) {
                        revealCell(event, adjCell.row, adjCell.col);
                    }
                }
                revealNonMinesCells++; // Increment the number of revealed non-mine cells

                // Check if the game is won

                if (revealNonMinesCells === boardSize * boardSize - numMines) {
                    gameWon = true;

                    revealMines();
                }
            }
            // Handle right-click
            else if (event.button === 2) {
                if (!cell.isRevealed) {
                    if (cell.element.classList.contains(CLASS_FLAGGED)) {
                        // Unflag the cell
                        cell.element.classList.remove(CLASS_FLAGGED);
                    } else {
                        // Flag the cell
                        cell.element.classList.add(CLASS_FLAGGED);
                    }
                }
            }
        }
    }
}

function countAdjacentMines(row, col) {
    let count = 0;
    const adjacentCells = getAdjacentCells(row, col);
    for (const adjCell of adjacentCells) {
        if (board[adjCell.row][adjCell.col].isMine) {
            count++;
        }
    }
    return count;
}

function getAdjacentCells(row, col) {
    const adjacentCells = [];
    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            const newRow = row + i;
            const newCol = col + j;
            if (
                newRow >= 0 &&
                newRow < boardSize &&
                newCol >= 0 &&
                newCol < boardSize
            ) {
                adjacentCells.push({ row: newRow, col: newCol });
            }
        }
    }
    return adjacentCells;
}

function revealMines() {
    // Reveal all mines

    for (let i = 0; i < boardSize; i++) {
        for (let j = 0; j < boardSize; j++) {
            if (
                board[i][j].isMine &&
                board[i][j].element.classList.contains(CLASS_FLAGGED)
            ) {
                board[i][j].element.classList.remove(CLASS_FLAGGED);
                board[i][j].element.classList.add(CLASS_MINE);
                board[i][j].isRevealed = true;
            }else if (board[i][j].isMine){
                board[i][j].element.classList.add(CLASS_MINE);
                board[i][j].isRevealed = true;
            }
        }
    }

    if (gameLost) {
        alert("You lost! You clicked on a mine.");
    } else if (gameWon) {
        alert("You won! You revealed all non-mine cells.");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // Start the game
    boardSize = localStorage.getItem("boardSize");
    if (boardSize == null || boardSize == undefined) {
        boardSize = 10;
    }

    numMines = (boardSize * boardSize) / 10;
    numMines = Math.floor(numMines);
    startGame();

    // Add event listener for mousedown to handle left-click and right-click
    gameBoard.addEventListener("mousedown", function (event) {

        revealCell(
            event,
            event.target.parentNode.rowIndex,
            event.target.cellIndex
        );
        
        
    });

    // Add event listener for contextmenu to prevent the default behavior
    gameBoard.addEventListener("contextmenu", function (event) {
        event.preventDefault();
    });
});



