import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: Date;
  isRead: boolean;
  type?: 'ticketing' | 'schedule' | 'general';
}

interface NotificationContextType {
  notifications: NotificationItem[];
  addNotification: (notification: Omit<NotificationItem, 'id' | 'timestamp' | 'isRead'>) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  unreadCount: number;
  clearAllNotifications: () => void;
  setCurrentUserId: (userId: string | null) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  // 사용자별 알림 키 생성
  const getUserNotificationKey = (userId: string) => `notifications_${userId}`;
  const getUserTempNotificationKey = (userId: string) => `tempFcmNotifications_${userId}`;



  const addNotification = useCallback((notification: Omit<NotificationItem, 'id' | 'timestamp' | 'isRead'>) => {
    if (!currentUserId) {
      console.log('사용자 ID가 없어서 알림을 추가할 수 없습니다.');
      return;
    }

    console.log('addNotification 호출됨:', notification);
    
    const newNotification: NotificationItem = {
      ...notification,
      id: `notification-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      isRead: false,
    };

    console.log('새로 생성된 알림:', newNotification);

    // 새로운 알림을 목록에 추가
    setNotifications(prev => {
      const updated = [newNotification, ...prev];
      console.log('업데이트된 알림 목록:', updated);
      return updated;
    });

    // 브라우저 알림 표시 (권한이 허용된 경우)
    if (Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.body,
        icon: '/CAT.svg',
        badge: '/CAT.svg',
        tag: 'fcm-notification',
      });
    }

    console.log('새로운 알림이 추가되었습니다:', notification);
  }, [currentUserId]);

  const removeNotification = useCallback((id: string) => {
    console.log('알림 삭제:', id);
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const markAsRead = useCallback((id: string) => {
    console.log('알림 읽음 표시:', id);
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    console.log('모든 알림 읽음 표시');
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  }, []);

  const clearAllNotifications = useCallback(() => {
    console.log('모든 알림 삭제');
    setNotifications([]);
    if (currentUserId) {
      localStorage.removeItem(getUserNotificationKey(currentUserId));
    }
  }, [currentUserId]);



  const handleSetCurrentUserId = useCallback((userId: string | null) => {
    console.log('현재 사용자 ID 설정:', userId);
    
    if (currentUserId === userId) return; // 같은 사용자면 변경하지 않음
    
    // 이전 사용자의 알림을 정리
    if (currentUserId) {
      console.log('이전 사용자 알림 정리:', currentUserId);
      // 이전 사용자의 알림은 그대로 보존 (로그아웃 시에도)
    }
    
    setCurrentUserId(userId);
    
    if (userId) {
      // 새로운 사용자로 로그인한 경우
      console.log('새로운 사용자로 로그인:', userId);
      // 해당 사용자의 알림을 불러오는 것은 useEffect에서 처리
    } else {
      // 로그아웃한 경우
      console.log('사용자 로그아웃');
      setNotifications([]); // 현재 상태의 알림만 클리어
    }
  }, [currentUserId]);

  // 로컬 스토리지에서 알림 불러오기
  useEffect(() => {
    if (!currentUserId) {
      console.log('사용자 ID가 없어서 알림을 불러올 수 없습니다.');
      return;
    }

    console.log('NotificationContext 초기화 시작 - 사용자:', currentUserId);
    
    const userNotificationKey = getUserNotificationKey(currentUserId);
    const savedNotifications = localStorage.getItem(userNotificationKey);
    console.log('로컬스토리지에서 불러온 알림:', savedNotifications);
    
    if (savedNotifications) {
      try {
        const parsed = JSON.parse(savedNotifications);
        console.log('파싱된 알림 데이터:', parsed);
        
        const notificationsWithDates = parsed.map((notification: any) => ({
          ...notification,
          timestamp: new Date(notification.timestamp)
        }));
        
        console.log('Date 객체로 변환된 알림:', notificationsWithDates);
        setNotifications(notificationsWithDates);
      } catch (error) {
        console.error('알림 데이터 파싱 오류:', error);
        localStorage.removeItem(userNotificationKey); // 손상된 데이터 제거
      }
    } else {
      setNotifications([]); // 저장된 알림이 없으면 빈 배열로 초기화
    }

    // 임시 저장된 FCM 알림 처리
    const userTempNotificationKey = getUserTempNotificationKey(currentUserId);
    const tempNotifications = localStorage.getItem(userTempNotificationKey);
    if (tempNotifications) {
      try {
        const parsed = JSON.parse(tempNotifications);
        const tempNotificationsWithDates = parsed.map((notification: any) => ({
          ...notification,
          timestamp: new Date(notification.timestamp)
        }));
        
        // 임시 알림을 실제 알림 목록에 추가
        setNotifications(prev => [...tempNotificationsWithDates, ...prev]);
        
        // 임시 알림 삭제
        localStorage.removeItem(userTempNotificationKey);
      } catch (error) {
        console.error('임시 FCM 알림 파싱 오류:', error);
        localStorage.removeItem(userTempNotificationKey);
      }
    }

    setIsInitialized(true);
    console.log('NotificationContext 초기화 완료 - 사용자:', currentUserId);
  }, [currentUserId]);

  // 전역 함수 설정 및 정리
  useEffect(() => {
    if (!isInitialized || !currentUserId) return; // 초기화가 완료되고 사용자 ID가 있는 경우에만 전역 함수 설정
    
    // 전역 함수 설정
    window.addFcmNotification = (title: string, body: string, type: 'ticketing' | 'schedule' | 'general' = 'general') => {
      console.log('전역 함수를 통해 알림 추가:', { title, body, type, userId: currentUserId });
      addNotification({ title, body, type });
    };

    // 컴포넌트 언마운트 시 전역 함수 정리
    return () => {
      delete window.addFcmNotification;
    };
  }, [isInitialized, currentUserId, addNotification]);

  // 알림이 변경될 때마다 로컬 스토리지에 저장
  useEffect(() => {
    if (!isInitialized || !currentUserId) return;
    
    console.log('알림을 로컬스토리지에 저장:', notifications, '사용자:', currentUserId);
    const userNotificationKey = getUserNotificationKey(currentUserId);
    localStorage.setItem(userNotificationKey, JSON.stringify(notifications));
  }, [notifications, isInitialized, currentUserId]);

  const unreadCount = notifications.filter(notification => !notification.isRead).length;

  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    unreadCount,
    clearAllNotifications,
    setCurrentUserId: handleSetCurrentUserId,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
