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

// 샘플 데이터
const shows = [
  {
    id: 1,
    title: '위키드',
    poster: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.7.11(월) - 2025.10.7(수)',
  },
  {
    id: 2,
    title: '레미제라블',
    poster: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.7.11(월) - 2025.10.7(수)',
  },
  {
    id: 3,
    title: '오페라의 유령',
    poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.7.11(월) - 2025.10.7(수)',
  },
  {
    id: 4,
    title: '라이온킹',
    poster: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.7.11(월) - 2025.10.7(수)',
  },
];

const PerformanceGrid = () => {
  const navigate = useNavigate();
  return (
    <GridContainer>
      {shows.map(show => (
        <Card key={show.id} onClick={() => navigate(`/performances/${show.id}`)}>
          <Poster src={show.poster} alt={show.title} />
          <ShowTitle>{show.title}</ShowTitle>
          <Place>{show.place}</Place>
          <DateRange>{show.dateRange}</DateRange>
        </Card>
      ))}
    </GridContainer>
  );
};

export default PerformanceGrid; 