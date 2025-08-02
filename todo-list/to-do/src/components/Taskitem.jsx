import React from 'react';

function Taskitem({ task, index, onToggle, onEdit, onDel }) {
  return (
    <li className={task.completed ? 'completed' : ''}>
      <span onClick={() => onToggle(index)}>{task.text}</span>
      <button onClick={() => onEdit(index)}>✏️</button>
      <button onClick={() => onDel(index)}>🗑️</button>
    </li>
  );
}

export default Taskitem;
