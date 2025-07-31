import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { PAGE_WIDTH, PAGE_MIN_WIDTH, PAGE_MAX_WIDTH } from '../../styles/constants';

const NavigationContainer = styled.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 66px;
  background: #FFFAEC;
  border-top: 1px solid #E9ECEF;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 8px 0;
  z-index: 9999;
  box-sizing: border-box;
  
  /* 키보드가 나타날 때 강제 고정 */
  @media screen and (max-height: 600px) {
    position: fixed !important;
    bottom: 0 !important;
    transform: none !important;
  }
  
  /* iOS Safari에서 키보드 처리 */
  @supports (-webkit-touch-callout: none) {
    position: fixed !important;
    bottom: 0 !important;
  }
  
  /* Android Chrome에서 키보드 처리 */
  @media screen and (max-width: 768px) {
    position: fixed !important;
    bottom: 0 !important;
  }
`;

const NavItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.2s ease;
  min-width: 44px;
  min-height: 44px;
  color: #74512D;
  &:hover {
    background: #F8F9FA;
  }
`;

const NavIcon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  
  /* ticketingTapButton과 ticketTapButton 이미지에 대해 더 두껍게 표시 */
  img[src*="ticketingTapButton"],
  img[src*="ticketTapButton"] {
    filter: drop-shadow(0 0 0.5px currentColor);
    transform: scale(1.05);
  }
`;

const NavLabel = styled.span`
  font-family: 'Roboto', sans-serif;
  font-size: 12px;
  font-weight: 700;
  line-height: 100%;
  letter-spacing: 0%;
  color: #74512D;
`;

interface NavItemData {
  path: string;
  label: string;
  icon: string;
}

const navItems: NavItemData[] = [
  { path: '/ticketing', label: '티켓팅', icon: '/ticketingTapButton.svg' },
  { path: '/performances', label: '공연', icon: '/performTapButton.svg' },
  { path: '/tickets', label: '티켓', icon: '/ticketTapButton.svg' },
  { path: '/schedules', label: '마이캘린더', icon: '/myTapButton.svg' },
];

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const preventKeyboardScroll = () => {
      // 키보드가 나타날 때 스크롤 방지
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    };

    const restoreScroll = () => {
      // 키보드가 사라질 때 스크롤 복원
      document.body.style.position = '';
      document.body.style.width = '';
    };

    // 키보드 이벤트 감지
    const handleFocusIn = (e: FocusEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        preventKeyboardScroll();
      }
    };

    const handleFocusOut = () => {
      restoreScroll();
    };

    // 이벤트 리스너 추가
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);

    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
      restoreScroll();
    };
  }, []);

  const handleNavClick = (path: string) => {
    navigate(path);
  };

  return (
    <NavigationContainer>
      {navItems.map((item) => {
        return (
          <NavItem
            key={item.path}
            onClick={() => handleNavClick(item.path)}
          >
            <NavIcon>
              <img src={item.icon} alt={item.label} />
            </NavIcon>
            <NavLabel>{item.label}</NavLabel>
          </NavItem>
        );
      })}
    </NavigationContainer>
  );
};

export default BottomNavigation;