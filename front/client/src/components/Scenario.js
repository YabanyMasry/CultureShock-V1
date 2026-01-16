import React from 'react';

export default function Scenario({ question, round }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: 12, marginBottom: 8 }}>
      <strong>Round {round}</strong>
      <p>{question}</p>
    </div>
  );
}