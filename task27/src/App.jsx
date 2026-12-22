import { useFetch } from './hooks/useFetch';

const PHOTOS_URL = 'https://jsonplaceholder.typicode.com/photos?_limit=16';

const TILE_COLORS = [
  '#9acd32',
  '#8b2fc9',
  '#00ff3b',
  '#c81d77',
  '#e85d9a',
  '#0066cc',
  '#45c486',
  '#6a359c',
  '#f2b705',
  '#d91e2a',
  '#00d66f',
  '#89d6df',
];

function getDimensionsLabel(url = '') {
  const match = url.match(/\/(\d{3,4})(?:\/(\d{3,4}))?$/);
  if (match) {
    return `${match[1]} x ${match[2] || match[1]}`;
  }
  return '600 x 600';
}

export default function App() {
  const { data: photos, loading, error } = useFetch(PHOTOS_URL);

  if (loading) {
    return (
      <main className="status-screen">
        <p className="status-text">Loading...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="status-screen">
        <p className="status-text">Error : {error}</p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1 className="page-title">Photos</h1>

      <section className="photos-grid" aria-label="Photos">
        {Array.isArray(photos) &&
          photos.map((photo, index) => {
            const bgColor = TILE_COLORS[index % TILE_COLORS.length];
            const shortTitle = photo.title.split(' ').slice(0, 6).join(' ');

            return (
              <article key={photo.id} className="photo-card">
                <div
                  className="photo-swatch"
                  style={{ backgroundColor: bgColor }}
                >
                  <span>{getDimensionsLabel(photo.url)}</span>
                </div>
                <p className="photo-title">{shortTitle}</p>
              </article>
            );
          })}
      </section>
    </main>
  );
}