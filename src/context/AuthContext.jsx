import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { authService } from '../api/authService';

const AuthContext = createContext(null);

// TASK 9: session management with token in memory, simulated refresh, auto-logout
const INACTIVITY_TIMEOUT = 15 * 60 * 1000; // 15 min

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null); // token in memory only
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inactivityTimer = useRef(null);
  const refreshTimer = useRef(null);

  const logout = useCallback((reason = '') => {
    setUser(null);
    setToken(null);
    clearTimeout(inactivityTimer.current);
    clearTimeout(refreshTimer.current);
    if (reason) alert(`Sesión cerrada: ${reason}`);
  }, []);

  const resetInactivityTimer = useCallback(() => {
    clearTimeout(inactivityTimer.current);
    inactivityTimer.current = setTimeout(() => logout('Inactividad detectada'), INACTIVITY_TIMEOUT);
  }, [logout]);

  // Reset inactivity on user events
  useEffect(() => {
    if (!token) return;
    const events = ['mousemove', 'keydown', 'click', 'scroll'];
    events.forEach(e => window.addEventListener(e, resetInactivityTimer));
    resetInactivityTimer();
    return () => events.forEach(e => window.removeEventListener(e, resetInactivityTimer));
  }, [token, resetInactivityTimer]);

  // Simulated token refresh every 10 min
  useEffect(() => {
    if (!token) return;
    refreshTimer.current = setInterval(async () => {
      try {
        const { token: newToken } = await authService.refreshToken(token);
        setToken(newToken);
      } catch { logout('Error al refrescar sesión'); }
    }, 10 * 60 * 1000);
    return () => clearInterval(refreshTimer.current);
  }, [token, logout]);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { token: t, user: u } = await authService.login(email, password);
      setToken(t);
      setUser(u);
      return true;
    } catch (err) {
      setError(err?.response?.data?.message || 'Error de autenticación');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
