const db = require('../db/db');

// Obtener todas las tareas
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await db('tasks').select('*');
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las tareas' });
  }
};

// Crear una nueva tarea
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }
    const [id] = await db('tasks').insert({ title, description });
    const newTask = await db('tasks').where({ id }).first();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tarea' });
  }
};

// Actualizar una tarea
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, is_completed } = req.body;
    const updated = await db('tasks').where({ id }).update({ title, description, is_completed });

    if (!updated) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    const task = await db('tasks').where({ id }).first();
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tarea' });
  }
};

// Eliminar una tarea
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await db('tasks').where({ id }).del();
    if (!deleted) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.status(204).send(); // 204 No Content
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la tarea' });
  }
};