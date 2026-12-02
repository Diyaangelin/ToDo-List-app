const API_URL = 'https://dummyjson.com/todos';

// GET: All todos
export const getTodos = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch todos');
  return response.json();
};

// GET: Single todo by ID
export const getTodoById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) throw new Error('Failed to fetch todo');
  return response.json();
};

// GET: Random todo
export const getRandomTodo = async () => {
  const response = await fetch(`${API_URL}/random`);
  if (!response.ok) throw new Error('Failed to fetch random todo');
  return response.json();
};

// GET: Pagination and selected fields
export const getTodosWithOptions = async (
  limit = 3,
  skip = 0,
  select = 'todo,completed'
) => {
  const response = await fetch(
    `${API_URL}?limit=${limit}&skip=${skip}&select=${select}`
  );
  if (!response.ok) throw new Error('Failed to fetch todos');
  return response.json();
};

// GET: Sort todos
export const getSortedTodos = async (
  sortBy = 'todo',
  order = 'asc'
) => {
  const response = await fetch(
    `${API_URL}?sortBy=${sortBy}&order=${order}`
  );
  if (!response.ok) throw new Error('Failed to sort todos');
  return response.json();
};

// GET: Todos by user ID
export const getTodosByUser = async (userId) => {
  const response = await fetch(`${API_URL}/user/${userId}`);
  if (!response.ok) throw new Error('Failed to fetch user todos');
  return response.json();
};

// POST: Add todo
export const addTodo = async (todo, completed = false, userId = 5) => {
  const response = await fetch(`${API_URL}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      todo,
      completed,
      userId
    })
  });

  if (!response.ok) throw new Error('Failed to add todo');
  return response.json();
};

// PUT: Update todo
export const updateTodo = async (id, updates) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });

  if (!response.ok) throw new Error('Failed to update todo');
  return response.json();
};

// DELETE: Delete todo
export const deleteTodo = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) throw new Error('Failed to delete todo');
  return response.json();
};