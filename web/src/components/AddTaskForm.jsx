import { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="New task"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
