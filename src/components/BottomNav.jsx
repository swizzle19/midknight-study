import { NavLink } from "react-router-dom";
import { Home, Compass, Zap, GitBranch, Activity } from "lucide-react";
import "./BottomNav.css";

const BOTTOM_TABS = [
  { label: "Home", to: "/", icon: Home, end: true },
  { label: "Explore", to: "/explore", icon: Compass },
  { label: "Train", to: "/train", icon: Zap },
  { label: "Lines", to: "/lines", icon: GitBranch },
  { label: "Games", to: "/games", icon: Activity },
];

export default function BottomNav() {
  return (
    <nav className="ms-bottom-nav" aria-label="Primary navigation">
      <div className="ms-bottom-nav-inner">
        {BOTTOM_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `ms-bottom-item ${isActive ? "active" : ""}`
              }
            >
              <span className="ms-bottom-icon">
                <Icon size={20} strokeWidth={2.2} />
              </span>
              <span className="ms-bottom-label">{tab.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}