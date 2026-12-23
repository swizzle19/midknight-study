import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "ms-mock-auth";

const DEFAULT_DEMO_USER = {
  username: "Lema13",
  email: "lema@midknight.study",
  lichessHandle: "Lema13",
  lichessConnected: true,
  rapidRating: 1821,
  joined: "Dec 2026",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = ({ email, username }) => {
    const cleanName =
      username?.trim() ||
      email?.split("@")[0]?.trim() ||
      DEFAULT_DEMO_USER.username;

    setUser({
      ...DEFAULT_DEMO_USER,
      username: cleanName,
      email: email?.trim() || `${cleanName.toLowerCase()}@midknight.study`,
    });
  };

  const signup = ({ username, email }) => {
    login({ username, email });
  };

  const loginDemo = () => {
    setUser(DEFAULT_DEMO_USER);
  };

  const logout = () => {
    setUser(null);
  };

  const toggleDemoAuth = () => {
    setUser((prev) => (prev ? null : DEFAULT_DEMO_USER));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        signup,
        loginDemo,
        logout,
        toggleDemoAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}