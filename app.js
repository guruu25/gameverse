const express = require('express');
const path = require('path');
const createHttpError = require('http-errors');
const friendsRouter = require('./routers/friends');
const usersRouter = require('./routers/users');
const recordsRouter = require('./routers/records');
const scoresRouter = require('./routers/scores');
const settingsRouter = require('./routers/settings');
const chatRouter = require('./routers/chat');

const app = express();
//socket-io
const http = require('http').Server(app);
const io = require('socket.io')(http, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

// Room data
const rooms = {};
io.on('connection', (socket) => {
    console.log('a user connected');

    // Handle chat message events
    socket.on('chat message', (msg) => {
        // Broadcast the received message to all connected clients
        io.emit('chat message', msg);
    });
    // Handle 'create room' events
    socket.on('create room', (data) => {
        // Generate a unique room code
        const roomCode = generateRoomCode();

        // Create a new room
        rooms[roomCode] = {
            type: data.roomType,
            players: [socket.id],
            host: socket.id // Store the socket.id of the client that created the room as the host
        };

        // Join the room
        socket.join(roomCode);

        // Emit a 'room joined' event to the client
        io.to(roomCode).emit('room joined', {
            roomCode,
            players: rooms[roomCode].players,
            isHost: socket.id === rooms[roomCode].host // Include a flag indicating whether or not the client is the host of the room
        });


        // If the room is public, emit a 'public rooms' event to all connected clients
        if (data.roomType === 'public') {
            const publicRooms = getPublicRooms();
            io.emit('public rooms', { publicRooms });
        }
    });


    // Handle 'join room' events
    socket.on('join room', (data) => {
        const roomCode = data.roomCode;

        // Check if the room exists
        if (!rooms[roomCode]) {
            // Emit an error event to the client
            socket.emit('error', { message: 'Room not found' });
            return;
        }

        // Add the player to the room
        rooms[roomCode].players.push(socket.id);

        // Join the room
        socket.join(roomCode);

        // Emit a 'room joined' event to all clients in the room
        io.to(roomCode).emit('room joined', {
            roomCode,
            players: rooms[roomCode].players,
            isHost: rooms[roomCode].host // Pass the host property of the room data instead of checking if the current client is the host
        });
    });



    // Handle 'play' events
    socket.on('play', () => {
        // Get a list of all public rooms
        const publicRooms = getPublicRooms();

        // Check if there are any public rooms available
        if (publicRooms.length > 0) {
            // Choose a random public room
            const randomRoom = publicRooms[Math.floor(Math.random() * publicRooms.length)];

            // Add the player to the room
            rooms[randomRoom.roomCode].players.push(socket.id);

            // Join the room
            socket.join(randomRoom.roomCode);

            // Emit a 'room joined' event to all clients in the room
            io.to(randomRoom.roomCode).emit('room joined', {
                roomCode: randomRoom.roomCode,
                players: rooms[randomRoom.roomCode].players
            });
        } else {
            // No public rooms available, emit an error event to the client
            socket.emit('error', { message: 'No public rooms available' });
        }
    });

    // for start game
    socket.on('start game', (data) => {
        const roomCode = data.roomCode;
        // Emit a 'start game' event to all clients in the room
        io.to(roomCode).emit('start game', { roomCode });

    });

});


// Helper function to generate a unique room code
function generateRoomCode() {
    let roomCode = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < 6; i++) {
        roomCode += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return roomCode;
}

// Helper function to get all public rooms
function getPublicRooms() {
    return Object.entries(rooms)
        .filter(([roomCode, roomData]) => roomData.type === 'public')
        .map(([roomCode, roomData]) => ({ roomCode, players: roomData.players }));
}

http.listen(4000, () => {
    console.log('listening on *:4000');
});

app.use(express.json()); // to process JSON in request body
app.use(express.static("public"));

app.use('/api/friends', friendsRouter);
app.use('/api/user', friendsRouter);
app.use('/api/messages', chatRouter);

//linking to records
//choi loon said that this is just a route to the router when using the router it would add things like /:userid/:gamerid making this the link

app.use("/api/highscore", recordsRouter);



//linking to records 
//choi loon said that this is just a route to the router when using the router it would add things like /:userid/:gamerid making this the link 

app.use('/api/highscore', recordsRouter);
app.use('/api/records', scoresRouter);



app.use('/api/update', usersRouter);
// POST /api/register
app.use("/api/register", usersRouter); // for registering
app.use("/", usersRouter); // for delete
app.use("/api/login", usersRouter); // for login

app.use("/api/register", usersRouter);
app.use("/api/delete", usersRouter);
app.use("/api/login", usersRouter);
app.use("/api/profile", usersRouter);
app.use("/api/update", usersRouter);

app.use("/api/users", usersRouter);

app.use("/api/settings", settingsRouter);


app.use('/api/settings', settingsRouter)



app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '/public/main.html'));
});

app.use((req, res, next) =>
  next(
    createHttpError(404, `Resource ${req.method} ${req.originalUrl} Not Found`)
  )
);

// Error handler
// eslint-disable-next-line no-unused-vars
app.use(function (err, req, res, next) {
  console.log(err);
  return res
    .status(err.status || 500)
    .json({ error: err.message || "Unknown Server Error!" });
});

module.exports = app;
