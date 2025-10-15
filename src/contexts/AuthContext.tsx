"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  status?: string;
  role?: any;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (
    userData: User,
    tokens: { access_token: string; refresh_token: string; expires: number }
  ) => void;
  logout: () => void;
  loading: boolean;
  refreshToken: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshToken = async (): Promise<boolean> => {
    try {
      const refreshTokenValue = localStorage.getItem("refresh_token");
      if (!refreshTokenValue) {
        return false;
      }

      const response = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refresh_token: refreshTokenValue,
        }),
      });

      if (response.ok) {
        const data = await response.json();

        // Update stored tokens
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);
        localStorage.setItem("token_expires", data.expires.toString());

        if (process.env.NODE_ENV === "development") {
          console.log("Token refreshed successfully");
        }
        return true;
      } else {
        // Refresh failed, logout user
        logout();
        return false;
      }
    } catch (error) {
      console.error("Token refresh failed:", error);
      logout();
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("token_expires");
  };

  useEffect(() => {
    // Check for stored user data on mount
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem("user");
        const accessToken = localStorage.getItem("access_token");
        const tokenExpires = localStorage.getItem("token_expires");

        if (process.env.NODE_ENV === "development") {
          console.log("Initializing auth from storage:", {
            hasStoredUser: !!storedUser,
            hasAccessToken: !!accessToken,
            tokenExpires: tokenExpires,
          });
        }

        if (storedUser && accessToken) {
          const parsedUser = JSON.parse(storedUser);

          // If we have token expires, check it; otherwise assume token is valid
          if (tokenExpires) {
            const expiresAt = parseInt(tokenExpires);
            const now = Date.now();

            if (process.env.NODE_ENV === "development") {
              console.log("Token expiration check:", {
                expiresAt,
                now,
                timeUntilExpiry: expiresAt - now,
                isExpired: now >= expiresAt,
              });
            }

            // Check if token expires within the next hour (attempt refresh)
            const oneHourFromNow = now + 60 * 60 * 1000;

            if (now < expiresAt) {
              if (process.env.NODE_ENV === "development") {
                console.log("Token valid, restoring user session");
              }
              setUser(parsedUser);

              // If token expires soon, try to refresh it
              if (expiresAt < oneHourFromNow) {
                if (process.env.NODE_ENV === "development") {
                  console.log("Token expires soon, attempting refresh...");
                }
                // Don't await this, let it run in background
                refreshToken().catch(() => {
                  // Refresh failed, but user is still logged in with current token
                });
              }
            } else {
              if (process.env.NODE_ENV === "development") {
                console.log("Token expired, clearing storage");
              }
              // Token expired, clear storage
              localStorage.removeItem("user");
              localStorage.removeItem("access_token");
              localStorage.removeItem("refresh_token");
              localStorage.removeItem("token_expires");
            }
          } else {
            // No expiration info, assume valid for now but set default expiration
            if (process.env.NODE_ENV === "development") {
              console.log("No expiration info, assuming valid");
            }
            setUser(parsedUser);
            localStorage.setItem(
              "token_expires",
              (Date.now() + 86400000).toString()
            ); // 24h default
          }
        } else {
          if (process.env.NODE_ENV === "development") {
            console.log("No stored auth data found");
          }
        }
      } catch (error) {
        console.error("Error loading user from storage:", error);
        // Clear corrupted data
        localStorage.removeItem("user");
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("token_expires");
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = (
    userData: User,
    tokens: { access_token: string; refresh_token: string; expires: number }
  ) => {
    if (process.env.NODE_ENV === "development") {
      console.log("Logging in user:", {
        userData,
        tokenExpires: tokens.expires,
        expiresDate: new Date(tokens.expires).toISOString(),
      });
    }

    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("access_token", tokens.access_token);
    localStorage.setItem("refresh_token", tokens.refresh_token);
    localStorage.setItem("token_expires", tokens.expires.toString());

    if (process.env.NODE_ENV === "development") {
      console.log("User logged in successfully, stored in localStorage");
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    loading,
    refreshToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
