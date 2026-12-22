export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export const PIECE_GLYPHS = {
  w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
};

export const PIECE_VALUES = {
  q: 9,
  r: 5,
  b: 3,
  n: 3,
  p: 1,
  k: 0,
};

export function createInitialBoard() {
  const backRank = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
  const board = Array.from({ length: 8 }, () => Array(8).fill(null));

  for (let col = 0; col < 8; col += 1) {
    board[0][col] = { type: backRank[col], color: 'b', hasMoved: false };
    board[1][col] = { type: 'p', color: 'b', hasMoved: false };
    board[6][col] = { type: 'p', color: 'w', hasMoved: false };
    board[7][col] = { type: 'r', color: 'w', hasMoved: false };
    board[7][col].type = backRank[col];
  }

  return board;
}

export function cloneBoard(board) {
  return board.map((row) =>
    row.map((cell) => (cell ? { ...cell } : null)),
  );
}

export function inBounds(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

export function toAlgebraic(row, col) {
  return `${FILES[col]}${8 - row}`;
}

export function opponentOf(color) {
  return color === 'w' ? 'b' : 'w';
}

export function findKing(board, color) {
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const piece = board[r][c];
      if (piece && piece.color === color && piece.type === 'k') {
        return { row: r, col: c };
      }
    }
  }
  return null;
}

export function isSquareAttacked(board, targetRow, targetCol, byColor) {
  // Pawn attacks
  const pawnDir = byColor === 'w' ? -1 : 1;
  for (const dc of [-1, 1]) {
    const r = targetRow - pawnDir;
    const c = targetCol + dc;
    if (inBounds(r, c)) {
      const p = board[r][c];
      if (p && p.color === byColor && p.type === 'p') return true;
    }
  }

  // Knight attacks
  const knightOffsets = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ];
  for (const [dr, dc] of knightOffsets) {
    const r = targetRow + dr;
    const c = targetCol + dc;
    if (inBounds(r, c)) {
      const p = board[r][c];
      if (p && p.color === byColor && p.type === 'n') return true;
    }
  }

  // King attacks (adjacent)
  for (let dr = -1; dr <= 1; dr += 1) {
    for (let dc = -1; dc <= 1; dc += 1) {
      if (dr === 0 && dc === 0) continue;
      const r = targetRow + dr;
      const c = targetCol + dc;
      if (inBounds(r, c)) {
        const p = board[r][c];
        if (p && p.color === byColor && p.type === 'k') return true;
      }
    }
  }

  // Orthogonal sliders (rook / queen)
  const orthoDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [dr, dc] of orthoDirs) {
    let r = targetRow + dr;
    let c = targetCol + dc;
    while (inBounds(r, c)) {
      const p = board[r][c];
      if (p) {
        if (p.color === byColor && (p.type === 'r' || p.type === 'q')) {
          return true;
        }
        break;
      }
      r += dr;
      c += dc;
    }
  }

  // Diagonal sliders (bishop / queen)
  const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  for (const [dr, dc] of diagDirs) {
    let r = targetRow + dr;
    let c = targetCol + dc;
    while (inBounds(r, c)) {
      const p = board[r][c];
      if (p) {
        if (p.color === byColor && (p.type === 'b' || p.type === 'q')) {
          return true;
        }
        break;
      }
      r += dr;
      c += dc;
    }
  }

  return false;
}

export function isKingInCheck(board, color) {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  return isSquareAttacked(board, kingPos.row, kingPos.col, opponentOf(color));
}

function getPseudoLegalMovesForPiece(board, row, col, enPassantTarget) {
  const piece = board[row][col];
  if (!piece) return [];

  const moves = [];
  const { color, type } = piece;
  const enemy = opponentOf(color);

  if (type === 'p') {
    const dir = color === 'w' ? -1 : 1;
    const startRow = color === 'w' ? 6 : 1;
    const promoRow = color === 'w' ? 0 : 7;

    // 1 square forward
    const oneRow = row + dir;
    if (inBounds(oneRow, col) && !board[oneRow][col]) {
      if (oneRow === promoRow) {
        for (const promo of ['q', 'r', 'b', 'n']) {
          moves.push({ from: { row, col }, to: { row: oneRow, col }, promotion: promo });
        }
      } else {
        moves.push({ from: { row, col }, to: { row: oneRow, col } });
      }

      // 2 squares forward
      const twoRow = row + dir * 2;
      if (row === startRow && !board[twoRow][col]) {
        moves.push({
          from: { row, col },
          to: { row: twoRow, col },
          enPassantCreated: { row: oneRow, col },
        });
      }
    }

    // Diagonal captures + en passant
    for (const dc of [-1, 1]) {
      const nc = col + dc;
      if (!inBounds(oneRow, nc)) continue;

      const target = board[oneRow][nc];
      if (target && target.color === enemy) {
        if (oneRow === promoRow) {
          for (const promo of ['q', 'r', 'b', 'n']) {
            moves.push({ from: { row, col }, to: { row: oneRow, col: nc }, promotion: promo });
          }
        } else {
          moves.push({ from: { row, col }, to: { row: oneRow, col: nc } });
        }
      } else if (
        enPassantTarget &&
        enPassantTarget.row === oneRow &&
        enPassantTarget.col === nc
      ) {
        moves.push({
          from: { row, col },
          to: { row: oneRow, col: nc },
          isEnPassant: true,
        });
      }
    }
    return moves;
  }

  if (type === 'n') {
    const offsets = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ];
    for (const [dr, dc] of offsets) {
      const nr = row + dr;
      const nc = col + dc;
      if (inBounds(nr, nc) && board[nr][nc]?.color !== color) {
        moves.push({ from: { row, col }, to: { row: nr, col: nc } });
      }
    }
    return moves;
  }

  if (type === 'b' || type === 'r' || type === 'q') {
    const dirs = [];
    if (type === 'b' || type === 'q') {
      dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    }
    if (type === 'r' || type === 'q') {
      dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    }

    for (const [dr, dc] of dirs) {
      let nr = row + dr;
      let nc = col + dc;
      while (inBounds(nr, nc)) {
        const target = board[nr][nc];
        if (!target) {
          moves.push({ from: { row, col }, to: { row: nr, col: nc } });
        } else {
          if (target.color === enemy) {
            moves.push({ from: { row, col }, to: { row: nr, col: nc } });
          }
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
    return moves;
  }

  if (type === 'k') {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr === 0 && dc === 0) continue;
        const nr = row + dr;
        const nc = col + dc;
        if (inBounds(nr, nc) && board[nr][nc]?.color !== color) {
          moves.push({ from: { row, col }, to: { row: nr, col: nc } });
        }
      }
    }

    // Castling
    const homeRow = color === 'w' ? 7 : 0;
    if (
      row === homeRow &&
      col === 4 &&
      !piece.hasMoved &&
      !isSquareAttacked(board, homeRow, 4, enemy)
    ) {
      // Kingside
      const kingsideRook = board[homeRow][7];
      if (
        kingsideRook &&
        kingsideRook.type === 'r' &&
        kingsideRook.color === color &&
        !kingsideRook.hasMoved &&
        !board[homeRow][5] &&
        !board[homeRow][6] &&
        !isSquareAttacked(board, homeRow, 5, enemy) &&
        !isSquareAttacked(board, homeRow, 6, enemy)
      ) {
        moves.push({
          from: { row, col },
          to: { row: homeRow, col: 6 },
          castle: 'K',
        });
      }

      // Queenside
      const queensideRook = board[homeRow][0];
      if (
        queensideRook &&
        queensideRook.type === 'r' &&
        queensideRook.color === color &&
        !queensideRook.hasMoved &&
        !board[homeRow][1] &&
        !board[homeRow][2] &&
        !board[homeRow][3] &&
        !isSquareAttacked(board, homeRow, 3, enemy) &&
        !isSquareAttacked(board, homeRow, 2, enemy)
      ) {
        moves.push({
          from: { row, col },
          to: { row: homeRow, col: 2 },
          castle: 'Q',
        });
      }
    }
  }

  return moves;
}

export function applyMoveToBoard(board, move) {
  const next = cloneBoard(board);
  const { from, to, promotion, isEnPassant, castle } = move;
  const movingPiece = next[from.row][from.col];
  let captured = next[to.row][to.col] ? { ...next[to.row][to.col] } : null;

  next[from.row][from.col] = null;

  if (isEnPassant) {
    const capturedRow = from.row;
    captured = next[capturedRow][to.col] ? { ...next[capturedRow][to.col] } : null;
    next[capturedRow][to.col] = null;
  }

  next[to.row][to.col] = {
    ...movingPiece,
    type: promotion || movingPiece.type,
    hasMoved: true,
  };

  if (castle === 'K') {
    const homeRow = from.row;
    const rook = next[homeRow][7];
    next[homeRow][7] = null;
    next[homeRow][5] = rook ? { ...rook, hasMoved: true } : null;
  } else if (castle === 'Q') {
    const homeRow = from.row;
    const rook = next[homeRow][0];
    next[homeRow][0] = null;
    next[homeRow][3] = rook ? { ...rook, hasMoved: true } : null;
  }

  return { board: next, captured, movingPiece };
}

export function getLegalMovesForSquare(board, row, col, enPassantTarget) {
  const piece = board[row][col];
  if (!piece) return [];

  const pseudoMoves = getPseudoLegalMovesForPiece(board, row, col, enPassantTarget);
  return pseudoMoves.filter((move) => {
    const { board: simulated } = applyMoveToBoard(board, move);
    return !isKingInCheck(simulated, piece.color);
  });
}

export function getAllLegalMoves(board, color, enPassantTarget) {
  const all = [];
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (board[r][c]?.color === color) {
        all.push(...getLegalMovesForSquare(board, r, c, enPassantTarget));
      }
    }
  }
  return all;
}

function buildSanNotation(boardBefore, move, boardAfter, enPassantTarget) {
  if (move.castle === 'K') return 'O-O';
  if (move.castle === 'Q') return 'O-O-O';

  const piece = boardBefore[move.from.row][move.from.col];
  const isCapture = Boolean(boardBefore[move.to.row][move.to.col]) || move.isEnPassant;
  const destSquare = toAlgebraic(move.to.row, move.to.col);

  let notation = '';

  if (piece.type === 'p') {
    if (isCapture) {
      notation += `${FILES[move.from.col]}x`;
    }
    notation += destSquare;
    if (move.promotion) {
      notation += `=${move.promotion.toUpperCase()}`;
    }
  } else {
    notation += piece.type.toUpperCase();

    // Disambiguation among same-type friendly pieces legally targeting `move.to`
    const peers = [];
    for (let r = 0; r < 8; r += 1) {
      for (let c = 0; c < 8; c += 1) {
        if (r === move.from.row && c === move.from.col) continue;
        const candidate = boardBefore[r][c];
        if (candidate && candidate.color === piece.color && candidate.type === piece.type) {
          const legal = getLegalMovesForSquare(boardBefore, r, c, enPassantTarget);
          if (legal.some((m) => m.to.row === move.to.row && m.to.col === move.to.col)) {
            peers.push({ row: r, col: c });
          }
        }
      }
    }

    if (peers.length > 0) {
      const sameFile = peers.some((p) => p.col === move.from.col);
      const sameRank = peers.some((p) => p.row === move.from.row);
      if (!sameFile) {
        notation += FILES[move.from.col];
      } else if (!sameRank) {
        notation += 8 - move.from.row;
      } else {
        notation += toAlgebraic(move.from.row, move.from.col);
      }
    }

    if (isCapture) {
      notation += 'x';
    }
    notation += destSquare;
  }

  const nextTurn = opponentOf(piece.color);
  const inCheck = isKingInCheck(boardAfter, nextTurn);
  const nextMoves = getAllLegalMoves(boardAfter, nextTurn, move.enPassantCreated || null);

  if (inCheck && nextMoves.length === 0) {
    notation += '#';
  } else if (inCheck) {
    notation += '+';
  }

  return notation;
}

export function executeMove(state, move) {
  const { board: nextBoard, captured, movingPiece } = applyMoveToBoard(state.board, move);
  const san = buildSanNotation(state.board, move, nextBoard, state.enPassantTarget);
  const nextTurn = opponentOf(state.turn);
  const nextEnPassant = move.enPassantCreated || null;
  const legalReplies = getAllLegalMoves(nextBoard, nextTurn, nextEnPassant);
  const inCheck = isKingInCheck(nextBoard, nextTurn);

  let gameStatus = 'playing';
  let statusMessage = inCheck
    ? `${nextTurn === 'w' ? 'White' : 'Black'} is in check!`
    : `${nextTurn === 'w' ? 'White' : 'Black'} to move`;

  if (legalReplies.length === 0) {
    if (inCheck) {
      gameStatus = 'checkmate';
      statusMessage = `Checkmate! ${state.turn === 'w' ? 'White' : 'Black'} wins.`;
    } else {
      gameStatus = 'stalemate';
      statusMessage = 'Draw by stalemate.';
    }
  }

  const capturedByWhite = captured && captured.color === 'b'
    ? [...state.capturedByWhite, captured]
    : state.capturedByWhite;

  const capturedByBlack = captured && captured.color === 'w'
    ? [...state.capturedByBlack, captured]
    : state.capturedByBlack;

  const snapshot = {
    board: state.board,
    turn: state.turn,
    enPassantTarget: state.enPassantTarget,
    lastMove: state.lastMove,
    capturedByWhite: state.capturedByWhite,
    capturedByBlack: state.capturedByBlack,
    gameStatus: state.gameStatus,
    statusMessage: state.statusMessage,
  };

  return {
    board: nextBoard,
    turn: nextTurn,
    enPassantTarget: nextEnPassant,
    lastMove: {
      from: move.from,
      to: move.to,
      piece: movingPiece,
      captured,
      promotion: move.promotion || null,
    },
    moves: [...state.moves, san],
    capturedByWhite,
    capturedByBlack,
    gameStatus,
    statusMessage,
    history: [...state.history, snapshot],
  };
}