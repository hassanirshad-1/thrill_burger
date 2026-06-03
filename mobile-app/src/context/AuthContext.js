import React, { createContext, useContext, useState, useCallback } from 'react';

export const AuthContext = createContext();

const DEMO_USER = {
  id: 'user_1',
  name: 'Jamal Williams',
  email: 'jamal@example.com',
  phone: '(713) 555-0123',
  avatar: null,
  memberSince: '2023-06-15',
  birthDate: '1990-03-19',
  addresses: [
    {
      id: 'addr_1',
      label: 'Home',
      street: '1234 Main Street',
      city: 'Houston',
      state: 'TX',
      zip: '77002',
      isDefault: true,
    },
    {
      id: 'addr_2',
      label: 'Work',
      street: '5678 Commerce Blvd',
      city: 'Houston',
      state: 'TX',
      zip: '77002',
      isDefault: false,
    },
  ],
  paymentMethods: [
    {
      id: 'pm_1',
      type: 'visa',
      last4: '4242',
      expiry: '05/27',
      isDefault: true,
    },
    {
      id: 'pm_2',
      type: 'mastercard',
      last4: '1234',
      expiry: '08/26',
      isDefault: false,
    },
  ],
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser(DEMO_USER);
    setIsLoading(false);
    return true;
  }, []);

  const register = useCallback(async (data) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ ...DEMO_USER, ...data, id: 'user_new' });
    setIsLoading(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (data) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUser((prev) => ({ ...prev, ...data }));
    setIsLoading(false);
    return true;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
