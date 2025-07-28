import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import { PAGE_WIDTH, PAGE_MIN_WIDTH, PAGE_MAX_WIDTH } from '../../styles/constants';
import { TbClock } from 'react-icons/tb'; // tabler:clock
import { MdOutlineMovie } from 'react-icons/md'; // mingcute:movie-line 대체
import { PiTicketLight } from 'react-icons/pi'; // 티켓
import { AiOutlineCalendar } from 'react-icons/ai'; // 대체: outline calendar

const NavigationContainer = styled.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 80px;
  background: #FFFFFF;
  border-top: 1px solid #E9ECEF;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 8px 0;
  z-index: 1000;
  box-sizing: border-box;
`;

const NavItem = styled.div<{ isActive?: boolean }>`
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
  color: ${props => props.isActive ? '#FF6B9D' : '#6C757D'};
  &:hover {
    background: ${props => props.isActive ? '#FFF0F5' : '#F8F9FA'};
  }
`;

const NavIcon = styled.div<{ isActive?: boolean }>`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  ${props => props.isActive && `
    transform: scale(1.1);
  `}
`;

const NavLabel = styled.span<{ isActive?: boolean }>`
  font-size: 12px;
  font-weight: ${props => props.isActive ? '600' : '400'};
`;

interface NavItemData {
  path: string;
  label: string;
  icon: React.ReactNode; // Changed from string to React.ReactNode
}

const navItems: NavItemData[] = [
  { path: '/ticketing', label: '티켓팅', icon: <TbClock size={27} /> },
  { path: '/performances', label: '공연', icon: <MdOutlineMovie size={29} /> },
  { path: '/tickets', label: '티켓', icon: <PiTicketLight size={21} /> },
  { path: '/schedules', label: '마이캘린더', icon: <AiOutlineCalendar size={24} /> },
];

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path: string) => {
    navigate(path);
  };

  return (
    <NavigationContainer>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <NavItem
            key={item.path}
            isActive={isActive}
            onClick={() => handleNavClick(item.path)}
          >
            <NavIcon isActive={isActive}>{item.icon}</NavIcon>
            <NavLabel isActive={isActive}>{item.label}</NavLabel>
          </NavItem>
        );
      })}
    </NavigationContainer>
  );
};

export default BottomNavigation; 