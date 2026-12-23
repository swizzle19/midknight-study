import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Cpu, Trophy } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  MOCK_GAMES,
  MOCK_NOW,
  getDateGroupLabel,
} from "../../data/mockGamesData";
import GameFilters from "./GameFilters";
import GameCard from "./GameCard";
import GameReview from "./GameReview";
import "./Games.css";

export default function Games() {
  const { user, isAuthenticated } = useAuth();
  const activeUser = isAuthenticated ? user.lichessHandle : "Lema13";

  const [syncing, setSyncing] = useState(false);
  const [syncPct, setSyncPct] = useState(0);
  const [syncSecondsLeft, setSyncSecondsLeft] = useState(0);
  const [lastSynced, setLastSynced] = useState("Today, 5:20 PM");

  const [resultFilter, setResultFilter] = useState("all");
  const [colorFilter, setColorFilter] = useState("all");
  const [speedFilter, setSpeedFilter] = useState("all");
  const [timeWindow, setTimeWindow] = useState("all");
  const [customFrom, setCustomFrom] = useState("2026-12-01");
  const [customTo, setCustomTo] = useState("2026-12-20");
  const [deviationsOnly, setDeviationsOnly] = useState(false);

  const [expandedId, setExpandedId] = useState("g-1");
  const [reviewGame, setReviewGame] = useState(null);

  const handleSync = () => {
    if (syncing) return;
    setSyncing(true);
    setSyncPct(10);
    setSyncSecondsLeft(9);
  };

  useEffect(() => {
    if (!syncing) return;
    const timer = setInterval(() => {
      setSyncPct((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setSyncing(false);
          setSyncSecondsLeft(0);
          setLastSynced("Just now");
          return 100;
        }
        return prev + 10;
      });
      setSyncSecondsLeft((s) => Math.max(0, s - 1));
    }, 350);
    return () => clearInterval(timer);
  }, [syncing]);

  const resetFilters = () => {
    setResultFilter("all");
    setColorFilter("all");
    setSpeedFilter("all");
    setTimeWindow("all");
    setDeviationsOnly(false);
  };

  const baseSlice = useMemo(() => {
    return MOCK_GAMES.filter((g) => {
      if (resultFilter !== "all" && g.result !== resultFilter) return false;
      if (colorFilter !== "all" && g.userColor !== colorFilter) return false;
      if (speedFilter !== "all" && g.speed !== speedFilter) return false;

      const gameDate = new Date(g.playedAt);
      const diffDays = (MOCK_NOW - gameDate) / 86400000;
      if (timeWindow === "7d" && diffDays > 7) return false;
      if (timeWindow === "1m" && diffDays > 30) return false;
      if (timeWindow === "6m" && diffDays > 180) return false;
      if (timeWindow === "custom") {
        if (customFrom && gameDate < new Date(`${customFrom}T00:00:00`)) return false;
        if (customTo && gameDate > new Date(`${customTo}T23:59:59`)) return false;
      }
      return true;
    });
  }, [resultFilter, colorFilter, speedFilter, timeWindow, customFrom, customTo]);

  const deviationsInSlice = useMemo(
    () => baseSlice.filter((g) => Boolean(g.deviation)).length,
    [baseSlice]
  );

  const visibleGames = useMemo(
    () => (deviationsOnly ? baseSlice.filter((g) => Boolean(g.deviation)) : baseSlice),
    [baseSlice, deviationsOnly]
  );

  const groupedGames = useMemo(() => {
    const groups = [];
    const map = new Map();
    visibleGames.forEach((g) => {
      const label = getDateGroupLabel(g.playedAt);
      if (!map.has(label)) {
        const entry = { label, games: [] };
        map.set(label, entry);
        groups.push(entry);
      }
      map.get(label).games.push(g);
    });
    return groups;
  }, [visibleGames]);

  // Rapid-only Win % and Avg Accuracy KPIs
  const rapidGames = useMemo(
    () => visibleGames.filter((g) => g.speed === "Rapid"),
    [visibleGames]
  );

  const rapidWinPct = rapidGames.length
    ? Math.round(
        (rapidGames.filter((g) => g.result === "W").length / rapidGames.length) *
          100
      )
    : 0;

  const rapidAvgAcc = rapidGames.length
    ? (
        rapidGames.reduce((sum, g) => sum + g.accuracy.user.total, 0) /
        rapidGames.length
      ).toFixed(1)
    : "0.0";

  if (reviewGame) {
    return (
      <GameReview
        game={reviewGame}
        userName={activeUser}
        onBack={() => setReviewGame(null)}
      />
    );
  }

  return (
    <main className="ms-main ms-games-main">
      <section className="ms-games-top">
        <div>
          <h1 className="ms-page-title">Games & Sync</h1>
          <p className="ms-page-sub">
            Lichess history, repertoire deviation alerts, and Stockfish analysis.
          </p>
        </div>

        <div className="ms-sync-box">
          <div className="ms-sync-meta">
            <strong>
              {activeUser}
              {!isAuthenticated && " (Demo)"}
            </strong>
            <span>
              {syncing
                ? `Syncing ${syncPct}% • ~${syncSecondsLeft}s left`
                : `Last sync: ${lastSynced}`}
            </span>
            {syncing && (
              <div className="ms-sync-progress">
                <div style={{ width: `${syncPct}%` }} />
              </div>
            )}
          </div>

          <button
            type="button"
            className="ms-btn ms-btn-primary ms-sm-btn"
            onClick={handleSync}
            disabled={syncing}
          >
            <RefreshCw size={15} className={syncing ? "ms-spin" : ""} />
            {syncing ? `${syncPct}%` : "Sync Lichess"}
          </button>
        </div>
      </section>

      {/* KPIs: Synced Games, Win % (Rapid only), Avg Accuracy (Rapid only), Stockfish 17 */}
      <section className="ms-games-kpis">
        <div className="ms-kpi-card">
          <span>Synced Games</span>
          <strong>{visibleGames.length}</strong>
        </div>
        <div className="ms-kpi-card">
          <span>Win % (Rapid only)</span>
          <strong className="ms-kpi-up">
            <Trophy size={15} /> {rapidWinPct}%
          </strong>
        </div>
        <div className="ms-kpi-card">
          <span>Avg Accuracy (Rapid only)</span>
          <strong>{rapidAvgAcc}%</strong>
        </div>
        <div className="ms-kpi-card">
          <span>Engine</span>
          <strong className="ms-sf-tag">
            <Cpu size={15} color="var(--primary-two)" /> Stockfish 17
          </strong>
        </div>
      </section>

      <GameFilters
        resultFilter={resultFilter}
        setResultFilter={setResultFilter}
        colorFilter={colorFilter}
        setColorFilter={setColorFilter}
        speedFilter={speedFilter}
        setSpeedFilter={setSpeedFilter}
        timeWindow={timeWindow}
        setTimeWindow={setTimeWindow}
        customFrom={customFrom}
        setCustomFrom={setCustomFrom}
        customTo={customTo}
        setCustomTo={setCustomTo}
        deviationsOnly={deviationsOnly}
        setDeviationsOnly={setDeviationsOnly}
        totalInSlice={baseSlice.length}
        deviationsInSlice={deviationsInSlice}
        onResetAll={resetFilters}
      />

      {groupedGames.length === 0 ? (
        <section className="ms-card ms-empty-games">
          <p>No games match those filters.</p>
          <button
            type="button"
            className="ms-btn ms-btn-secondary ms-sm-btn"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </section>
      ) : (
        <section className="ms-games-groups">
          {groupedGames.map((group) => (
            <div key={group.label} className="ms-date-group">
              <h2 className="ms-date-heading">{group.label}</h2>
              <div className="ms-games-list">
                {group.games.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    isExpanded={expandedId === g.id}
                    onToggleExpand={(id) =>
                      setExpandedId((prev) => (prev === id ? null : id))
                    }
                    onOpenReview={(selected) => setReviewGame(selected)}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}