import styled from 'styled-components';
import likeImg from '../assets/likeImg.svg';
import ownedTicket from '../assets/ownedTicket.svg';
import unownedTicket from '../assets/unownedTicket.svg';

export type SessionStatus = 'liked' | 'owned' | 'normal';

interface SessionCardProps {
  time: string;
  cast: string;
  status: SessionStatus;
  isSelected?: boolean;
}

const Card = styled.div<{ status: SessionStatus; isSelected?: boolean }>`
  background: ${props => {
    if (props.status === 'owned') return '#F7F6EC';
    if (props.isSelected) return '#fff';
    return '#fff';
  }};
  border: ${props => {
    if (props.isSelected) return '1.5px solid #EC5655';
    if (props.status === 'owned') return '1px solid #E5E3D0';
    return '1px solid rgba(139,104,82,0.5)';
  }};
  box-shadow: 0 2px 4px rgba(139,104,82,0.15);
  border-radius: 15px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(139,104,82,0.2);
  }
`;

const Icon = styled.img`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Time = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #8B6852;
`;

const Cast = styled.div`
  font-size: 14px;
  color: #8B6852;
  font-weight: 500;
`;

const SessionCard: React.FC<SessionCardProps> = ({ time, cast, status, isSelected = false }) => {
  const getIcon = () => {
    switch (status) {
      case 'liked':
        return likeImg;
      case 'owned':
        return ownedTicket;
      case 'normal':
        return unownedTicket;
      default:
        return unownedTicket;
    }
  };

  return (
    <Card status={status} isSelected={isSelected}>
      <Icon src={getIcon()} alt={status} />
      <Content>
        <Time>{time}</Time>
        <Cast>{cast}</Cast>
      </Content>
    </Card>
  );
};

export default SessionCard; 