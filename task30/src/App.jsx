import { useEffect, useState } from 'react';
import CapturedPieces from './components/CapturedPieces';
import ChessBoard from './components/ChessBoard';
import MoveList from './components/MoveList';
import {
  createInitialBoard,
  executeMove,
  getLegalMovesForSquare,
  isKingInCheck,
} from './chess/engine';

const INITIAL_TIME_SECONDS = 10 * 60; // 10:00 per player

function formatClock(seconds) {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function createInitialGameState() {
  return {
    board: createInitialBoard(),
    turn: 'w',
    enPassantTarget: null,
    lastMove: null,
    moves: [],
    capturedByWhite: [],
    capturedByBlack: [],
    gameStatus: 'playing',
    statusMessage: 'White to move',
    history: [],
  };
}

export default function App() {
  const [game, setGame] = useState(createInitialGameState);
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [pendingPromotion, setPendingPromotion] = useState(null);
  const [notice, setNotice] = useState('');

  const [whiteTime, setWhiteTime] = useState(INITIAL_TIME_SECONDS);
  const [blackTime, setBlackTime] = useState(INITIAL_TIME_SECONDS);
  const [clockRunning, setClockRunning] = useState(true);

  const inCheck = isKingInCheck(game.board, game.turn);
  const isGameOver =
    game.gameStatus === 'checkmate' ||
    game.gameStatus === 'stalemate' ||
    game.gameStatus === 'timeout';

  useEffect(() => {
    if (!clockRunning || isGameOver || pendingPromotion) return undefined;

    const timer = setInterval(() => {
      if (game.turn === 'w') {
        setWhiteTime((prev) => {
          if (prev <= 1) {
            setGame((curr) => ({
              ...curr,
              gameStatus: 'timeout',
              statusMessage: 'Time out! Black wins on time.',
            }));
            return 0;
          }
          return prev - 1;
        });
      } else {
        setBlackTime((prev) => {
          if (prev <= 1) {
            setGame((curr) => ({
              ...curr,
              gameStatus: 'timeout',
              statusMessage: 'Time out! White wins on time.',
            }));
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [clockRunning, game.turn, isGameOver, pendingPromotion]);

  const commitMove = (move) => {
    const nextGame = executeMove(game, move);
    setGame(nextGame);
    setSelectedSquare(null);
    setLegalMoves([]);
    setPendingPromotion(null);
    setNotice('');
  };

  const handleSquareClick = (row, col) => {
    if (isGameOver || pendingPromotion) return;

    const clickedPiece = game.board[row][col];

    if (selectedSquare) {
      const matchingMoves = legalMoves.filter(
        (m) => m.to.row === row && m.to.col === col,
      );

      if (matchingMoves.length > 0) {
        if (matchingMoves.some((m) => m.promotion)) {
          setPendingPromotion({
            from: selectedSquare,
            to: { row, col },
            candidates: matchingMoves,
          });
          return;
        }
        commitMove(matchingMoves[0]);
        return;
      }
    }

    if (clickedPiece && clickedPiece.color === game.turn) {
      const moves = getLegalMovesForSquare(
        game.board,
        row,
        col,
        game.enPassantTarget,
      );
      setSelectedSquare({ row, col });
      setLegalMoves(moves);
      setNotice(
        moves.length === 0
          ? 'That piece has no legal moves right now.'
          : '',
      );
      return;
    }

    if (clickedPiece && clickedPiece.color !== game.turn) {
      setNotice(
        `Illegal selection: it is ${game.turn === 'w' ? 'White' : 'Black'}'s turn.`,
      );
    } else if (selectedSquare) {
      setNotice('Illegal move for the selected piece.');
    }

    setSelectedSquare(null);
    setLegalMoves([]);
  };

  const handleSelectPromotion = (promoType) => {
    if (!pendingPromotion) return;
    const chosen =
      pendingPromotion.candidates.find((m) => m.promotion === promoType) ||
      pendingPromotion.candidates[0];
    commitMove(chosen);
  };

  const handleUndo = () => {
    if (game.history.length === 0 || pendingPromotion) return;
    const previous = game.history[game.history.length - 1];
    setGame({
      ...previous,
      moves: game.moves.slice(0, -1),
      history: game.history.slice(0, -1),
    });
    setSelectedSquare(null);
    setLegalMoves([]);
    setNotice('');
  };

  const handleNewGame = () => {
    setGame(createInitialGameState());
    setSelectedSquare(null);
    setLegalMoves([]);
    setPendingPromotion(null);
    setNotice('');
    setWhiteTime(INITIAL_TIME_SECONDS);
    setBlackTime(INITIAL_TIME_SECONDS);
    setClockRunning(true);
  };

  return (
    <div className="app">
      <header className="topbar">
        <h1>React Chess</h1>
        <div className="status-pill" role="status">
          {game.statusMessage}
        </div>
        <div className="actions">
          <button
            type="button"
            className="btn"
            onClick={() => setClockRunning((r) => !r)}
            disabled={isGameOver}
          >
            {clockRunning ? 'Pause Clock' : 'Resume Clock'}
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleUndo}
            disabled={game.history.length === 0 || Boolean(pendingPromotion)}
          >
            Undo
          </button>
          <button type="button" className="btn primary" onClick={handleNewGame}>
            New Game
          </button>
        </div>
      </header>

      {notice && (
        <p className="notice" role="alert">
          {notice}
        </p>
      )}

      <main className="arena">
        <div className="board-column">
          <div className={`player-bar ${game.turn === 'b' && !isGameOver ? 'active-turn' : ''}`}>
            <div className="player-meta">
              <span className="dot black-dot" />
              <strong>Black</strong>
              <CapturedPieces
                label="Captured"
                color="w"
                pieces={game.capturedByBlack}
              />
            </div>
            <div className="clock">{formatClock(blackTime)}</div>
          </div>

          <ChessBoard
            board={game.board}
            turn={game.turn}
            selectedSquare={selectedSquare}
            legalMoves={legalMoves}
            lastMove={game.lastMove}
            inCheck={inCheck}
            pendingPromotion={pendingPromotion}
            onSquareClick={handleSquareClick}
            onSelectPromotion={handleSelectPromotion}
            onCancelPromotion={() => setPendingPromotion(null)}
          />

          <div className={`player-bar ${game.turn === 'w' && !isGameOver ? 'active-turn' : ''}`}>
            <div className="player-meta">
              <span className="dot white-dot" />
              <strong>White</strong>
              <CapturedPieces
                label="Captured"
                color="b"
                pieces={game.capturedByWhite}
              />
            </div>
            <div className="clock">{formatClock(whiteTime)}</div>
          </div>
        </div>

        <aside className="sidebar">
          <MoveList moves={game.moves} />

          <section className="panel rules-card">
            <h2>Rules Included</h2>
            <ul>
              <li>Castling (kingside &amp; queenside), en passant, and promotion.</li>
              <li>King-safety filtering blocks moves that leave your king in check.</li>
              <li>Check, checkmate, stalemate, and clock-timeout detection.</li>
            </ul>
          </section>
        </aside>
      </main>
    </div>
  );
}