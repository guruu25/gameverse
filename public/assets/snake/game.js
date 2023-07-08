const socket = io('http://localhost:4000');
let roomCode;

// Create room form
const createRoomForm = document.querySelector('#create-room-form');
createRoomForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Get the selected room type
    const roomType = createRoomForm.querySelector('#room-type').value;

    // Emit a 'create room' event to the server
    socket.emit('create room', { roomType });
});

// Join room form
const joinRoomForm = document.querySelector('#join-room-form');
joinRoomForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Get the entered room code
    const roomCode = joinRoomForm.querySelector('#room-code').value;

    // Emit a 'join room' event to the server
    socket.emit('join room', { roomCode });
});

// Play button
const playButton = document.querySelector('#play-button');
playButton.addEventListener('click', () => {
    // Emit a 'play' event to the server
    socket.emit('play');
});

// Handle 'room joined' events from the server
socket.on('room joined', (data) => {
    // Show the waiting lobby and update the room code and player list
    const waitingLobby = document.querySelector('#waiting-lobby');
    waitingLobby.style.display = 'block';

    const lobbyRoomCode = document.querySelector('#lobby-room-code');
    lobbyRoomCode.textContent = data.roomCode;

    const playerList = document.querySelector('#player-list');
    playerList.innerHTML = '';
    for (const player of data.players) {
        const playerItem = document.createElement('li');
        playerItem.textContent = player;
        playerList.appendChild(playerItem);
    }

    // Show or hide the start button based on whether or not the client is the host of the room
    const startButton = document.querySelector('#start-button');
    if (socket.id === data.isHost) { // Check if the socket.id of the client is equal to the isHost property received from the server
        startButton.style.display = 'block';
    } else {
        startButton.style.display = 'none';
    }
    roomCode = data.roomCode;
});


// Public room list
const publicRoomList = document.querySelector('#public-room-list');

// Function to update the public room list
function updatePublicRoomList(publicRooms) {
    publicRoomList.innerHTML = '';
    for (const room of publicRooms) {
        const roomItem = document.createElement('li');
        roomItem.textContent = `Room Code: ${room.roomCode} | Players: ${room.players.length}`;
        publicRoomList.appendChild(roomItem);
    }
}

// Handle 'public rooms' events from the server
socket.on('public rooms', (data) => {
    // Update the public room list with the received data
    updatePublicRoomList(data.publicRooms);
});


// for start game
const startButton = document.querySelector('#start-button');
startButton.addEventListener('click', () => {
    // Emit a 'start game' event to the server
    socket.emit('start game', { roomCode });
});


let gameStarted = false;
socket.on('start game', (data) => {
    console.log("in game.js start");
    if (!gameStarted) {
        gameStarted = true;
        // Create an iframe element and set its src attribute to the URL of the snake.html page
        const iframe = document.createElement('iframe');
        iframe.src = 'snake.html';

        // Add CSS styles to the iframe element
        iframe.style.width = '1500px';
        iframe.style.height = '700px';
        iframe.style.overflow = 'auto';
        iframe.style.display = 'block';
        iframe.style.border = 'none';
        // Append the iframe element to the document body
        document.body.appendChild(iframe);
        iframe.onload = function () {
            iframe.contentWindow.runSnakeGame(socket, roomCode);
        }
    }
});



