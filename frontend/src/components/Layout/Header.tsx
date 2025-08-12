import styled from "styled-components";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserMenuTab from "./UserMenuTab";

const HeaderContainer = styled.header`
  position: relative;
  width: 100%;
  height: 66px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  box-sizing: border-box;
  z-index: 10;
`;

const NotificationIcon = styled.button`
  width: 24px;
  height: 24px;
  min-width: 24px;
  min-height: 24px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  position: relative;

  & > img {
    width: 24px;
    height: 24px;
    object-fit: contain;
  }
`;

const NotificationBadge = styled.div`
  position: absolute;
  top: -2px;
  right: -2px;
  background: #EC5655;
  color: white;
  border-radius: 50%;
  min-width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
  font-family: "Pretendard", sans-serif;
  line-height: 1;
  padding: 2px;
  box-sizing: border-box;
`;

const Logo = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  text-align: center;
  height: 68px;
  font-size: 24px;
  font-weight: 700;
  color: #8b6852;
  background: none;
  border: none;
  cursor: pointer;
  letter-spacing: -1px;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.6;
  }
`;

const MenuIcon = styled.button`
  width: 28px;
  height: 28px;
  min-width: 28px;
  min-height: 28px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;

  & > img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
`;

const HamburgerLine = styled.div`
  width: 24px;
  height: 3.5px;
  background: rgba(166, 124, 82, 0.8);
  border-radius: 2px;
`;

const Side = styled.div`
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin-left: 8px;
  margin-right: 8px;
`;

interface HeaderProps {
  onNotificationClick?: () => void;
  onMenuClick?: () => void;
  hasNotification?: boolean;
  notificationCount?: number;
  userName?: string;
  isLoggedIn?: boolean;
  onInfoManagementClick?: () => void;
  onFavoriteWorksClick?: () => void;
  onLoginClick?: () => void;
}

const Header = ({
  onNotificationClick,
  onMenuClick,
  hasNotification = false,
  notificationCount = 0,
  userName = "OOO님",
  isLoggedIn = false,
  onInfoManagementClick,
  onFavoriteWorksClick,
  onLoginClick,
}: HeaderProps) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleMenuClick = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
    onMenuClick?.();
  };

  const handleCloseMenu = () => {
    setIsUserMenuOpen(false);
  };

  const handleLogoClick = () => {
    console.log("로고 클릭 - 홈페이지로 이동");
    navigate("/");
  };

  const handleNotificationClick = () => {
    if (isLoggedIn) {
      // 로그인된 경우 알림 기능
      onNotificationClick?.();
    } else {
      // 로그인되지 않은 경우 about 페이지로 이동
      navigate("/about");
    }
  };

  return (
    <>
      <HeaderContainer>
        <Side>
          <NotificationIcon onClick={handleNotificationClick} aria-label={isLoggedIn ? "알림" : "정보"}>
            <img
              src={
                isLoggedIn && hasNotification 
                  ? "/bell_notification.svg" 
                  : isLoggedIn 
                    ? "/bell_default.svg" 
                    : "/AboutIcon.svg"
              }
              alt={isLoggedIn ? "알림" : "정보"}
              style={{ width: 24, height: 24, objectFit: "contain" }}
            />
            {isLoggedIn && notificationCount > 0 && (
              <NotificationBadge>
                {notificationCount > 99 ? '99+' : notificationCount}
              </NotificationBadge>
            )}
          </NotificationIcon>
        </Side>
        <Logo onClick={handleLogoClick} aria-label="홈으로 이동">
          <img
            src="/Logo.svg"
            alt="예매했냥?"
            style={{ height: "56px", objectFit: "contain" }}
          />
        </Logo>
        <Side>
          <MenuIcon onClick={handleMenuClick} aria-label="메뉴">
            <img
              src="/User.svg"
              alt="유저"
              style={{ width: 28, height: 28, objectFit: "contain" }}
            />
          </MenuIcon>
        </Side>
      </HeaderContainer>

      <UserMenuTab
        isOpen={isUserMenuOpen}
        onClose={handleCloseMenu}
        userName={userName}
        isLoggedIn={isLoggedIn}
        onInfoManagementClick={onInfoManagementClick}
        onFavoriteWorksClick={onFavoriteWorksClick}
        onLoginClick={onLoginClick}
      />
    </>
  );
};

export default Header;
