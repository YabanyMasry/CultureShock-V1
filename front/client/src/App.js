import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateRoom from './pages/CreateRoom';
import JoinRoom from './pages/JoinRoom';
import GameRoom from './pages/GameRoom'; // added
import TestLab from './pages/TestLab';
import GameLobbyTesting from './pages/GameLobbyTesting';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-room" element={<CreateRoom />} />
        <Route path="/join-room" element={<JoinRoom />} />
        <Route path="/game/:roomCode" element={<GameRoom />} />
        <Route path="/lab" element={<TestLab />} /> {/* new test page */}
        <Route path="/gamelobbytesting" element={<GameLobbyTesting />} />
      </Routes>
    </Router>
  );
}

export default App;
