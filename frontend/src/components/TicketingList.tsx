import styled from 'styled-components';

const TicketingListContainer = styled.div`
  width: 100%;
  background: #FFFCF5;
  margin: 0 0 0 0;
  padding-bottom: 0;
  box-sizing: border-box;
  min-height: calc(100vh - 66px - 64px - 148px - 66px);
  display: flex;
  flex-direction: column;
`;

const TicketingHeader = styled.div`
  background: #FFFCF5;
  border-top: 1px solid #77513A;
  border-bottom: 1px solid #77513A;
  padding: 0.75rem 1.5rem 0.5rem 1.5rem;
`;

const TicketingDate = styled.h3`
  font-size: 1.25rem;
  font-family: 'Pretendard', sans-serif;
  font-weight: 600;
  color: #77513A;
  margin: 0;
  line-height: 1.5;

  @media (max-width: 360px) {
    font-size: 1.125rem;
  }
`;

const TicketingItems = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0;
  flex: 1;
`;

const TicketingItem = styled.div`
  display: flex;
  align-items: center;
  background: #FFF4CE;
  border-bottom: 1px solid #8B6852;
  border-radius: 0;
  padding: 0.5rem 0;
  box-shadow: none;
  min-height: 4.875rem;
`;

const TicketingPoster = styled.div<{ imageUrl?: string }>`
  width: 2.75rem;
  height: 3.6875rem;
  border-radius: 0.25rem;
  background: ${props => props.imageUrl ? `url(${props.imageUrl})` : '#E9ECEF'};
  background-size: cover;
  background-position: center;
  margin-right: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  color: #6C757D;
  flex-shrink: 0;

  @media (max-width: 360px) {
    width: 2.5rem;
    height: 3.375rem;
    margin-right: 0.75rem;
  }
`;

const TicketingInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`;

const TicketingTitle = styled.h4`
  font-size: 1.5625rem;
  font-family: 'Pretendard', sans-serif;
  font-weight: 600;
  color: #8B6852;
  margin: 0 0 0.125rem 0;
  line-height: 1.2;

  @media (max-width: 360px) {
    font-size: 1.375rem;
  }
`;

const TicketingSubtitle = styled.div`
  font-size: 1rem;
  color: #8B6852;
  font-family: 'Pretendard', sans-serif;
  font-weight: 600;
  line-height: 1.2;

  @media (max-width: 360px) {
    font-size: 0.9375rem;
  }
`;

const TicketingTime = styled.div`
  font-size: 1rem;
  font-family: 'Pretendard', sans-serif;
  font-weight: 600;
  color: #8B6852;
  min-width: 4.1875rem;
  margin-right: 0.5rem;
  flex-shrink: 0;

  @media (max-width: 360px) {
    font-size: 0.9375rem;
    min-width: 3.75rem;
  }
`;

interface TicketingEvent {
  id: number;
  time: string;
  title: string;
  subtitle: string;
  posterUrl?: string;
  type: 'musical' | 'play' | 'concert';
}

interface TicketingListProps {
  date: string;
  events: TicketingEvent[];
  onEventClick?: (event: TicketingEvent) => void;
}

const TicketingEmptyMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8B6852;
  font-family: 'Pretendard', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  text-align: center;
  line-height: 1.5;
  flex: 1;
`;

const TicketingList = ({ date, events, onEventClick }: TicketingListProps) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];
    return `${month}/${day}(${weekday}) 티켓팅`;
  };

  return (
    <TicketingListContainer>
      <TicketingHeader>
        <TicketingDate>{formatDate(date)}</TicketingDate>
      </TicketingHeader>
      {events && events.length > 0 ? (
        <TicketingItems>
          {events.map((event) => (
            <TicketingItem key={event.id} onClick={() => onEventClick?.(event)}>
              <TicketingPoster imageUrl={event.posterUrl} />
              <TicketingTime>{event.time}</TicketingTime>
              <TicketingInfo>
                <TicketingTitle>{event.title}</TicketingTitle>
                <TicketingSubtitle>{event.subtitle}</TicketingSubtitle>
              </TicketingInfo>
            </TicketingItem>
          ))}
        </TicketingItems>
      ) : (
        <TicketingEmptyMessage>
          예정된 티켓팅이 존재하지 않습니다!
        </TicketingEmptyMessage>
      )}
    </TicketingListContainer>
  );
};

export default TicketingList; 