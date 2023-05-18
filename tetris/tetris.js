        // JavaScript code for the game

        // Constants for block colors and shapes
        const COLORS = ['cyan', 'blue', 'orange', 'yellow', 'lime', 'purple', 'red'];
        const SHAPES = [
            [[1, 1, 1, 1]],
            [[1, 1, 1], [0, 0, 1]],
            [[1, 1, 1], [1, 0, 0]],
            [[1, 1], [1, 1]],
            [[0, 1, 1], [1, 1, 0]],
            [[1, 1, 1], [0, 1, 0]],
            [[1, 1, 0], [0, 1, 1]]
        ];

        // Variables for game state
        let board = [];
        let currentBlock = {};
        let intervalId;

        // Function to initialize the game board
        function initializeBoard() {
            board = Array.from({ length: 20 }, () => Array(10).fill(0));
        }

        // Function to create a new random block
        function createBlock() {
            const shapeIndex = Math.floor(Math.random() * SHAPES.length);
            const colorIndex = Math.floor(Math.random() * COLORS.length);

            currentBlock = {
                shape: SHAPES[shapeIndex],
                color: COLORS[colorIndex],
                row: 0,
                col: 3
            };
        }

        // Function to draw the game board
        function drawBoard() {
            const gameBoard = document.getElementById('game-board');
            gameBoard.innerHTML = '';

            board.forEach((row, rowIndex) => {
                row.forEach((cell, colIndex) => {
                    if (cell) {
                        const block = document.createElement('div');
                        block.className = `block block-${COLORS[cell - 1]}`;
                        block.style.top = `${rowIndex * 20}px`;
                        block.style.left = `${colIndex * 20}px`;
                        gameBoard.appendChild(block);
                    }
                });
            });

            currentBlock.shape.forEach((row, rowIndex) => {
                row.forEach((cell, colIndex) => {
                    if (cell) {
                        const block = document.createElement('div');
                        block.className = `block block-${currentBlock.color}`;
                        block.style.top = `${(rowIndex + currentBlock.row) * 20}px`;
                        block.style.left = `${(colIndex + currentBlock.col) * 20}px`;
                        gameBoard.appendChild(block);
                    }
                });
            });
        }

        // Function to move the current block down
        function moveDown() {
            currentBlock.row++;
            if (checkCollision()) {
                currentBlock.row--;
                placeBlock();
                createBlock();
                if (checkCollision()) {
                    clearInterval(intervalId);
                    alert('Game Over!');
                }
            }
        }

        // Function to move the current block left
        function moveLeft() {
            currentBlock.col--;
            if (checkCollision()) {
                currentBlock.col++;
            }
        }

        // Function to move the current block right
        function moveRight() {
            currentBlock.col++;
            if (checkCollision()) {
                currentBlock.col--;
            }
        }

        // Function to rotate the current block
        function rotateBlock() {
            const rotatedShape = [];
            const rows = currentBlock.shape.length;
            const cols = currentBlock.shape[0].length;

            for (let col = 0; col < cols; col++) {
                const newRow = [];
                for (let row = rows - 1; row >= 0; row--) {
                    newRow.push(currentBlock.shape[row][col]);
                }
                rotatedShape.push(newRow);
            }

            currentBlock.shape = rotatedShape;

            if (checkCollision()) {
                // Rotate back if there's a collision
                for (let col = 0; col < cols; col++) {
                    const newRow = [];
                    for (let row = 0; row < rows; row++) {
                        newRow.push(currentBlock.shape[row][col]);
                    }
                    rotatedShape.push(newRow);
                }
                currentBlock.shape = rotatedShape;
            }
        }

        // Function to check if there's a collision
        function checkCollision() {
            const shape = currentBlock.shape;
            const row = currentBlock.row;
            const col = currentBlock.col;

            for (let rowIndex = 0; rowIndex < shape.length; rowIndex++) {
                for (let colIndex = 0; colIndex < shape[0].length; colIndex++) {
                    if (
                        shape[rowIndex][colIndex] &&
                        (row + rowIndex >= board.length ||
                            col + colIndex < 0 ||
                            col + colIndex >= board[0].length ||
                            board[row + rowIndex][col + colIndex])
                    ) {
                        return true;
                    }
                }
            }

            return false;
        }

        // Function to place the current block on the game board
        function placeBlock() {
            const shape = currentBlock.shape;
            const row = currentBlock.row;
            const col = currentBlock.col;

            for (let rowIndex = 0; rowIndex < shape.length; rowIndex++) {
                for (let colIndex = 0; colIndex < shape[0].length; colIndex++) {
                    if (shape[rowIndex][colIndex]) {
                        board[row + rowIndex][col + colIndex] = COLORS.indexOf(currentBlock.color) + 1;
                    }
                }
            }

            clearLines();
        }

        // Function to clear completed lines
        function clearLines() {
            for (let rowIndex = board.length - 1; rowIndex >= 0; rowIndex--) {
                if (board[rowIndex].every(cell => cell !== 0)) {
                    board.splice(rowIndex, 1);
                    board.unshift(Array(10).fill(0));
                }
            }
        }

        // Function to start the game
        function startGame() {
            initializeBoard();
            createBlock();
            drawBoard();
            intervalId = setInterval(() => {
                moveDown();
                drawBoard();
            }, 500);
        }

        // Event listeners for keyboard controls
        document.addEventListener('keydown', event => {
            switch (event.code) {
                case 'ArrowLeft':
                    moveLeft();
                    break;
                case 'ArrowRight':
                    moveRight();
                    break;
                case 'ArrowDown':
                    moveDown();
                    break;
                case 'ArrowUp':
                    rotateBlock();
                    break;
            }
            drawBoard();
        });

        // Start the game when the page loads
        document.addEventListener('DOMContentLoaded', startGame);