import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import type { SearchApiResponse } from "../services/api";

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
  width: 92%;
  margin: 0 auto;
`;

const Card = styled.div`
  display: flex;
  background: #fcf6e8;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 16px;
  gap: 12px;
  align-items: center;
  width: 100%;
`;

const Poster = styled.img`
  height: 80px;
  width: 80px;
  border-radius: 8px;
  object-fit: cover;
  background: #e9ecef;
  flex-shrink: 0;
`;

const PosterPlaceholder = styled.div`
  height: 80px;
  width: 80px;
  border-radius: 8px;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8b6b4a;
  font-size: 12px;
  text-align: center;
  flex-shrink: 0;
`;

const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0px;
  width: 100%;
`;

const Title = styled.div`
  font-family: 'Pretendard', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0px;
  color: #8b6b4a;
`;

const DateRange = styled.div`
  font-family: 'Pretendard', sans-serif;
  font-size: 15px;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0px;
  color: #bca89b;
`;

const Place = styled.div`
  font-family: 'Pretendard', sans-serif;
  font-size: 15px;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0px;
  color: #bca89b;
`;

interface SearchResultCardProps {
  searchResults?: SearchApiResponse;
  isLoading?: boolean;
  error?: string;
}

const SearchResultCard = ({ searchResults, isLoading, error }: SearchResultCardProps) => {
  const navigate = useNavigate();

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    event.currentTarget.style.display = 'none';
    const placeholder = event.currentTarget.nextElementSibling as HTMLElement;
    if (placeholder) {
      placeholder.style.display = 'flex';
    }
  };

  const handleCardClick = (performance: any) => {
    // 검색 결과에서 티켓팅 상세 페이지로 이동
    // 실제로는 performance.id나 다른 식별자를 사용해야 함
    navigate(`/ticketing/${performance.id}`);
  };

  // 로딩 상태
  if (isLoading) {
    return (
      <CardList>
        <div style={{ textAlign: 'center', color: '#8b6b4a' }}>
          검색 중...
        </div>
      </CardList>
    );
  }

  // 에러 상태
  if (error) {
    return (
      <CardList>
        <div style={{ textAlign: 'center', color: '#ff6b6b' }}>
          {error}
        </div>
      </CardList>
    );
  }

  // 검색 결과가 없거나 실패한 경우
  if (!searchResults || searchResults.status !== 200 || !searchResults.result) {
    return (
      <CardList>
        <div style={{ textAlign: 'center', color: '#8b6b4a' }}>
          검색 결과가 없습니다.
        </div>
      </CardList>
    );
  }

  const { performanceList } = searchResults.result;

  return (
    <CardList>
      {performanceList.map((performance) => (
        <Card 
          key={performance.id}
          onClick={() => handleCardClick(performance)}
          style={{ cursor: 'pointer' }}
        >
          <Poster 
            src={performance.poster} 
            alt={performance.name} 
            onError={handleImageError}
          />
          <PosterPlaceholder style={{ display: 'none' }}>
            포스터 없음
          </PosterPlaceholder>
          <Info>
            <Title>{`[${performance.genre}] ${performance.name}`}</Title>
            <DateRange>{`${performance.startDateTime} - ${performance.endDateTime}`}</DateRange>
            <Place>{performance.place}</Place>
          </Info>
        </Card>
      ))}
    </CardList>
  );
};

export default SearchResultCard; 