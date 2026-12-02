import { createContext, useContext } from "react";

import useLocalStorage from "../hooks/useLocalStorage";
import { loginRequest, registerRequest } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // The user survives a page refresh using localStorage
  const [user, setUser] = useLocalStorage("user", null);

  // Login function
  async function login(username, password) {
    try {
      const data = await loginRequest(username, password);

      setUser({
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        image: data.image,
        token: data.accessToken,
      });
    } catch (err) {
      if (err.status === 400 || err.status === 401) {
        throw new Error("Wrong username or password.");
      }

      throw err;
    }
  }

  // Register function
  async function register(details) {
    await registerRequest(details);

    // DummyJSON doesn't really save new users,
    // so we log them in on this device only
    const { username, firstName, lastName, email } = details;

    setUser({
      username,
      firstName,
      lastName,
      email,
      image: null,
      token: null,
    });
  }

  // Logout function
  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for accessing authentication context
export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }

  return ctx;
}