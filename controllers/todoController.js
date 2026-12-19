let todos = [
  { id: 1, task: "Fork Week 3 repo", completed: true },
  { id: 2, task: "Implement CRUD routes", completed: false }
];

let nextId = 3;

// GET /todos
const getAllTodos = (req, res) => {
  res.status(200).json({
    count: todos.length,
    data: todos
  });
};

// GET /todos/active (filter !completed)
const getActiveTodos = (req, res) => {
  const activeTodos = todos.filter((todo) => !todo.completed);
  res.status(200).json({
    count: activeTodos.length,
    data: activeTodos
  });
};

// GET /todos/:id (single read)
const getTodoById = (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid todo ID" });
  }

  const todo = todos.find((item) => item.id === id);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.status(200).json({ data: todo });
};

// POST /todos (requires "task" field)
const createTodo = (req, res) => {
  const { task, completed } = req.body;

  if (typeof task !== "string" || task.trim() === "") {
    return res.status(400).json({
      error: 'Validation failed: "task" field is required and must be a non-empty string'
    });
  }

  const newTodo = {
    id: nextId++,
    task: task.trim(),
    completed: typeof completed === "boolean" ? completed : false
  };

  todos.push(newTodo);
  res.status(201).json({ data: newTodo });
};

// PUT /todos/:id (full/partial update)
const updateTodo = (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid todo ID" });
  }

  const todo = todos.find((item) => item.id === id);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const { task, completed } = req.body;

  if (task !== undefined) {
    if (typeof task !== "string" || task.trim() === "") {
      return res.status(400).json({
        error: '"task" must be a non-empty string'
      });
    }
    todo.task = task.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({
        error: '"completed" must be a boolean'
      });
    }
    todo.completed = completed;
  }

  res.status(200).json({ data: todo });
};

// PATCH /todos/:id (toggle or partial update)
const patchTodo = (req, res) => updateTodo(req, res);

// DELETE /todos/:id
const deleteTodo = (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid todo ID" });
  }

  const index = todos.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const [deleted] = todos.splice(index, 1);
  res.status(200).json({
    message: "Todo deleted",
    data: deleted
  });
};

module.exports = {
  getAllTodos,
  getActiveTodos,
  getTodoById,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo
};