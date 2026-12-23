import { useState } from "react";
import { Link } from "react-router-dom";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import {
  Zap,
  AlertCircle,
  Lightbulb,
  Eye,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./Train.css";

const FLASHCARDS = [
  {
    id: "fc-1",
    lineName: "London System vs 2...c5",
    color: "white",
    fen: "rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 0 3",
    expectedSan: "e3",
    hint: "Reinforce the d4 pawn solidly and open the diagonal for your f1 bishop.",
    note: "3. e3 keeps the pyramid intact and lets you recapture on d4 with the e-pawn if needed.",
    interval: "Due now • Box 2",
  },
  {
    id: "fc-2",
    lineName: "Caro-Kann: Advance (3. e5)",
    color: "black",
    fen: "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    expectedSan: "Bf5",
    hint: "Develop your light-squared bishop outside the pawn chain before playing e6.",
    note: "3...Bf5 is the core point of the Caro-Kann compared to the French Defense.",
    interval: "Due now • Box 3",
  },
  {
    id: "fc-3",
    lineName: "Slav Defense: Main Line",
    color: "black",
    fen: "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq - 1 3",
    expectedSan: "Nf6",
    hint: "Develop your kingside knight to control e4 and guard d5.",
    note: "3...Nf6 keeps full flexibility before deciding between dxc4, Bf5, or e6.",
    interval: "Due now • Box 1",
  },
];

const MISTAKE_CARDS = [
  {
    id: "mk-1",
    lineName: "Game Mistake • Move 8 vs VinceCang (1834)",
    color: "black",
    fen: "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq - 2 4",
    expectedSan: "e6",
    hint: "Lock down the dark squares and open the diagonal for your f8 bishop.",
    note: "In the game you played 4...Nd7? too early and allowed awkward g4/h4 pressure.",
    interval: "Blunder Replay • -1.9 eval drop",
  },
  {
    id: "mk-2",
    lineName: "Game Mistake • Move 4 vs Fazraul (1812)",
    color: "white",
    fen: "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3",
    expectedSan: "e3",
    hint: "Support the center calmly instead of rushing pieces out.",
    note: "You played 3. c4? and transposed into an unfamiliar Queen's Gambit structure.",
    interval: "Opening Deviation • Move 3",
  },
];

export default function Train() {
  const { isAuthenticated, loginDemo } = useAuth();
  const [mode, setMode] = useState("flashcards"); // "flashcards" | "mistakes"
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("idle"); // "idle" | "correct" | "wrong"
  const [boardFen, setBoardFen] = useState(FLASHCARDS[0].fen);
  const [showHint, setShowHint] = useState(false);
  const [wrongMove, setWrongMove] = useState("");
  const [completedCount, setCompletedCount] = useState(0);

  const deck = mode === "flashcards" ? FLASHCARDS : MISTAKE_CARDS;
  const card = deck[index % deck.length];

  const loadCard = (nextDeck, nextIdx) => {
    const target = nextDeck[nextIdx % nextDeck.length];
    setIndex(nextIdx % nextDeck.length);
    setBoardFen(target.fen);
    setStatus("idle");
    setShowHint(false);
    setWrongMove("");
  };

  const switchMode = (nextMode) => {
    const nextDeck = nextMode === "flashcards" ? FLASHCARDS : MISTAKE_CARDS;
    setMode(nextMode);
    loadCard(nextDeck, 0);
  };

  const handleDrop = ({ sourceSquare, targetSquare }) => {
    if (!targetSquare || status === "correct") return false;
    const chess = new Chess(card.fen);
    try {
      const move = chess.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: "q",
      });
      if (!move) return false;

      if (move.san === card.expectedSan) {
        setBoardFen(chess.fen());
        setStatus("correct");
        setWrongMove("");
        return true;
      } else {
        setStatus("wrong");
        setWrongMove(move.san);
        return false;
      }
    } catch {
      return false;
    }
  };

  const revealAnswer = () => {
    const chess = new Chess(card.fen);
    chess.move(card.expectedSan);
    setBoardFen(chess.fen());
    setStatus("correct");
    setWrongMove("");
  };

  const handleRate = () => {
    setCompletedCount((c) => c + 1);
    loadCard(deck, index + 1);
  };

  return (
    <main className="ms-main ms-train-main">
      <section className="ms-train-top">
        <div>
          <h1 className="ms-page-title">Train</h1>
          <p className="ms-page-sub">
            Spaced-repetition flashcards & mistake replays from your lines.
          </p>
        </div>

        <div className="ms-train-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "flashcards"}
            className={mode === "flashcards" ? "active" : ""}
            onClick={() => switchMode("flashcards")}
          >
            <Zap size={16} /> Flashcards ({FLASHCARDS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "mistakes"}
            className={mode === "mistakes" ? "active" : ""}
            onClick={() => switchMode("mistakes")}
          >
            <AlertCircle size={16} /> Mistake Reviews ({MISTAKE_CARDS.length})
          </button>
        </div>
      </section>

      {!isAuthenticated && (
        <div className="ms-guest-banner">
          <span>
            Previewing sample cards. Sign in to drill your saved lines and game
            mistakes.
          </span>
          <div className="ms-guest-banner-actions">
            <button
              type="button"
              onClick={loginDemo}
              className="ms-btn ms-btn-teal ms-xs-btn"
            >
              <Sparkles size={14} /> Demo Mode
            </button>
            <Link to="/auth" className="ms-btn ms-btn-secondary ms-xs-btn">
              Sign In
            </Link>
          </div>
        </div>
      )}

      <section className="ms-train-workspace">
        <div className="ms-train-board-col">
          <div className="ms-train-board-frame">
            <Chessboard
              options={{
                position: boardFen,
                boardOrientation: card.color,
                onPieceDrop: handleDrop,
                darkSquareStyle: { backgroundColor: "#263143" },
                lightSquareStyle: { backgroundColor: "#d9e1ec" },
                boardStyle: { borderRadius: "12px", overflow: "hidden" },
              }}
            />
          </div>
        </div>

        <div className="ms-train-panel">
          <div className="ms-card ms-drill-card">
            <div className="ms-drill-meta">
              <span
                className={`ms-badge ${
                  mode === "flashcards" ? "ms-badge-red" : "ms-badge-teal"
                }`}
              >
                {card.interval}
              </span>
              <span className="ms-session-pill">
                Card {(index % deck.length) + 1}/{deck.length} •{" "}
                {completedCount} reviewed
              </span>
            </div>

            <div className="ms-drill-prompt">
              <div className="ms-drill-piece">
                <img
                  src={
                    mode === "flashcards"
                      ? "/chess_svg/knight.svg"
                      : "/chess_svg/rook.svg"
                  }
                  alt="Drill"
                />
              </div>
              <div>
                <span className="ms-turn-kicker">
                  Your move as {card.color === "white" ? "White" : "Black"}
                </span>
                <h2>{card.lineName}</h2>
              </div>
            </div>

            {status === "idle" && (
              <p className="ms-drill-instruction">
                Drag the right repertoire move directly on the board.
              </p>
            )}

            {status === "wrong" && (
              <div className="ms-feedback wrong">
                <XCircle size={18} />
                <span>
                  <strong>{wrongMove}</strong> isn't your prepared line.
                  Try again or reveal the move.
                </span>
              </div>
            )}

            {status === "correct" && (
              <div className="ms-feedback correct">
                <CheckCircle2 size={18} />
                <div>
                  <strong>Correct — {card.expectedSan}!</strong>
                  <p>{card.note}</p>
                </div>
              </div>
            )}

            {showHint && status !== "correct" && (
              <div className="ms-hint-box">
                <Lightbulb size={16} color="var(--close-yellow)" />
                <span>{card.hint}</span>
              </div>
            )}

            {status !== "correct" ? (
              <div className="ms-drill-actions">
                <button
                  type="button"
                  className="ms-btn ms-btn-secondary ms-sm-btn"
                  onClick={() => setShowHint((h) => !h)}
                >
                  <Lightbulb size={16} /> {showHint ? "Hide Hint" : "Hint"}
                </button>
                <button
                  type="button"
                  className="ms-btn ms-btn-secondary ms-sm-btn"
                  onClick={revealAnswer}
                >
                  <Eye size={16} /> Reveal Move
                </button>
                <button
                  type="button"
                  className="ms-btn ms-btn-secondary ms-sm-btn"
                  onClick={() => loadCard(deck, index)}
                >
                  <RotateCcw size={16} /> Reset
                </button>
              </div>
            ) : (
              <div className="ms-srs-block">
                <span className="ms-srs-label">
                  How easy was that recall? (Spaced Repetition)
                </span>
                <div className="ms-srs-grid">
                  <button
                    type="button"
                    className="ms-srs-btn again"
                    onClick={handleRate}
                  >
                    <strong>Again</strong>
                    <span>10m</span>
                  </button>
                  <button
                    type="button"
                    className="ms-srs-btn hard"
                    onClick={handleRate}
                  >
                    <strong>Hard</strong>
                    <span>1d</span>
                  </button>
                  <button
                    type="button"
                    className="ms-srs-btn good"
                    onClick={handleRate}
                  >
                    <strong>Good</strong>
                    <span>4d</span>
                  </button>
                  <button
                    type="button"
                    className="ms-srs-btn easy"
                    onClick={handleRate}
                  >
                    <strong>Easy</strong>
                    <span>9d</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}