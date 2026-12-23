import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Folder,
  GitBranch,
  Plus,
  ArrowRight,
  Zap,
  Compass,
} from "lucide-react";
import "./Lines.css";

const INITIAL_FOLDERS = [
  {
    id: "f-london",
    name: "London System Core",
    color: "white",
    icon: "/chess_svg/bishop.svg",
    dueCards: 6,
    mastery: 84,
    lines: [
      {
        id: "l-1",
        title: "Main Line vs 2...Nf6",
        moves: "1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 c5 5. c3",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2",
        nodes: 14,
      },
      {
        id: "l-2",
        title: "Early 2...c5 Counterstrike",
        moves: "1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. c3 Nf6 5. Nd2",
        fen: "rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 0 3",
        nodes: 11,
      },
      {
        id: "l-3",
        title: "Symmetrical 2...Bf5",
        moves: "1. d4 d5 2. Bf4 Bf5 3. e3 e6 4. c4",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2",
        nodes: 9,
      },
    ],
  },
  {
    id: "f-jobava",
    name: "Jobava London Sidelines",
    color: "white",
    icon: "/chess_svg/knight.svg",
    dueCards: 2,
    mastery: 68,
    lines: [
      {
        id: "l-4",
        title: "Nb5 Threat vs 3...e6",
        moves: "1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5 Na6 5. e3",
        fen: "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq - 3 3",
        nodes: 10,
      },
    ],
  },
  {
    id: "f-carokann",
    name: "Caro-Kann Defense",
    color: "black",
    icon: "/chess_svg/pawn.svg",
    dueCards: 4,
    mastery: 88,
    lines: [
      {
        id: "l-5",
        title: "Advance Variation (3...Bf5)",
        moves: "1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5",
        fen: "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4",
        nodes: 18,
      },
      {
        id: "l-6",
        title: "Exchange Variation",
        moves: "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6",
        fen: "rnbqkbnr/pp2pppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4",
        nodes: 12,
      },
    ],
  },
  {
    id: "f-slav",
    name: "Slav Defense vs 1. d4",
    color: "black",
    icon: "/chess_svg/rook.svg",
    dueCards: 2,
    mastery: 72,
    lines: [
      {
        id: "l-7",
        title: "Classical Slav Setup",
        moves: "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        nodes: 15,
      },
    ],
  },
];

export default function Lines() {
  const [folders, setFolders] = useState(INITIAL_FOLDERS);
  const [colorFilter, setColorFilter] = useState("all"); // "all" | "white" | "black"
  const [selectedId, setSelectedId] = useState(INITIAL_FOLDERS[0].id);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("white");

  const visibleFolders = folders.filter(
    (f) => colorFilter === "all" || f.color === colorFilter
  );

  const activeFolder =
    visibleFolders.find((f) => f.id === selectedId) || visibleFolders[0];

  const handleCreateFolder = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = {
      id: `f-${Date.now()}`,
      name: newName.trim(),
      color: newColor,
      icon: newColor === "white" ? "/chess_svg/queen.svg" : "/chess_svg/king.svg",
      dueCards: 0,
      mastery: 0,
      lines: [],
    };
    setFolders((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setNewName("");
    setShowNewForm(false);
  };

  return (
    <main className="ms-main ms-lines-main">
      <section className="ms-lines-top">
        <div>
          <h1 className="ms-page-title">Lines & Folders</h1>
          <p className="ms-page-sub">
            Saved White and Black opening trees synced to your FEN position
            graph.
          </p>
        </div>

        <div className="ms-lines-actions">
          <div className="ms-color-pills">
            {["all", "white", "black"].map((c) => (
              <button
                key={c}
                type="button"
                className={colorFilter === c ? "active" : ""}
                onClick={() => setColorFilter(c)}
              >
                {c === "all" ? "All" : c === "white" ? "White" : "Black"}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="ms-btn ms-btn-primary ms-sm-btn"
            onClick={() => setShowNewForm((v) => !v)}
          >
            <Plus size={16} /> New Folder
          </button>
        </div>
      </section>

      {showNewForm && (
        <form onSubmit={handleCreateFolder} className="ms-card ms-new-folder-form">
          <input
            type="text"
            placeholder="Folder name (e.g. Anti-Sicilian Alapin)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <select
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
          >
            <option value="white">White Repertoire</option>
            <option value="black">Black Repertoire</option>
          </select>
          <button type="submit" className="ms-btn ms-btn-teal ms-sm-btn">
            Create
          </button>
        </form>
      )}

      <section className="ms-lines-layout">
        {/* Left: Study Folders */}
        <div className="ms-folders-col">
          {visibleFolders.map((folder) => (
            <button
              key={folder.id}
              type="button"
              className={`ms-folder-card ${
                activeFolder?.id === folder.id ? "active" : ""
              }`}
              onClick={() => setSelectedId(folder.id)}
            >
              <div className="ms-folder-head">
                <div className="ms-folder-icon">
                  <img src={folder.icon} alt={folder.name} />
                </div>
                <span className={`ms-side-tag ${folder.color}`}>
                  {folder.color === "white" ? "White" : "Black"}
                </span>
              </div>

              <h3>{folder.name}</h3>

              <div className="ms-folder-meta">
                <span>
                  <GitBranch size={13} /> {folder.lines.length} lines
                </span>
                <span>{folder.dueCards} due</span>
              </div>

              <div className="ms-folder-bar">
                <div style={{ width: `${folder.mastery}%` }} />
              </div>
              <span className="ms-folder-pct">{folder.mastery}% mastery</span>
            </button>
          ))}
        </div>

        {/* Right: Active Folder's Saved Opening Tree */}
        {activeFolder && (
          <div className="ms-card ms-tree-panel">
            <div className="ms-tree-header">
              <div>
                <div className="ms-tree-kicker">
                  <Folder size={14} color="var(--primary-two)" />
                  <span>
                    {activeFolder.color === "white"
                      ? "White Study Folder"
                      : "Black Study Folder"}
                  </span>
                </div>
                <h2>{activeFolder.name}</h2>
              </div>

              <div className="ms-tree-cta">
                <Link to="/train" className="ms-btn ms-btn-primary ms-sm-btn">
                  <Zap size={15} /> Drill Folder
                </Link>
              </div>
            </div>

            {activeFolder.lines.length === 0 ? (
              <div className="ms-empty-lines">
                <p>No lines saved in this folder yet.</p>
                <Link to="/explore" className="ms-btn ms-btn-secondary ms-sm-btn">
                  <Compass size={15} /> Add First Line from Explorer
                </Link>
              </div>
            ) : (
              <div className="ms-line-list">
                {activeFolder.lines.map((line) => (
                  <div key={line.id} className="ms-line-item">
                    <div className="ms-line-info">
                      <strong>{line.title}</strong>
                      <code>{line.moves}</code>
                      <span>{line.nodes} linked graph positions</span>
                    </div>

                    <Link
                      to="/explore"
                      state={{ startFen: line.fen }}
                      className="ms-btn ms-btn-secondary ms-xs-btn"
                    >
                      Explore <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}