import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import * as SecureStore from "expo-secure-store";

interface AuthState {
  token: string | null;
  authenticated: boolean | null;
}

interface AuthProps {
  authState?: AuthState;
  onRegister?: (email: string, password: string, username: string) => Promise<any>;
  onLogin?: (email: string, password: string) => Promise<any>;
  onLogout?: () => Promise<any>;
  onLoginWithGoogle?: (idToken: string) => Promise<any>;
  onRequestPasswordReset?: (email: string) => Promise<any>;
}

const TOKEN_KEY = "my-jwt";
export const API_URL = "https://api.developbetterapps.com";
const AuthContext = createContext<AuthProps>({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: any) => {
  const [authState, setAuthState] = useState<AuthState>({
    token: null,
    authenticated: null,
  });

  useEffect(() => {
    const loadToken = async () => {
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      console.log("guardado: ", token);
      if (token) {
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        setAuthState({
          token,
          authenticated: true,
        });
      }
    };
    loadToken();
  }, []);

  // REGISTRO: username, email, password
  const register = async (email: string, password: string, username: string) => {
    try {
      return await axios.post(`${API_URL}/users`, {
        email,
        password,
        username,
      });
    } catch (e: any) {
      return { error: true, msg: e.response?.data?.msg ?? "Error" };
    }
  };

  // Login normal
  const login = async (email: string, password: string) => {
    try {
      const result = await axios.post(`${API_URL}/auth`, { email, password });

      setAuthState({
        token: result.data.token,
        authenticated: true,
      });

      axios.defaults.headers.common["Authorization"] = `Bearer ${result.data.token}`;
      await SecureStore.setItemAsync(TOKEN_KEY, result.data.token);
      return result;
    } catch (e: any) {
      return { error: true, msg: e.response?.data?.msg ?? "Error" };
    }
  };

  // Login con Google (idToken de Google)
  const loginWithGoogle = async (idToken: string) => {
    try {
      // Tu backend debe tener un endpoint para verificar el idToken de Google
      const result = await axios.post(`${API_URL}/auth/google`, { idToken });

      setAuthState({
        token: result.data.token,
        authenticated: true,
      });

      axios.defaults.headers.common["Authorization"] = `Bearer ${result.data.token}`;
      await SecureStore.setItemAsync(TOKEN_KEY, result.data.token);
      return result;
    } catch (e: any) {
      return { error: true, msg: e.response?.data?.msg ?? "Error" };
    }
  };

  // Solicitud de reseteo de contraseña
  const requestPasswordReset = async (email: string) => {
    try {
      // Ajusta la ruta a la que tenga tu backend
      const result = await axios.post(`${API_URL}/auth/reset-password`, {
        email,
      });
      return result;
    } catch (e: any) {
      return { error: true, msg: e.response?.data?.msg ?? "Error" };
    }
  };

  // Logout
  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    axios.defaults.headers.common["Authorization"] = "";
    setAuthState({
      token: null,
      authenticated: false,
    });
  };

  const value: AuthProps = {
    onRegister: register,
    onLogin: login,
    onLogout: logout,
    onLoginWithGoogle: loginWithGoogle,
    onRequestPasswordReset: requestPasswordReset,
    authState,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
