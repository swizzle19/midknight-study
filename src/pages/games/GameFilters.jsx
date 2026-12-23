import { AlertTriangle, Calendar } from "lucide-react";

export default function GameFilters({
  resultFilter,
  setResultFilter,
  colorFilter,
  setColorFilter,
  speedFilter,
  setSpeedFilter,
  timeWindow,
  setTimeWindow,
  customFrom,
  setCustomFrom,
  customTo,
  setCustomTo,
  deviationsOnly,
  setDeviationsOnly,
  totalInSlice,
  deviationsInSlice,
  onResetAll,
}) {
  const isAllActive =
    resultFilter === "all" &&
    colorFilter === "all" &&
    speedFilter === "all" &&
    timeWindow === "all" &&
    !deviationsOnly;

  return (
    <section className="ms-card ms-filters-panel">
      {/* Row 1: All Games + Color + Speed */}
      <div className="ms-filter-row">
        <button
          type="button"
          className={`ms-pill ${isAllActive ? "active" : ""}`}
          onClick={onResetAll}
        >
          All Games
        </button>

        <div className="ms-filter-divider" />

        <div className="ms-pill-group">
          {["all", "white", "black"].map((c) => (
            <button
              key={c}
              type="button"
              className={`ms-pill subtle ${colorFilter === c ? "active" : ""}`}
              onClick={() => setColorFilter(c)}
            >
              {c === "all" ? "Any Color" : c === "white" ? "White" : "Black"}
            </button>
          ))}
        </div>

        <div className="ms-pill-group">
          {["all", "Rapid", "Blitz"].map((s) => (
            <button
              key={s}
              type="button"
              className={`ms-pill subtle ${speedFilter === s ? "active" : ""}`}
              onClick={() => setSpeedFilter(s)}
            >
              {s === "all" ? "All Speeds" : s}
            </button>
          ))}
        </div>
      </div>

      {/* Row 2: Wins / Draws / Losses */}
      <div className="ms-filter-row">
        <span className="ms-filter-label">Result</span>
        <div className="ms-pill-group">
          {[
            { id: "all", label: "All" },
            { id: "W", label: "Wins", tone: "win" },
            { id: "D", label: "Draws", tone: "draw" },
            { id: "L", label: "Losses", tone: "loss" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`ms-pill ${opt.tone || ""} ${
                resultFilter === opt.id ? "active" : ""
              }`}
              onClick={() => setResultFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Row 3: Time Period (7d / 1m / 6m / Custom) */}
      <div className="ms-filter-row">
        <span className="ms-filter-label">
          <Calendar size={13} /> Time
        </span>
        <div className="ms-pill-group">
          {[
            { id: "7d", label: "Last 7d" },
            { id: "1m", label: "Last 1m" },
            { id: "6m", label: "Last 6m" },
            { id: "all", label: "All Time" },
            { id: "custom", label: "Custom" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`ms-pill ${timeWindow === opt.id ? "active" : ""}`}
              onClick={() => setTimeWindow(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {timeWindow === "custom" && (
          <div className="ms-custom-dates">
            <input
              type="date"
              value={customFrom}
              onChange={(e) => setCustomFrom(e.target.value)}
              aria-label="Start date"
            />
            <span>to</span>
            <input
              type="date"
              value={customTo}
              onChange={(e) => setCustomTo(e.target.value)}
              aria-label="End date"
            />
          </div>
        )}
      </div>

      {/* Row 4: Dynamic Deviations Switch */}
      <div className="ms-filter-row ms-dev-switch-row">
        <label className="ms-switch-label">
          <input
            type="checkbox"
            checked={deviationsOnly}
            onChange={(e) => setDeviationsOnly(e.target.checked)}
          />
          <span className="ms-switch-track">
            <span className="ms-switch-thumb" />
          </span>
          <span className="ms-switch-text">
            <AlertTriangle size={14} color="var(--primary-one)" />
            Deviations Only
          </span>
        </label>

        <span className="ms-dev-count-pill">
          <strong>{deviationsInSlice}</strong> of {totalInSlice} matching games
          have deviations
        </span>
      </div>
    </section>
  );
}