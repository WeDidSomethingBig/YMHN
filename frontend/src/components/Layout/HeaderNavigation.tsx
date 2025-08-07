import styled from 'styled-components';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserMenuTab from './UserMenuTab';

interface HeaderNavigationProps {
  onBack?: () => void;
  onUserClick?: () => void;
  showBackButton?: boolean;
  showUserButton?: boolean;
  userName?: string;
  isLoggedIn?: boolean;
  onInfoManagementClick?: () => void;
  onFavoriteWorksClick?: () => void;
  onLoginClick?: () => void;
}

const HeaderContainer = styled.header`
  width: 100vw;
  max-width: 100vw;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  position: relative;
  z-index: 10;
  border-bottom: 0;
  padding: 0 8px;
  box-sizing: border-box;
`;
const Side = styled.div`
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const BackButton = styled.button`
  width: 44px;
  height: 44px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 2rem;
  color: #B89675;
  
  &:focus {
    outline: none;
    border: none;
  }
  
  &:active {
    outline: none;
    border: none;
  }
`;
const Logo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  text-align: center;
  height: 68px;
  cursor: pointer;
`;
const UserIcon = styled.button`
  width: 44px;
  height: 44px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
`;

const HeaderNavigation = ({ 
  onBack, 
  onUserClick, 
  showBackButton = true, 
  showUserButton = true,
  userName = "OOO님",
  isLoggedIn = false,
  onInfoManagementClick,
  onFavoriteWorksClick,
  onLoginClick,
}: HeaderNavigationProps) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleUserClick = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
    onUserClick?.();
  };

  const handleCloseMenu = () => {
    setIsUserMenuOpen(false);
  };

  return (
    <>
      <HeaderContainer>
        <Side>
          {showBackButton && (
            <BackButton onClick={onBack ? onBack : () => navigate(-1)} aria-label="뒤로가기">
              &#8592;
            </BackButton>
          )}
        </Side>
        <Logo onClick={() => navigate('/')}>
          <img src="/Logo.svg" alt="로고" style={{ height: '56px', objectFit: 'contain' }} />
        </Logo>
        <Side>
          {showUserButton && (
            <UserIcon onClick={handleUserClick} aria-label="유저">
              <img src="/User.svg" alt="유저" style={{ width: 32, height: 32, objectFit: 'contain' }} />
            </UserIcon>
          )}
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

export default HeaderNavigation; 