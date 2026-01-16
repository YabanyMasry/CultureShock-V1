import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import socket from '../socket/socketManager';
import '../styles/glass.css';

// NEW: split components
import PlayerList from '../components/PlayerList';
import ActivityFeed from '../components/ActivityFeed';
import VotingPanel from '../components/VotingPanel';
import CardSection from '../components/CardSection';
import ResultsPanel from '../components/ResultsPanel';

export default function GameRoom() {
  const { roomCode } = useParams();
  const [players, setPlayers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isHost, setIsHost] = useState(false);
  const [scenario, setScenario] = useState(null);
  const [votingAnswers, setVotingAnswers] = useState([]);
  const [results, setResults] = useState(null);
  const [phase, setPhase] = useState('waiting'); // waiting | playing | voting | results

  // UI adaptation states
  const [showLobby, setShowLobby] = useState(true);
  const [lobbyFading, setLobbyFading] = useState(false);
  const [inputCollapsed, setInputCollapsed] = useState(false);
  const [cardScale, setCardScale] = useState(1);
  const [selectedAnswerId, setSelectedAnswerId] = useState(null);
  const [votingFading, setVotingFading] = useState(false);
  // NEW: swap panel state
  const [activeBlock, setActiveBlock] = useState('D'); // D = Activity, E = Submitted Answers
  // NEW: dimension expansion states
  const [highExpanded, setHighExpanded] = useState(false);
  const [lowExpanded, setLowExpanded] = useState(false);

  const joinSentRef = useRef(false);

  // CHANGE: newest activity at top
  const push = (m) => {
    setMessages(s => {
      if (s.length && s[0] === m) return s; // prevent duplicate consecutive top entry
      return [m, ...s];
    });
  };

  useEffect(() => {
    if (!socket.connected) {
      try { socket.connect(); } catch { }
    }
    const storedName = sessionStorage.getItem('playerName') || '';
    const storedKey = sessionStorage.getItem('usernameKey') || '';
    if (!joinSentRef.current) {
      joinSentRef.current = true;
      socket.emit('JOIN_ROOM', { roomCode, username: storedName || storedKey || 'Player' });
    }

    const onRoomState = (payload) => {
      if (Array.isArray(payload.players)) {
        setPlayers(payload.players);
        const localName = sessionStorage.getItem('playerName') || '';
        const me = payload.players.find(p => p.username === localName);
        setIsHost(!!me && me.isHost);
      }
    };

    const onJoinedRoom = (payload) => {
      if (payload.usernameKey) sessionStorage.setItem('usernameKey', payload.usernameKey);
      if (payload.username) sessionStorage.setItem('playerName', payload.username);
      if (Array.isArray(payload.players)) setPlayers(payload.players);
      push(`Joined room ${payload.roomCode} as ${payload.username}`);
      setPhase(payload.status || 'waiting');
    };

    const onAlreadyJoined = (payload) => {
      if (Array.isArray(payload.players)) setPlayers(payload.players);
      push(`Already in room as ${payload.username}`);
      setPhase(payload.status || 'waiting');
    };

    const onPlayerJoined = (p) => {
      if (Array.isArray(p.players)) setPlayers(p.players);
      push(`Player joined: ${p.username}`);
    };

    const onUserReconnected = (p) => {
      if (Array.isArray(p.players)) setPlayers(p.players);
      push(`User reconnected: ${p.username}`);
    };

    const onPlayerDisconnected = (p) => {
      if (Array.isArray(p.players)) setPlayers(p.players);
      push(`Player disconnected: ${p.username}`);
    };

    const onGameStarted = (p) => {
      setPhase('playing');
      setScenario({ question: p.scenario, id: p.scenarioId, round: p.round });
      setVotingAnswers([]);
      setResults(null);
      setLobbyFading(true);
      setTimeout(() => {
        setShowLobby(false);
        setLobbyFading(false);
      }, 500);
      setInputCollapsed(false);
      setSelectedAnswerId(null);
      setCardScale(1); // reset to normal size at start of round
      push('Game started');
    };

    const onVotingStarted = (p) => {
      setPhase('voting');
      // p.players is the list of vote targets
      setVotingAnswers((p.players || []).map(u => ({ username: u.username, usernameKey: u.usernameKey })));
      setSelectedAnswerId(null);
      setVotingFading(false);
      setCardScale(1.3);
      push('Voting started');
    };

    const onRoundResults = (p) => {
      // fade out voting before showing results
      setVotingFading(true);
      setTimeout(() => {
        setCardScale(1); // ensure no hover/scale in results
        setPhase('results');
        setResults(p);
        setVotingFading(false);
        push('Round results');
      }, 450);
    };

    const onAnswerReceived = (p) => push(`Answer received (${p.totalAnswers})`);
    const onVoteReceived = (p) => push(`Vote received (${p.totalVotes})`);
    const onError = (msg) => push(`Error: ${msg}`);
    const onJoinError = (msg) => {
      push(`Join error: ${msg}`);
      joinSentRef.current = false;
    };

    socket.on('ROOM_STATE', onRoomState);
    socket.on('JOINED_ROOM', onJoinedRoom);
    socket.on('ALREADY_JOINED', onAlreadyJoined);
    socket.on('PLAYER_JOINED', onPlayerJoined);
    socket.on('USER_RECONNECTED', onUserReconnected);
    socket.on('PLAYER_DISCONNECTED', onPlayerDisconnected);
    socket.on('GAME_STARTED', onGameStarted);
    socket.on('VOTING_STARTED', onVotingStarted);
    socket.on('ROUND_RESULTS', onRoundResults);
    socket.on('ANSWER_RECEIVED', onAnswerReceived);
    socket.on('VOTE_RECEIVED', onVoteReceived);
    socket.on('ERROR', onError);
    socket.on('JOIN_ERROR', onJoinError);

    return () => {
      socket.off('ROOM_STATE', onRoomState);
      socket.off('JOINED_ROOM', onJoinedRoom);
      socket.off('ALREADY_JOINED', onAlreadyJoined);
      socket.off('PLAYER_JOINED', onPlayerJoined);
      socket.off('USER_RECONNECTED', onUserReconnected);
      socket.off('PLAYER_DISCONNECTED', onPlayerDisconnected);
      socket.off('GAME_STARTED', onGameStarted);
      socket.off('VOTING_STARTED', onVotingStarted);
      socket.off('ROUND_RESULTS', onRoundResults);
      socket.off('ANSWER_RECEIVED', onAnswerReceived);
      socket.off('VOTE_RECEIVED', onVoteReceived);
      socket.off('ERROR', onError);
      socket.off('JOIN_ERROR', onJoinError);
    };
  }, [roomCode]);

  // Actions
  const startGame = () => socket.emit('START_GAME', roomCode);
  // REMOVE submitAnswer usage; keep function to avoid references if any
  const submitAnswer = (text) => {/* IRL mode: disabled */ };
  const continueToVoting = () => socket.emit('CONTINUE_TO_VOTING', roomCode);
  const submitVote = (usernameKey) => socket.emit('SUBMIT_VOTE', { roomCode, votedUsernameKey: usernameKey });
  const nextRound = () => socket.emit('NEXT_ROUND', roomCode);

  const localName = sessionStorage.getItem('playerName') || '';

  // Form handlers
  const [answerText, setAnswerText] = useState('');
  const handleAnswerSubmit = (e) => {
    e.preventDefault();
    if (!answerText.trim()) return;
    submitAnswer(answerText.trim());
    setInputCollapsed(true);   // input collapses
    setCardScale(1.3);         // grow card immediately (pre-voting)
  };

  // NEW: auto-sync right panel with phase
  useEffect(() => {
    if (phase === 'voting') {
      setActiveBlock('E');
    } else {
      setActiveBlock('D');
    }
  }, [phase]);

  // NEW: swap handler (keyboard + click)
  const swapBlocks = () => {
    setActiveBlock(prev => (prev === 'D' ? 'E' : 'D'));
  };

  const handleVoteSelect = (targetUsernameKey) => {
    if (phase !== 'voting') return;
    if (selectedAnswerId !== null) return;
    setSelectedAnswerId(targetUsernameKey);
    submitVote(targetUsernameKey);
  };

  const CARD_BASE = {
    containerHeight: 480,
    containerWidth: 346,
    imageHeight: 480,
    imageWidth: 346,
    rotateAmplitude: 12,
    scaleOnHover: 1.2
  };
  const scaledRotate = CARD_BASE.rotateAmplitude * cardScale;

  const pageContainerStyle = {
    height: '100vh',
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'center',
    backgroundColor: '#111214',
    color: '#e4e4e4',
    padding: 24,
    boxSizing: 'border-box',
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    overflow: 'hidden',
    position: 'relative'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr 1fr',
    gap: 6,
    width: '100%',
    maxWidth: 1400,
    height: '100%',
    alignItems: 'stretch'
  };

  const panelStyle = {
    padding: 6,
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    flex: 1,
    alignItems: 'center'
  };

  const backgroundWrapperStyle = {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    pointerEvents: 'none'
  };

  const allowHover = phase === 'playing' && !inputCollapsed;

  // NEW: score helpers
  const highestScore = players.reduce((m, p) => p.score > m ? p.score : m, 0);
  const leaderNames = players.filter(p => p.score === highestScore && highestScore > 0).map(p => p.username);
  const playerByKey = React.useMemo(() => {
    const map = new Map();
    players.forEach(p => map.set(p.usernameKey, p));
    return map;
  }, [players]);

  return (
    <div style={pageContainerStyle}>
      <div
        className="page-grid"
        style={gridStyle}
        data-phase={phase}
      >
        {/* Left panel: Players */}
        <div className="side-panel" style={panelStyle}>
          <div className="glass-block no-hover" style={{ alignItems: 'stretch' }}>
            <PlayerList
              players={players}
              localName={localName}
              isHost={isHost}
              phase={phase}
              onStartGame={startGame}
            />
          </div>
        </div>

        {/* Middle panel: Card / IRL host controls / Results */}
        <div className="middle-panel" style={panelStyle}>
          {/* Lobby */}
          {showLobby && phase === 'waiting' && (
            <div
              className={`glass-block no-hover lobby-block ${lobbyFading ? 'fade-out' : ''}`}
              style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'stretch', flex: 1, padding: 16 }}
            >
              <strong>Waiting for host...</strong>
              {isHost && <button className="glass-input" onClick={startGame}>Start Game</button>}
            </div>
          )}

          {(phase === 'playing' || phase === 'voting') && (
            <CardSection
              phase={phase}
              scenario={scenario}
              allowHover={phase === 'playing' && !inputCollapsed}
              cardScale={cardScale}
              onContinueToVoting={continueToVoting}
              isHost={isHost}
            />
          )}

          {phase === 'results' && results && (
            <ResultsPanel
              results={results}
              isHost={isHost}
              onNextRound={nextRound}
              highExpanded={highExpanded}
              lowExpanded={lowExpanded}
              setHighExpanded={setHighExpanded}
              setLowExpanded={setLowExpanded}
            />
          )}
        </div>

        {/* Right panel: Swap between Activity and Voting */}
        <div className="side-panel" style={panelStyle}>
          <div className="swap-panel" style={{ height: '100%', width: '100%', position: 'relative', overflow: 'hidden' }}>
            <ActivityFeed
              messages={messages}
              active={activeBlock === 'D'}
              onSwap={swapBlocks}
              showHint={phase === 'voting'}
            />

            <VotingPanel
              phase={phase}
              active={activeBlock === 'E' && phase === 'voting'}
              votingAnswers={votingAnswers}
              players={players}
              selectedAnswerId={selectedAnswerId}
              onVoteSelect={handleVoteSelect}
              onSwap={swapBlocks}
            />
          </div>
        </div>

      </div>
    </div>
  );
}