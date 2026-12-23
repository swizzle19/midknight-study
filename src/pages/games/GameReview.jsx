import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import {
  ArrowLeft,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Play,
  Pause,
  FlipVertical2,
  AlertTriangle,
  Share2,
  Copy,
  ExternalLink,
  Check,
  Cpu,
  GitBranch,
  Zap,
  Compass,
  Clock,
  ChevronDown,
  ChevronUp,
  BookOpen,
} from "lucide-react";
import MoveListPanel, { getClassificationMeta } from "./MoveListPanel";
import KeyMomentsTab from "./KeyMomentsTab";
import ReviewSummaryTab from "./ReviewSummaryTab";
import { playChessSound, getMoveSoundType } from "../../utils/sound";
import "./GameReview.css";

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function getSquareBadgePosition(square, orientation) {
  if (!square || square.length !== 2) return null;
  const fileIdx = square.charCodeAt(0) - 97;
  const rankIdx = parseInt(square[1], 10) - 1;
  if (fileIdx < 0 || fileIdx > 7 || rankIdx < 0 || rankIdx > 7) return null;

  const col = orientation === "white" ? fileIdx : 7 - fileIdx;
  const row = orientation === "white" ? 7 - rankIdx : rankIdx;

  // Anchor to the top-right corner of the destination square, clamped slightly on edges
  const leftPct = ((col + 1) / 8) * 100;
  const topPct = (row / 8) * 100;
  const shiftX = col === 7 ? "-82%" : "-48%";
  const shiftY = row === 0 ? "-12%" : "-42%";

  return {
    left: `${leftPct}%`,
    top: `${topPct}%`,
    transform: `translate(${shiftX}, ${shiftY})`,
  };
}

const START_FEN = new Chess().fen();

export default function GameReview({ game, userName, onBack }) {
  const navigate = useNavigate();

  const [currentPly, setCurrentPly] = useState(
    game.deviation ? game.deviation.plyIndex + 1 : 0
  );
  const [orientation, setOrientation] = useState(game.userColor);
  const [activeTab, setActiveTab] = useState("moves"); // "moves" | "moments" | "summary"
  const [autoPlay, setAutoPlay] = useState(false);

  // Free Analysis Sidelines keyed by anchorPly -> [{ san, moveLabel, fen, from, to }]
  const [sidelines, setSidelines] = useState({});
  const [activeSideline, setActiveSideline] = useState(null); // { anchorPly, stepIndex } | null

  // Coach, Quiz, Multi-PV, Refutation & Mistake Training Queue
  const [coachEnabled, setCoachEnabled] = useState(true);
  const [quizMode, setQuizMode] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState(null); // null | "wrong" | "solved"
  const [wrongAttemptSan, setWrongAttemptSan] = useState("");
  const [solvedPlies, setSolvedPlies] = useState([]);
  const [showMultiPv, setShowMultiPv] = useState(true);

  const [refutationFen, setRefutationFen] = useState(null);
  const [refutationStep, setRefutationStep] = useState(0);
  const [refutationShownPlies, setRefutationShownPlies] = useState([]);

  const [shareOpen, setShareOpen] = useState(false);
  const [toast, setToast] = useState("");

  const flashToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  }, []);

  const activeMove = currentPly > 0 ? game.moves[currentPly - 1] : null;

  const activeSidelineMove = useMemo(() => {
    if (!activeSideline) return null;
    return sidelines[activeSideline.anchorPly]?.[activeSideline.stepIndex] || null;
  }, [activeSideline, sidelines]);

  const jumpToPly = useCallback(
    (ply, silent = false) => {
      const clamped = Math.max(0, Math.min(game.moves.length, ply));
      setRefutationFen(null);
      setRefutationStep(0);
      setActiveSideline(null);
      setQuizFeedback(null);
      setWrongAttemptSan("");
      setAutoPlay(false);
      setCurrentPly(clamped);

      if (!silent && clamped > 0) {
        const mv = game.moves[clamped - 1];
        playChessSound(getMoveSoundType(mv?.san));
      }
    },
    [game.moves]
  );

  const userMistakePlies = useMemo(
    () =>
      game.moves
        .filter(
          (m) =>
            ((game.userColor === "white" && m.side === "w") ||
              (game.userColor === "black" && m.side === "b")) &&
            ["blunder", "mistake", "inaccuracy"].includes(m.classification)
        )
        .map((m) => m.ply),
    [game]
  );

  const jumpToNextMistake = useCallback(() => {
    const next = game.moves.find(
      (m) =>
        m.ply > currentPly &&
        ["blunder", "mistake"].includes(m.classification)
    );
    const fallback = game.moves.find((m) =>
      ["blunder", "mistake"].includes(m.classification)
    );
    const target = next || fallback;
    if (target) jumpToPly(target.ply);
  }, [currentPly, game.moves, jumpToPly]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target?.tagName)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (activeSideline) {
          if (activeSideline.stepIndex > 0) {
            setActiveSideline((s) => ({ ...s, stepIndex: s.stepIndex - 1 }));
            playChessSound("move");
          } else {
            setActiveSideline(null);
            playChessSound("move");
          }
        } else {
          jumpToPly(currentPly - 1);
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (activeSideline) {
          const branch = sidelines[activeSideline.anchorPly] || [];
          if (activeSideline.stepIndex < branch.length - 1) {
            setActiveSideline((s) => ({ ...s, stepIndex: s.stepIndex + 1 }));
            playChessSound("move");
          }
        } else {
          jumpToPly(currentPly + 1);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        jumpToPly(0);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        jumpToPly(game.moves.length);
      } else if (e.key.toLowerCase() === "f") {
        setOrientation((o) => (o === "white" ? "black" : "white"));
      } else if (e.key.toLowerCase() === "b") {
        jumpToNextMistake();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSideline, currentPly, game.moves.length, jumpToNextMistake, jumpToPly, sidelines]);

  // Auto-play timer
  useEffect(() => {
    if (!autoPlay) return;
    if (currentPly >= game.moves.length) {
      setAutoPlay(false);
      return;
    }
    const id = setTimeout(() => {
      const nextPly = currentPly + 1;
      setCurrentPly(nextPly);
      playChessSound(getMoveSoundType(game.moves[nextPly - 1]?.san));
    }, 900);
    return () => clearTimeout(id);
  }, [autoPlay, currentPly, game.moves]);

  // Animated Refutation / Best Move playback
  const startRefutation = () => {
    if (!activeMove) return;
    setQuizMode(false);
    setActiveSideline(null);

    if (activeMove.refutationSans?.length > 0) {
      const baseChess = new Chess(activeMove.fen);
      const first = baseChess.move(activeMove.refutationSans[0]);
      if (!first) return;
      setRefutationFen(baseChess.fen());
      setRefutationStep(1);
      playChessSound(getMoveSoundType(first.san));
      setRefutationShownPlies((prev) =>
        prev.includes(activeMove.ply) ? prev : [...prev, activeMove.ply]
      );
    } else if (activeMove.bestSan && activeMove.bestSan !== activeMove.san) {
      const baseChess = new Chess(activeMove.prevFen);
      const best = baseChess.move(activeMove.bestSan);
      if (best) {
        setRefutationFen(baseChess.fen());
        setRefutationStep(1);
        playChessSound(getMoveSoundType(best.san));
      }
    }
  };

  useEffect(() => {
    if (!refutationFen || !activeMove?.refutationSans?.length) return;
    if (refutationStep >= activeMove.refutationSans.length) return;
    const id = setTimeout(() => {
      const board = new Chess(refutationFen);
      const next = board.move(activeMove.refutationSans[refutationStep]);
      if (next) {
        setRefutationFen(board.fen());
        setRefutationStep((s) => s + 1);
        playChessSound(getMoveSoundType(next.san));
      }
    }, 950);
    return () => clearTimeout(id);
  }, [refutationFen, refutationStep, activeMove]);

  const isUserSlipHere =
    activeMove &&
    ((game.userColor === "white" && activeMove.side === "w") ||
      (game.userColor === "black" && activeMove.side === "b")) &&
    ["blunder", "mistake", "inaccuracy"].includes(activeMove.classification);

  const quizActiveNow = quizMode && isUserSlipHere && quizFeedback !== "solved";

  const boardPositionForDisplay = useMemo(() => {
    if (quizActiveNow && activeMove) return activeMove.prevFen;
    if (refutationFen) return refutationFen;
    if (activeSidelineMove) return activeSidelineMove.fen;
    return activeMove?.fen || START_FEN;
  }, [quizActiveNow, activeMove, refutationFen, activeSidelineMove]);

  // Add a move to free analysis sidelines
  const pushSidelineMove = (moveInput) => {
    const baseFen = activeSidelineMove
      ? activeSidelineMove.fen
      : activeMove?.fen || START_FEN;
    const chess = new Chess(baseFen);
    try {
      const moved = chess.move(moveInput);
      if (!moved) return false;

      const anchorPly = activeSideline ? activeSideline.anchorPly : currentPly;
      const existing = activeSideline
        ? (sidelines[anchorPly] || []).slice(0, activeSideline.stepIndex + 1)
        : [];

      const totalPlyNum = anchorPly + existing.length + 1;
      const mvNum = Math.floor((totalPlyNum - 1) / 2) + 1;
      const isWhiteMove = totalPlyNum % 2 === 1;
      const moveLabel = isWhiteMove ? `${mvNum}. ${moved.san}` : `${mvNum}... ${moved.san}`;

      const entry = {
        san: moved.san,
        moveLabel,
        fen: chess.fen(),
        from: moved.from,
        to: moved.to,
      };

      const updatedBranch = [...existing, entry];
      setSidelines((prev) => ({ ...prev, [anchorPly]: updatedBranch }));
      setActiveSideline({ anchorPly, stepIndex: updatedBranch.length - 1 });
      setRefutationFen(null);
      setActiveTab("moves");
      playChessSound(getMoveSoundType(moved.san));
      return true;
    } catch {
      return false;
    }
  };

  // Drag handler: works for Solve Mode (Blunder Quiz) AND Free Analysis Sidelines
  const handleBoardDrop = ({ sourceSquare, targetSquare }) => {
    if (!targetSquare) return false;

    if (quizActiveNow && activeMove) {
      const chess = new Chess(activeMove.prevFen);
      try {
        const attempt = chess.move({
          from: sourceSquare,
          to: targetSquare,
          promotion: "q",
        });
        if (!attempt) return false;

        if (attempt.san === activeMove.bestSan) {
          setQuizFeedback("solved");
          setWrongAttemptSan("");
          setSolvedPlies((prev) =>
            prev.includes(activeMove.ply) ? prev : [...prev, activeMove.ply]
          );
          playChessSound("success");
          flashToast(`Correct! ${activeMove.bestSan} fixes the slip.`);
          return true;
        }
        setQuizFeedback("wrong");
        setWrongAttemptSan(attempt.san);
        playChessSound("error");
        return false;
      } catch {
        return false;
      }
    }

    // Free analysis board mode
    return pushSidelineMove({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });
  };

  // Click any Stockfish Multi-PV line to explore it directly on the board
  const handleClickMultiPv = (pv) => {
    if (!pv.firstMove) return;
    // Try from current board position first; if not legal, try from prevFen (when viewing a played move's alternatives)
    const ok = pushSidelineMove(pv.firstMove);
    if (!ok && activeMove) {
      const prevChess = new Chess(activeMove.prevFen);
      try {
        const alt = prevChess.move(pv.firstMove);
        if (alt) {
          const anchorPly = Math.max(0, currentPly - 1);
          const totalPlyNum = anchorPly + 1;
          const mvNum = Math.floor((totalPlyNum - 1) / 2) + 1;
          const isW = totalPlyNum % 2 === 1;
          const entry = {
            san: alt.san,
            moveLabel: isW ? `${mvNum}. ${alt.san}` : `${mvNum}... ${alt.san}`,
            fen: prevChess.fen(),
            from: alt.from,
            to: alt.to,
          };
          setSidelines((prev) => ({ ...prev, [anchorPly]: [entry] }));
          setActiveSideline({ anchorPly, stepIndex: 0 });
          setRefutationFen(null);
          playChessSound(getMoveSoundType(alt.san));
        }
      } catch {
        // ignore
      }
    }
  };

  // Start in-place interactive mistake training directly on the board
  const startInPlaceMistakeTraining = () => {
    if (userMistakePlies.length === 0) {
      flashToast("No mistakes found in this game to drill!");
      return;
    }
    const nextUnsolved =
      userMistakePlies.find((p) => !solvedPlies.includes(p)) ||
      userMistakePlies[0];
    setActiveTab("moves");
    jumpToPly(nextUnsolved, true);
    setQuizMode(true);
    setCoachEnabled(true);
    flashToast("Solve mode active: drag the better move on the board");
  };

  // Build enriched PGN including sidelines, shown refutations, and solved annotations
  const buildAnnotatedPgn = () => {
    const tokens = [];
    game.moves.forEach((m) => {
      if (m.side === "w") tokens.push(`${m.moveNumber}.`);
      tokens.push(m.san);

      const notes = [];
      if (refutationShownPlies.includes(m.ply) && m.refutationSans?.length) {
        notes.push(`Refutation: ${m.refutationSans.join(" ")}`);
      }
      if (solvedPlies.includes(m.ply)) {
        notes.push(`Solved best move: ${m.bestSan}`);
      }
      if (notes.length) tokens.push(`{ ${notes.join(" | ")} }`);

      const sl = sidelines[m.ply];
      if (sl?.length) {
        tokens.push(`(${sl.map((s) => s.moveLabel).join(" ")})`);
      }
    });
    return `[Event "${game.speed} ${game.timeControl}"]\n[Opening "${game.opening}"]\n\n${tokens.join(" ")}`;
  };

  // Board arrows & square highlights
  const boardArrows = useMemo(() => {
    if (!activeMove || quizActiveNow || refutationFen || activeSideline) return [];
    if (
      coachEnabled &&
      activeMove.bestFrom &&
      activeMove.bestTo &&
      activeMove.bestSan !== activeMove.san
    ) {
      return [
        {
          startSquare: activeMove.bestFrom,
          endSquare: activeMove.bestTo,
          color: "rgba(20, 184, 166, 0.85)",
        },
      ];
    }
    return [];
  }, [activeMove, coachEnabled, quizActiveNow, refutationFen, activeSideline]);

  const squareStyles = useMemo(() => {
    if (activeSidelineMove) {
      return {
        [activeSidelineMove.from]: { backgroundColor: "rgba(20, 184, 166, 0.25)" },
        [activeSidelineMove.to]: { backgroundColor: "rgba(20, 184, 166, 0.42)" },
      };
    }
    if (!activeMove || quizActiveNow || refutationFen) return {};
    const accent =
      activeMove.classification === "blunder"
        ? "rgba(255, 41, 104, 0.46)"
        : activeMove.classification === "mistake"
        ? "rgba(249, 115, 22, 0.44)"
        : activeMove.classification === "inaccuracy"
        ? "rgba(245, 196, 0, 0.44)"
        : "rgba(20, 184, 166, 0.34)";
    return {
      [activeMove.from]: { backgroundColor: "rgba(255, 255, 255, 0.16)" },
      [activeMove.to]: { backgroundColor: accent },
    };
  }, [activeMove, activeSidelineMove, quizActiveNow, refutationFen]);

  // On-square circular badge position
  const activeMeta = getClassificationMeta(activeMove);
  const badgePos =
    activeMove && !quizActiveNow && !refutationFen && !activeSideline
      ? getSquareBadgePosition(activeMove.to, orientation)
      : null;

  // Vertical Eval Bar percentage
  const evalCp = activeMove?.evalCp ?? 20;
  const whiteBarPct = Math.max(5, Math.min(95, 50 + (evalCp / 550) * 45));

  // Clocks at current ply
  const getClockForSide = (side) => {
    for (let i = currentPly - 1; i >= 0; i--) {
      if (game.moves[i].side === side) return formatClock(game.moves[i].clockSec);
    }
    return game.speed === "Blitz" ? "5:00" : "10:00";
  };

  const topIsWhite = orientation === "black";
  const topPlayer =
    (topIsWhite && game.userColor === "white") ||
    (!topIsWhite && game.userColor === "black")
      ? { name: userName, rating: game.userRating, clock: getClockForSide(topIsWhite ? "w" : "b") }
      : { name: game.opponent, rating: game.oppRating, clock: getClockForSide(topIsWhite ? "w" : "b") };

  const bottomPlayer =
    topPlayer.name === userName
      ? { name: game.opponent, rating: game.oppRating, clock: getClockForSide(topIsWhite ? "b" : "w") }
      : { name: userName, rating: game.userRating, clock: getClockForSide(topIsWhite ? "b" : "w") };

  const copyText = (text, label) => {
    navigator.clipboard?.writeText(text);
    setShareOpen(false);
    flashToast(`${label} copied to clipboard`);
  };

  return (
    <main className="ms-main ms-review-main">
      {/* Top Action Bar */}
      <section className="ms-review-topbar">
        <div className="ms-review-left-head">
          <button
            type="button"
            className="ms-btn ms-btn-secondary ms-xs-btn"
            onClick={onBack}
          >
            <ArrowLeft size={15} /> Games
          </button>
          <div>
            <div className="ms-review-opening">
              <span className="ms-eco-pill">{game.eco}</span>
              <strong>{game.opening}</strong>
            </div>
            <span className="ms-review-sub">
              {game.timeControl} {game.speed} • {game.termination}
            </span>
          </div>
        </div>

        <div className="ms-review-right-actions">
          <button
            type="button"
            className="ms-btn ms-btn-secondary ms-xs-btn"
            onClick={() => flashToast(`Added "${game.opening}" line to Lines`)}
          >
            <GitBranch size={14} /> Add to Lines
          </button>
          <button
            type="button"
            className="ms-btn ms-btn-secondary ms-xs-btn"
            onClick={() =>
              navigate("/explore", { state: { startFen: boardPositionForDisplay } })
            }
          >
            <Compass size={14} /> Explorer
          </button>

          <div className="ms-share-wrap">
            <button
              type="button"
              className="ms-btn ms-btn-secondary ms-xs-btn"
              onClick={() => setShareOpen((o) => !o)}
            >
              <Share2 size={14} /> Share
            </button>
            {shareOpen && (
              <div className="ms-share-menu">
                <button
                  type="button"
                  onClick={() => copyText(buildAnnotatedPgn(), "Annotated PGN + Sidelines")}
                >
                  <Copy size={14} /> Copy PGN (+ Sidelines)
                </button>
                <button
                  type="button"
                  onClick={() => copyText(boardPositionForDisplay, "Current FEN")}
                >
                  <Copy size={14} /> Copy Current FEN
                </button>
                <a
                  href={game.lichessUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setShareOpen(false)}
                >
                  <ExternalLink size={14} /> Open on Lichess
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {toast && (
        <div className="ms-toast">
          <Check size={15} color="var(--primary-two)" /> {toast}
        </div>
      )}

      {/* Main Split Workspace */}
      <section className="ms-review-grid">
        {/* Left: Eval Bar + Board + On-Square Badge + Controls */}
        <div className="ms-review-board-col">
          <div className="ms-player-bar">
            <div className="ms-player-id">
              <strong>{topPlayer.name}</strong>
              <span>{topPlayer.rating}</span>
            </div>
            <span className="ms-clock-chip">
              <Clock size={13} /> {topPlayer.clock}
            </span>
          </div>

          <div className="ms-board-and-eval">
            <div className="ms-eval-bar" title={`Eval: ${activeMove?.evalText || "+0.2"}`}>
              <div
                className="ms-eval-fill-white"
                style={{
                  height: `${orientation === "white" ? whiteBarPct : 100 - whiteBarPct}%`,
                }}
              />
              <span className="ms-eval-val-label">
                {activeMove?.evalText || "+0.2"}
              </span>
            </div>

            <div className="ms-review-board-frame">
              <div className="ms-board-canvas-wrap">
                <Chessboard
                  options={{
                    position: boardPositionForDisplay,
                    boardOrientation: orientation,
                    allowDragging: !refutationFen,
                    onPieceDrop: handleBoardDrop,
                    arrows: boardArrows,
                    squareStyles,
                    darkSquareStyle: { backgroundColor: "#263143" },
                    lightSquareStyle: { backgroundColor: "#d9e1ec" },
                    boardStyle: { borderRadius: "10px", overflow: "hidden" },
                  }}
                />

                {/* Circular Chess.com-style badge anchored to the destination square */}
                {badgePos && activeMeta.badge && (
                  <div
                    className="ms-square-badge"
                    style={{
                      ...badgePos,
                      backgroundColor: activeMeta.bg,
                      color: activeMeta.fg,
                    }}
                    title={`${activeMeta.label}: ${activeMove.san}`}
                  >
                    {activeMeta.badge === "book" ? (
                      <BookOpen size={14} strokeWidth={2.5} />
                    ) : (
                      <span>{activeMeta.badge}</span>
                    )}
                  </div>
                )}

                {refutationFen && (
                  <span className="ms-refutation-pill">
                    Refutation ({refutationStep}/
                    {activeMove?.refutationSans?.length || 1})
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="ms-player-bar">
            <div className="ms-player-id">
              <strong>{bottomPlayer.name}</strong>
              <span>{bottomPlayer.rating}</span>
            </div>
            <span className="ms-clock-chip">
              <Clock size={13} /> {bottomPlayer.clock}
            </span>
          </div>

          {/* Playback Controls */}
          <div className="ms-review-controls">
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() => jumpToPly(0)}
              disabled={currentPly === 0 && !activeSideline}
              title="Start (↑)"
            >
              <ChevronsLeft size={17} />
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() => jumpToPly(currentPly - 1)}
              disabled={currentPly === 0 && !activeSideline}
              title="Previous (←)"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() => setAutoPlay((p) => !p)}
              title="Play / Pause"
            >
              {autoPlay ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() => jumpToPly(currentPly + 1)}
              disabled={currentPly === game.moves.length}
              title="Next (→)"
            >
              <ChevronRight size={17} />
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() => jumpToPly(game.moves.length)}
              disabled={currentPly === game.moves.length}
              title="End (↓)"
            >
              <ChevronsRight size={17} />
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() =>
                setOrientation((o) => (o === "white" ? "black" : "white"))
              }
              title="Flip Board (F)"
            >
              <FlipVertical2 size={16} />
            </button>
            <button
              type="button"
              className="ms-ctrl-btn ms-blunder-jump"
              onClick={jumpToNextMistake}
              title="Next Slip (B)"
            >
              <AlertTriangle size={15} /> Next Slip
            </button>
          </div>

          <div className="ms-shortcuts-hint">
            Keys: <code>←/→</code> step • <code>↑/↓</code> start/end •{" "}
            <code>F</code> flip • <code>B</code> next slip • Drag any
            piece for sidelines
          </div>
        </div>

        {/* Right: 3 Tabs (Moves & Coach | Key Moments | Summary & Graphs) */}
        <div className="ms-card ms-review-panel">
          <div className="ms-review-tabs three-col">
            <button
              type="button"
              className={activeTab === "moves" ? "active" : ""}
              onClick={() => setActiveTab("moves")}
            >
              Moves & Coach
            </button>
            <button
              type="button"
              className={activeTab === "moments" ? "active" : ""}
              onClick={() => setActiveTab("moments")}
            >
              Key Moments
            </button>
            <button
              type="button"
              className={activeTab === "summary" ? "active" : ""}
              onClick={() => setActiveTab("summary")}
            >
              Summary
            </button>
          </div>

          {/* Clickable Multi-PV Engine Lines */}
          <div className="ms-multipv-box">
            <button
              type="button"
              className="ms-multipv-toggle"
              onClick={() => setShowMultiPv((v) => !v)}
            >
              <span>
                <Cpu size={14} color="var(--primary-two)" /> Stockfish 17 •
                Depth 20 (click line to explore)
              </span>
              {showMultiPv ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {showMultiPv && (
              <div className="ms-multipv-lines">
                {(activeMove?.multiPv || [
                  { evalText: "+0.2", firstMove: "d4", line: "1. d4 d5 2. Bf4 Nf6" },
                  { evalText: "+0.2", firstMove: "e4", line: "1. e4 c6 2. d4 d5" },
                ]).map((pv, i) => (
                  <button
                    key={i}
                    type="button"
                    className="ms-pv-row-btn"
                    onClick={() => handleClickMultiPv(pv)}
                    title="Play this engine recommendation on the board"
                  >
                    <span className="ms-pv-eval">{pv.evalText}</span>
                    <code>{pv.line}</code>
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeTab === "moves" && (
            <MoveListPanel
              game={game}
              currentPly={currentPly}
              onJumpToPly={jumpToPly}
              sidelines={sidelines}
              activeSideline={activeSideline}
              onSelectSidelineMove={(anchorPly, stepIndex) => {
                setActiveSideline({ anchorPly, stepIndex });
                setRefutationFen(null);
                playChessSound("move");
              }}
              onExitSideline={() => setActiveSideline(null)}
              coachEnabled={coachEnabled}
              setCoachEnabled={setCoachEnabled}
              quizMode={quizMode}
              setQuizMode={setQuizMode}
              quizFeedback={quizFeedback}
              wrongAttemptSan={wrongAttemptSan}
              inRefutation={Boolean(refutationFen)}
              onPlayRefutation={startRefutation}
              onSolveRefutation={() => {
                setRefutationFen(null);
                setActiveSideline(null);
                setQuizFeedback(null);
                setWrongAttemptSan("");
                setQuizMode(true);
                flashToast("Drag the better move on the board");
              }}
              onExitRefutation={() => {
                setRefutationFen(null);
                setRefutationStep(0);
              }}
              onSendToTrain={(mv) => {
                flashToast(`Saved ${mv.moveNumber}.${mv.san} to Train deck`);
              }}
            />
          )}

          {activeTab === "moments" && (
            <KeyMomentsTab
              game={game}
              currentPly={currentPly}
              onJumpToPly={(ply) => {
                jumpToPly(ply);
                setActiveTab("moves");
              }}
            />
          )}

          {activeTab === "summary" && (
            <ReviewSummaryTab
              game={game}
              userName={userName}
              currentPly={currentPly}
              onJumpToPly={(ply) => {
                jumpToPly(ply);
                setActiveTab("moves");
              }}
            />
          )}

          <div className="ms-review-bottom-cta">
            <button
              type="button"
              className="ms-btn ms-btn-teal ms-xs-btn"
              onClick={startInPlaceMistakeTraining}
            >
              <Zap size={14} /> Train Mistakes on This Board (
              {solvedPlies.length}/{userMistakePlies.length})
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}