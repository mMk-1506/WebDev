const mongoose = require('mongoose');
const Workout = require('../models/workoutModel');

const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({}).sort({ createdAt: -1 });
    res.status(200).json(workouts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
};

const createWorkout = async (req, res) => {
  const { title, load, reps } = req.body;
  const emptyFields = [];

  if (!title || !String(title).trim()) emptyFields.push('title');
  if (load === '' || load === undefined || load === null || Number.isNaN(Number(load)) || Number(load) < 0) {
    emptyFields.push('load');
  }
  if (reps === '' || reps === undefined || reps === null || Number.isNaN(Number(reps)) || Number(reps) < 1) {
    emptyFields.push('reps');
  }

  if (emptyFields.length > 0) {
    return res.status(400).json({
      error: 'Please fill in all fields with valid values',
      emptyFields,
    });
  }

  try {
    const workout = await Workout.create({
      title: String(title).trim(),
      load: Number(load),
      reps: Number(reps),
    });
    res.status(201).json(workout);
  } catch (err) {
    res.status(400).json({ error: err.message, emptyFields });
  }
};

const deleteWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid workout ID' });
  }

  try {
    const workout = await Workout.findByIdAndDelete(id);
    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' });
    }
    res.status(200).json(workout);
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete workout' });
  }
};

module.exports = {
  getWorkouts,
  createWorkout,
  deleteWorkout,
};