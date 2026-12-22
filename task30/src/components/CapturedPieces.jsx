import { PIECE_GLYPHS, PIECE_VALUES } from '../chess/engine';

function sortCaptured(pieces) {
  return [...pieces].sort((a, b) => PIECE_VALUES[b.type] - PIECE_VALUES[a.type]);
}

export default function CapturedPieces({ label, color, pieces }) {
  const sorted = sortCaptured(pieces);

  return (
    <div className="captured-row">
      <span className="captured-label">{label}:</span>
      <span className="captured-icons" aria-label={`${label} captured pieces`}>
        {sorted.length === 0
          ? '—'
          : sorted.map((p, idx) => (
              <span key={`${p.type}-${idx}`} className="captured-glyph">
                {PIECE_GLYPHS[color][p.type]}
              </span>
            ))}
      </span>
    </div>
  );
}