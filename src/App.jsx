import { Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import Home from "./pages/Home";
import Auth from "./pages/auth/Auth";
import Profile from "./pages/profile/Profile";
import Explore from "./pages/explore/Explore";
import Train from "./pages/train/Train";
import Lines from "./pages/lines/Lines";
import Games from "./pages/games/Games";

function NotFound() {
  return (
    <main className="ms-main">
      <section
        className="ms-card"
        style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}
      >
        <span className="ms-badge ms-badge-red">404</span>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800 }}>
          Square Not Found
        </h1>
        <p style={{ color: "var(--muted-color)" }}>
          That route doesn't exist on the board.
        </p>
        <div>
          <Link to="/" className="ms-btn ms-btn-secondary">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <AuthProvider>
      <div className="ms-wrapper">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/train" element={<Train />} />
          <Route path="/lines" element={<Lines />} />
          <Route path="/games" element={<Games />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <BottomNav />
      </div>
    </AuthProvider>
  );
}

export default App;