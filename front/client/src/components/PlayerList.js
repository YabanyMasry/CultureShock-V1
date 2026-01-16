import React from 'react';

export default function PlayerList({ players = [], localName = '', isHost = false, phase = 'waiting', onStartGame }) {
  const highestScore = players.reduce((m, p) => p.score > m ? p.score : m, 0);

  return (
    <>
      <ul className="player-list">
        {players.map(p => {
          const isLeader = p.score === highestScore && highestScore > 0;
          const initials = (p.username || '?').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
          return (
            <li
              key={p.usernameKey || p.username}
              className={`player-item glass-block no-hover ${isLeader ? 'player-leader' : ''}`}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 48
              }}
            >
              {isLeader && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 60%)',
                    mixBlendMode: 'overlay',
                    pointerEvents: 'none'
                  }}
                />
              )}

              <div className="player-avatar" aria-hidden="true">{initials}</div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="player-name" style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: isLeader ? 600 : 500 }}>
                  <span>
                    {p.username}{p.isHost ? ' (H)' : ''}{p.username === localName ? ' (You)' : ''}{!p.connected ? ' (Offline)' : ''}
                  </span>
                </div>
                <div style={{ fontSize: 11, opacity: .75 }}>
                  Score: {p.score} pt{p.score !== 1 ? 's' : ''}
                </div>
                {isLeader && (
                  <div style={{ fontSize: 10, marginTop: 2, letterSpacing: '.05em', opacity: .85 }}>
                    Leading
                  </div>
                )}
              </div>
              <span
                role="status"
                title={p.connected ? 'Connected' : 'Disconnected'}
                className={`player-status ${p.connected ? 'ready' : 'not-ready'}`}
              />
            </li>
          );
        })}
      </ul>
      {isHost && phase === 'waiting' && (
        <button style={{ marginTop: 10 }} className="glass-input" onClick={onStartGame}>Start Game</button>
      )}
    </>
  );
}