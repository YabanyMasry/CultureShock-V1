import React from 'react';

export default function VotingPanel({
  phase = 'waiting',
  active = false,
  votingAnswers = [],
  players = [],
  selectedAnswerId = null,
  onVoteSelect,
  onSwap
}) {
  const highestScore = players.reduce((m, p) => p.score > m ? p.score : m, 0);
  const playerByKey = React.useMemo(() => {
    const map = new Map();
    players.forEach(p => map.set(p.usernameKey, p));
    return map;
  }, [players]);

  return (
    <div
      className={`glass-block no-hover glass-block--interactive glass-block--collapsible ${active ? '' : 'collapsed'}`}
      tabIndex={phase === 'voting' ? 0 : -1}
      onKeyDown={e => (phase === 'voting' && (e.key === 'Enter' || e.key === ' ')) && onSwap()}
      aria-hidden={!active}
      aria-expanded={active}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        padding: 12,
        boxSizing: 'border-box',
      }}
    >
      <strong>Vote for a player</strong>
      {phase !== 'voting' && <div style={{ opacity: .5, fontSize: '.75rem' }}>Not in voting phase.</div>}
      {phase === 'voting' && (
        <ul className="player-list" aria-label="Players to vote for" style={{ flex: 1, overflowY: 'auto', margin: 0, minHeight: 0 }}>
          {votingAnswers.map(a => {
            const p = playerByKey.get(a.usernameKey);
            const isLeader = !!p && p.score === highestScore && highestScore > 0;
            const initials = String(a.username).split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
            const isSelected = selectedAnswerId === a.usernameKey;
            return (
              <li
                key={a.usernameKey}
                role="button"
                tabIndex={0}
                className={`player-item glass-block no-hover ${isLeader ? 'player-leader' : ''}`}
                onClick={() => onVoteSelect(a.usernameKey)}
                onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onVoteSelect(a.usernameKey)}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 48,
                  cursor: 'pointer',
                  transition: 'transform 120ms ease, box-shadow 160ms ease',
                  boxShadow: isSelected
                    ? '0 0 0 1px rgba(255,255,255,0.18) inset, 0 12px 28px -12px rgba(0,0,0,0.6)'
                    : undefined
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 0 1px rgba(255,255,255,0.12) inset, 0 8px 20px -12px rgba(0,0,0,0.55)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = isSelected ? '0 0 0 1px rgba(255,255,255,0.18) inset, 0 12px 28px -12px rgba(0,0,0,0.6)' : ''; }}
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
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <div className="player-name" style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: isLeader ? 600 : 500 }}>
                    <span>{a.username}</span>
                    {p?.isHost ? <span style={{ opacity: .7, fontSize: 12 }}>(H)</span> : null}
                  </div>
                  <div style={{ fontSize: 11, opacity: .75 }}>
                    Score: {p?.score ?? 0} pt{(p?.score ?? 0) !== 1 ? 's' : ''}
                  </div>
                  {isLeader && <div style={{ fontSize: 10, marginTop: 2, letterSpacing: '.05em', opacity: .85 }}>Leading</div>}
                </div>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    style={{
                      marginLeft: 6,
                      padding: '4px 10px',
                      fontSize: 12,
                      borderRadius: 999,
                      background: 'linear-gradient(135deg, rgba(138,92,255,0.25), rgba(0,255,209,0.25))',
                      border: '1px solid rgba(255,255,255,0.12)'
                    }}
                  >
                    Voted
                  </span>
                )}
              </li>
            );
          })}
          {!votingAnswers.length && (
            <li className="player-item glass-block no-hover" style={{ opacity: .6 }}>
              Waiting for voting list...
            </li>
          )}
        </ul>
      )}
      {phase === 'voting' && (
        <div style={{ marginTop: 6, fontSize: '.65rem', opacity: .55 }}>
          Click a player to vote. Click panel to toggle feed.
        </div>
      )}
    </div>
  );
}