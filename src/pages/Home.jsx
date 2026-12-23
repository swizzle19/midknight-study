import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  ArrowRight,
  Shuffle,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ShieldCheck,
  Zap,
  Swords,
  Target,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  LOGGED_OUT_SPOTLIGHTS,
  LOGGED_OUT_PILLARS,
  MOCK_DASHBOARD,
} from "../data/mockHomeData";
import "./Home.css";

function LoggedOutHome() {
  const { loginDemo } = useAuth();
  const [spotlightIndex, setSpotlightIndex] = useState(() =>
    Math.floor(Math.random() * LOGGED_OUT_SPOTLIGHTS.length)
  );

  const spotlight = LOGGED_OUT_SPOTLIGHTS[spotlightIndex];

  const shuffleSpotlight = () => {
    setSpotlightIndex((prev) => (prev + 1) % LOGGED_OUT_SPOTLIGHTS.length);
  };

  return (
    <main className="ms-main ms-guest-main">
      <section className="ms-hero-card">
        <div className="ms-hero-copy">
          <h1 className="ms-hero-title">
            Study your lines.
            <br />
            <span className="ms-accent">Own every phase.</span>
          </h1>
          <p className="ms-hero-sub">
            Explore Masters & Lichess trees right away, or sign in to unlock
            your personal streaks, 7-day accuracy trends, flashcards, and game
            deviation alerts.
          </p>
          <div className="ms-hero-actions">
            <Link to="/explore" className="ms-btn ms-btn-primary">
              Open Explorer <ArrowRight size={17} />
            </Link>
            <Link to="/auth" className="ms-btn ms-btn-secondary">
              Sign In / Join
            </Link>
            <button
              type="button"
              onClick={loginDemo}
              className="ms-btn ms-btn-teal"
            >
              Preview Logged-In Home
            </button>
          </div>
        </div>

        <div className="ms-spotlight-box">
          <div className="ms-spotlight-top">
            <span className="ms-badge ms-badge-teal">{spotlight.tag}</span>
            <button
              type="button"
              className="ms-shuffle-btn"
              onClick={shuffleSpotlight}
              title="Show another random card"
            >
              <Shuffle size={14} /> Shuffle
            </button>
          </div>

          <div className="ms-spotlight-body">
            <div className="ms-piece-badge">
              <img src={spotlight.icon} alt={spotlight.title} />
            </div>
            <div>
              <h3>{spotlight.title}</h3>
              <code className="ms-move-code">{spotlight.moves}</code>
              <p>{spotlight.blurb}</p>
            </div>
          </div>

          <Link
            to="/explore"
            state={{ startFen: spotlight.fen }}
            className="ms-inline-link"
          >
            Inspect this line in Explorer <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="ms-guest-section">
        <div className="ms-section-header">
          <h2>Jump Into Popular Lines</h2>
        </div>
        <div className="ms-guest-grid">
          {LOGGED_OUT_SPOTLIGHTS.map((item) => (
            <Link
              key={item.id}
              to="/explore"
              state={{ startFen: item.fen }}
              className="ms-guest-card"
            >
              <div className="ms-guest-icon">
                <img src={item.icon} alt={item.title} />
              </div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.moves}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="ms-guest-section">
        <div className="ms-section-header">
          <h2>Built for Every Stage of Your Game</h2>
        </div>
        <div className="ms-pillars-grid">
          {LOGGED_OUT_PILLARS.map((pillar) => (
            <Link key={pillar.title} to={pillar.to} className="ms-pillar-card">
              <div className="ms-pillar-icon">
                <img src={pillar.icon} alt={pillar.title} />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

function LoggedInHome({ user }) {
  const [accTab, setAccTab] = useState("compare");
  const [focusId, setFocusId] = useState("flashcards");

  const {
    streak,
    dailyReview,
    quickResume,
    gamesPlayed,
    topStats,
    accuracy,
    biggestIssues,
    strengths,
  } = MOCK_DASHBOARD;

  const activeFocus =
    dailyReview.focusOptions.find((f) => f.id === focusId) ||
    dailyReview.focusOptions[0];

  const focusPct = activeFocus.base
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((activeFocus.current - activeFocus.base) /
              (activeFocus.target - activeFocus.base)) *
              100
          )
        )
      )
    : Math.min(100, Math.round((activeFocus.current / activeFocus.target) * 100));

  const thisWk = gamesPlayed.thisWeek;
  const prevWk = gamesPlayed.prevWeek;
  const gamesDelta = thisWk.total - prevWk.total;
  const scoreDelta = thisWk.scorePct - prevWk.scorePct;

  const phaseRows = [
    { key: "opening", label: "Opening", tone: "opening" },
    { key: "middlegame", label: "Middlegame", tone: "middlegame" },
    { key: "endgame", label: "Endgame", tone: "endgame" },
  ];

  const totalCurr = accuracy.thisWeek.total;
  const totalPrev = accuracy.prevWeek.total;
  const totalDiff = Number((totalCurr - totalPrev).toFixed(1));
  const shownTotal = accTab === "prevWeek" ? totalPrev : totalCurr;

  return (
    <main className="ms-main">
      {/* Username & Page Header OUTSIDE the cards */}
      <section className="ms-page-intro">
        <div className="ms-intro-text">
          <span className="ms-intro-eyebrow">Last 7 Days Overview</span>
          <h1 className="ms-intro-title">
            Welcome back, <span className="ms-accent">{user.username}</span>
          </h1>
        </div>
        <span className="ms-intro-chip">
          Rapid <strong>{user.rapidRating}</strong>
        </span>
      </section>

      {/* Top Row: Streak + Review Card & Games Played Comparison Card */}
      <section className="ms-top-banner">
        <div className="ms-card ms-streak-card">
          <div className="ms-streak-header">
            <div className="ms-streak-title-group">
              <div className="ms-flame-box">
                <Flame size={20} color="var(--primary-one)" />
              </div>
              <div>
                <strong className="ms-streak-count">
                  {streak.current} day streak
                </strong>
                <span className="ms-streak-best">Best: {streak.best} days</span>
              </div>
            </div>

            <div className="ms-streak-days" aria-label="Last 7 days activity">
              {streak.days.map((d, idx) => (
                <div
                  key={`${d.label}-${idx}`}
                  className={`ms-day-dot ${d.played ? "played" : "missed"}`}
                  title={d.played ? "Played" : "Not played"}
                >
                  {d.label}
                </div>
              ))}
            </div>
          </div>

          <div className="ms-review-strip">
            <div className="ms-review-text">
              <span className="ms-review-title">
                <Zap size={16} color="var(--primary-one)" /> Daily Review Summary
              </span>
              <p>
                <strong>{dailyReview.dueCards} flashcards</strong> due •{" "}
                <strong>{dailyReview.mistakesWaiting} mistakes</strong> waiting
              </p>
            </div>
            <Link to="/train" className="ms-btn ms-btn-primary ms-sm-btn">
              Start Review
            </Link>
          </div>

          <div className="ms-focus-block">
            <div className="ms-focus-top">
              <span className="ms-focus-label">
                <Target size={14} color="var(--primary-two)" /> Active Focus
              </span>
              <div className="ms-focus-pills">
                {dailyReview.focusOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={focusId === opt.id ? "active" : ""}
                    onClick={() => setFocusId(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ms-progress-meta">
              <span>
                {activeFocus.current} / {activeFocus.target} {activeFocus.unit}
              </span>
              <span>{focusPct}%</span>
            </div>
            <div className="ms-progress-track">
              <div
                className="ms-progress-fill"
                style={{ width: `${focusPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Games Played: True 7d vs Prev 7d Comparison */}
        <div className="ms-card ms-games-card">
          <div className="ms-card-head">
            <span className="ms-card-title">
              <Swords size={17} color="var(--primary-two)" /> Games Played
            </span>
            <span className="ms-badge ms-badge-teal">7d vs Prev 7d</span>
          </div>

          <div className="ms-games-summary">
            <div className="ms-big-number">{thisWk.total}</div>
            <div className="ms-games-deltas">
              <span className={`ms-delta ${gamesDelta >= 0 ? "up" : "down"}`}>
                {gamesDelta >= 0 ? (
                  <TrendingUp size={14} />
                ) : (
                  <TrendingDown size={14} />
                )}
                {gamesDelta >= 0 ? `+${gamesDelta}` : gamesDelta} games vs prev
              </span>
              <span className={`ms-delta ${scoreDelta >= 0 ? "up" : "down"}`}>
                {scoreDelta >= 0 ? `+${scoreDelta}%` : `${scoreDelta}%`} score
                rate
              </span>
            </div>
          </div>

          <div className="ms-compare-rows">
            <div className="ms-compare-row">
              <div className="ms-compare-meta">
                <strong>This 7 days</strong>
                <span>
                  {thisWk.total}g • {thisWk.wins}W-{thisWk.draws}D-
                  {thisWk.losses}L ({thisWk.scorePct}%)
                </span>
              </div>
              <div className="ms-wdl-bar">
                <div
                  className="ms-wdl-win"
                  style={{ width: `${(thisWk.wins / thisWk.total) * 100}%` }}
                />
                <div
                  className="ms-wdl-draw"
                  style={{ width: `${(thisWk.draws / thisWk.total) * 100}%` }}
                />
                <div
                  className="ms-wdl-loss"
                  style={{ width: `${(thisWk.losses / thisWk.total) * 100}%` }}
                />
              </div>
            </div>

            <div className="ms-compare-row muted">
              <div className="ms-compare-meta">
                <strong>Previous 7 days</strong>
                <span>
                  {prevWk.total}g • {prevWk.wins}W-{prevWk.draws}D-
                  {prevWk.losses}L ({prevWk.scorePct}%)
                </span>
              </div>
              <div className="ms-wdl-bar prev">
                <div
                  className="ms-wdl-win"
                  style={{ width: `${(prevWk.wins / prevWk.total) * 100}%` }}
                />
                <div
                  className="ms-wdl-draw"
                  style={{ width: `${(prevWk.draws / prevWk.total) * 100}%` }}
                />
                <div
                  className="ms-wdl-loss"
                  style={{ width: `${(prevWk.losses / prevWk.total) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <Link to="/games" className="ms-inline-link">
            Open full Games & Sync <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Top Stats: 4-up on desktop, 2x2 on tablet & mobile */}
      <section className="ms-stats-grid">
        {topStats.map((stat) => (
          <div key={stat.label} className="ms-stat-tile">
            <span className="ms-stat-label">{stat.label}</span>
            <strong className="ms-stat-value">{stat.value}</strong>
            <span className={`ms-stat-delta ${stat.positive ? "up" : "down"}`}>
              {stat.delta}
            </span>
          </div>
        ))}
      </section>

      {/* Quick Resume: 2x2 on desktop, 1-per-row on mobile */}
      <section className="ms-section-block">
        <div className="ms-section-header">
          <h2>Quick Resume</h2>
        </div>
        <div className="ms-resume-grid">
          {quickResume.map((item) => (
            <Link key={item.title} to={item.to} className="ms-resume-card">
              <div className="ms-resume-icon">
                <img src={item.icon} alt={item.title} />
              </div>
              <div className="ms-resume-info">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </div>
              <ArrowRight size={16} className="ms-resume-arrow" />
            </Link>
          ))}
        </div>
      </section>

      {/* Phase Accuracy Breakdown: Featured Total + Distinct Color-Coded Phases */}
      <section className="ms-card ms-accuracy-card">
        <div className="ms-accuracy-top">
          <div>
            <h2 className="ms-card-h2">Phase Accuracy Breakdown</h2>
            <p className="ms-card-sub">
              Compare your last 7 days against the previous 7-day window.
            </p>
          </div>

          <div className="ms-tab-pills">
            <button
              type="button"
              className={accTab === "compare" ? "active" : ""}
              onClick={() => setAccTab("compare")}
            >
              7d vs Prev 7d
            </button>
            <button
              type="button"
              className={accTab === "thisWeek" ? "active" : ""}
              onClick={() => setAccTab("thisWeek")}
            >
              This Week
            </button>
            <button
              type="button"
              className={accTab === "prevWeek" ? "active" : ""}
              onClick={() => setAccTab("prevWeek")}
            >
              Prev 7d
            </button>
          </div>
        </div>

        <div className="ms-accuracy-layout">
          {/* Featured Total Game Accuracy */}
          <div className="ms-total-acc-banner">
            <div className="ms-total-acc-left">
              <span className="ms-total-kicker">Total Game Accuracy</span>
              <div className="ms-total-score-row">
                <strong className="ms-total-score">{shownTotal}%</strong>
                {accTab === "compare" && (
                  <span
                    className={`ms-total-delta ${totalDiff >= 0 ? "up" : "down"}`}
                  >
                    {totalDiff >= 0 ? `+${totalDiff}%` : `${totalDiff}%`} vs{" "}
                    {totalPrev}%
                  </span>
                )}
              </div>
              <p className="ms-total-note">
                Weighted across all {thisWk.total} rapid games analyzed this
                week.
              </p>
            </div>

            <div className="ms-total-ring" style={{ "--pct": `${shownTotal}%` }}>
              <div className="ms-total-ring-inner">
                <strong>{Math.round(shownTotal)}%</strong>
                <span>AVG</span>
              </div>
            </div>
          </div>

          {/* 3 Color-Coded Phases */}
          <div className="ms-phases-grid">
            {phaseRows.map((row) => {
              const curr = accuracy.thisWeek[row.key];
              const prev = accuracy.prevWeek[row.key];
              const diff = Number((curr - prev).toFixed(1));
              const shownVal = accTab === "prevWeek" ? prev : curr;

              return (
                <div
                  key={row.key}
                  className={`ms-phase-box ms-phase-${row.tone}`}
                >
                  <div className="ms-phase-head">
                    <span className="ms-phase-tag">
                      <span className="ms-phase-dot" />
                      {row.label}
                    </span>
                    {accTab === "compare" && (
                      <span className={`ms-delta ${diff >= 0 ? "up" : "down"}`}>
                        {diff >= 0 ? `+${diff}%` : `${diff}%`}
                      </span>
                    )}
                  </div>

                  <div className="ms-phase-val">
                    <strong>{shownVal}%</strong>
                    {accTab === "compare" && (
                      <span className="ms-acc-prev">prev {prev}%</span>
                    )}
                  </div>

                  <div className="ms-acc-bar-track">
                    <div
                      className="ms-acc-bar-fill"
                      style={{ width: `${shownVal}%` }}
                    />
                    {accTab === "compare" && (
                      <div
                        className="ms-acc-prev-marker"
                        style={{ left: `${prev}%` }}
                        title={`Previous 7d: ${prev}%`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Biggest Issues vs Strengths */}
      <section className="ms-two-col">
        <div className="ms-card ms-list-card">
          <div className="ms-card-head">
            <span className="ms-card-title">
              <AlertTriangle size={18} color="var(--primary-one)" /> Biggest
              Issues
            </span>
            <span className="ms-badge ms-badge-red">Focus Next</span>
          </div>
          <ul className="ms-insight-list">
            {biggestIssues.map((issue) => (
              <li key={issue.title}>
                <strong>{issue.title}</strong>
                <span>{issue.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ms-card ms-list-card">
          <div className="ms-card-head">
            <span className="ms-card-title">
              <ShieldCheck size={18} color="var(--primary-two)" /> Strengths
            </span>
            <span className="ms-badge ms-badge-teal">Working Well</span>
          </div>
          <ul className="ms-insight-list">
            {strengths.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  return isAuthenticated ? <LoggedInHome user={user} /> : <LoggedOutHome />;
}