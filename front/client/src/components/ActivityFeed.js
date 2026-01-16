import React from 'react';

export default function ActivityFeed({ messages = [], active = true, onSwap, showHint = false }) {
  return (
    <div
      className={`glass-block no-hover glass-block--interactive glass-block--collapsible ${active ? '' : 'collapsed'}`}
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onSwap()}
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
        overflow: 'hidden'
      }}
    >
      <strong>Activity Feed</strong>
      <ul className="activity-feed" aria-label="Recent activity" style={{ flex: 1, overflowY: 'auto', paddingRight: 6, margin: 0, minHeight: 0 }}>
        {messages.length ? messages.map((m, i) => {
          const idx = m.indexOf(':');
          const label = idx > 0 ? m.slice(0, idx) : 'Event';
          const text = idx > 0 ? m.slice(idx + 1).trim() : m;
          const type = label.toLowerCase();
          const typeClass = type.includes('joined') ? 'join' : type.includes('vote') ? 'vote' : type.includes('answer') ? 'answer' : 'log';
          return (
            <li key={i} className={`activity-item ${typeClass}`}>
              <span className="activity-label">{label}:</span> {text}
            </li>
          );
        }) : (
          <li className="activity-item log">
            <span className="activity-label">Info:</span> No activity yet.
          </li>
        )}
      </ul>
      {showHint && (
        <div style={{ marginTop: 4, fontSize: '.65rem', opacity: .55 }}>
          Press Enter / Space or click to view answers
        </div>
      )}
    </div>
  );
}