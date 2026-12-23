const CLASS_ROWS = [
  { key: "brilliant", label: "Brilliant", symbol: "!!", tone: "teal" },
  { key: "great", label: "Great", symbol: "!", tone: "blue" },
  { key: "best", label: "Best", symbol: "★", tone: "green" },
  { key: "excellent", label: "Excellent", symbol: "✓", tone: "green" },
  { key: "good", label: "Good", symbol: "○", tone: "muted" },
  { key: "book", label: "Book", symbol: "📖", tone: "book" },
  { key: "inaccuracy", label: "Inaccuracy", symbol: "?!", tone: "yellow" },
  { key: "mistake", label: "Mistake", symbol: "?", tone: "orange" },
  { key: "miss", label: "Miss", symbol: "✕", tone: "red" },
  { key: "blunder", label: "Blunder", symbol: "??", tone: "red" },
];

export default function ReviewSummaryTab({
  game,
  userName,
  currentPly,
  onJumpToPly,
}) {
  const moves = game?.moves ?? [];
  const maxSpent = Math.max(...moves.map((m) => m.spentSec), 15);
  const userPhases = game?.estimatedRating?.userPhases ?? {};
  const userAcc = game?.accuracy?.user ?? {};
  const oppAcc = game?.accuracy?.opp ?? {};

  // Build SVG polyline points for Eval Graph (-600cp to +600cp clamped)
  const width = 400;
  const height = 100;
  const evalPoints = moves.map((m, idx) => {
    const x = moves.length > 1 ? (idx / (moves.length - 1)) * width : width / 2;
    const clamped = Math.max(-600, Math.min(600, m.evalCp));
    const y = height / 2 - (clamped / 600) * (height / 2 - 8);
    return { x, y, move: m };
  });

  const linePath = evalPoints.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = evalPoints.length
    ? `0,${height / 2} ${linePath} ${width},${height / 2}`
    : "";

  const activePoint = evalPoints[currentPly - 1];

  return (
    <div className="ms-summary-tab">
      {/* Head-to-Head Accuracy */}
      <div className="ms-h2h-card">
        <div className="ms-h2h-col">
          <span className="ms-h2h-name">
            {game.opponent} ({game.oppRating})
          </span>
          <strong className="ms-h2h-acc">{oppAcc.total ?? "—"}%</strong>
          <span className="ms-h2h-est">
            Played like {game?.estimatedRating?.opp ?? "—"}
          </span>
        </div>

        <div className="ms-h2h-vs">VS</div>

        <div className="ms-h2h-col highlight">
          <span className="ms-h2h-name">
            {userName} ({game.userRating})
          </span>
          <strong className="ms-h2h-acc">{userAcc.total ?? "—"}%</strong>
          <span className="ms-h2h-est">
            Played like {game?.estimatedRating?.user ?? "—"}
          </span>
        </div>
      </div>

      {/* Phase Ratings (Opening / Middlegame / Endgame) */}
      <div className="ms-phase-rating-row">
        <div className="ms-pr-box opening">
          <span>Opening</span>
          <strong>{userAcc.opening ?? "—"}%</strong>
          <small>~{userPhases.opening ?? "—"}</small>
        </div>
        <div className="ms-pr-box mid">
          <span>Middlegame</span>
          <strong>{userAcc.middlegame ?? "—"}%</strong>
          <small>~{userPhases.middlegame ?? "—"}</small>
        </div>
        <div className="ms-pr-box end">
          <span>Endgame</span>
          <strong>{userAcc.endgame ?? "—"}%</strong>
          <small>~{userPhases.endgame ?? "—"}</small>
        </div>
      </div>

      {/* Clickable Evaluation Graph */}
      <div className="ms-graph-box">
        <div className="ms-graph-head">
          <span>Evaluation Graph</span>
          <small>Click any point to jump</small>
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="ms-eval-svg">
          <line
            x1="0"
            y1={height / 2}
            x2={width}
            y2={height / 2}
            stroke="var(--border-color)"
            strokeDasharray="4 4"
          />
          {areaPath && (
            <polygon points={areaPath} fill="rgba(20, 184, 166, 0.16)" />
          )}
          {linePath && (
            <polyline
              fill="none"
              stroke="var(--primary-two)"
              strokeWidth="2.4"
              points={linePath}
            />
          )}
          {activePoint && (
            <line
              x1={activePoint.x}
              y1="0"
              x2={activePoint.x}
              y2={height}
              stroke="var(--primary-one)"
              strokeWidth="1.5"
            />
          )}
          {evalPoints.map((p) => {
            const isBad =
              p.move.classification === "blunder" ||
              p.move.classification === "mistake";
            return (
              <circle
                key={p.move.ply}
                cx={p.x}
                cy={p.y}
                r={isBad || p.move.ply === currentPly ? 4.5 : 3}
                fill={
                  p.move.classification === "blunder"
                    ? "var(--incorrect-red)"
                    : p.move.classification === "mistake"
                    ? "var(--close-yellow)"
                    : p.move.ply === currentPly
                    ? "var(--primary-one)"
                    : "var(--primary-two)"
                }
                style={{ cursor: "pointer" }}
                onClick={() => onJumpToPly(p.move.ply)}
              >
                <title>
                  Move {p.move.moveNumber}: {p.move.san} ({p.move.evalText})
                </title>
              </circle>
            );
          })}
        </svg>
      </div>

      {/* Time Usage / Clock Graph */}
      <div className="ms-graph-box">
        <div className="ms-graph-head">
          <span>Time Spent per Move</span>
          <small>Seconds (red = low clock / long think)</small>
        </div>
        <div className="ms-clock-bars">
          {moves.map((m) => {
            const pct = Math.max(8, Math.round((m.spentSec / maxSpent) * 100));
            const isLongOrLow = m.spentSec >= 35 || m.clockSec < 120;
            return (
              <button
                key={m.ply}
                type="button"
                className={`ms-clock-bar-wrap ${
                  currentPly === m.ply ? "active" : ""
                }`}
                onClick={() => onJumpToPly(m.ply)}
                title={`Move ${m.moveNumber} (${m.san}): ${m.spentSec}s spent`}
              >
                <span
                  className={`ms-clock-bar ${
                    isLongOrLow ? "warn" : m.side === "w" ? "white" : "black"
                  }`}
                  style={{ height: `${pct}%` }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Move Classification Breakdown */}
      <div className="ms-class-table">
        <div className="ms-class-head">
          <span>{game.opponent}</span>
          <span>Move Quality</span>
          <span>{userName}</span>
        </div>
        {CLASS_ROWS.map((row) => (
          <div key={row.key} className="ms-class-row">
            <strong>{game?.classifications?.opp?.[row.key] ?? 0}</strong>
            <span className={`ms-class-label tone-${row.tone}`}>
              <span className="ms-class-sym">{row.symbol}</span> {row.label}
            </span>
            <strong>{game?.classifications?.user?.[row.key] ?? 0}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}