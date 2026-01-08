import React, { createContext, useState, useContext, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const initializeAuth = () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (token && savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
          setIsAdmin(parsedUser.role === 'admin');
          
          // Set the default header for all future API calls
          API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } catch (error) {
          console.error("Failed to parse saved user", error);
          logout(); // Clear potentially corrupted data
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    // API returns { user: {...}, token: "..." }
    const { data } = await API.post('/auth/login', credentials);
    const { user, token } = data;

    // 1. Save to LocalStorage (User must be stringified)
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    
    // 2. Set Axios header
    API.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    // 3. Update State
    setUser(user);
    setIsAdmin(user.role === 'admin');
    
    return user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete API.defaults.headers.common['Authorization'];
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);