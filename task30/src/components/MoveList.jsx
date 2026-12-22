export default function MoveList({ moves }) {
  const pairs = [];
  for (let i = 0; i < moves.length; i += 2) {
    pairs.push({
      moveNumber: i / 2 + 1,
      white: moves[i],
      black: moves[i + 1] || '',
    });
  }

  return (
    <section className="panel" aria-label="Move History">
      <div className="panel-header">
        <h2>Moves (SAN)</h2>
        <span className="badge">{moves.length} ply</span>
      </div>

      {pairs.length === 0 ? (
        <p className="empty-text">No moves played yet.</p>
      ) : (
        <div className="moves-scroll">
          <table className="moves-table">
            <thead>
              <tr>
                <th>#</th>
                <th>White</th>
                <th>Black</th>
              </tr>
            </thead>
            <tbody>
              {pairs.map((row) => (
                <tr key={row.moveNumber}>
                  <td>{row.moveNumber}.</td>
                  <td>{row.white}</td>
                  <td>{row.black}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}