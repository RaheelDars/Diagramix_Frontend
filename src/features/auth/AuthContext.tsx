import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  _id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  loginWithGoogle: (accessToken: string) => Promise<void>;
  logout: () => void;
  error: string | null;
  setError: (err: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Check if token exists in localStorage on startup
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        try {
          const response = await fetch(`${API_URL}/me`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${storedToken}`,
            },
          });

          if (response.ok) {
            const userData = await response.json();
            setUser(userData);
            setToken(storedToken);
          } else {
            // Token expired or invalid
            localStorage.removeItem("token");
          }
        } catch (err) {
          console.error("Failed to authenticate with stored token:", err);
          // If server is offline, keep the token for offline mode or clear it? 
          // Let's clear it to be safe, or keep it. Let's clear it if the status is unauthorized (401), but keep on network failure.
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setError(null);
    try {
      let response: Response;
      try {
        response = await fetch(`${API_URL}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
      } catch {
        throw new Error("Cannot reach server. Check your connection or try again later.");
      }

      const text = await response.text();
      if (!text) throw new Error("Server returned an empty response.");
      const data = JSON.parse(text);

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser({ _id: data._id, name: data.name, email: data.email });
    } catch (err: any) {
      setError(err.message || "An error occurred during login");
      throw err;
    }
  };

  const register = async (email: string, password: string) => {
    setError(null);
    try {
      let response: Response;
      try {
        response = await fetch(`${API_URL}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
      } catch {
        throw new Error("Cannot reach server. Check your connection or try again later.");
      }

      const text = await response.text();
      if (!text) throw new Error("Server returned an empty response.");
      const data = JSON.parse(text);

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser({ _id: data._id, name: data.name, email: data.email });
    } catch (err: any) {
      setError(err.message || "An error occurred during sign up");
      throw err;
    }
  };

  const loginWithGoogle = async (accessToken: string) => {
    setError(null);
    try {
      let response: Response;
      try {
        response = await fetch(`${API_URL}/google`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accessToken }),
        });
      } catch {
        throw new Error("Cannot reach server. Check your connection or try again later.");
      }

      const text = await response.text();
      if (!text) throw new Error("Server returned an empty response.");
      const data = JSON.parse(text);

      if (!response.ok) throw new Error(data.message || "Google login failed");
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser({ _id: data._id, name: data.name, email: data.email });
    } catch (err: any) {
      setError(err.message || "Google authentication failed");
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        loginWithGoogle,
        logout,
        error,
        setError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
