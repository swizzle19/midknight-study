import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

const PIECE_TILES = [
  { src: "/chess_svg/knight.svg", label: "Explore" },
  { src: "/chess_svg/bishop.svg", label: "Lines" },
  { src: "/chess_svg/rook.svg", label: "Drills" },
  { src: "/chess_svg/queen.svg", label: "Accuracy" },
  { src: "/chess_svg/king.svg", label: "Endgames" },
  { src: "/chess_svg/pawn.svg", label: "Streaks" },
];

export default function Auth() {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const { login, signup, loginDemo } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "login") {
      login({ email, username });
    } else {
      signup({ username, email });
    }
    navigate("/");
  };

  const handleDemo = () => {
    loginDemo();
    navigate("/");
  };

  return (
    <main className="ms-main ms-auth-main">
      <div className="ms-auth-shell">
        <aside className="ms-auth-visual">
          <div className="ms-auth-brand-row">
            <img src="/midknight.svg" alt="MidknightStudy" />
            <div>
              <h2>MidknightStudy</h2>
              <p>Opening lab & game review</p>
            </div>
          </div>

          <div className="ms-auth-copy">
            <span className="ms-badge ms-badge-red">Your Chess Workspace</span>
            <h1>
              {mode === "login"
                ? "Pick up right where your last line ended."
                : "Build an opening repertoire that actually sticks."}
            </h1>
            <p>
              Track 7-day phase accuracy, drill spaced-repetition flashcards,
              and compare your Lichess games against your saved trees.
            </p>
          </div>

          <div className="ms-piece-showcase">
            {PIECE_TILES.map((piece) => (
              <div key={piece.label} className="ms-piece-tile">
                <img src={piece.src} alt={piece.label} />
                <span>{piece.label}</span>
              </div>
            ))}
          </div>
        </aside>

        <section className="ms-auth-card">
          <div className="ms-auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className={`ms-auth-tab ${mode === "login" ? "active" : ""}`}
              onClick={() => setMode("login")}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              className={`ms-auth-tab ${mode === "signup" ? "active" : ""}`}
              onClick={() => setMode("signup")}
            >
              Create Account
            </button>
          </div>

          <div className="ms-auth-heading">
            <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
            <p>
              {mode === "login"
                ? "Enter your details to open your training dashboard."
                : "Frontend mock auth is active—any credentials work right now."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="ms-auth-form">
            {mode === "signup" && (
              <label className="ms-field">
                <span>Username</span>
                <div className="ms-input-wrap">
                  <User size={17} />
                  <input
                    type="text"
                    placeholder="e.g. Lema13"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </label>
            )}

            <label className="ms-field">
              <span>{mode === "login" ? "Email or Username" : "Email"}</span>
              <div className="ms-input-wrap">
                <Mail size={17} />
                <input
                  type={mode === "signup" ? "email" : "text"}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </label>

            <label className="ms-field">
              <span>Password</span>
              <div className="ms-input-wrap">
                <Lock size={17} />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="ms-pass-eye"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            <button type="submit" className="ms-btn ms-btn-primary ms-full-btn">
              {mode === "login" ? "Sign In" : "Create Account"}
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="ms-auth-divider">
            <span>or test instantly</span>
          </div>

          <button
            type="button"
            onClick={handleDemo}
            className="ms-btn ms-btn-secondary ms-full-btn"
          >
            <Sparkles size={17} color="var(--primary-two)" />
            Continue as Demo Player (Lema13)
          </button>
        </section>
      </div>
    </main>
  );
}