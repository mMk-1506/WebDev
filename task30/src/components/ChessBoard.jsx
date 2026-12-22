import { FILES, PIECE_GLYPHS, findKing } from '../chess/engine';

export default function ChessBoard({
  board,
  turn,
  selectedSquare,
  legalMoves,
  lastMove,
  inCheck,
  pendingPromotion,
  onSquareClick,
  onSelectPromotion,
  onCancelPromotion,
}) {
  const checkedKingPos = inCheck ? findKing(board, turn) : null;

  const isLegalDest = (r, c) =>
    legalMoves.some((m) => m.to.row === r && m.to.col === c);

  const isLastMoveSquare = (r, c) =>
    lastMove &&
    ((lastMove.from.row === r && lastMove.from.col === c) ||
      (lastMove.to.row === r && lastMove.to.col === c));

  return (
    <div className="board-frame">
      <div className="board" role="grid" aria-label="Chess Board">
        {board.map((rowPieces, r) =>
          rowPieces.map((piece, c) => {
            const isLight = (r + c) % 2 === 0;
            const isSelected =
              selectedSquare &&
              selectedSquare.row === r &&
              selectedSquare.col === c;
            const targetLegal = isLegalDest(r, c);
            const hasCapture = targetLegal && Boolean(piece);
            const isCheckedKing =
              checkedKingPos &&
              checkedKingPos.row === r &&
              checkedKingPos.col === c;

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                role="gridcell"
                aria-label={`${FILES[c]}${8 - r}${piece ? ` ${piece.color === 'w' ? 'white' : 'black'} ${piece.type}` : ' empty'}`}
                className={[
                  'square',
                  isLight ? 'light' : 'dark',
                  isSelected ? 'selected' : '',
                  isLastMoveSquare(r, c) ? 'last-move' : '',
                  isCheckedKing ? 'in-check' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => onSquareClick(r, c)}
              >
                {c === 0 && <span className="coord-rank">{8 - r}</span>}
                {r === 7 && <span className="coord-file">{FILES[c]}</span>}

                {targetLegal && (
                  <span
                    className={hasCapture ? 'capture-ring' : 'move-dot'}
                    aria-hidden="true"
                  />
                )}

                {piece && (
                  <span
                    className={`piece ${piece.color === 'w' ? 'piece-white' : 'piece-black'}`}
                  >
                    {PIECE_GLYPHS[piece.color][piece.type]}
                  </span>
                )}
              </button>
            );
          }),
        )}
      </div>

      {pendingPromotion && (
        <div className="promotion-overlay" role="dialog" aria-label="Promote Pawn">
          <div className="promotion-card">
            <p>Choose promotion piece</p>
            <div className="promotion-choices">
              {['q', 'r', 'b', 'n'].map((type) => (
                <button
                  key={type}
                  type="button"
                  className="promo-btn"
                  onClick={() => onSelectPromotion(type)}
                >
                  {PIECE_GLYPHS[turn][type]}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="ghost-btn"
              onClick={onCancelPromotion}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}