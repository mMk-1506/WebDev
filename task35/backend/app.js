// app.js
const express = require('express');
const cors = require('cors');
const workoutRoutes = require('./routes/workoutRoutes');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
  })
);
app.use(express.json());

app.use('/api/workouts', workoutRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

module.exports = app;