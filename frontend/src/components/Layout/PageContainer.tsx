import styled from "styled-components";
import React from "react";
import Header from "./Header";
import BottomNavigation from "./BottomNavigation";
import { useNotifications } from "../../contexts/NotificationContext";
import {
  PAGE_WIDTH,
  PAGE_MIN_WIDTH,
  PAGE_MAX_WIDTH,
} from "../../styles/constants";

const PageBg = styled.div`
  min-height: 100vh;
  background: #fff;
  position: relative;
  width: 100%;
  overflow-x: hidden;
  padding-bottom: env(safe-area-inset-bottom);
  padding-top: env(safe-area-inset-top);
`;

const MainSection = styled.div`
  width: 100%;
  margin: 0;
  padding-bottom: 30px;
  box-sizing: border-box;
  overflow-x: hidden;
`;

interface PageContainerProps {
  children: React.ReactNode;
  mainSectionStyle?: React.CSSProperties;
  userName?: string;
  hasNotification?: boolean;
  isLoggedIn?: boolean;
  onNotificationClick?: () => void;
  onInfoManagementClick?: () => void;
  onFavoriteWorksClick?: () => void;
  onLoginClick?: () => void;
}

const PageContainer = ({
  children,
  mainSectionStyle,
  userName = "OOO님",
  hasNotification = false,
  isLoggedIn = false,
  onNotificationClick,
  onInfoManagementClick,
  onFavoriteWorksClick,
  onLoginClick,
}: PageContainerProps) => {
  const { unreadCount } = useNotifications();
  
  return (
    <PageBg>
      <Header
        userName={userName}
        hasNotification={unreadCount > 0}
        notificationCount={unreadCount}
        isLoggedIn={isLoggedIn}
        onNotificationClick={onNotificationClick}
        onInfoManagementClick={onInfoManagementClick}
        onFavoriteWorksClick={onFavoriteWorksClick}
        onLoginClick={onLoginClick}
      />
      <MainSection style={mainSectionStyle}>{children}</MainSection>
      <BottomNavigation />
    </PageBg>
  );
};

export default PageContainer;
