function formatRelativeTime(dateString) {
  if (!dateString) return 'just now';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / 1000));
  if (diffSec < 60) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `about ${diffMin} minute${diffMin === 1 ? '' : 's'} ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `about ${diffHr} hour${diffHr === 1 ? '' : 's'} ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `about ${diffDay} day${diffDay === 1 ? '' : 's'} ago`;
}

export default function WorkoutCard({ workout, onDelete }) {
  return (
    <article className="workout-card">
      <div>
        <h3 className="workout-title">{workout.title}</h3>
        <p className="workout-meta">
          <strong>Load (in Kgs):</strong> {workout.load}
        </p>
        <p className="workout-meta">
          <strong>Reps:</strong> {workout.reps}
        </p>
        <p className="workout-time">{formatRelativeTime(workout.createdAt)}</p>
      </div>
      <button
        type="button"
        className="delete-btn"
        aria-label={`Delete ${workout.title}`}
        onClick={() => onDelete(workout._id)}
        title="Delete workout"
      >
        🗑️
      </button>
    </article>
  );
}