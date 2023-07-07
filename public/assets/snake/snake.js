function runSnakeGame(socket, roomCode) {
  console.log("RUn snake game")
  const board = document.querySelector("#board1");
  const display = board.getContext("2d");
  const displayScore = document.querySelector("#score");
  const resetBtn = document.querySelector("#reset");
  const gameBoardWidth = board.width;
  const gameBoardHeight = board.height;
  const boardBackground = "white";
  const snakeColor = "green";
  const snakeBorder = "black";
  const foodColor = "red";
  const unitSize = 25;
  let currentDirection;

  // Handle 'game state' events from the server
  socket.on('game state', (data) => {
    console.log("here 1");
    // Clear the game board
    clearBoard();

    // Render the food
    drawFood(data.food.x, data.food.y);

    // Render each player's snake
    drawSnakes(data);

    // Render the power-ups
    for (const powerUp of data.powerUps) {
      drawPowerUp(powerUp);
    }

    currentDirection = data.players[socket.id].direction;
  });

  function clearBoard() {
    display.fillStyle = boardBackground;
    display.fillRect(0, 0, gameBoardWidth, gameBoardHeight);
  }

  function drawFood(x, y) {
    display.fillStyle = foodColor;
    display.fillRect(x, y, unitSize, unitSize);
  }
  function drawSnakes(gameState) {
    for (const playerId in gameState.players) {
      const player = gameState.players[playerId];
      console.log(player.position); // Log the player's position to the console
      drawSnake(player.position);
    }
  }


  function drawSnake(position) {
    display.fillStyle = snakeColor;
    display.strokeStyle = snakeBorder;
    position.forEach((snakePart) => {
      display.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
      display.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);
    });
  }

  function drawPowerUp(powerUp) {
    switch (powerUp.type) {
      case 'stun':
        display.fillStyle = 'blue';
        break;
      case 'doubleScore':
        display.fillStyle = 'yellow';
        break;
      case 'invincibility':
        display.fillStyle = 'purple';
        break;
    }
    display.fillRect(powerUp.x, powerUp.y, unitSize, unitSize);
  }


  function changeDirection(event) {
    const keyPressed = event.keyCode;
    const LEFT = 37;
    const UP = 38;
    const RIGHT = 39;
    const DOWN = 40;

    let newDirection;
    switch (keyPressed) {
      case LEFT:
        if (currentDirection !== 'right') {
          newDirection = 'left';
        }
        break;
      case UP:
        if (currentDirection !== 'down') {
          newDirection = 'up';
        }
        break;
      case RIGHT:
        if (currentDirection !== 'left') {
          newDirection = 'right';
        }
        break;
      case DOWN:
        if (currentDirection !== 'up') {
          newDirection = 'down';
        }
        break;
    }

    // Emit a 'change direction' event to the server
    if (newDirection) {
      socket.emit('change direction', { roomCode, newDirection });
    }
  }
  document.addEventListener('keydown', changeDirection);

  document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
      socket.emit('speed up', { roomCode, playerId: socket.id });
    }
  });

  document.addEventListener('keyup', (event) => {
    if (event.code === 'Space') {
      socket.emit('slow down', { roomCode, playerId: socket.id });
    }
  });

}
