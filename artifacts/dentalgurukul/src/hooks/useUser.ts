import { useState, useEffect } from 'react';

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

export function useUser() {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('dg_user');
    if (stored) {
      setUserState(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = (email: string, name: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name,
      year: '',
      examGoal: '',
      confidence: 50,
      weakSubjects: [],
      isOnboarded: false,
    };
    setUserState(newUser);
    localStorage.setItem('dg_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUserState(null);
    localStorage.removeItem('dg_user');
  };

  const updateOnboarding = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data, isOnboarded: true };
    setUserState(updated);
    localStorage.setItem('dg_user', JSON.stringify(updated));
  };

  return { user, loading, login, logout, updateOnboarding };
}
