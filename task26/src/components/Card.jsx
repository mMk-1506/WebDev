export default function Card({
  title,
  description,
  image,
  gradientFrom = '#ff5f6d',
  gradientTo = '#3b82f6',
}) {
  const borderStyle = {
    '--border-start': gradientFrom,
    '--border-end': gradientTo,
  };

  return (
    <article className="gradient-card" style={borderStyle}>
      <div className="gradient-card-inner">
        <div className="card-media">
          <img src={image} alt={title} className="card-image" loading="lazy" />
        </div>
        <h2 className="card-title">{title}</h2>
        <p className="card-description">{description}</p>
      </div>
    </article>
  );
}