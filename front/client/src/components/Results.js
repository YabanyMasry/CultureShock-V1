import React from 'react';

export default function Results({ results, onNext }) {
  return (
    <div style={{ marginTop: 8 }}>
      <h4>Round Results</h4>
      <div><strong>Winning answer:</strong> {results.winningAnswer}</div>
      <div><strong>Winners:</strong> {results.winners && results.winners.join(', ')}</div>
      <div><strong>Dimension:</strong> {results.dimension}</div>
      <div style={{ marginTop: 8 }}>{results.explanation}</div>
      {onNext && <button onClick={onNext} style={{ marginTop: 10 }}>Next Round</button>}
    </div>
  );
}