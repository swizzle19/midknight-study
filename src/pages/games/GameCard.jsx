import { Link } from "react-router-dom";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  ArrowRight,
  Zap,
  Play,
} from "lucide-react";
import MiniBoard from "./MiniBoard";

export default function GameCard({
  game,
  isExpanded,
  onToggleExpand,
  onOpenReview,
}) {
  const resClass =
    game.result === "W" ? "win" : game.result === "L" ? "loss" : "draw";
  const deltaText =
    game.ratingDelta > 0
      ? `+${game.ratingDelta}`
      : game.ratingDelta < 0
      ? `${game.ratingDelta}`
      : "±0";

  return (
    <article className="ms-card ms-game-card">
      <div className="ms-game-card-main">
        <div
          className="ms-game-card-clickable"
          role="button"
          tabIndex={0}
          onClick={() => onOpenReview(game)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenReview(game);
            }
          }}
        >
          <div className={`ms-res-letter ${resClass}`}>{game.result}</div>

          <div className="ms-mini-board">
            <MiniBoard fen={game.finalFen} orientation={game.userColor} />
          </div>

          <div className="ms-game-info">
            <div className="ms-game-top-line">
              <span className="ms-game-time">{game.timeLabel}</span>
              <span className="ms-game-speed">
                {game.timeControl} {game.speed}
              </span>
              <span className="ms-game-color">
                {game.userColor === "white" ? "White" : "Black"}
              </span>
            </div>

            <div className="ms-game-opponent">
              <strong>vs {game.opponent}</strong>
              <span>{game.oppRating}</span>
            </div>

            <div className={`ms-game-term ${resClass}`}>
              {game.termination} ({deltaText})
            </div>

            <div className="ms-game-opening-name">{game.opening}</div>
            <div className="ms-game-snippet">{game.snippet}</div>
          </div>
        </div>

        <div className="ms-game-right-zone">
          <div className="ms-game-badges-col">
            {game.deviation ? (
              <span className="ms-dev-badge">
                <AlertTriangle size={13} /> Dev. M{game.deviation.moveNumber}
              </span>
            ) : (
              <span className="ms-book-badge">
                <CheckCircle2 size={13} /> In Book
              </span>
            )}
            <span className="ms-acc-chip">
              {Math.round(game.accuracy.user.total)}%
            </span>
          </div>

          <button
            type="button"
            className="ms-expand-btn"
            onClick={() => onToggleExpand(game.id)}
            aria-label={isExpanded ? "Collapse summary" : "Expand summary"}
            title="Quick summary"
          >
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="ms-game-drawer">
          <div className="ms-mini-phases">
            <span className="ms-mp opening">
              Opening <strong>{game.accuracy.user.opening}%</strong>
            </span>
            <span className="ms-mp mid">
              Middlegame <strong>{game.accuracy.user.middlegame}%</strong>
            </span>
            <span className="ms-mp end">
              Endgame <strong>{game.accuracy.user.endgame}%</strong>
            </span>
          </div>

          {game.deviation && (
            <div className="ms-dev-alert-box">
              <AlertTriangle size={17} color="var(--primary-one)" />
              <div>
                <strong>
                  Opening Deviation on Move {game.deviation.moveNumber}: played{" "}
                  <code>{game.deviation.playedSan}</code> instead of{" "}
                  <code>{game.deviation.bookSan}</code> (
                  {game.deviation.evalSwing})
                </strong>
                <p>{game.deviation.note}</p>
              </div>
            </div>
          )}

          <div className="ms-sf-box">
            <div className="ms-sf-head">
              <span>
                <Cpu size={15} color="var(--primary-two)" /> Stockfish Summary
              </span>
              <span className="ms-sf-counts">
                {game.stockfish.blunders} blunders •{" "}
                {game.stockfish.mistakes} mistakes •{" "}
                {game.stockfish.missedWins} missed wins
              </span>
            </div>
            <p>{game.stockfish.bestNote}</p>
          </div>

          <div className="ms-drawer-actions">
            <button
              type="button"
              className="ms-btn ms-btn-primary ms-xs-btn"
              onClick={() => onOpenReview(game)}
            >
              <Play size={14} /> Full Game Review
            </button>
            <Link
              to="/explore"
              state={{
                startFen: game.deviation ? game.deviation.fen : game.finalFen,
              }}
              className="ms-btn ms-btn-secondary ms-xs-btn"
            >
              Inspect in Explorer <ArrowRight size={14} />
            </Link>
            <Link to="/train" className="ms-btn ms-btn-teal ms-xs-btn">
              <Zap size={14} /> Replay Mistake in Train
            </Link>
          </div>
        </div>
      )}
    </article>
  );
}