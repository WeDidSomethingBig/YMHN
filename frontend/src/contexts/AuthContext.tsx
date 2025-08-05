import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  userName: string;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUserInfo: (name: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const login = async (email: string, password: string) => {
    // 로그인 로직은 LoginPage에서 처리하고, 여기서는 상태만 업데이트
    setIsLoggedIn(true);
    // 실제로는 서버에서 받은 사용자 정보를 저장
    setUserName(email.split('@')[0] + '님'); // 임시로 이메일에서 이름 추출
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  const setUserInfo = (name: string) => {
    setUserName(name);
  };

  const value = {
    isLoggedIn,
    userName,
    login,
    logout,
    setUserInfo,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 