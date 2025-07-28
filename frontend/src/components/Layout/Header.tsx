import styled from 'styled-components';

const HeaderContainer = styled.header`
  position: relative;
  width: 100%;
  height: 66px;
  background: #FFFAEC;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  border-bottom: 1px solid #8B6852;
  box-sizing: border-box;
  z-index: 10;
`;

const NotificationIcon = styled.button`
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;

  & > img {
    width: 29px;
    height: 29px;
    object-fit: contain;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  text-align: center;
  height: 68px;
  font-size: 24px;
  font-weight: 700;
  color: #8B6852;
  background: none;
  letter-spacing: -1px;
`;

const MenuIcon = styled.button`
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;

  & > div {
    width: 24px;
    height: 18px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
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
}

const Header = ({ onNotificationClick, onMenuClick, hasNotification = false }: HeaderProps) => {
  return (
    <HeaderContainer>
      <Side>
        <NotificationIcon onClick={onNotificationClick} aria-label="알림">
          <img
            src={hasNotification ? '/bell_notification.svg' : '/bell_default.svg'}
            alt="알림"
            style={{ width: 44, height: 44, objectFit: 'contain' }}
          />
        </NotificationIcon>
      </Side>
      <Logo>
        <img src="/Logo.svg" alt="예매했냥?" style={{height: '56px', objectFit: 'contain'}} />
      </Logo>
      <Side>
        <MenuIcon onClick={onMenuClick} aria-label="메뉴">
          <img src="/User.svg" alt="유저" style={{ width: 32, height: 32, objectFit: 'contain' }} />
        </MenuIcon>
      </Side>
    </HeaderContainer>
  );
};

export default Header; 