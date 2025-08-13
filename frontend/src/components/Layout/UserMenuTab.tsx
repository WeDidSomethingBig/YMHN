import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import Modal from "../Modal";

const MenuOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  z-index: 1000;
`;

const MenuContainer = styled.div`
  position: absolute;
  width: 212px;
  height: 917px;
  right: 0px;
  top: 0px;
  background: #ffffff;
  border: 1px solid #8b6852;
  box-sizing: border-box;
  z-index: 1001;
`;

const HeaderSection = styled.div`
  position: relative;
  padding: 23px 16px 16px 16px;
  border-bottom: 1px solid #8b6852;
`;

const UserName = styled.div`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  display: flex;
  align-items: center;
  color: #8b6852;
  margin-bottom: 5px;
`;

const UserGreeting = styled.div`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 300;
  font-size: 16px;
  line-height: 19px;
  display: flex;
  align-items: center;
  color: #8b6852;
`;

const CloseButton = styled.button`
  position: absolute;
  width: 40px;
  height: 40px;
  right: -5px;
  top: -5px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CloseIcon = styled.div`
  position: relative;
  width: 20px;
  height: 20px;

  &::before,
  &::after {
    content: "";
    position: absolute;
    width: 20px;
    height: 4px;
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
`;

const MenuItem = styled.div<{ isSelected?: boolean }>`
  position: relative;
  width: 212px;
  height: 63px;
  background: ${(props) => (props.isSelected ? "#FFF1CA" : "#FFFFFF")};
  border: 1px solid #8b6852;
  border-top: none;
  border-left: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 0 16px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${(props) => (props.isSelected ? "#FFFDF7" : "#FFFDF7")};
  }
`;

const MenuIcon = styled.div<{ iconColor?: string }>`
  width: 30px;
  height: 30px;
  margin-right: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.iconColor || "#8B6852"};
`;

const MenuText = styled.div<{ isSelected?: boolean }>`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: ${(props) => (props.isSelected ? "600" : "300")};
  font-size: 20px;
  line-height: 24px;
  display: flex;
  align-items: center;
  color: #8b6852;
`;

const LoginButton = styled.button`
  width: 100%;
  height: 63px;
  background: #feecaa;
  border-bottom: 1px solid #8b6852;
  border-top: none;
  border-left: none;
  border-radius: 0;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  color: #8b6852;

  &:hover {
    background: #f5e6a0;
  }
`;

const LogoutButton = styled.button`
  width: 100%;
  height: 63px;
  background: #ffe6e6;
  border-bottom: 1px solid #8b6852;
  border-top: none;
  border-left: none;
  border-radius: 0;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  color: #dc3545;

  &:hover {
    background: #ffd6d6;
  }
`;

interface UserMenuTabProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  isLoggedIn?: boolean;
  onInfoManagementClick?: () => void;
  onFavoriteWorksClick?: () => void;
  onLoginClick?: () => void;
}

const UserMenuTab = ({
  isOpen,
  onClose,
  userName = "OOO님",
  isLoggedIn = false,
  onInfoManagementClick,
  onFavoriteWorksClick,
  onLoginClick,
}: UserMenuTabProps) => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const {
    isLoggedIn: authIsLoggedIn,
    userName: authUserName,
    logout,
  } = useAuth();

  // AuthContext의 상태를 우선 사용하고, props로 전달된 값은 fallback으로 사용
  const currentIsLoggedIn = authIsLoggedIn || isLoggedIn;
  const [currentUserName, setCurrentUserName] = useState(
    authUserName || userName
  );

  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "success" | "error" | "warning";
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  // 현재 경로에 따라 선택된 메뉴 설정
  useEffect(() => {
    if (isOpen) {
      const pathname = location.pathname;
      if (pathname === "/info-edit") {
        setSelectedItem("info");
      } else if (pathname === "/favorite-works") {
        setSelectedItem("favorite");
      } else {
        setSelectedItem(null);
      }
    }
  }, [isOpen, location.pathname]);

  if (!isOpen) return null;

  const handleInfoManagementClick = () => {
    setSelectedItem("info");
    onClose(); // 메뉴 먼저 닫기

    // 콜백이 있으면 실행, 없으면 직접 페이지 이동
    if (onInfoManagementClick) {
      setTimeout(() => {
        onInfoManagementClick();
      }, 100);
    } else {
      setTimeout(() => {
        navigate("/info-edit");
      }, 100);
    }
  };

  const handleFavoriteWorksClick = () => {
    setSelectedItem("favorite");
    onClose(); // 메뉴 먼저 닫기

    // 콜백이 있으면 실행, 없으면 직접 페이지 이동
    if (onFavoriteWorksClick) {
      setTimeout(() => {
        onFavoriteWorksClick();
      }, 100);
    } else {
      setTimeout(() => {
        navigate("/favorite-works");
      }, 100);
    }
  };

  const handleLoginClick = () => {
    onClose(); // 메뉴 먼저 닫기

    // 콜백이 있으면 실행, 없으면 직접 페이지 이동
    if (onLoginClick) {
      setTimeout(() => {
        onLoginClick();
      }, 100);
    } else {
      setTimeout(() => {
        navigate("/login");
      }, 100);
    }
  };

  const handleLogoutClick = () => {
    logout();
    setModalConfig({
      isOpen: true,
      title: "로그아웃 완료",
      message: "로그아웃 완료",
      type: "success",
    });
  };

  const handleCloseModal = () => {
    onClose();
    navigate("/");
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      {" "}
      <Modal
        isOpen={modalConfig.isOpen}
        onClose={handleCloseModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
      <MenuOverlay onClick={onClose} />
      <MenuContainer>
        <HeaderSection>
          <UserName>{currentIsLoggedIn ? currentUserName : ""}</UserName>
          <UserGreeting>
            {currentIsLoggedIn
              ? currentUserName
                ? `오늘도 예매했냥?`
                : "사용자님 오늘도 예매했냥?"
              : "로그인하고 예매해보라냥!"}
          </UserGreeting>
          <CloseButton onClick={onClose} aria-label="닫기">
            <CloseIcon />
          </CloseButton>
        </HeaderSection>

        {currentIsLoggedIn ? (
          <>
            <MenuItem
              isSelected={selectedItem === "info"}
              onClick={handleInfoManagementClick}
            >
              <MenuIcon>
                <img
                  src="/settings.svg"
                  alt="설정"
                  style={{ width: 30, height: 30, objectFit: "contain" }}
                />
              </MenuIcon>
              <MenuText isSelected={selectedItem === "info"}>
                정보 관리
              </MenuText>
            </MenuItem>

            <MenuItem
              isSelected={selectedItem === "favorite"}
              onClick={handleFavoriteWorksClick}
            >
              <MenuIcon iconColor="#EC5655">
                <img
                  src="/heart-menu.svg"
                  alt="관심 작품"
                  style={{ width: 30, height: 30, objectFit: "contain" }}
                />
              </MenuIcon>
              <MenuText isSelected={selectedItem === "favorite"}>
                관심 작품
              </MenuText>
            </MenuItem>

            <LogoutButton onClick={handleLogoutClick}>로그아웃</LogoutButton>
          </>
        ) : (
          <LoginButton onClick={handleLoginClick}>로그인</LoginButton>
        )}
      </MenuContainer>
    </>
  );
};

export default UserMenuTab;
