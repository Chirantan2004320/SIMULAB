import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../API/axios.js"; // ✅ axios instance with interceptor

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Global auth state
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // ⭐ important

  // ✅ AUTO LOGIN + TOKEN VERIFY (runs when app starts)
  useEffect(() => {
    const verifyUser = async () => {
      try {
        const storedToken = localStorage.getItem("token");

        if (!storedToken) {
          setLoading(false);
          return;
        }

        // verify token from backend
        const res = await API.get("/auth/verify");

        setUser(res.data.user);
        setToken(storedToken);
        localStorage.setItem("user", JSON.stringify(res.data.user));
      } catch (error) {
        console.log("Token invalid or expired");
        logout();
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  // ✅ LOGIN FUNCTION
  const login = (userData, authToken) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", authToken);

    setUser(userData);
    setToken(authToken);
  };

  // ✅ LOGOUT FUNCTION
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};