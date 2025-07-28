import styled from 'styled-components';

const EventListContainer = styled.div`
  width: 100%;
  background: #FEECAA;
  border-radius: 0.625rem;
  margin: 1.5rem 0 0 0;
  padding-bottom: 1rem;
  box-sizing: border-box;
`;

const EventHeader = styled.div`
  background: #FFF4CE;
  border-bottom: 1px solid #8B6852;
  padding: 0.75rem 1.5rem 0.5rem 1.5rem;
  border-radius: 0.625rem 0.625rem 0 0;
`;

const EventDate = styled.h3`
  font-size: 1.25rem;
  font-family: 'Pretendard', sans-serif;
  font-weight: 700;
  color: #77513A;
  margin: 0;

  @media (max-width: 360px) {
    font-size: 1.125rem;
  }
`;

const EventItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0;
`;

const EventItem = styled.div`
  display: flex;
  align-items: center;
  background: #FFF4CE;
  border-bottom: 1px solid #8B6852;
  border-radius: 0;
  padding: 0.5rem 0;
  box-shadow: none;
  margin: 0 1rem;
  min-height: 4.875rem;
`;

const EventPoster = styled.div<{ imageUrl?: string }>`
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

const EventInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`;

const EventTitle = styled.h4`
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

const EventSubtitle = styled.div`
  font-size: 1rem;
  color: #8B6852;
  font-family: 'Pretendard', sans-serif;
  font-weight: 600;
  line-height: 1.2;

  @media (max-width: 360px) {
    font-size: 0.9375rem;
  }
`;

const EventTime = styled.div`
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

interface Event {
  id: number;
  time: string;
  title: string;
  subtitle: string;
  posterUrl?: string;
  type: 'musical' | 'play' | 'concert';
}

interface EventListProps {
  date: string;
  events: Event[];
  onEventClick?: (event: Event) => void;
}

const EventList = ({ date, events, onEventClick }: EventListProps) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];
    return `${month}/${day}(${weekday}) 티켓팅`;
  };

  return (
    <EventListContainer>
      <EventHeader>
        <EventDate>{formatDate(date)}</EventDate>
      </EventHeader>
      <EventItems>
        {events.map((event) => (
          <EventItem key={event.id} onClick={() => onEventClick?.(event)}>
            <EventPoster imageUrl={event.posterUrl} />
            <EventTime>{event.time}</EventTime>
            <EventInfo>
              <EventTitle>{event.title}</EventTitle>
              <EventSubtitle>{event.subtitle}</EventSubtitle>
            </EventInfo>
          </EventItem>
        ))}
      </EventItems>
    </EventListContainer>
  );
};

export default EventList; 