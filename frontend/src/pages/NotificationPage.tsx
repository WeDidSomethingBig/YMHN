import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import { useAuth } from "../contexts/AuthContext";

const PageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PageTitle = styled.h1`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 140%;
  color: #8b6852;
  margin: 20px 0 40px 0;
  text-align: center;
`;

const NotificationList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 18px;
  max-width: 100%;
`;

const NotificationItem = styled.div`
  width: 100%;
  height: 80px;
  background: #fffaec;
  border-width: 1px 0px;
  border-style: solid;
  border-color: #8b6852;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-sizing: border-box;
  position: relative;

  @media (max-width: 480px) {
    padding: 0 16px;
  }
`;

const NotificationContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  min-width: 0; // 텍스트 오버플로우 방지

  &:hover {
    opacity: 0.8;
  }

  @media (max-width: 480px) {
    gap: 2px;
  }
`;

const NotificationDate = styled.div`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 15px;
  line-height: 24px;
  color: rgba(0, 0, 0, 0.5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 480px) {
    font-size: 13px;
    line-height: 18px;
  }
`;

const NotificationText = styled.div<{ isHighlighted?: boolean }>`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 500;
  font-size: 15px;
  line-height: 24px;
  color: ${(props) => (props.isHighlighted ? "#EC5655" : "#8B6852")};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 480px) {
    font-size: 13px;
    line-height: 18px;
  }
`;

const CloseButton = styled.button`
  width: 23px;
  height: 23px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;

  &::before,
  &::after {
    content: "";
    position: absolute;
    width: 17px;
    height: 3px;
    background: #8b6852;
    top: 50%;
    left: 50%;
  }

  &::before {
    transform: translate(-50%, -50%) rotate(45deg);
  }

  &::after {
    transform: translate(-50%, -50%) rotate(-45deg);
  }

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 480px) {
    width: 20px;
    height: 20px;

    &::before,
    &::after {
      width: 14px;
      height: 2px;
    }
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: #8b6852;
  font-family: "Pretendard", sans-serif;
  font-size: 16px;
  text-align: center;
`;

const NotificationPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: "티켓팅 알림: [뮤지컬] 위키드 내한 공연 티켓팅이 시작되었습니다.",
      date: "2024.01.15",
      isHighlighted: true,
    },
    {
      id: 2,
      text: "일정 알림: 내일 [뮤지컬] 멤피스 공연이 있습니다.",
      date: "2024.01.14",
      isHighlighted: false,
    },
    {
      id: 3,
      text: "양도 알림: [뮤지컬] 와일드 그레이 양도 요청이 들어왔습니다.",
      date: "2024.01.13",
      isHighlighted: false,
    },
  ]);

  // 로그인 상태 체크 및 리다이렉트
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
  }, [isLoggedIn, navigate]);

  // 로그인되지 않은 경우 렌더링하지 않음
  if (!isLoggedIn) {
    return null;
  }

  console.log("NotificationPage 렌더링됨");

  const handleCloseNotification = (notificationId: number) => {
    console.log("알림 삭제:", notificationId);
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== notificationId)
    );
  };

  const handleNotificationClick = (notification: any) => {
    console.log("알림 클릭:", notification);
    // 알림 타입에 따라 다른 페이지로 이동
    if (notification.type === "ticketing") {
      navigate("/ticketing");
    } else if (notification.type === "schedule") {
      navigate("/schedules");
    }
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <PageWrapper>
        <PageTitle>알림</PageTitle>

        <NotificationList>
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <NotificationItem key={notification.id}>
                <NotificationContent
                  onClick={() => handleNotificationClick(notification)}
                >
                  <NotificationDate>{notification.date}</NotificationDate>
                  <NotificationText isHighlighted={notification.isHighlighted}>
                    {notification.text}
                  </NotificationText>
                </NotificationContent>

                <CloseButton
                  onClick={() => handleCloseNotification(notification.id)}
                  aria-label="알림 삭제"
                />
              </NotificationItem>
            ))
          ) : (
            <EmptyState>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔔</div>
              <div>새로운 알림이 없습니다</div>
              <div
                style={{
                  fontSize: "14px",
                  marginTop: "8px",
                  color: "rgba(0,0,0,0.5)",
                }}
              >
                새로운 알림을 기다려보세요
              </div>
            </EmptyState>
          )}
        </NotificationList>
      </PageWrapper>
    </PageContainer>
  );
};

export default NotificationPage;
