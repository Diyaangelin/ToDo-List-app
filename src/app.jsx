import { useState, useEffect } from 'react';
import './App.css';

import {
  getTodos,
  getTodoById,
  getRandomTodo,
  getTodosWithOptions,
  getSortedTodos,
  getTodosByUser,
  addTodo,
  updateTodo,
  deleteTodo
} from './services/todoApi';
const API_URL = 'https://dummyjson.com/todos';
function App() {
  // Store tasks received from API
  const [apiError, setApiError] = useState('');
  const [tasks, setTasks] = useState([]);

  // Other states
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);

useEffect(() => {
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}?limit=30`);

      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }

      const data = await response.json();

      const formattedTasks = data.todos.map((todo) => ({
        id: todo.id,
        title: todo.todo,
        completed: todo.completed,
        priority: 'Medium',
        createdAt: 'From DummyJSON'
      }));

      setTasks(formattedTasks);
      setApiError('');
    } catch (error) {
      setApiError(error.message);
      console.error(error);
    }
  };

  fetchTasks();
}, []);

  // ADD OR UPDATE TASK
  const addTask = async () => {
  if (!input.trim()) return;

  try {
    if (editId !== null) {
      const updatedTodo = await updateTodo(editId, {
        todo: input.trim(),
        completed: false
      });

      setTasks((prev) =>
        prev.map((task) =>
          task.id === editId
            ? {
                ...task,
                title: updatedTodo.todo,
                completed: updatedTodo.completed
              }
            : task
        )
      );

      setEditId(null);
    } else {
      const newTodo = await addTodo(input.trim(), false, 5);

      const newTask = {
        id: newTodo.id,
        title: newTodo.todo,
        completed: newTodo.completed,
        priority,
        createdAt: new Date().toLocaleDateString(),
        userId: newTodo.userId
      };

      setTasks((prev) => [newTask, ...prev]);
    }

    setInput('');
    setPriority('Medium');
  } catch (error) {
    console.error('Error saving todo:', error);
  }
};
  // COMPLETE OR UNCOMPLETE TASK
 const toggleTask = async (id) => {
  const task = tasks.find((task) => task.id === id);

  if (!task) return;

  try {
    const updatedTodo = await updateTodo(id, {
      completed: !task.completed
    });

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: updatedTodo.completed }
          : task
      )
    );
  } catch (error) {
    console.error('Error updating todo:', error);
  }
};
  // DELETE TASK
  const deleteTask = async (id) => {
  try {
    await deleteTodo(id);

    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );

    if (editId === id) {
      setEditId(null);
      setInput('');
    }
  } catch (error) {
    console.error('Error deleting todo:', error);
  }
};
  // EDIT TASK
  const editTask = (task) => {
    setInput(task.title);
    setPriority(task.priority);
    setEditId(task.id);
  };

  // Calculate task statistics
  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = tasks.length - completed;

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Pending' && !task.completed) ||
      (filter === 'Completed' && task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <span className="logo-icon">✓</span>
          <span>TaskFlow</span>
        </div>

        <div className="header-text">
          Your productivity, simplified.
        </div>
      </header>

      <main className="container">

        {/* WELCOME SECTION */}
        <section className="welcome">
          <div>
            <p className="greeting">WELCOME BACK 👋</p>
            <h1>My Tasks</h1>
            <p className="subtitle">
              Organize your day and achieve your goals.
            </p>
          </div>

          <div className="today">
            <span>Today's Date</span>
            <strong>
              {new Date().toLocaleDateString(
                'en-IN',
                {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                }
              )}
            </strong>
          </div>
        </section>

        {/* TASK STATISTICS */}
        <section className="stats">

          <div className="stat-card purple">
            <div className="stat-top">
              <span>Total Tasks</span>
              <span className="stat-icon">▤</span>
            </div>
            <h2>{tasks.length}</h2>
            <p>All your tasks</p>
          </div>

          <div className="stat-card orange">
            <div className="stat-top">
              <span>Pending Tasks</span>
              <span className="stat-icon">◷</span>
            </div>
            <h2>{pending}</h2>
            <p>Waiting to be done</p>
          </div>

          <div className="stat-card green">
            <div className="stat-top">
              <span>Completed Tasks</span>
              <span className="stat-icon">✓</span>
            </div>
            <h2>{completed}</h2>
            <p>Successfully completed</p>
          </div>

        </section>

        {/* CREATE TASK SECTION */}
        <section className="task-panel">

          <div className="panel-heading">
            <div>
              <h2>
                {editId !== null ? 'Edit Task' : 'Create a Task'}
              </h2>
              <p>Add and manage your daily activities.</p>
            </div>
          </div>

          <div className="task-form">

            <input
              type="text"
              placeholder="Enter your task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addTask();
              }}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <button
              className="add-btn"
              onClick={addTask}
            >
              {editId !== null ? 'Update Task' : '+ Add Task'}
            </button>

            {editId !== null && (
              <button
                className="cancel-btn"
                onClick={() => {
                  setEditId(null);
                  setInput('');
                  setPriority('Medium');
                }}
              >
                Cancel
              </button>
            )}

          </div>

          {/* FILTER AND SEARCH */}
          <div className="task-toolbar">

            <div className="filters">
              {['All', 'Pending', 'Completed'].map((item) => (
                <button
                  key={item}
                  className={filter === item ? 'active' : ''}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  {item === 'All' && ` (${tasks.length})`}
                  {item === 'Pending' && ` (${pending})`}
                  {item === 'Completed' && ` (${completed})`}
                </button>
              ))}
            </div>

            <input
              className="search"
              type="text"
              placeholder="⌕ Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          {/* TASK LIST HEADING */}
          <div className="list-heading">
            <h3>My Task List</h3>
            <span>{filteredTasks.length} tasks</span>
          </div>

          {/* DISPLAY TASKS */}
          <div className="task-list">

            {filteredTasks.length === 0 ? (

              <div className="empty">
                <div className="empty-icon">✓</div>
                <h3>No tasks found</h3>
                <p>
                  Add a new task and start being productive!
                </p>
              </div>

            ) : (

              filteredTasks.map((task) => (

                <div className="task-item" key={task.id}>

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <div className="task-details">
                    <span
                      className={
                        task.completed
                          ? 'task-title done'
                          : 'task-title'
                      }
                    >
                      {task.title}
                    </span>

                    <small>
                      Created: {task.createdAt || 'Not available'}
                    </small>
                  </div>

                  <span
                    className={`priority ${task.priority.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>

                  <div className="actions">

                    <button
                      className="edit-btn"
                      onClick={() => editTask(task)}
                      title="Edit task"
                    >
                      ✎
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                      title="Delete task"
                    >
                      ×
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </section>

        {/* FOOTER */}
        <footer>
          <p>
            Made with ♥ using React.js | TaskFlow © 2026
          </p>
        </footer>

      </main>
    </div>
  );
}

export default App;
