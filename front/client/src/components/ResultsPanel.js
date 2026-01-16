import React from 'react';

export default function ResultsPanel({ results, isHost, onNextRound, highExpanded, lowExpanded, setHighExpanded, setLowExpanded }) {
  const winner = results.winners && results.winners.length ? results.winners[0] : null;
  const winnerName = winner ? (winner.username || 'Winner') : 'Winner';
  const winnerScore = winner ? (winner.scoreAfterAward || 0) : 0;
  const initials = String(winnerName).split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="results-phase" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <div className="glass-block no-hover" style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'stretch', flex: 1, padding: 16, overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
          <strong>Round Winner</strong>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', width: '100%', textAlign: 'left' }}>
          <div className="player-avatar" aria-hidden="true">{initials}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            <div>
              <div style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>{winnerName}</div>
              <div className="glass-block-desc">
                {winnerScore} pt{winnerScore !== 1 ? 's' : ''} • {results.voteCount || 0} vote{results.voteCount !== 1 ? 's' : ''}
              </div>
            </div>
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
              +1 pt
            </span>
          </div>
        </div>
        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '8px 0' }} />

        {results.dimension && (
          <div
            style={{
              textAlign: 'left',
              padding: '14px 16px',
              borderRadius: 14,
              background: 'linear-gradient(135deg, rgba(138,92,255,0.18) 0%, rgba(0,255,209,0.12) 100%)',
              boxShadow: '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 24px 48px -28px rgba(0,0,0,0.5)'
            }}
          >
            <span
              style={{
                display: 'inline-block',
                marginBottom: 8,
                padding: '2px 10px',
                fontSize: 12,
                letterSpacing: '0.02em',
                borderRadius: 999,
                background: 'rgba(17,17,17,0.35)',
                border: '1px solid rgba(255,255,255,0.10)'
              }}
            >
              Cultural Dimension
            </span>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span
                aria-hidden="true"
                style={{
                  width: 8,
                  height: 36,
                  borderRadius: 6,
                  background: 'linear-gradient(180deg, #8a5cff 0%, #00ffd1 100%)',
                  boxShadow: '0 0 0 1px rgba(255,255,255,0.06) inset'
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 4 }}>
                  {results.dimension.name}
                </div>
                <div className="glass-block-desc" style={{ lineHeight: 1.6, marginBottom: 8 }}>
                  {results.dimension.explanation}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'rgba(138,92,255,0.15)',
                      border: '1px solid rgba(138,92,255,0.25)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => setHighExpanded(!highExpanded)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setHighExpanded(!highExpanded)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#b794ff' }}>
                        {results.dimension.high.label}
                      </div>
                      <span style={{ fontSize: 18, opacity: 0.6 }}>
                        {highExpanded ? '−' : '+'}
                      </span>
                    </div>
                    {highExpanded && (
                      <div style={{ marginTop: 8 }}>
                        <div style={{ fontSize: 12, lineHeight: 1.5, opacity: 0.85, marginBottom: 6 }}>
                          {results.dimension.high.description}
                        </div>
                        <div style={{ fontSize: 11, opacity: 0.7, fontStyle: 'italic' }}>
                          Typical: {results.dimension.high.typicalResponse}
                        </div>
                        <div style={{ fontSize: 10, marginTop: 6, opacity: 0.6 }}>
                          e.g., {results.dimension.high.countries.slice(0, 3).join(', ')}
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'rgba(0,255,209,0.12)',
                      border: '1px solid rgba(0,255,209,0.2)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => setLowExpanded(!lowExpanded)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setLowExpanded(!lowExpanded)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#00ffd1' }}>
                        {results.dimension.low.label}
                      </div>
                      <span style={{ fontSize: 18, opacity: 0.6 }}>
                        {lowExpanded ? '−' : '+'}
                      </span>
                    </div>
                    {lowExpanded && (
                      <div style={{ marginTop: 8 }}>
                        <div style={{ fontSize: 12, lineHeight: 1.5, opacity: 0.85, marginBottom: 6 }}>
                          {results.dimension.low.description}
                        </div>
                        <div style={{ fontSize: 11, opacity: 0.7, fontStyle: 'italic' }}>
                          Typical: {results.dimension.low.typicalResponse}
                        </div>
                        <div style={{ fontSize: 10, marginTop: 6, opacity: 0.6 }}>
                          e.g., {results.dimension.low.countries.slice(0, 3).join(', ')}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 'auto' }}>
          {isHost && (
            <button className="glass-input" onClick={onNextRound}>
              Next round
            </button>
          )}
        </div>
      </div>
    </div>
  );
}