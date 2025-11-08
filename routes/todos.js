const express = require("express");
const router = express.Router();

const todosList = [
  {
    id: 1,
    task: "Create all APIs for Project 1",
    tags: ["NodeJS", "ExpressJS", "JavaScript"],
    status: "todo",
  },
  {
    id: 2,
    task: "Learn TypeScript",
    tags: ["TypeScript"],
    status: "doing",
  },
  {
    id: 3,
    task: "Create a blog project",
    tags: ["NodeJS", "ExpressJS", "JavaScript"],
    status: "done",
  },
];

// Get all todos
router.get("/", (req, res) => {
  res.json(todosList);
});

// Get single todos
router.get("/:id", (req, res) => {
  const todoId = parseInt(req.params.id);
  const todo = todosList.find((t) => t.id === todoId);
  if (!todo) {
    return res.status(404).json({ message: "todo not found" });
  }
  res.json(todo);
});

// add todo
router.post("/", (req, res) => {
  const todo = req.body;

  if (!todo.task) {
    return res.status(400).json({ message: "Task is required!" });
  }
  if (!todo.tags) {
    return res.status(400).json({ message: "Tags are required!" });
  }
  if (!todo.status) {
    return res.status(400).json({ message: "Status is required!" });
  }

  const newTodo = {
    id: todosList[todosList.length - 1].id + 1,
    task: todo.task,
    tags: todo.tags,
    status: todo.status,
  };
  todosList.push(newTodo);
  res.status(201).json(newTodo);
});

// update todo
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { task, tags, status } = req.body;

  const todoIndex = todosList.findIndex((t) => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ message: "todo not found" });
  }

  if (task) {
    todosList[todoIndex].task = task;
  }

  if (tags) {
    todosList[todoIndex].tags = tags;
  }

  if (status) {
    todosList[todoIndex].status = status;
  }

  res.json(todosList[todoIndex]);
});

// delete todo
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todoIndex = todosList.findIndex((t) => t.id === id);

  if (todoIndex === -1) {
    res.status(404).json({ message: "todo not found" });
  }

  todosList.splice(todoIndex, 1);

  res.json({ message: "todo deleted" });
});

module.exports = router;
