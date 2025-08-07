import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const GridContainer = styled.div`
  width: 100%;
  padding: 0 1rem 1.5rem 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem 1rem;
  box-sizing: border-box;

  @media (max-width: 360px) {
    gap: 1rem 0.75rem;
    padding: 0 0.75rem 1rem 0.75rem;
  }
`;

const Card = styled.div`
  background: #FCFCFC;
  border-radius: 0.3125rem;
  box-shadow: 0 0.25rem 0.25rem rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0.75rem 0.5rem 1rem 0.5rem;
  cursor: pointer;
  transition: box-shadow 0.2s;
  min-height: 12rem;

  &:hover {
    box-shadow: 0 0.5rem 1rem rgba(139,104,82,0.15);
  }

  @media (max-width: 360px) {
    padding: 0.5rem 0.375rem 0.75rem 0.375rem;
    min-height: 10rem;
  }
`;

const Poster = styled.img`
  width: 100%;
  height: 8.625rem;
  border-radius: 0.3125rem;
  object-fit: cover;
  margin-bottom: 0.5rem;

  @media (max-width: 360px) {
    height: 7rem;
    margin-bottom: 0.375rem;
  }
`;

const ShowTitle = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #000;
  margin-bottom: 0.125rem;
  line-height: 1.2;

  @media (max-width: 360px) {
    font-size: 0.9375rem;
  }
`;

const Place = styled.div`
  font-size: 0.75rem;
  color: rgba(0,0,0,0.7);
  margin-bottom: 0.125rem;
  line-height: 1.2;

  @media (max-width: 360px) {
    font-size: 0.6875rem;
  }
`;

const DateRange = styled.div`
  font-size: 0.5625rem;
  color: #909090;
  line-height: 1.2;

  @media (max-width: 360px) {
    font-size: 0.5rem;
  }
`;

const LoadingText = styled.div`
  text-align: center;
  color: #8B6852;
  font-size: 14px;
  padding: 2rem;
  grid-column: 1 / -1;
`;

const EmptyText = styled.div`
  text-align: center;
  color: #8B6852;
  font-size: 14px;
  padding: 2rem;
  grid-column: 1 / -1;
`;

interface PerformanceGridProps {
  performances: Array<{
    id: number;
    name: string;
    poster: string;
    place: string;
    startDateTime: string;
    endDateTime: string;
    genre: string;
  }>;
  loading: boolean;
}

const PerformanceGrid = ({ performances, loading }: PerformanceGridProps) => {
  const navigate = useNavigate();

  if (loading && performances.length === 0) {
    return (
      <GridContainer>
        <LoadingText>공연을 불러오는 중...</LoadingText>
      </GridContainer>
    );
  }

  if (!loading && performances.length === 0) {
    return (
      <GridContainer>
        <EmptyText>표시할 공연이 없습니다.</EmptyText>
      </GridContainer>
    );
  }

  return (
    <GridContainer>
      {performances.map(performance => (
        <Card key={performance.id} onClick={() => navigate(`/performances/${performance.id}`)}>
          <Poster 
            src={performance.poster || `https://via.placeholder.com/300x400?text=${encodeURIComponent(performance.name)}`} 
            alt={performance.name} 
          />
          <ShowTitle>{performance.name}</ShowTitle>
          <Place>{performance.place}</Place>
          <DateRange>{performance.startDateTime} - {performance.endDateTime}</DateRange>
        </Card>
      ))}
    </GridContainer>
  );
};

export default PerformanceGrid; 