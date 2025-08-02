import React from 'react';
import TaskItem from './Taskitem';

function Tasklist({tasks, onToggle, onEdit, onDel}) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          index={index}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDel={onDel}
        />
      ))}
    </ul>
  );
}

export default Tasklist;
