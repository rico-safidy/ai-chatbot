import { useCallback, useEffect, useRef, useState } from "react";
import { api, clearTokens, getAccessToken, storeTokens } from "../services/api";
import LogoutConfirmation from "../components/auth/LogoutConfirmation";
import ToastViewport from "../components/ui/ToastViewport";
import AuthContext from "./auth-context";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(() => !getAccessToken());
  const [toast, setToast] = useState(null);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const toastId = useRef(0);

  const notify = useCallback((message, type = "success") => {
    toastId.current += 1;
    setToast({ id: toastId.current, message, type });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    let isMounted = true;
    const handleUnauthorized = () => {
      setUser(null);
    };
    window.addEventListener("nexa:unauthorized", handleUnauthorized);
    if (!getAccessToken()) {
      return () => {
        isMounted = false;
        window.removeEventListener("nexa:unauthorized", handleUnauthorized);
      };
    }

    api
      .me()
      .then((profile) => {
        if (isMounted) setUser(profile);
      })
      .catch(() => clearTokens())
      .finally(() => {
        if (isMounted) setIsReady(true);
      });

    return () => {
      isMounted = false;
      window.removeEventListener("nexa:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = async (credentials) => {
    const tokens = await api.login(credentials);
    storeTokens(tokens);
    try {
      const profile = await api.me();
      setUser(profile);
      return profile;
    } catch (error) {
      clearTokens();
      setUser(null);
      throw error;
    }
  };

  const register = async (data) => {
    await api.register(data);
    return login({ username: data.username, password: data.password });
  };

  const requestLogout = () => setIsLogoutOpen(true);

  const confirmLogout = () => {
    clearTokens();
    setUser(null);
    setIsLogoutOpen(false);
    notify("Vous êtes déconnecté.");
  };

  return (
    <AuthContext.Provider
      value={{ user, isReady, login, register, requestLogout, notify }}
    >
      {children}
      <LogoutConfirmation
        isOpen={isLogoutOpen}
        onCancel={() => setIsLogoutOpen(false)}
        onConfirm={confirmLogout}
      />
      <ToastViewport toast={toast} onDismiss={dismissToast} />
    </AuthContext.Provider>
  );
}
