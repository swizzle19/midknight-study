import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import {
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  FlipVertical2,
  Copy,
  Check,
  Database,
  User,
  Tag,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  EXPLORE_PRESETS,
  MOCK_POSITIONS,
  fenToEpd,
} from "../../data/mockExploreData";
import "./Explore.css";

function formatGames(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function buildStateFromMoves(moveSans) {
  const chess = new Chess();
  const fens = [chess.fen()];
  const sans = [];
  for (const san of moveSans) {
    const res = chess.move(san);
    if (!res) break;
    sans.push(res.san);
    fens.push(chess.fen());
  }
  return { fens, sans };
}

export default function Explore() {
  const { user, isAuthenticated, loginDemo } = useAuth();
  const location = useLocation();

  // Primary 2 states: "public" (Masters + Lichess) | "mine" (My Games Alone)
  const [explorerMode, setExplorerMode] = useState("public");
  // Sub-source inside Public DB: "masters" | "lichess"
  const [publicSource, setPublicSource] = useState("masters");
  // Color filter for My Games Alone
  const [myColorFilter, setMyColorFilter] = useState("all");

  const initialFen = location.state?.startFen || new Chess().fen();
  const [historyFens, setHistoryFens] = useState([initialFen]);
  const [historySans, setHistorySans] = useState([]);
  const [ply, setPly] = useState(0);
  const [orientation, setOrientation] = useState("white");
  const [copied, setCopied] = useState(false);

  // Local mock custom opening names keyed by EPD
  const [customNames, setCustomNames] = useState({});
  const [editingLabel, setEditingLabel] = useState(false);
  const [labelDraft, setLabelDraft] = useState("");

  const currentFen = historyFens[ply];
  const currentEpd = useMemo(() => fenToEpd(currentFen), [currentFen]);
  const posRecord = MOCK_POSITIONS[currentEpd] || null;

  const activeCustomName =
    customNames[currentEpd] ?? posRecord?.customName ?? "";

  const activeDataset = useMemo(() => {
    if (!posRecord) return null;
    if (explorerMode === "mine") return posRecord.myGames;
    return publicSource === "masters" ? posRecord.masters : posRecord.lichess;
  }, [posRecord, explorerMode, publicSource]);

  const makeMove = (moveInput) => {
    const chess = new Chess(currentFen);
    try {
      const move = chess.move(moveInput);
      if (!move) return false;

      const nextFens = historyFens.slice(0, ply + 1);
      const nextSans = historySans.slice(0, ply);
      nextFens.push(chess.fen());
      nextSans.push(move.san);

      setHistoryFens(nextFens);
      setHistorySans(nextSans);
      setPly(nextFens.length - 1);
      setEditingLabel(false);
      return true;
    } catch {
      return false;
    }
  };

  const handlePieceDrop = ({ sourceSquare, targetSquare }) => {
    if (!targetSquare) return false;
    return makeMove({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });
  };

  const loadPreset = (moves) => {
    const { fens, sans } = buildStateFromMoves(moves);
    setHistoryFens(fens);
    setHistorySans(sans);
    setPly(fens.length - 1);
    setEditingLabel(false);
  };

  const resetBoard = () => {
    const start = new Chess().fen();
    setHistoryFens([start]);
    setHistorySans([]);
    setPly(0);
    setEditingLabel(false);
  };

  const copyFen = () => {
    navigator.clipboard?.writeText(currentFen);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const saveCustomLabel = (e) => {
    e.preventDefault();
    setCustomNames((prev) => ({
      ...prev,
      [currentEpd]: labelDraft.trim(),
    }));
    setEditingLabel(false);
  };

  const turnLabel = currentFen.split(" ")[1] === "w" ? "White to move" : "Black to move";

  return (
    <main className="ms-main ms-explore-main">
      {/* Top Bar: Two Explorer States + Preset Chips */}
      <section className="ms-explore-top">
        <div className="ms-mode-switcher" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={explorerMode === "public"}
            className={explorerMode === "public" ? "active" : ""}
            onClick={() => setExplorerMode("public")}
          >
            <Database size={16} />
            <span>Masters & Lichess DB</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={explorerMode === "mine"}
            className={explorerMode === "mine" ? "active" : ""}
            onClick={() => setExplorerMode("mine")}
          >
            <User size={16} />
            <span>My Games Alone</span>
          </button>
        </div>

        <div className="ms-preset-row">
          {EXPLORE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="ms-preset-chip"
              onClick={() => loadPreset(preset.moves)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Split Workspace */}
      <section className="ms-explore-grid">
        {/* Left: Chessboard + Controls */}
        <div className="ms-board-col">
          <div className="ms-board-meta">
            <span className="ms-turn-pill">
              <span
                className={`ms-turn-dot ${
                  currentFen.split(" ")[1] === "w" ? "white" : "black"
                }`}
              />
              {turnLabel}
            </span>
            <span className="ms-board-hint">Drag pieces or click moves</span>
          </div>

          <div className="ms-board-frame">
            <Chessboard
              options={{
                position: currentFen,
                boardOrientation: orientation,
                onPieceDrop: handlePieceDrop,
                darkSquareStyle: { backgroundColor: "#263143" },
                lightSquareStyle: { backgroundColor: "#d9e1ec" },
                boardStyle: { borderRadius: "12px", overflow: "hidden" },
              }}
            />
          </div>

          <div className="ms-board-controls">
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() => setPly((p) => Math.max(0, p - 1))}
              disabled={ply === 0}
              title="Previous move"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() =>
                setPly((p) => Math.min(historyFens.length - 1, p + 1))
              }
              disabled={ply === historyFens.length - 1}
              title="Next move"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={() =>
                setOrientation((o) => (o === "white" ? "black" : "white"))
              }
              title="Flip board"
            >
              <FlipVertical2 size={17} /> Flip
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={resetBoard}
              title="Reset position"
            >
              <RotateCcw size={16} /> Reset
            </button>
            <button
              type="button"
              className="ms-ctrl-btn"
              onClick={copyFen}
              title="Copy FEN"
            >
              {copied ? <Check size={16} color="var(--primary-two)" /> : <Copy size={16} />}
              {copied ? "Copied" : "FEN"}
            </button>
          </div>
        </div>

        {/* Right: Opening Header + Breadcrumbs + Stats Panel */}
        <div className="ms-panel-col">
          {/* Opening Identity & Custom Name */}
          <div className="ms-card ms-opening-card">
            <div className="ms-opening-head">
              <div className="ms-opening-badges">
                <span className="ms-eco-badge">{posRecord?.eco || "---"}</span>
                {activeCustomName && (
                  <span className="ms-badge ms-badge-red">
                    <Tag size={12} /> {activeCustomName}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="ms-label-btn"
                onClick={() => {
                  setLabelDraft(activeCustomName);
                  setEditingLabel((v) => !v);
                }}
              >
                {activeCustomName ? "Edit Label" : "+ Custom Name"}
              </button>
            </div>

            <h1 className="ms-opening-title">
              {posRecord?.officialName || "Custom / Unindexed Position"}
            </h1>

            {editingLabel && (
              <form onSubmit={saveCustomLabel} className="ms-label-form">
                <input
                  type="text"
                  value={labelDraft}
                  onChange={(e) => setLabelDraft(e.target.value)}
                  placeholder="e.g. Jobava London — Sharp c5"
                />
                <button type="submit" className="ms-btn ms-btn-primary ms-xs-btn">
                  Save
                </button>
              </form>
            )}

            {/* Move Breadcrumbs */}
            <div className="ms-move-strip">
              <button
                type="button"
                className={`ms-crumb ${ply === 0 ? "active" : ""}`}
                onClick={() => setPly(0)}
              >
                Start
              </button>
              {historySans.map((san, index) => {
                const movePly = index + 1;
                const moveNum = Math.floor(index / 2) + 1;
                const prefix = index % 2 === 0 ? `${moveNum}. ` : "";
                return (
                  <button
                    key={`${san}-${index}`}
                    type="button"
                    className={`ms-crumb ${ply === movePly ? "active" : ""}`}
                    onClick={() => setPly(movePly)}
                  >
                    {prefix}
                    {san}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explorer Data Card */}
          <div className="ms-card ms-db-card">
            {explorerMode === "public" ? (
              <div className="ms-db-toolbar">
                <div className="ms-sub-tabs">
                  <button
                    type="button"
                    className={publicSource === "masters" ? "active" : ""}
                    onClick={() => setPublicSource("masters")}
                  >
                    Masters DB
                  </button>
                  <button
                    type="button"
                    className={publicSource === "lichess" ? "active" : ""}
                    onClick={() => setPublicSource("lichess")}
                  >
                    Lichess Online
                  </button>
                </div>
                {activeDataset && (
                  <span className="ms-total-games">
                    {formatGames(activeDataset.total)} games
                  </span>
                )}
              </div>
            ) : (
              <div className="ms-db-toolbar">
                <div className="ms-sub-tabs">
                  {["all", "white", "black"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={myColorFilter === c ? "active" : ""}
                      onClick={() => setMyColorFilter(c)}
                    >
                      {c === "all"
                        ? "All Colors"
                        : c === "white"
                        ? "As White"
                        : "As Black"}
                    </button>
                  ))}
                </div>
                {isAuthenticated && activeDataset && (
                  <span className="ms-total-games">
                    {activeDataset.total} games • Avg {activeDataset.avgOpp}
                  </span>
                )}
              </div>
            )}

            {/* Gate for My Games Alone when Logged Out */}
            {explorerMode === "mine" && !isAuthenticated ? (
              <div className="ms-empty-state">
                <img src="/chess_svg/king.svg" alt="Sign in" />
                <h3>Sign in to explore your own games</h3>
                <p>
                  Filter every opening position by your synced Lichess history,
                  personal win rates, and average opponent rating.
                </p>
                <div className="ms-empty-actions">
                  <Link to="/auth" className="ms-btn ms-btn-primary ms-sm-btn">
                    Sign In
                  </Link>
                  <button
                    type="button"
                    onClick={loginDemo}
                    className="ms-btn ms-btn-secondary ms-sm-btn"
                  >
                    <Sparkles size={15} color="var(--primary-two)" /> Preview Demo
                    Games
                  </button>
                </div>
              </div>
            ) : !activeDataset ? (
              <div className="ms-empty-state">
                <img src="/chess_svg/knight.svg" alt="New branch" />
                <h3>Position not in mock book yet</h3>
                <p>
                  EPD key: <code className="ms-epd-code">{currentEpd}</code>
                </p>
                <p>
                  When Django + <code>explorer.lichess.ovh</code> caching goes
                  live, any legal board position will fetch and store here.
                </p>
              </div>
            ) : (
              <>
                <div className="ms-moves-table">
                  <div className="ms-table-head">
                    <span>Move</span>
                    <span>Games</span>
                    <span>White / Draw / Black</span>
                  </div>

                  {activeDataset.moves.map((m) => (
                    <button
                      key={m.uci}
                      type="button"
                      className="ms-move-row"
                      onClick={() => makeMove(m.san)}
                    >
                      <strong className="ms-move-san">{m.san}</strong>
                      <span className="ms-move-count">
                        {formatGames(m.games)}
                      </span>
                      <div className="ms-rate-bar">
                        <span
                          className="ms-rate-w"
                          style={{ width: `${m.white}%` }}
                        >
                          {m.white >= 18 ? `${m.white}%` : ""}
                        </span>
                        <span
                          className="ms-rate-d"
                          style={{ width: `${m.draw}%` }}
                        >
                          {m.draw >= 16 ? `${m.draw}%` : ""}
                        </span>
                        <span
                          className="ms-rate-b"
                          style={{ width: `${m.black}%` }}
                        >
                          {m.black >= 18 ? `${m.black}%` : ""}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Matching Personal Games List in My Games Mode */}
                {explorerMode === "mine" && activeDataset.recentGames?.length > 0 && (
                  <div className="ms-recent-matches">
                    <div className="ms-recent-head">
                      Recent Games by {user.username}
                    </div>
                    {activeDataset.recentGames
                      .filter(
                        (g) =>
                          myColorFilter === "all" ||
                          g.color.toLowerCase() === myColorFilter
                      )
                      .map((g, i) => (
                        <div key={`${g.opp}-${i}`} className="ms-match-row">
                          <div>
                            <strong>
                              vs {g.opp} ({g.rating})
                            </strong>
                            <span>
                              {g.color} • {g.opening} • {g.date}
                            </span>
                          </div>
                          <span
                            className={`ms-res-pill ${g.result.toLowerCase()}`}
                          >
                            {g.result}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}