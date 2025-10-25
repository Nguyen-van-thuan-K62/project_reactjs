import React, { createContext, useState, useEffect } from "react";
import { loginWithDummyJson, loginHardcoded } from "../services/authService";

type User = { id: number; username: string } | null;

interface AuthContextType {
  user: User;
  token?: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(() => {
    const raw = localStorage.getItem("auth_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("auth_token"));
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      let res;
      try {
        res = await loginWithDummyJson(email, password);
      } catch {
        res = await loginHardcoded(email, password);
      }
      const u = { id: (res as any).id ?? 1, username: (res as any).username ?? email.split("@")[0] };
      setUser(u);
      const t = (res as any).token ?? "local-token";
      setToken(t);
      localStorage.setItem("auth_user", JSON.stringify(u));
      localStorage.setItem("auth_token", t);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("auth_user");
    localStorage.removeItem("auth_token");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
