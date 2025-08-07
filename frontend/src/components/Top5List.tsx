import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { performanceService } from '../services/PerformanceService';
import type { PerformanceSearchResponse } from '../services/PerformanceService';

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
  padding: 0 24px;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }
  
  /* 스크롤 스냅 기능 추가 */
  scroll-snap-type: x mandatory;
`;

const Card = styled.div`
  min-width: 160px;
  max-width: 160px;
  height: 200px;
  position: relative;
  flex-shrink: 0;
  scroll-snap-align: start;
  background: transparent;
  cursor: pointer;
`;

const Poster = styled.img`
  width: 140px;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
`;

const InfoSection = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 140px;
  height: 150px;
  background: #FFF;
  border-radius: 12px;
  padding: 16px;
  padding-top: 00px; /* 포스터 하단보다 더 아래쪽에 텍스트가 표시되도록 */
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  z-index: 1;
`;

const ShowTitle = styled.div`
  font-size: 10px;
  font-weight: 600;
  color: #000;
  margin-bottom: 6px;
  text-align: left;
  line-height: 1.2;
`;

const DateRange = styled.div`
  font-size: 6px;
  color: rgba(0,0,0,0.6);
  text-align: left;
  line-height: 1.3;
`;

const LoadingText = styled.div`
  text-align: center;
  color: #8B6852;
  font-size: 14px;
  padding: 2rem;
`;

const ErrorText = styled.div`
  text-align: center;
  color: #8B6852;
  font-size: 14px;
  padding: 2rem;
`;

const Top5List = () => {
  const navigate = useNavigate();
  const [top5Performances, setTop5Performances] = useState<Array<{
    id: number;
    name: string;
    poster: string;
    place: string;
    startDateTime: string;
    endDateTime: string;
    genre: string;
  }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchTop5Performances = async () => {
      try {
        setLoading(true);
        setError(false);
        const response: PerformanceSearchResponse = await performanceService.getTop5Performances();
        
        if (response.result && response.result.performanceList) {
          setTop5Performances(response.result.performanceList);
        }
      } catch (error) {
        console.error('상위 5개 공연 데이터를 가져오는데 실패했습니다:', error);
        setError(true);
        setTop5Performances([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTop5Performances();
  }, []);

  if (loading) {
    return (
      <Container>
        <Title>인기 TOP 5</Title>
        <LoadingText>인기 공연을 불러오는 중...</LoadingText>
      </Container>
    );
  }

  if (error || top5Performances.length === 0) {
    return (
      <Container>
        <Title>인기 TOP 5</Title>
        <ErrorText>인기 공연을 불러올 수 없습니다.</ErrorText>
      </Container>
    );
  }

  return (
    <Container>
      <Title>인기 TOP 5</Title>
      <ScrollArea>
        {top5Performances.map(performance => (
          <Card 
            key={performance.id}
            onClick={() => navigate(`/performances/${performance.id}`)}
          >
            <Poster 
              src={performance.poster || `https://via.placeholder.com/140x150?text=${encodeURIComponent(performance.name)}`} 
              alt={performance.name} 
            />
            <InfoSection>
              <ShowTitle>{performance.name}</ShowTitle>
              <DateRange>{performance.startDateTime} - {performance.endDateTime}</DateRange>
            </InfoSection>
          </Card>
        ))}
      </ScrollArea>
    </Container>
  );
};

export default Top5List; 