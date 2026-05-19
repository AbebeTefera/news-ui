import { createContext, useContext, useState, useEffect } from 'react';
import { login as loginApi, signup as signupApi } from '../api/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await loginApi({ email, password });
      if (res.data.Success) {
        const { token, user } = res.data.Object;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        setUser(user);
      }
      return res.data;
    } catch (err) {
      return err.response?.data || { Success: false, Errors: [err.message] };
    }
  };

  const signup = async (userData) => {
    try {
      const res = await signupApi(userData);
      if (res.data.Success) {
        // Optionally auto-login after signup
      }
      return res.data;
    } catch (err) {
      return err.response?.data || { Success: false, Errors: [err.message] };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);