import React, { useState } from 'react';

export default function VotingScreen({ answers = [], onVote }) {
  const [selected, setSelected] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    if (selected == null) return;
    onVote(selected);
  };
  return (
    <div style={{ marginTop: 8 }}>
      <h4>Vote for the best answer</h4>
      <form onSubmit={submit}>
        {answers.map((a) => (
          <div key={a.index}>
            <label>
              <input type="radio" name="vote" value={a.index} onChange={() => setSelected(a.index)} />
              {a.text}
            </label>
          </div>
        ))}
        <button type="submit" style={{ marginTop: 8 }}>Submit Vote</button>
      </form>
    </div>
  );
}