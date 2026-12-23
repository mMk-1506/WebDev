import { useState } from 'react';
import { addWorkout } from '../api/workoutsApi';
import { useWorkouts } from '../context/WorkoutContext';

export default function WorkoutForm() {
  const { dispatch } = useWorkouts();
  const [title, setTitle] = useState('');
  const [load, setLoad] = useState('');
  const [reps, setReps] = useState('');
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setEmptyFields([]);
    setSubmitting(true);

    try {
      const { data } = await addWorkout({
        title,
        load: Number(load),
        reps: Number(reps),
      });
      dispatch({ type: 'CREATE_WORKOUT', payload: data });
      setTitle('');
      setLoad('');
      setReps('');
    } catch (err) {
      const msg = err.response?.data?.error || 'Could not add workout';
      const invalid = err.response?.data?.emptyFields || [];
      setError(msg);
      setEmptyFields(invalid);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="workout-form" onSubmit={handleSubmit} noValidate>
      <h2>Add a New Workout</h2>

      <label htmlFor="title">Exercise Title:</label>
      <input
        id="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={emptyFields.includes('title') ? 'input-error' : ''}
        placeholder="e.g., Chest"
      />

      <label htmlFor="load">Load (in Kgs):</label>
      <input
        id="load"
        type="number"
        min="0"
        value={load}
        onChange={(e) => setLoad(e.target.value)}
        className={emptyFields.includes('load') ? 'input-error' : ''}
        placeholder="e.g., 15"
      />

      <label htmlFor="reps">Reps:</label>
      <input
        id="reps"
        type="number"
        min="1"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
        className={emptyFields.includes('reps') ? 'input-error' : ''}
        placeholder="e.g., 30"
      />

      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Workout'}
      </button>

      {error && <div className="form-error">{error}</div>}
    </form>
  );
}