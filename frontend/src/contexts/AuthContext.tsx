import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import apiClient from "../services/api";
import { requestFcmToken } from "../services/notifications";
import type { ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  userName: string;
  userId: string | null;
  login: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => void;
  setUserInfo: (name: string) => void;
  setUserId: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // localStorage에서 accessToken 확인하여 초기 로그인 상태 설정
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const token = localStorage.getItem("accessToken");
    return !!token; // token이 있으면 true, 없으면 false
  });

  const [userName, setUserName] = useState(() => {
    // localStorage에서 사용자 이름도 가져오기 (있다면)
    const savedUserName = localStorage.getItem("userName");
    return savedUserName || "";
  });

  const [userId, setUserId] = useState<string | null>(() => {
    // localStorage에서 사용자 ID 가져오기
    const savedUserId = localStorage.getItem("userId");
    return savedUserId || null;
  });

  // 컴포넌트 마운트 시 localStorage에서 토큰 확인
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      setIsLoggedIn(true);
      // 토큰이 있지만 사용자 이름이 없다면 기본값 설정
      const savedUserName = localStorage.getItem("userName");
      if (!savedUserName && !userName) {
        setUserName("사용자님");
      }
    }
  }, []); // 의존성 배열을 빈 배열로 변경하여 마운트 시에만 실행

  const handleSetUserId = useCallback((id: string) => {
    console.log('사용자 ID 설정:', id);
    setUserId(id);
    localStorage.setItem("userId", id);
  }, []);

  const login = async (email: string, password: string, name?: string) => {
    // 로그인 로직은 LoginPage에서 처리하고, 여기서는 상태만 업데이트
    setIsLoggedIn(true);
    
    // 서버에서 받은 사용자 이름이 있으면 "{name}님" 형태로 저장, 없으면 이메일에서 추출
    const userDisplayName = name ? `${name}님` : email.split("@")[0] + "님";
    setUserName(userDisplayName);

    // localStorage에 사용자 이름도 저장
    localStorage.setItem("userName", userDisplayName);

    // 로그인 직후 FCM 토큰 등록 시도
    try {
      const token = await requestFcmToken();
      if (token) {
        await apiClient.registerDeviceToken(token);
      }
    } catch (e) {
      console.warn("디바이스 토큰 등록 실패(무시 가능):", e);
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setUserId(null);
    // localStorage에서 토큰과 사용자 정보 제거
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");
  };

  const setUserInfo = (name: string) => {
    setUserName(name);
    // localStorage에도 사용자 이름 업데이트
    localStorage.setItem("userName", name);
  };

  const value = {
    isLoggedIn,
    userName,
    userId,
    login,
    logout,
    setUserInfo,
    setUserId: handleSetUserId,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
