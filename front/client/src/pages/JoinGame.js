import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import socket from '../socket/socketManager';

export default function JoinGame() {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const trimmedName = (name || '').trim();
    const roomCode = (code || '').trim().toUpperCase();
    if (!roomCode) return alert('Enter a room code');
    if (!trimmedName) return alert('Enter a display name');

    // store player name locally
    sessionStorage.setItem('playerName', trimmedName);

    socket.connect();
    socket.once('PLAYER_JOINED', () => {
      // clear any createdRoom marker (user is joining as guest)
      sessionStorage.removeItem('createdRoom');
      navigate(`/room/${roomCode}`);
    });
    // fallback: server may respond with JOIN_ERROR
    socket.once('JOIN_ERROR', (msg) => alert(msg));
    socket.emit('JOIN_ROOM', { roomCode, name: trimmedName });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Join a Room</h2>
      <form onSubmit={submit}>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Room code" />
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your display name" style={{ marginLeft: 8 }} />
        <button type="submit" style={{ marginLeft: 8 }}>Join</button>
      </form>
    </div>
  );
}