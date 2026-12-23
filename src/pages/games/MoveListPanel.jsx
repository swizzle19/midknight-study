import {
  BookOpen,
  Star,
  Check,
  AlertTriangle,
  HelpCircle,
  Play,
  Swords,
  RotateCcw,
  Zap,
  Eye,
  EyeOff,
  CornerDownRight,
} from "lucide-react";

export function getClassificationMeta(move) {
  if (!move) {
    return {
      label: "Start Position",
      badge: "•",
      tone: "muted",
      bg: "#3A3F47",
      fg: "#F8F5F2",
      Icon: null,
    };
  }
  switch (move.classification) {
    case "book":
      return {
        label: move.isRepertoireBook ? "Your Repertoire Book" : "Theory Book",
        badge: "book",
        tone: move.isRepertoireBook ? "rep-book" : "book",
        bg: move.isRepertoireBook ? "#14B8A6" : "#C59B6D",
        fg: "#FFFFFF",
        Icon: BookOpen,
      };
    case "brilliant":
      return { label: "Brilliant", badge: "!!", tone: "teal", bg: "#14B8A6", fg: "#070A0D", Icon: Star };
    case "great":
      return { label: "Great Move", badge: "!", tone: "blue", bg: "#3B82F6", fg: "#FFFFFF", Icon: Star };
    case "best":
      return { label: "Best Move", badge: "★", tone: "green", bg: "#00D26A", fg: "#070A0D", Icon: Star };
    case "excellent":
      return { label: "Excellent", badge: "✓", tone: "green", bg: "#22C55E", fg: "#FFFFFF", Icon: Check };
    case "good":
      return { label: "Good", badge: "✓", tone: "muted", bg: "#64748B", fg: "#FFFFFF", Icon: Check };
    case "inaccuracy":
      return { label: "Inaccuracy", badge: "?!", tone: "yellow", bg: "#F5C400", fg: "#FFFFFF", Icon: AlertTriangle };
    case "mistake":
      return { label: "Mistake", badge: "?", tone: "orange", bg: "#F97316", fg: "#FFFFFF", Icon: AlertTriangle };
    case "blunder":
      return { label: "Blunder", badge: "??", tone: "red", bg: "#FF2968", fg: "#FFFFFF", Icon: AlertTriangle };
    default:
      return { label: "Move", badge: "", tone: "muted", bg: "#3A3F47", fg: "#FFFFFF", Icon: null };
  }
}

export default function MoveListPanel({
  game,
  currentPly,
  onJumpToPly,
  sidelines,
  activeSideline,
  onSelectSidelineMove,
  onExitSideline,
  coachEnabled,
  setCoachEnabled,
  quizMode,
  setQuizMode,
  quizFeedback,
  wrongAttemptSan,
  inRefutation,
  onPlayRefutation,
  onSolveRefutation,
  onExitRefutation,
  onSendToTrain,
}) {
  const pairs = [];
  for (let i = 0; i < game.moves.length; i += 2) {
    pairs.push({
      moveNumber: Math.floor(i / 2) + 1,
      white: game.moves[i],
      black: game.moves[i + 1] || null,
    });
  }

  const activeMove = currentPly > 0 ? game.moves[currentPly - 1] : null;
  const meta = getClassificationMeta(activeMove);
  const isDeviationPly =
    game.deviation && activeMove && activeMove.ply === game.deviation.plyIndex + 1;

  const isUserSlipHere =
    activeMove &&
    ((game.userColor === "white" && activeMove.side === "w") ||
      (game.userColor === "black" && activeMove.side === "b")) &&
    ["blunder", "mistake", "inaccuracy"].includes(activeMove.classification);

  const hideAnswerForQuiz =
    quizMode && isUserSlipHere && quizFeedback !== "solved";

  const renderSidelinesForPly = (anchorPly) => {
    const branch = sidelines[anchorPly];
    if (!branch || branch.length === 0) return null;

    return (
      <div className="ms-sideline-branch">
        <CornerDownRight size={13} className="ms-sl-arrow" />
        <div className="ms-sl-moves">
          {branch.map((slMove, idx) => {
            const isSelected =
              activeSideline?.anchorPly === anchorPly &&
              activeSideline?.stepIndex === idx;
            return (
              <button
                key={`${anchorPly}-${idx}-${slMove.san}`}
                type="button"
                className={`ms-sl-pill ${isSelected ? "active" : ""}`}
                onClick={() => onSelectSidelineMove(anchorPly, idx)}
              >
                {slMove.moveLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMoveCell = (m) => {
    if (!m) return <div className="ms-mv-cell empty" />;
    const mMeta = getClassificationMeta(m);
    const Icon = mMeta.Icon;
    const isDev = game.deviation && m.ply === game.deviation.plyIndex + 1;
    const isCurrentMain = !activeSideline && currentPly === m.ply;

    return (
      <button
        type="button"
        className={`ms-mv-cell ${isCurrentMain ? "active" : ""}`}
        onClick={() => onJumpToPly(m.ply)}
      >
        <span className="ms-mv-san">
          {Icon && (
            <span className={`ms-mv-icon tone-${mMeta.tone}`}>
              <Icon size={12} />
            </span>
          )}
          {m.san}
          {isDev && (
            <span className="ms-dev-dot" title="Repertoire deviation">
              ▲
            </span>
          )}
        </span>
        <span className="ms-mv-eval">{m.evalText}</span>
      </button>
    );
  };

  return (
    <div className="ms-movelist-split">
      {/* Top 2/3: Move List + Branching Sidelines */}
      <div className="ms-moves-scroll">
        {renderSidelinesForPly(0)}
        {pairs.map((row) => (
          <div key={row.moveNumber} className="ms-mv-group">
            <div className="ms-mv-row">
              <span className="ms-mv-num">{row.moveNumber}.</span>
              {renderMoveCell(row.white)}
              {renderMoveCell(row.black)}
            </div>
            {row.white && renderSidelinesForPly(row.white.ply)}
            {row.black && renderSidelinesForPly(row.black.ply)}
          </div>
        ))}
      </div>

      {/* Bottom 1/3: Move Evaluator & Coach Explainer */}
      <div className="ms-coach-box">
        <div className="ms-coach-toolbar">
          <div className="ms-coach-toggles">
            <button
              type="button"
              className={`ms-mini-toggle ${coachEnabled ? "active" : ""}`}
              onClick={() => setCoachEnabled((v) => !v)}
            >
              {coachEnabled ? <Eye size={13} /> : <EyeOff size={13} />}
              Coach {coachEnabled ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              className={`ms-mini-toggle ${quizMode ? "active-quiz" : ""}`}
              onClick={() => setQuizMode((v) => !v)}
            >
              <HelpCircle size={13} />
              Solve Mode {quizMode ? "ON" : "OFF"}
            </button>
          </div>

          {activeSideline ? (
            <button
              type="button"
              className="ms-mini-toggle active-quiz"
              onClick={onExitSideline}
            >
              <RotateCcw size={12} /> Back to Mainline
            </button>
          ) : (
            activeMove && (
              <span className={`ms-eval-pill tone-${meta.tone}`}>
                {meta.label}
              </span>
            )
          )}
        </div>

        {activeSideline ? (
          <div className="ms-coach-body">
            <div className="ms-coach-headline">
              <strong>Exploring Sideline</strong>
              <span className="ms-book-badge">Free Analysis</span>
            </div>
            <p className="ms-coach-text">
              Keep dragging pieces on the board to extend this variation, or
              click any mainline move above to jump back. Your sidelines are
              automatically included when you export PGN.
            </p>
          </div>
        ) : !coachEnabled ? (
          <p className="ms-coach-muted">
            Move Coach is hidden. Turn Coach ON to view notes and refutations.
          </p>
        ) : !activeMove ? (
          <p className="ms-coach-muted">
            Step through moves with <strong>← / →</strong>, drag any piece to
            explore sidelines, or click a Stockfish line above.
          </p>
        ) : hideAnswerForQuiz ? (
          <div className="ms-quiz-prompt">
            <strong>
              Find the Better Move! You played {activeMove.san} (
              {activeMove.evalText}).
            </strong>
            <p>
              Drag the stronger move on the board to punish or avoid this slip.
            </p>
            {quizFeedback === "wrong" && (
              <span className="ms-quiz-wrong">
                Fail ({wrongAttemptSan}) — try again, or click Show Refutation.
              </span>
            )}
            <div className="ms-coach-actions">
              <button
                type="button"
                className="ms-btn ms-btn-secondary ms-xs-btn"
                onClick={onPlayRefutation}
              >
                <Play size={13} /> Show Refutation
              </button>
            </div>
          </div>
        ) : (
          <div className="ms-coach-body">
            <div className="ms-coach-headline">
              <strong>
                {activeMove.moveNumber}
                {activeMove.side === "w" ? "." : "..."} {activeMove.san}
              </strong>
              <span className="ms-coach-eval">{activeMove.evalText}</span>
              {isDeviationPly && (
                <span className="ms-dev-badge">Left Repertoire</span>
              )}
              {quizFeedback === "solved" && (
                <span className="ms-book-badge">Solved!</span>
              )}
            </div>

            <p className="ms-coach-text">{activeMove.explainer}</p>

            {activeMove.bestSan && activeMove.bestSan !== activeMove.san && (
              <div className="ms-best-suggest">
                Engine best: <code>{activeMove.bestSan}</code>
              </div>
            )}

            <div className="ms-coach-actions">
              {(activeMove.refutationSans?.length > 0 ||
                (activeMove.bestSan && activeMove.bestSan !== activeMove.san)) &&
                (!inRefutation ? (
                  <>
                    <button
                      type="button"
                      className="ms-btn ms-btn-primary ms-xs-btn"
                      onClick={onPlayRefutation}
                    >
                      <Play size={13} /> Show Refutation
                    </button>
                    {isUserSlipHere && (
                      <button
                        type="button"
                        className="ms-btn ms-btn-secondary ms-xs-btn"
                        onClick={onSolveRefutation}
                      >
                        <Swords size={13} /> Play Best Move
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    className="ms-btn ms-btn-secondary ms-xs-btn"
                    onClick={onExitRefutation}
                  >
                    <RotateCcw size={13} /> Return to Game
                  </button>
                ))}

              {isUserSlipHere && (
                <button
                  type="button"
                  className="ms-btn ms-btn-teal ms-xs-btn"
                  onClick={() => onSendToTrain(activeMove)}
                >
                  <Zap size={13} /> Save to Train
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}