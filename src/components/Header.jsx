import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Volume2, VolumeX, User, LogIn, Repeat } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { isSoundEnabled, setSoundEnabled, playChessSound } from "../utils/sound";
import "./Header.css";

export default function Header() {
  const { user, isAuthenticated, toggleDemoAuth } = useAuth();
  const [lightMode, setLightMode] = useState(
    () => localStorage.getItem("ms-theme") === "light"
  );
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  useEffect(() => {
    document.body.classList.toggle("light-mode", lightMode);
    localStorage.setItem("ms-theme", lightMode ? "light" : "dark");
  }, [lightMode]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playChessSound("move");
  };

  return (
    <header className="ms-header">
      <div className="ms-header-inner">
        <Link to="/" className="ms-brand">
          <img
            src="/midknight.svg"
            alt="MidknightStudy"
            className="ms-brand-logo"
          />
          <span>
            Midknight<span className="ms-brand-accent">Study</span>
          </span>
        </Link>

        <div className="ms-header-actions">
          <button
            type="button"
            className="ms-dev-toggle"
            onClick={toggleDemoAuth}
            title="Temporary frontend switch to preview Logged In vs Logged Out states"
          >
            <Repeat size={14} />
            <span>{isAuthenticated ? "Mode: In" : "Mode: Out"}</span>
          </button>

          <button
            type="button"
            className="ms-icon-btn"
            onClick={() => setLightMode((prev) => !prev)}
            aria-label="Toggle light and dark mode"
            title={lightMode ? "Switch to dark mode" : "Switch to light mode"}
          >
            {lightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="ms-icon-btn"
            onClick={handleToggleSound}
            aria-label="Toggle board sounds"
            title={soundOn ? "Mute sounds" : "Enable sounds"}
          >
            {soundOn ? (
              <Volume2 size={18} color="var(--primary-two)" />
            ) : (
              <VolumeX size={18} color="var(--muted-color)" />
            )}
          </button>

          {isAuthenticated ? (
            <Link to="/profile" className="ms-profile-pill">
              <span className="ms-profile-avatar">
                <User size={15} />
              </span>
              <span className="ms-profile-name">{user.username}</span>
            </Link>
          ) : (
            <Link to="/auth" className="ms-btn ms-btn-primary ms-auth-btn">
              <LogIn size={16} />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}