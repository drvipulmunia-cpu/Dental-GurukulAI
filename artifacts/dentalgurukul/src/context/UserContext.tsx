import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  email: string;
  name: string;
  year: string;
  examGoal: string;
  confidence: number;
  weakSubjects: string[];
  isOnboarded: boolean;
}

interface UserContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, name: string) => void;
  logout: () => void;
  updateOnboarding: (data: Partial<User>) => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("dg_user");
    if (stored) {
      try {
        setUserState(JSON.parse(stored));
      } catch {
        localStorage.removeItem("dg_user");
      }
    }
    setLoading(false);
  }, []);

  const login = (email: string, name: string) => {
    const stored = localStorage.getItem("dg_user");
    const existing: User | null = stored ? (() => { try { return JSON.parse(stored); } catch { return null; } })() : null;
    const restoredUser: User = (existing && existing.email === email)
      ? existing
      : {
          id: Math.random().toString(36).substring(7),
          email,
          name,
          year: "",
          examGoal: "",
          confidence: 50,
          weakSubjects: [],
          isOnboarded: false,
        };
    setUserState(restoredUser);
    localStorage.setItem("dg_user", JSON.stringify(restoredUser));
  };

  const logout = () => {
    setUserState(null);
    localStorage.removeItem("dg_user");
  };

  const updateOnboarding = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data, isOnboarded: true };
    setUserState(updated);
    localStorage.setItem("dg_user", JSON.stringify(updated));
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout, updateOnboarding }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
