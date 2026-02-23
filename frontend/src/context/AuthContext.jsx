import { createContext, useContext, useMemo, useState } from 'react';
import { api, setToken } from '../api/client';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(localStorage.getItem('token'));

  const persist = (nextToken, nextUser) => {
    localStorage.setItem('token', nextToken);
    setToken(nextToken);
    setTokenState(nextToken);
    setUser(nextUser);
  };

  const login = async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    persist(data.token, data.user);
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    persist(data.token, data.user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setTokenState(null);
    setUser(null);
  };

  useMemo(() => token && setToken(token), [token]);

  return <AuthContext.Provider value={{ user, token, login, register, logout, setUser }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
