import { Link, useNavigate } from "react-router-dom";
import { LogOut, CheckCircle2, User, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!isAuthenticated) {
    return (
      <main className="ms-main">
        <div
          className="ms-card"
          style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}
        >
          <span className="ms-badge ms-badge-red">Signed Out</span>
          <h1 style={{ fontSize: "1.6rem", fontWeight: 800 }}>
            Sign in to view your profile
          </h1>
          <p style={{ color: "var(--muted-color)" }}>
            Connect your Lichess handle, manage repertoire defaults, and track
            your study streaks here.
          </p>
          <div>
            <Link to="/auth" className="ms-btn ms-btn-primary">
              Go to Sign In <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="ms-main">
      <section
        className="ms-card"
        style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: "var(--primary-light)",
                color: "var(--primary-one)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <User size={26} />
            </div>
            <div>
              <h1 style={{ fontSize: "1.5rem", fontWeight: 800 }}>
                {user.username}
              </h1>
              <p style={{ color: "var(--muted-color)", fontSize: "0.9rem" }}>
                {user.email} • Joined {user.joined}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="ms-btn ms-btn-secondary"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0.9rem",
          }}
        >
          <div
            style={{
              padding: "1rem",
              borderRadius: 14,
              backgroundColor: "var(--secondary-background)",
              border: "1px solid var(--border-color2)",
            }}
          >
            <div
              style={{
                fontSize: "0.8rem",
                color: "var(--muted-color)",
                marginBottom: "0.3rem",
              }}
            >
              Lichess Account
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                fontWeight: 800,
              }}
            >
              <CheckCircle2 size={16} color="var(--primary-two)" />
              {user.lichessHandle} (Mock Linked)
            </div>
          </div>

          <div
            style={{
              padding: "1rem",
              borderRadius: 14,
              backgroundColor: "var(--secondary-background)",
              border: "1px solid var(--border-color2)",
            }}
          >
            <div
              style={{
                fontSize: "0.8rem",
                color: "var(--muted-color)",
                marginBottom: "0.3rem",
              }}
            >
              Tracked Rapid Rating
            </div>
            <div style={{ fontWeight: 800, fontSize: "1.15rem" }}>
              {user.rapidRating}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}