import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addGoal, removeGoal } from './features/goalsSlice';

function App() {
  const [text, setText] = useState('');
  const [deadline, setDeadline] = useState('');
  const goals = useSelector((state) => state.goals.items);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text || !deadline) return;

    const newGoal = { id: Date.now().toString(), text, deadline };

    try {
      const response = await fetch('http://localhost:5000/api/goals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGoal)
      });
      if (response.ok) {
        dispatch(addGoal(newGoal));
        setText('');
        setDeadline('');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/goals/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        dispatch(removeGoal(id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>To-Do List: Tareas y Metas</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Meta o tarea" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <input 
          type="date" 
          value={deadline} 
          onChange={(e) => setDeadline(e.target.value)} 
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button type="submit" style={{ padding: '5px 10px' }}>Agregar Meta</button>
      </form>

      <ul>
        {goals.map((goal) => (
          <li key={goal.id} style={{ marginBottom: '10px' }}>
            <strong>{goal.text}</strong> - Fecha límite: {goal.deadline}
            <button onClick={() => handleDelete(goal.id)} style={{ marginLeft: '10px', color: 'red' }}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;