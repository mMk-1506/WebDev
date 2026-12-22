const mongoose = require('mongoose');
const todoService = require('../services/todo.service');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getAll(req, res, next) {
  try {
    const todos = await todoService.listTodos({
      completed: req.query.completed,
      search: req.query.search,
    });
    res.json({ items: todos, count: todos.length });
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }
    const todo = await todoService.getTodoById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Task not found' });
    res.json(todo);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    if (!title) {
      return res.status(400).json({ error: 'Task title is required' });
    }
    const todo = await todoService.createTodo({
      title,
      description: typeof req.body.description === 'string' ? req.body.description.trim() : '',
    });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }
    const updates = {};
    if (req.body.title !== undefined) {
      const trimmed = String(req.body.title).trim();
      if (!trimmed) return res.status(400).json({ error: 'Title cannot be empty' });
      updates.title = trimmed;
    }
    if (req.body.description !== undefined) {
      updates.description = String(req.body.description).trim();
    }
    if (req.body.completed !== undefined) {
      if (typeof req.body.completed !== 'boolean') {
        return res.status(400).json({ error: 'completed must be a boolean' });
      }
      updates.completed = req.body.completed;
    }

    const updated = await todoService.updateTodo(req.params.id, updates);
    if (!updated) return res.status(404).json({ error: 'Task not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }
    const deleted = await todoService.deleteTodo(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Task not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, create, update, remove };