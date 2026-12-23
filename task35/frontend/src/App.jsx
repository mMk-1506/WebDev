import { useEffect, useState } from 'react';
import { fetchWorkouts, removeWorkout } from './api/workoutsApi';
import { useWorkouts } from './context/WorkoutContext';
import WorkoutCard from './components/WorkoutCard';
import WorkoutForm from './components/WorkoutForm';

export default function App() {
  const { workouts, dispatch } = useWorkouts();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.title = 'Workout Budyyy';
    let active = true;

    fetchWorkouts()
      .then(({ data }) => {
        if (active) {
          dispatch({ type: 'SET_WORKOUTS', payload: data });
          setError(null);
        }
      })
      .catch(() => {
        if (active) setError('Failed to load workouts.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch]);

  const handleDelete = async (id) => {
    try {
      await removeWorkout(id);
      dispatch({ type: 'DELETE_WORKOUT', payload: id });
    } catch {
      setError('Failed to delete workout.');
    }
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Workout Budyyy</h1>
      </header>

      <main className="layout">
        <section className="workouts-list">
          {loading && <p>Loading workouts...</p>}
          {error && <p className="list-error">{error}</p>}
          {!loading && workouts.length === 0 && <p>No workouts logged yet.</p>}
          {workouts.map((workout) => (
            <WorkoutCard
              key={workout._id}
              workout={workout}
              onDelete={handleDelete}
            />
          ))}
        </section>

        <aside className="form-column">
          <WorkoutForm />
        </aside>
      </main>
    </div>
  );
}