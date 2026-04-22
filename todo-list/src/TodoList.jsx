import React, { useState } from 'react';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  // Adicionar tarefa
  function handleAddTask(e) {
    e.preventDefault();

    if (input.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInput('');
  }

  // Marcar como concluída / não concluída
  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  // Remover tarefa
  function removeTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  // Filtrar tarefas
  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div>
      <h1>ToDo List</h1>

      {/* Formulário */}
      <form onSubmit={handleAddTask}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Filtros */}
      <div>
        <button onClick={() => setFilter('all')}>Todas</button>
        <button onClick={() => setFilter('pending')}>Pendentes</button>
        <button onClick={() => setFilter('completed')}>Concluídas</button>
      </div>

      {/* Lista */}
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            {/* Texto com renderização condicional */}
            <span style={{
              textDecoration: task.completed ? 'line-through' : 'none'
            }}>
              {task.text}
            </span>

            {/* Botão remover */}
            <button onClick={() => removeTask(task.id)}>
              X
            </button>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;