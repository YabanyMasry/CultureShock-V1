import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function JoinRoom() {
  const [roomCode, setRoomCode] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!roomCode.trim()) return;
    console.log('Join room with code:', roomCode.trim());
    // TODO: hook up socket logic, then navigate to game room
    // navigate(`/room/${roomCode}`);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111214', color: '#e4e4e4ff' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 400, width: '100%', padding: 20 }}>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 32, fontWeight: 800 }}>Join Room</h1>
        <input
          type="text"
          placeholder="Enter room code"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value)}
          style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #444', backgroundColor: '#1a1a1a', color: '#e4e4e4ff' }}
        />
        <button type="submit" style={{ padding: 12, fontSize: 18, fontWeight: 600, borderRadius: 8, border: 'none', backgroundColor: '#5227FF', color: '#fff', cursor: 'pointer' }}>
          Join Room
        </button>
        <button type="button" onClick={() => navigate('/')} style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #444', backgroundColor: 'transparent', color: '#e4e4e4ff', cursor: 'pointer' }}>
          Back to Home
        </button>
      </form>
    </div>
  );
}