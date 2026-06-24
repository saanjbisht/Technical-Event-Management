import React, { createContext, useContext, useState, useEffect } from 'react';
import { setToken } from './api';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const json = localStorage.getItem('ems_auth');
    return json ? JSON.parse(json) : null;
  });

  useEffect(() => {
    setToken(auth?.token);
    if (auth) localStorage.setItem('ems_auth', JSON.stringify(auth));
    else localStorage.removeItem('ems_auth');
  }, [auth]);

  return <AuthCtx.Provider value={{ auth, setAuth }}>{children}</AuthCtx.Provider>;
}
