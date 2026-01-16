import React, { useState } from 'react';

export default function AnswerInput({ onSubmit }) {
  const [value, setValue] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value.trim());
    setValue('');
  };
  return (
    <form onSubmit={submit} style={{ marginTop: 8 }}>
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Your answer" />
      <button type="submit" style={{ marginLeft: 8 }}>Submit Answer</button>
    </form>
  );
}