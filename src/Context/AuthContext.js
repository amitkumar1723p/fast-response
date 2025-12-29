import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import jwtDecode from "jwt-decode";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [profileCompleted, setProfileCompleted] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = await AsyncStorage.getItem("token");
      if (storedToken) {
        const decoded = jwtDecode(storedToken);
        setUser(decoded);
        setToken(storedToken);l
      }
      setLoading(false);
    };
    restoreSession();
  }, []);

  const loginWithToken = async (jwtToken, isProfileCompleted) => {
    const decoded = jwtDecode(jwtToken);

    await AsyncStorage.setItem("token", jwtToken);

    setUser(decoded);
    setToken(jwtToken);
    setProfileCompleted(isProfileCompleted);
  };

  const logout = async () => {
    await AsyncStorage.clear();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        profileCompleted,
        loginWithToken,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
