"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/apis/auth.api";
import type {
  UserResponse,
  RegisterRequest,
  RegisterHRRequest,
  CompanyResponse,
} from "@/types/api.type";
import Routes from "@/routes";

interface AuthContextType {
  user: UserResponse | null;
  company: CompanyResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; role?: string; error?: string }>;
  registerUser: (
    data: RegisterRequest
  ) => Promise<{ success: boolean; error?: string }>;
  registerHR: (
    data: RegisterHRRequest
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (userData: Partial<UserResponse>) => void;
  loading: boolean;
  getRedirectPath: (role: string) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [company, setCompany] = useState<CompanyResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check localStorage for existing session (only in browser)
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      const storedCompany = localStorage.getItem("company");
      const storedToken = localStorage.getItem("accessToken");

      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
      if (storedCompany) {
        setCompany(JSON.parse(storedCompany));
      }
    }
    setLoading(false);
  }, []);

  // Helper function to get redirect path based on role
  const getRedirectPath = (role: string): string => {
    switch (role) {
      case "admin":
        return "/admin";
      case "hr":
      case "employer":
        return "/hr";
      case "user":
      default:
        return Routes.home;
    }
  };

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; role?: string; error?: string }> => {
    try {
      const response = await authApi.login({ email, password });

      if (response.success && response.data) {
        const { accessToken, refreshToken, user: userData } = response.data;

        // Save to localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(userData));
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
        }

        setUser(userData);
        setToken(accessToken);
        return { success: true, role: userData.role };
      }

      return {
        success: false,
        error: response.message || "Đăng nhập thất bại",
      };
    } catch (error: any) {
      console.error("Login error:", error);
      return {
        success: false,
        error: error.message || "Email hoặc mật khẩu không đúng",
      };
    }
  };

  const registerUser = async (
    data: RegisterRequest
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await authApi.registerUser(data);

      if (response.success && response.data) {
        const { accessToken, refreshToken, user: userData } = response.data;

        // Save to localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(userData));
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
        }

        setUser(userData);
        setToken(accessToken);
        return { success: true };
      }

      return { success: false, error: response.message || "Đăng ký thất bại" };
    } catch (error: any) {
      console.error("Register user error:", error);
      return {
        success: false,
        error: error.message || "Đăng ký thất bại. Vui lòng thử lại.",
      };
    }
  };

  const registerHR = async (
    data: RegisterHRRequest
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await authApi.registerHR(data);

      if (response.success && response.data) {
        const {
          accessToken,
          refreshToken,
          user: userData,
          company: companyData,
        } = response.data;

        // Save to localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(userData));
          localStorage.setItem("company", JSON.stringify(companyData));
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
        }

        setUser(userData);
        setCompany(companyData);
        setToken(accessToken);
        return { success: true };
      }

      return { success: false, error: response.message || "Đăng ký thất bại" };
    } catch (error: any) {
      console.error("Register HR error:", error);
      return {
        success: false,
        error: error.message || "Đăng ký thất bại. Vui lòng thử lại.",
      };
    }
  };

  const logout = () => {
    // Remove from localStorage (only in browser)
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
      localStorage.removeItem("company");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }
    setUser(null);
    setCompany(null);
    setToken(null);
    router.push("/");
  };

  // Update user data (for avatar, cover image, etc.)
  const updateUser = (userData: Partial<UserResponse>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updatedUser = { ...prev, ...userData };
      // Also update localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }
      return updatedUser;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        company,
        token,
        isAuthenticated: !!user && !!token,
        login,
        registerUser,
        registerHR,
        logout,
        updateUser,
        loading,
        getRedirectPath,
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
