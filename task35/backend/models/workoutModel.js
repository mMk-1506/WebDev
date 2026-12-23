const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Workout title is required'],
      trim: true,
    },
    load: {
      type: Number,
      required: [true, 'Load (in Kgs) is required'],
      min: [0, 'Load cannot be negative'],
    },
    reps: {
      type: Number,
      required: [true, 'Reps is required'],
      min: [1, 'Reps must be at least 1'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workout', workoutSchema);