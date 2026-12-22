const Todo = require('../models/todo.model');

async function listTodos({ completed, search } = {}) {
  const filter = {};

  if (completed === 'true' || completed === 'false') {
    filter.completed = completed === 'true';
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ title: regex }, { description: regex }];
  }

  return Todo.find(filter).sort({ createdAt: -1 });
}

async function getTodoById(id) {
  return Todo.findById(id);
}

async function createTodo(payload) {
  return Todo.create({
    title: payload.title,
    description: payload.description ?? '',
    completed: false,
  });
}

async function updateTodo(id, payload) {
  const updates = {};
  if (payload.title !== undefined) updates.title = payload.title;
  if (payload.description !== undefined) updates.description = payload.description;
  if (payload.completed !== undefined) updates.completed = payload.completed;

  return Todo.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
}

async function deleteTodo(id) {
  return Todo.findByIdAndDelete(id);
}

module.exports = {
  listTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};