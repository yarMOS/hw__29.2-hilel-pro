import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo } from './features/todoSlice';

function App() {
  const [task, setTask] = useState('');
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === '') return;
    dispatch(addTodo(task));
    setTask('');
  };

  return (
    <div style={{
      textAlign: 'center',
      marginTop: '50px',
      fontFamily: 'sans-serif'
    }}>
      <h1>📝 TODO List</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Введіть нове завдання"
          style={{
            padding: '8px',
            width: '250px',
            marginRight: '10px'
          }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>
          Додати
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{
            padding: '6px 0',
            borderBottom: '1px solid #ccc'
          }}>
            {todo.text}
          </li>
        ))}
      </ul>

      <footer style={{ marginTop: '20px', color: 'gray' }}>
        Всього завдань: {todos.length}
      </footer>
    </div>
  );
}

export default App;
