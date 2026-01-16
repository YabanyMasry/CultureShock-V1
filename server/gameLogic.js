const scenarios = require('./scenarios');

// Utility helpers for username handling
function normalizeKeyName(name) {
  return String(name || '')
    .trim()
    .toLowerCase();
}

function isValidDisplayName(name) {
  if (typeof name !== 'string') return false;
  const trimmed = name.trim();
  return trimmed.length >= 2 && trimmed.length <= 24;
}

function sanitizeDisplayName(name) {
  const trimmed = String(name || '').trim();
  // Basic sanitization: allow letters, numbers, space, - _ .
  const cleaned = trimmed.replace(/[^a-zA-Z0-9 _.\-]/g, '');
  return cleaned.slice(0, 24);
}

function generateRoomCode(existing = {}) {
  let code;
  do {
    code = Math.random().toString(36).substring(2, 8).toUpperCase();
  } while (existing[code]);
  return code;
}

// Room now stores players by username key
function initializeRoom(hostUsernameKey, hostDisplayName, hostSocketId) {
  return {
    hostUsername: hostUsernameKey,
    players: {
      [hostUsernameKey]: {
        socketId: hostSocketId,
        displayName: hostDisplayName,
        connected: true,
        score: 0
      }
    },
    status: 'waiting',
    currentRound: 0,
    currentScenario: null,
    answers: {},
    answerOrder: [],
    answerMap: {},
    votes: {},
    roundsPlayed: 0
  };
}

function getPlayersList(room) {
  return Object.entries(room.players).map(([usernameKey, p]) => ({
    username: p.displayName,
    usernameKey,
    connected: !!p.connected,
    isHost: usernameKey === room.hostUsername,
    score: p.score || 0
  }));
}

function getConnectedUsernames(room) {
  return Object.entries(room.players)
    .filter(([, p]) => p.connected)
    .map(([k]) => k);
}

function getConnectedCount(room) {
  return getConnectedUsernames(room).length;
}

const handleGameEvents = {
  createRoom: (socket, gameRooms, io, data) => {
    const rawName = (data && (data.username || data.name)) || `Host-${socket.id.slice(-4)}`;
    const displayName = isValidDisplayName(rawName)
      ? sanitizeDisplayName(rawName)
      : `Host-${socket.id.slice(-4)}`;
    const usernameKey = normalizeKeyName(displayName);

    const roomCode = generateRoomCode(gameRooms);
    const room = initializeRoom(usernameKey, displayName, socket.id);

    gameRooms[roomCode] = room;

    socket.join(roomCode);
    socket.roomCode = roomCode;
    socket.usernameKey = usernameKey;

    socket.emit('ROOM_CREATED', {
      roomCode,
      playerId: socket.id,
      username: displayName,
      usernameKey
    });

    io.to(roomCode).emit('ROOM_STATE', { players: getPlayersList(room) });

    console.log(`Room created: ${roomCode} by ${displayName} (${socket.id})`);
  },

  joinRoom: (socket, gameRooms, io, roomCodeOrPayload) => {
    let roomCode = roomCodeOrPayload;
    let providedName = null;

    if (typeof roomCodeOrPayload === 'object' && roomCodeOrPayload !== null) {
      roomCode = roomCodeOrPayload.roomCode || roomCodeOrPayload.code;
      providedName = roomCodeOrPayload.username || roomCodeOrPayload.name;
    }

    if (typeof roomCode !== 'string') {
      socket.emit('JOIN_ERROR', 'Invalid room code');
      return;
    }

    if (!isValidDisplayName(providedName)) {
      socket.emit('JOIN_ERROR', 'A valid username (2-24 chars) is required');
      return;
    }

    const displayName = sanitizeDisplayName(providedName);
    const usernameKey = normalizeKeyName(displayName);
    roomCode = roomCode.toUpperCase();
    const room = gameRooms[roomCode];
    if (!room) {
      socket.emit('JOIN_ERROR', 'Room not found');
      return;
    }

    if (socket.roomCode === roomCode && socket.usernameKey === usernameKey) {
      socket.emit('ALREADY_JOINED', {
        roomCode,
        username: displayName,
        usernameKey,
        players: getPlayersList(room),
        status: room.status
      });
      return;
    }

    const existing = room.players[usernameKey];

    if (existing) {
      existing.socketId = socket.id;
      existing.connected = true;
    } else {
      if (room.status !== 'waiting') {
        socket.emit('JOIN_ERROR', 'Game already started');
        return;
      }
      room.players[usernameKey] = {
        socketId: socket.id,
        displayName,
        connected: true,
        score: 0
      };
    }

    socket.join(roomCode);
    socket.roomCode = roomCode;
    socket.usernameKey = usernameKey;

    const playersList = getPlayersList(room);

    socket.emit('JOINED_ROOM', {
      roomCode,
      username: displayName,
      usernameKey,
      players: playersList,
      status: room.status
    });

    if (!existing) {
      io.to(roomCode).emit('PLAYER_JOINED', {
        username: displayName,
        usernameKey,
        totalPlayers: getConnectedCount(room),
        players: playersList
      });
      if (room.hostUsername) {
        const hostSocketId = room.players[room.hostUsername]?.socketId;
        if (hostSocketId) {
          io.to(hostSocketId).emit('USER_CONNECTED', {
            username: displayName,
            usernameKey,
            roomCode,
            totalPlayers: getConnectedCount(room),
            timestamp: Date.now()
          });
        }
      }
    } else {
      io.to(roomCode).emit('USER_RECONNECTED', {
        username: room.players[usernameKey].displayName,
        usernameKey,
        totalPlayers: getConnectedCount(room),
        players: playersList
      });
    }

    io.to(roomCode).emit('ROOM_STATE', { players: playersList });

    console.log(`User ${displayName} (${socket.id}) joined/reattached to room ${roomCode}`);
  },

  startGame: (socket, gameRooms, io, roomCode) => {
    const room = gameRooms[roomCode];
    if (!room) { socket.emit('ERROR', 'Room not found'); return; }
    const requesterUsernameKey = socket.usernameKey;
    if (!requesterUsernameKey || requesterUsernameKey !== room.hostUsername) {
      socket.emit('ERROR', 'You are not the host'); return;
    }
    if (getConnectedCount(room) < 2) {
      socket.emit('ERROR', 'Need at least 2 connected players to start'); return;
    }

    room.status = 'playing';
    room.currentRound = (room.currentRound % scenarios.length) + 1;
    room.currentScenario = scenarios[(room.currentRound - 1) % scenarios.length];

    // Clear per-round state no longer used
    room.answers = {};
    room.answerOrder = [];
    room.answerMap = {};
    room.votes = {};

    io.to(roomCode).emit('GAME_STARTED', {
      scenario: room.currentScenario.question,
      scenarioId: room.currentScenario.id,
      round: room.currentRound,
      dimension: room.currentScenario.dimension
    });

    console.log(`Game started in room ${roomCode} (round ${room.currentRound})`);
  },

  // NEW: host signals to move from IRL discussion to voting
  continueToVoting: (socket, gameRooms, io, roomCode) => {
    const room = gameRooms[roomCode];
    if (!room) return;
    const requesterUsernameKey = socket.usernameKey;
    if (!requesterUsernameKey || requesterUsernameKey !== room.hostUsername) {
      socket.emit('ERROR', 'Only host can continue to voting'); return;
    }
    if (room.status !== 'playing') {
      socket.emit('ERROR', 'Not in playing phase'); return;
    }

    room.status = 'voting';
    room.votes = {};

    // Send anonymized list of connected players to vote on
    const connectedPlayers = getPlayersList(room).filter(p => p.connected);
    io.to(roomCode).emit('VOTING_STARTED', {
      players: connectedPlayers.map(p => ({
        username: p.username,
        usernameKey: p.usernameKey
      }))
    });

    console.log(`Voting started in room ${roomCode}`);
  },

  // REMOVE submitAnswer; keep for compatibility but no-op
  submitAnswer: (socket, gameRooms, io, data) => {
    const roomCode = data && data.roomCode;
    if (!roomCode) return;
    socket.emit('ERROR', 'Answers are disabled in IRL mode');
  },

  // CHANGE: vote directly for a usernameKey
  submitVote: (socket, gameRooms, io, data) => {
    const roomCode = data && data.roomCode;
    const votedUsernameKey = data && data.votedUsernameKey;
    if (!roomCode || typeof votedUsernameKey !== 'string') return;

    const room = gameRooms[roomCode];
    if (!room || room.status !== 'voting') return;

    const voterKey = socket.usernameKey;
    if (!voterKey || !room.players[voterKey]?.connected) return;
    if (!room.players[votedUsernameKey]?.connected) return;

    room.votes[voterKey] = votedUsernameKey;

    const connectedCount = getConnectedCount(room);
    const connectedVotes = Object.entries(room.votes)
      .filter(([u]) => room.players[u]?.connected)
      .length;

    if (connectedVotes >= connectedCount && connectedCount > 0) {
      room.status = 'results';

      const voteCountByUser = {};
      Object.values(room.votes).forEach(targetKey => {
        if (room.players[targetKey]?.connected) {
          voteCountByUser[targetKey] = (voteCountByUser[targetKey] || 0) + 1;
        }
      });

      let max = -1;
      let winners = [];
      for (const [uKey, cnt] of Object.entries(voteCountByUser)) {
        if (cnt > max) { max = cnt; winners = [uKey]; }
        else if (cnt === max) { winners.push(uKey); }
      }

      // Award 1 point to each winner
      winners.forEach(uKey => {
        if (room.players[uKey]) {
          room.players[uKey].score = (room.players[uKey].score || 0) + 1;
        }
      });

      const playersList = getPlayersList(room);
      const highestScore = playersList.reduce((m, p) => p.score > m ? p.score : m, 0);
      const leaders = playersList.filter(p => p.score === highestScore).map(p => ({
        username: p.username,
        usernameKey: p.usernameKey,
        score: p.score
      }));

      const dimensionData = room.currentScenario ? room.currentScenario.dimension : null;

      io.to(roomCode).emit('ROUND_RESULTS', {
        // removed winningAnswer
        winners: winners.map(uKey => ({
          username: room.players[uKey]?.displayName || uKey,
          usernameKey: uKey,
          votes: voteCountByUser[uKey] || 0,
          scoreAfterAward: room.players[uKey]?.score || 0
        })),
        dimension: dimensionData,
        voteCount: max,
        scores: playersList.map(p => ({
          username: p.username,
          usernameKey: p.usernameKey,
          score: p.score
        })),
        highestScore,
        leaders
      });

      io.to(roomCode).emit('ROOM_STATE', { players: getPlayersList(room) });

      console.log(`Voting ended in room ${roomCode}. Winners: ${winners.join(', ')}. Scores updated.`);
    } else {
      io.to(roomCode).emit('VOTE_RECEIVED', {
        fromUsername: room.players[voterKey].displayName,
        fromUsernameKey: voterKey,
        totalVotes: connectedVotes
      });
    }
  },

  nextRound: (socket, gameRooms, io, roomCode) => {
    const room = gameRooms[roomCode];
    if (!room) return;
    const requesterUsernameKey = socket.usernameKey;
    if (!requesterUsernameKey || requesterUsernameKey !== room.hostUsername) {
      socket.emit('ERROR', 'Only host can advance rounds'); return;
    }
    room.roundsPlayed = (room.roundsPlayed || 0) + 1;
    handleGameEvents.startGame(socket, gameRooms, io, roomCode);
  }
};

function handleDisconnect(socket, gameRooms, io) {
  const roomCode = socket.roomCode;
  const usernameKey = socket.usernameKey;
  if (!roomCode || !usernameKey) return;

  const room = gameRooms[roomCode];
  if (!room || !room.players[usernameKey]) return;

  // Mark player as disconnected
  room.players[usernameKey].connected = false;

  // If the host disconnected, keep hostUsername as-is; host can reattach later
  // Broadcast updated room state
  io.to(roomCode).emit('ROOM_STATE', { players: getPlayersList(room) });

  // Optional: notify others
  io.to(roomCode).emit('USER_DISCONNECTED', {
    username: room.players[usernameKey].displayName,
    usernameKey,
    totalPlayers: getConnectedCount(room),
    timestamp: Date.now()
  });

  console.log(`User ${room.players[usernameKey].displayName} (${socket.id}) disconnected from ${roomCode}`);
}

module.exports = { handleGameEvents, handleDisconnect, initializeRoom, generateRoomCode };
