import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  background: linear-gradient(180deg, #FFFAEC 0%, #FDC0C5 100%);
  padding: 24px 0 32px 0;
`;

const Title = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #8B6852;
  margin-left: 24px;
  margin-bottom: 12px;
`;

const ScrollArea = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
  overflow-x: auto;
  padding: 0 16px;
`;

const Card = styled.div`
  width: 100%;
  background: #FFF;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px 16px 8px;
`;

const Poster = styled.img`
  width: 100px;
  height: 120px;
  border-radius: 5px;
  object-fit: cover;
  margin-bottom: 8px;
`;

const ShowTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin-bottom: 4px;
`;

const Place = styled.div`
  font-size: 12px;
  color: rgba(0,0,0,0.7);
  margin-bottom: 2px;
`;

const DateRange = styled.div`
  font-size: 11px;
  color: rgba(0,0,0,0.4);
`;

// 샘플 데이터
const top5 = [
  {
    id: 1,
    title: '위키드',
    poster: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.07.11 - 2025.10.07',
  },
  {
    id: 2,
    title: '레미제라블',
    poster: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.07.11 - 2025.10.07',
  },
  {
    id: 3,
    title: '오페라의 유령',
    poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.07.11 - 2025.10.07',
  },
  {
    id: 4,
    title: '라이온킹',
    poster: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.07.11 - 2025.10.07',
  },
  {
    id: 5,
    title: '노트르담 드 파리',
    poster: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
    place: '블루스퀘어 신한카드홀',
    dateRange: '2025.07.11 - 2025.10.07',
  },
];

const Top5List = () => {
  return (
    <Container>
      <Title>인기 TOP 5</Title>
      <ScrollArea>
        {top5.map(show => (
          <Card key={show.id}>
            <Poster src={show.poster} alt={show.title} />
            <ShowTitle>{show.title}</ShowTitle>
            <Place>{show.place}</Place>
            <DateRange>{show.dateRange}</DateRange>
          </Card>
        ))}
      </ScrollArea>
    </Container>
  );
};

export default Top5List; 