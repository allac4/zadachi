import React, { useState } from 'react';
import './App.css'; // можно создать файл со стилями или использовать inline-стили

// Компонент формы добавления новой задачи
const AddTaskForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAdd(inputValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите новую задачу"
        style={{ padding: '8px', width: '300px', marginRight: '8px' }}
      />
      <button type="submit" style={{ padding: '8px 16px' }}>Добавить</button>
    </form>
  );
};

// Компонент отдельной задачи
const TaskItem = ({ task, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(task.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  return (
    <li style={{ marginBottom: '10px', listStyle: 'none' }}>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{ padding: '6px', width: '250px', marginRight: '8px' }}
          />
          <button onClick={handleSave} style={{ marginRight: '5px', padding: '6px 12px' }}>Сохранить</button>
          <button onClick={handleCancel} style={{ padding: '6px 12px' }}>Отмена</button>
        </div>
      ) : (
        <div>
          <span style={{ marginRight: '15px' }}>{task.text}</span>
          <button onClick={() => setIsEditing(true)} style={{ marginRight: '5px', padding: '4px 10px' }}>Редактировать</button>
          <button onClick={() => onDelete(task.id)} style={{ padding: '4px 10px' }}>Удалить</button>
        </div>
      )}
    </li>
  );
};

// Компонент списка задач
const TaskList = ({ tasks, onDelete, onUpdate }) => {
  return (
    <ul style={{ padding: 0 }}>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
};

// Главный компонент приложения
function App() {
  const [tasks, setTasks] = useState([]);

  // Генерация уникального id (простая реализация)
  const generateId = () => Date.now() + Math.random().toString(36);

  const addTask = (text) => {
    const newTask = {
      id: generateId(),
      text: text
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const updateTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h1>Мои задачи</h1>
      <AddTaskForm onAdd={addTask} />
      {tasks.length === 0 ? (
        <p>Список задач пуст. Добавьте новую задачу.</p>
      ) : (
        <TaskList tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} />
      )}
    </div>
  );
}

export default App;