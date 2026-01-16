const fs = require('fs');
const path = require('path');
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const { handleGameEvents, handleDisconnect } = require('./gameLogic');

const app = express();
const server = http.createServer(app);

const IO_ORIGINS = ['http://localhost:3000'];
const io = socketIo(server, {
  cors: {
    origin: IO_ORIGINS,
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Serve React production build if present, otherwise a simple JSON root.
const buildPath = path.join(__dirname, '..', 'front', 'client', 'build');
if (fs.existsSync(buildPath)) {
  app.use(express.static(buildPath));
  // Use '/*' to avoid the known path-to-regexp '*' parsing problem
  app.get('/*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({ status: 'Culture Shock server running (no frontend build found)' });
  });
}

// In-memory store for rooms
const gameRooms = {};

// Socket handlers
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('CREATE_ROOM', (data) => {
    handleGameEvents.createRoom(socket, gameRooms, io, data);
  });

  socket.on('JOIN_ROOM', (payload) => {
    handleGameEvents.joinRoom(socket, gameRooms, io, payload);
  });

  socket.on('START_GAME', (roomCode) => {
    handleGameEvents.startGame(socket, gameRooms, io, roomCode);
  });

  socket.on('SUBMIT_ANSWER', (data) => {
    handleGameEvents.submitAnswer(socket, gameRooms, io, data);
  });

  socket.on('SUBMIT_VOTE', (data) => {
    handleGameEvents.submitVote(socket, gameRooms, io, data);
  });

  socket.on('NEXT_ROUND', (roomCode) => {
    handleGameEvents.nextRound(socket, gameRooms, io, roomCode);
  });

  socket.on('CONTINUE_TO_VOTING', (roomCode) => handleGameEvents.continueToVoting(socket, gameRooms, io, roomCode));
  socket.on('disconnect', () => handleDisconnect(socket, gameRooms, io));
});

// Start server (default port 4000 so it won't conflict with React dev server on 3000)
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`✅ Culture Shock server running on http://localhost:${PORT}`);
  console.log('Waiting for players to connect...');
});

server.on('error', (err) => {
  console.error('Server error:', err && err.code ? err.code : err);
  if (err && err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} already in use. Stop the other process or set PORT env var.`);
  }
});