document.addEventListener('DOMContentLoaded', function () {
  const boardSize = 8; // Adjust this value as per your preference
  const numMines = 10; // Adjust this value as per your preference
  let board = [];

  // Create the game board dynamically
  const gameBoard = document.getElementById('game-board');
  for (let row = 0; row < boardSize; row++) {
      const newRow = document.createElement('tr');
      board.push([]);
      for (let col = 0; col < boardSize; col++) {
          const newCell = document.createElement('td');
          newCell.addEventListener('click', function () {
              revealCell(row, col);
          });
          newRow.appendChild(newCell);
          board[row].push({
              element: newCell,
              isMine: false,
              isRevealed: false
          });
      }
      gameBoard.appendChild(newRow);
  }

  // Randomly place mines on the game board
  let minesPlaced = 0;
  while (minesPlaced < numMines) {
      const randomRow = Math.floor(Math.random() * boardSize);
      const randomCol = Math.floor(Math.random() * boardSize);
      if (!board[randomRow][randomCol].isMine) {
          board[randomRow][randomCol].isMine = true;
          minesPlaced++;
      }
  }


  // Function to reveal a cell
  function revealCell(event, row, col) {
      event.preventDefault();
      const cell = board[row][col];
      if (cell.isRevealed) return;

      if (cell.isMine) {
          // Handle left-click on a mine (game over)
          if (event.button === 0 && !cell.element.classList.contains('flagged')) {
              cell.element.classList.add('mine');
              alert('You lost! You clicked on a mine.');
              // Add additional game over logic if needed
          }
          // Ignore right-click on a mine
          else if (event.button === 2) {
            cell.element.classList.add('flagged');

            
            
          }
      } else {
          // Check if the cell is already revealed
          if (cell.isRevealed) {
              return; // Ignore clicks on already revealed cells
          }

          // Handle left-click
          if (event.button === 0) {
              // Check if the cell is flagged
              if (cell.element.classList.contains('flagged')) {
                  return; // Ignore left-clicks on flagged cells
              }

              // Reveal the cell and update the content
              cell.isRevealed = true;
              cell.element.classList.add('clicked');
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
          }
          // Handle right-click
          else if (event.button === 2) {
              if (!cell.isRevealed) {
                  if (cell.element.classList.contains('flagged')) {
                      // Unflag the cell
                      cell.element.classList.remove('flagged');
                  } else {
                      // Flag the cell
                      cell.element.classList.add('flagged');
                  }
              }
          }
      }
  }

  // Add event listener for mousedown to handle left-click and right-click
  gameBoard.addEventListener('mousedown', function (event) {
      revealCell(event, event.target.parentNode.rowIndex, event.target.cellIndex);
  });




  // Add event listener for contextmenu to prevent the default behavior
  gameBoard.addEventListener('contextmenu', function (event) {
      event.preventDefault();
  });

  // Function to count the number of adjacent mines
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

  // Function to get adjacent cells
  function getAdjacentCells(row, col) {
      const adjacentCells = [];
      for (let i = -1; i <= 1; i++) {
          for (let j = -1; j <= 1; j++) {
              const newRow = row + i;
              const newCol = col + j;
              if (newRow >= 0 && newRow < boardSize && newCol >= 0 && newCol < boardSize) {
                  adjacentCells.push({ row: newRow, col: newCol });
              }
          }
      }
      return adjacentCells;
  }
});
