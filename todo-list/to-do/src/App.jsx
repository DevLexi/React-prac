import Container from './components/Container'
import Input from './components/Input'
import './App.css'
import Inputbutt from './components/Inputbutt'
import React, {useState, useEffect} from 'react'
import Tasklist from './components/Tasklist'


function App() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem('todo-task')
    return stored ? JSON.parse(stored) : []
  });

  const [input, setInput] = useState(" ");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.getItem('todo-task', JSON.stringify(tasks))
  },[tasks]);

  const addTaskorEdit = () => {
    if(input.trim() === "")
      return;

    if(editIndex !== null)
    {
      const updated = [...tasks];
      updated[editIndex].text = input;
      setTasks(updated);
      setEditIndex(null);
    }
    else{
      setTasks([...tasks, {text: input, completed: false}])
    }
    setInput('');
  }

  const toggle = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  }

  const delTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  }

  const editTask = (index) => {
     setInput(tasks[index].text);
     setEditIndex(index);
  }

  return (
    <>
    <div className="container">
    <Container />
    <div className="childContainer">
    <Input input={input} setInput={setInput}/>
    <Inputbutt onClick={addTaskorEdit} isEditing={editIndex !== null} />

    </div>
    
    <Tasklist
    tasks = {tasks}
    onToggle = {toggle}
    onEdit={editTask}
    onDel={delTask}
    />
    </div>
  </>
  )
}

export default App
