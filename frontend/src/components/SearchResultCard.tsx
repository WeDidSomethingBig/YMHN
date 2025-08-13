import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import type { TicketingPerformanceRO } from "../services/TicketingService";
import { apiClient } from "../services/api";

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
  width: 92%;
  margin: 0 auto;
  margin-bottom: 50px;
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
  searchResults?: TicketingPerformanceRO[] | null;
  performanceSearchResults?: any[] | null;
  isLoading?: boolean;
  error?: string;
  searchSource?: "ticketing" | "performance";
}

const SearchResultCard = ({ 
  searchResults, 
  performanceSearchResults, 
  isLoading, 
  error, 
  searchSource = "performance" 
}: SearchResultCardProps) => {
  const navigate = useNavigate();

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    event.currentTarget.style.display = 'none';
    const placeholder = event.currentTarget.nextElementSibling as HTMLElement;
    if (placeholder) {
      placeholder.style.display = 'flex';
    }
  };

  const handleCardClick = async (performance: TicketingPerformanceRO) => {
    // 검색 소스에 따라 다른 페이지로 이동
    if (searchSource === "ticketing") {
      // 티켓팅 페이지에서 검색한 경우 roundId를 사용하여 티켓팅 상세 페이지로 이동
      navigate(`/ticketing/${performance.roundId}`);
    } else {
      // 공연 페이지에서 검색한 경우 performanceId를 사용하여 공연 상세 페이지로 이동
      try {
        // 공연 상세 정보를 가져와서 PerformanceDetailPage로 전달
        const performanceDetail = await apiClient.getPerformanceDetail(performance.performanceId);
        navigate(`/performance/${performance.performanceId}`, { 
          state: { performanceDetail } 
        });
      } catch (error) {
        console.error('공연 상세 정보를 가져오는데 실패했습니다:', error);
        // 에러가 발생해도 기본 페이지로 이동
        navigate(`/performance/${performance.performanceId}`);
      }
    }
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
  if (searchSource === "performance") {
    if (!performanceSearchResults || performanceSearchResults.length === 0) {
      return (
        <CardList>
          <div style={{ textAlign: 'center', color: '#8b6b4a' }}>
            검색 결과가 없습니다.
          </div>
        </CardList>
      );
    }
  } else {
    if (!searchResults || searchResults.length === 0) {
      return (
        <CardList>
          <div style={{ textAlign: 'center', color: '#8b6b4a' }}>
            검색 결과가 없습니다.
          </div>
        </CardList>
      );
    }
  }

  // 공연 정보 검색 결과 표시
  if (searchSource === "performance" && performanceSearchResults) {
    return (
      <CardList>
        {performanceSearchResults.map((performance) => (
          <Card 
            key={performance.id}
            onClick={() => navigate(`/performance/${performance.id}`)}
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
              <Title>{performance.name}</Title>
              <DateRange>{`${performance.startDateTime} ~ ${performance.endDateTime}`}</DateRange>
              <Place>{performance.place}</Place>
            </Info>
          </Card>
        ))}
      </CardList>
    );
  }

  // 티켓팅 정보 검색 결과 표시 (기존 로직)
  return (
    <CardList>
      {searchResults?.map((performance) => (
        <Card 
          key={performance.roundId}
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
            <Title>{performance.name}</Title>
            <DateRange>{`${performance.ticketingDatetime}`}</DateRange>
            <Place>{performance.place}</Place>
          </Info>
        </Card>
      ))}
    </CardList>
  );
};

export default SearchResultCard; 