const PIECE_GLYPHS = {
  K: "♔",
  Q: "♕",
  R: "♖",
  B: "♗",
  N: "♘",
  P: "♙",
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟",
};

function parseBoard(fen) {
  const rows = fen.split(" ")[0].split("/");
  return rows.map((row) => {
    const cells = [];
    for (const ch of row) {
      if (/\d/.test(ch)) {
        for (let i = 0; i < Number(ch); i++) cells.push(null);
      } else {
        cells.push(ch);
      }
    }
    return cells;
  });
}

export default function MiniBoard({ fen, orientation = "white" }) {
  const grid = parseBoard(fen);
  const squares = [];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const boardRow = orientation === "white" ? r : 7 - r;
      const boardCol = orientation === "white" ? c : 7 - c;
      const isLight = (boardRow + boardCol) % 2 === 0;
      const piece = grid[boardRow]?.[boardCol] || null;
      const isWhitePiece = piece && piece === piece.toUpperCase();

      squares.push(
        <g key={`${r}-${c}`}>
          <rect
            x={c * 10}
            y={r * 10}
            width="10"
            height="10"
            fill={isLight ? "#d9e1ec" : "#2c394d"}
          />
          {piece && (
            <text
              x={c * 10 + 5}
              y={r * 10 + 7.7}
              textAnchor="middle"
              fontSize="7.6"
              fill={isWhitePiece ? "#ffffff" : "#0b0f17"}
              stroke={isWhitePiece ? "#0b0f17" : "#ffffff"}
              strokeWidth={isWhitePiece ? "0.45" : "0.22"}
              paintOrder="stroke"
              style={{ userSelect: "none" }}
            >
              {PIECE_GLYPHS[piece]}
            </text>
          )}
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 80 80"
      className="ms-mini-board-svg"
      aria-hidden="true"
    >
      {squares}
    </svg>
  );
}