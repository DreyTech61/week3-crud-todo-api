const express = require("express");
const router = express.Router();
const {
  getAllTodos,
  getActiveTodos,
  getTodoById,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo
} = require("../controllers/todoController");

// IMPORTANT: /active must come before /:id
router.get("/active", getActiveTodos);

router.get("/", getAllTodos);
router.get("/:id", getTodoById);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.patch("/:id", patchTodo);
router.delete("/:id", deleteTodo);

module.exports = router;