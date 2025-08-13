import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { ReactNode } from "react";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: Date;
  isRead: boolean;
  type?: "ticketing" | "schedule" | "general";
}

interface NotificationContextType {
  notifications: NotificationItem[];
  addNotification: (
    notification: Omit<NotificationItem, "id" | "timestamp" | "isRead">
  ) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  unreadCount: number;
  clearAllNotifications: () => void;
  setCurrentUserId: (userId: string | null) => void;
  forceClearAllNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider"
    );
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [currentUserId, setCurrentUserIdState] = useState<string | null>(null);

  // 사용자별 알림 키 생성
  const getUserNotificationKey = (userId: string) => `notifications_${userId}`;

  // KST 시간대 처리 및 유틸리티 함수
  const isBetween = (sh: number, sm: number, eh: number, em: number) => {
    const now = new Date();
    const s = new Date(now);
    s.setHours(sh, sm, 0, 0);
    const e = new Date(now);
    e.setHours(eh, em, 59, 999);
    return now >= s && now <= e;
  };

  const addNotification = useCallback(
    (notification: Omit<NotificationItem, "id" | "timestamp" | "isRead">) => {
      if (!currentUserId) {
        return;
      }

      const newNotification = {
        ...notification,
        id: Date.now().toString(),
        timestamp: new Date(),
        isRead: false,
      };

      setNotifications((prev) => {
        // 02:49~02:50 구간: localStorage 완전 정리
        if (isBetween(2, 49, 2, 50)) {
          localStorage.removeItem(getUserNotificationKey(currentUserId));
          return [newNotification];
        }

        // 02:50~02:51 구간: 알림 조회 및 저장
        if (isBetween(2, 50, 2, 51)) {
          const existing = localStorage.getItem(
            getUserNotificationKey(currentUserId)
          );
          const parsed = existing ? JSON.parse(existing) : [];
          const updated = [...parsed, newNotification];
          localStorage.setItem(
            getUserNotificationKey(currentUserId),
            JSON.stringify(updated)
          );
          return updated;
        }

        // 특별한 시간대가 아닌 경우: 기존 알림에 추가
        const updated = [...prev, newNotification];
        localStorage.setItem(
          getUserNotificationKey(currentUserId),
          JSON.stringify(updated)
        );
        return updated;
      });
    },
    [currentUserId]
  );

  const removeNotification = useCallback(
    (id: string) => {
      setNotifications((prev) => {
        const updated = prev.filter((n) => n.id !== id);
        if (currentUserId) {
          localStorage.setItem(
            getUserNotificationKey(currentUserId),
            JSON.stringify(updated)
          );
        }
        return updated;
      });
    },
    [currentUserId]
  );

  const markAsRead = useCallback(
    (id: string) => {
      setNotifications((prev) => {
        const updated = prev.map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        );
        if (currentUserId) {
          localStorage.setItem(
            getUserNotificationKey(currentUserId),
            JSON.stringify(updated)
          );
        }
        return updated;
      });
    },
    [currentUserId]
  );

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, isRead: true }));
      if (currentUserId) {
        localStorage.setItem(
          getUserNotificationKey(currentUserId),
          JSON.stringify(updated)
        );
      }
      return updated;
    });
  }, [currentUserId]);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
    if (currentUserId) {
      localStorage.removeItem(getUserNotificationKey(currentUserId));
    }
  }, [currentUserId]);

  const forceClearAllNotifications = useCallback(() => {
    setNotifications([]);
    if (currentUserId) {
      localStorage.removeItem(getUserNotificationKey(currentUserId));
    }
  }, [currentUserId]);

  const setCurrentUserId = useCallback(
    (userId: string | null) => {
      if (currentUserId && userId !== currentUserId) {
        // 이전 사용자 알림 정리
        localStorage.removeItem(getUserNotificationKey(currentUserId));
      }

      if (userId) {
        // 새로운 사용자로 로그인
        setCurrentUserIdState(userId);
      } else {
        // 사용자 로그아웃
        setNotifications([]);
      }
    },
    [currentUserId]
  );

  const loadNotifications = useCallback(() => {
    if (!currentUserId) {
      return;
    }

    try {
      const savedNotifications = localStorage.getItem(
        getUserNotificationKey(currentUserId)
      );
      if (savedNotifications) {
        const parsed = JSON.parse(savedNotifications);
        const notificationsWithDates = parsed.map((notification: any) => ({
          ...notification,
          timestamp: new Date(notification.timestamp),
        }));
        setNotifications(notificationsWithDates);
      }
    } catch (error) {
      console.error("알림 로드 중 오류 발생:", error);
    }
  }, [currentUserId]);

  // 컴포넌트 마운트 시 알림 로드
  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  // 사용자 ID 변경 시 알림 초기화
  useEffect(() => {
    if (currentUserId) {
      try {
        const savedNotifications = localStorage.getItem(
          getUserNotificationKey(currentUserId)
        );
        if (savedNotifications) {
          const parsed = JSON.parse(savedNotifications);
          const notificationsWithDates = parsed.map((notification: any) => ({
            ...notification,
            timestamp: new Date(notification.timestamp),
          }));
          setNotifications(notificationsWithDates);
        } else {
          setNotifications([]);
        }
      } catch (error) {
        console.error("알림 초기화 중 오류 발생:", error);
        setNotifications([]);
      }
    }
  }, [currentUserId]);

  // 전역 함수를 통해 알림 추가하는 함수
  const addNotificationGlobal = useCallback(
    (
      title: string,
      body: string,
      type: "ticketing" | "schedule" | "general" = "general"
    ) => {
      addNotification({
        title,
        body,
        type,
      });
    },
    [addNotification]
  );

  // 전역 함수 등록
  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as any).addNotificationGlobal = addNotificationGlobal;
    }
  }, [addNotificationGlobal]);

  // 알림을 로컬스토리지에 저장하는 함수
  const saveNotificationsToStorage = useCallback(
    (notifications: NotificationItem[]) => {
      if (currentUserId) {
        localStorage.setItem(
          getUserNotificationKey(currentUserId),
          JSON.stringify(notifications)
        );
      }
    },
    [currentUserId]
  );

  // 알림 상태 변경 시 로컬스토리지에 저장
  useEffect(() => {
    saveNotificationsToStorage(notifications);
  }, [notifications, saveNotificationsToStorage]);

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    unreadCount,
    clearAllNotifications,
    setCurrentUserId,
    forceClearAllNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
