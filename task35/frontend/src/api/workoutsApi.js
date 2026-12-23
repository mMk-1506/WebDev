import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const fetchWorkouts = () => api.get('/workouts');
export const addWorkout = (data) => api.post('/workouts', data);
export const removeWorkout = (id) => api.delete(`/workouts/${id}`);