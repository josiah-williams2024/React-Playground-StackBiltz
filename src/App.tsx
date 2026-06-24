import { useState } from 'react';
import './App.css';
import Task from './Task';

function App() {
  const [task, setTask] = useState([
    { text: 'First Task', isComplete: false },
    { text: 'Second Task', isComplete: false },
  ]);

  const count = task.length;

  const addTask = () => {
    setTask([...task, { text: '', isComplete: false }]);
  };

  const deleteTask = (indexToDelete: number) => {
    return () =>
      setTask(task.filter((_value, index) => index !== indexToDelete));
  };

  const onChange = (index: number) => {
    return (field: string, value: string | boolean) => {
      const newTask = [...task];
      newTask[index][field] = value;
      setTask(newTask);
    };
  };
  return (
    <>
      <h1>To Do {count} Tasks</h1>
      {task.map((value, index) => (
        <Task
          text={value.text}
          isComplete={value.isComplete}
          onDelete={deleteTask(index)}
          onChange={onChange(index)}
          key={`task-index${index}`}
        />
      ))}
      <button onClick={addTask}> Add Task </button>
      <pre> {JSON.stringify(task, null, 4)} </pre>
    </>
  );
}

export default App;
